const express = require('express');
const Attendance = require('../models/Attendance');
const Subject = require('../models/Subject');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Get attendance for a student (Student can see their own, Faculty/Admin can see all)
router.get('/student/:studentId', authenticate, async (req, res) => {
  try {
    const { studentId } = req.params;
    const { subjectId } = req.query;

    // Students can only see their own attendance
    if (req.user.role === 'Student' && req.user._id.toString() !== studentId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const filter = { studentId };
    if (subjectId) filter.subjectId = subjectId;

    const attendance = await Attendance.find(filter)
      .populate('subjectId', 'subjectName code')
      .sort({ date: -1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching attendance', error: error.message });
  }
});

// Get attendance statistics for a student
router.get('/student/:studentId/stats', authenticate, async (req, res) => {
  try {
    const { studentId } = req.params;
    const { subjectId } = req.query;

    // Students can only see their own attendance
    if (req.user.role === 'Student' && req.user._id.toString() !== studentId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const filter = { studentId };
    if (subjectId) {
      filter.subjectId = subjectId;
    }

    const attendance = await Attendance.find(filter).populate('subjectId', 'subjectName code');
    
    // Calculate percentage by subject
    const statsBySubject = {};
    
    attendance.forEach(record => {
      const subjId = record.subjectId._id.toString();
      if (!statsBySubject[subjId]) {
        statsBySubject[subjId] = {
          subjectId: record.subjectId._id,
          subjectName: record.subjectId.subjectName,
          subjectCode: record.subjectId.code,
          total: 0,
          present: 0,
          percentage: 0
        };
      }
      statsBySubject[subjId].total++;
      if (record.status === 'Present') {
        statsBySubject[subjId].present++;
      }
    });

    // Calculate percentages
    Object.keys(statsBySubject).forEach(key => {
      const stat = statsBySubject[key];
      stat.percentage = stat.total > 0 ? (stat.present / stat.total * 100).toFixed(2) : 0;
    });

    res.json(Object.values(statsBySubject));
  } catch (error) {
    res.status(500).json({ message: 'Error fetching attendance stats', error: error.message });
  }
});

// Mark attendance (Faculty only)
router.post('/', authenticate, authorize('Faculty'), async (req, res) => {
  try {
    const { studentId, subjectId, date, status } = req.body;

    if (!studentId || !subjectId || !status) {
      return res.status(400).json({ message: 'Student ID, Subject ID, and status are required' });
    }

    if (!['Present', 'Absent'].includes(status)) {
      return res.status(400).json({ message: 'Status must be Present or Absent' });
    }

    // Verify subject is assigned to faculty
    const subject = await Subject.findById(subjectId);
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    if (!subject.assignedFaculty.includes(req.user._id)) {
      return res.status(403).json({ message: 'You are not assigned to this subject' });
    }

    const attendanceDate = date ? new Date(date) : new Date();
    attendanceDate.setHours(0, 0, 0, 0);

    // Check if attendance already exists for this date
    const existing = await Attendance.findOne({
      studentId,
      subjectId,
      date: attendanceDate
    });

    if (existing) {
      // Update existing attendance
      existing.status = status;
      await existing.save();
      return res.json(existing);
    }

    const attendance = new Attendance({
      studentId,
      subjectId,
      date: attendanceDate,
      status
    });
    await attendance.save();

    const populated = await Attendance.findById(attendance._id)
      .populate('studentId', 'name email')
      .populate('subjectId', 'subjectName code');

    res.status(201).json(populated);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Attendance already marked for this date' });
    }
    res.status(500).json({ message: 'Error marking attendance', error: error.message });
  }
});

// Mark attendance for multiple students (Faculty only)
router.post('/bulk', authenticate, authorize('Faculty'), async (req, res) => {
  try {
    const { subjectId, date, attendanceList } = req.body;

    if (!subjectId || !date || !Array.isArray(attendanceList)) {
      return res.status(400).json({ message: 'Subject ID, date, and attendance list are required' });
    }

    // Verify subject is assigned to faculty
    const subject = await Subject.findById(subjectId);
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    if (!subject.assignedFaculty.includes(req.user._id)) {
      return res.status(403).json({ message: 'You are not assigned to this subject' });
    }

    const attendanceDate = new Date(date);
    attendanceDate.setHours(0, 0, 0, 0);

    const results = [];

    for (const item of attendanceList) {
      const { studentId, status } = item;

      if (!['Present', 'Absent'].includes(status)) continue;

      try {
        // Try to update existing or create new
        const attendance = await Attendance.findOneAndUpdate(
          {
            studentId,
            subjectId,
            date: attendanceDate
          },
          {
            studentId,
            subjectId,
            date: attendanceDate,
            status
          },
          {
            upsert: true,
            new: true,
            setDefaultsOnInsert: true
          }
        );

        results.push(attendance);
      } catch (error) {
        console.error(`Error marking attendance for student ${studentId}:`, error);
      }
    }

    res.status(201).json({ message: 'Attendance marked successfully', count: results.length, results });
  } catch (error) {
    res.status(500).json({ message: 'Error marking bulk attendance', error: error.message });
  }
});

module.exports = router;

