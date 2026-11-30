const express = require('express');
const Assignment = require('../models/Assignment');
const Subject = require('../models/Subject');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all assignments (Students see all, Faculty see their own)
router.get('/', authenticate, async (req, res) => {
  try {
    const { subjectId } = req.query;
    const filter = {};

    if (subjectId) {
      filter.subjectId = subjectId;
    }

    // Faculty can only see their own assignments
    if (req.user.role === 'Faculty') {
      filter.createdBy = req.user._id;
    }

    const assignments = await Assignment.find(filter)
      .populate('subjectId', 'subjectName code')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching assignments', error: error.message });
  }
});

// Get single assignment
router.get('/:id', authenticate, async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id)
      .populate('subjectId', 'subjectName code')
      .populate('createdBy', 'name email');

    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    // Faculty can only see their own assignments
    if (req.user.role === 'Faculty' && assignment.createdBy._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(assignment);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching assignment', error: error.message });
  }
});

// Create assignment (Faculty only)
router.post('/', authenticate, authorize('Faculty'), async (req, res) => {
  try {
    const { title, description, subjectId, dueDate } = req.body;

    if (!title || !subjectId) {
      return res.status(400).json({ message: 'Title and Subject ID are required' });
    }

    // Verify subject is assigned to faculty
    const subject = await Subject.findById(subjectId);
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    if (!subject.assignedFaculty.includes(req.user._id)) {
      return res.status(403).json({ message: 'You are not assigned to this subject' });
    }

    const assignment = new Assignment({
      title,
      description,
      subjectId,
      createdBy: req.user._id,
      dueDate: dueDate ? new Date(dueDate) : null
    });
    await assignment.save();

    const populated = await Assignment.findById(assignment._id)
      .populate('subjectId', 'subjectName code')
      .populate('createdBy', 'name email');

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: 'Error creating assignment', error: error.message });
  }
});

// Update assignment (Faculty only - their own)
router.put('/:id', authenticate, authorize('Faculty'), async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    if (assignment.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only edit your own assignments' });
    }

    const { title, description, dueDate } = req.body;
    if (title) assignment.title = title;
    if (description !== undefined) assignment.description = description;
    if (dueDate !== undefined) assignment.dueDate = dueDate ? new Date(dueDate) : null;

    await assignment.save();

    const populated = await Assignment.findById(assignment._id)
      .populate('subjectId', 'subjectName code')
      .populate('createdBy', 'name email');

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: 'Error updating assignment', error: error.message });
  }
});

// Delete assignment (Faculty only - their own)
router.delete('/:id', authenticate, authorize('Faculty'), async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    if (assignment.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own assignments' });
    }

    await Assignment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Assignment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting assignment', error: error.message });
  }
});

module.exports = router;

