const express = require('express');
const Marks = require('../models/Marks');
const Subject = require('../models/Subject');
const User = require('../models/User');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Get marks for a student (Student can see their own, Faculty/Admin can see all)
router.get('/student/:studentId', authenticate, async (req, res) => {
  try {
    const { studentId } = req.params;
    const { subjectId } = req.query;

    // Students can only see their own marks
    if (req.user.role === 'Student' && req.user._id.toString() !== studentId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const filter = { studentId };
    if (subjectId) filter.subjectId = subjectId;

    const marks = await Marks.find(filter)
      .populate('subjectId', 'subjectName code')
      .sort({ createdAt: -1 });

    res.json(marks);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching marks', error: error.message });
  }
});

// Get all marks for a subject (Faculty only - for their assigned subjects)
router.get('/subject/:subjectId', authenticate, authorize('Faculty'), async (req, res) => {
  try {
    const { subjectId } = req.params;

    // Verify subject is assigned to faculty
    const subject = await Subject.findById(subjectId);
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    if (!subject.assignedFaculty.includes(req.user._id)) {
      return res.status(403).json({ message: 'You are not assigned to this subject' });
    }

    const marks = await Marks.find({ subjectId })
      .populate('studentId', 'name email')
      .populate('subjectId', 'subjectName code')
      .sort({ createdAt: -1 });

    res.json(marks);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching marks', error: error.message });
  }
});

// Create/Update marks (Faculty only)
router.post('/', authenticate, authorize('Faculty'), async (req, res) => {
  try {
    const { studentId, subjectId, marks: marksValue, maxMarks, assessmentType } = req.body;

    if (!studentId || !subjectId || marksValue === undefined || !maxMarks) {
      return res.status(400).json({ message: 'Student ID, Subject ID, marks, and max marks are required' });
    }

    if (marksValue < 0 || maxMarks < 1) {
      return res.status(400).json({ message: 'Invalid marks values' });
    }

    // Verify subject is assigned to faculty
    const subject = await Subject.findById(subjectId);
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    if (!subject.assignedFaculty.includes(req.user._id)) {
      return res.status(403).json({ message: 'You are not assigned to this subject' });
    }

    // Verify student exists
    const student = await User.findById(studentId);
    if (!student || student.role !== 'Student') {
      return res.status(404).json({ message: 'Student not found' });
    }

    const type = assessmentType || 'IA';

    // Check if marks already exist for this assessment type
    const existing = await Marks.findOne({
      studentId,
      subjectId,
      assessmentType: type
    });

    if (existing) {
      // Update existing marks
      existing.marks = marksValue;
      existing.maxMarks = maxMarks;
      await existing.save();

      const populated = await Marks.findById(existing._id)
        .populate('studentId', 'name email')
        .populate('subjectId', 'subjectName code');

      return res.json(populated);
    }

    // Create new marks
    const marks = new Marks({
      studentId,
      subjectId,
      marks: marksValue,
      maxMarks,
      assessmentType: type
    });
    await marks.save();

    const populated = await Marks.findById(marks._id)
      .populate('studentId', 'name email')
      .populate('subjectId', 'subjectName code');

    res.status(201).json(populated);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Marks already exist for this assessment type' });
    }
    res.status(500).json({ message: 'Error saving marks', error: error.message });
  }
});

// Get average marks for a subject (for comparison)
router.get('/subject/:subjectId/average', authenticate, async (req, res) => {
  try {
    const { subjectId } = req.params;

    const marksList = await Marks.find({ subjectId, assessmentType: 'IA' });
    
    if (marksList.length === 0) {
      return res.json({ average: 0, count: 0 });
    }

    let totalPercentage = 0;
    marksList.forEach(m => {
      const percentage = (m.marks / m.maxMarks) * 100;
      totalPercentage += percentage;
    });

    const average = (totalPercentage / marksList.length).toFixed(2);

    res.json({ average: parseFloat(average), count: marksList.length });
  } catch (error) {
    res.status(500).json({ message: 'Error calculating average', error: error.message });
  }
});

module.exports = router;

