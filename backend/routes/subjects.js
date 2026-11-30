const express = require('express');
const Subject = require('../models/Subject');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all subjects
router.get('/', authenticate, async (req, res) => {
  try {
    const subjects = await Subject.find().populate('assignedFaculty', 'name email');
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching subjects', error: error.message });
  }
});

// Get single subject
router.get('/:id', authenticate, async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id).populate('assignedFaculty', 'name email');
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }
    res.json(subject);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching subject', error: error.message });
  }
});

// Create subject (Admin only)
router.post('/', authenticate, authorize('Admin'), async (req, res) => {
  try {
    const { subjectName, code, assignedFaculty } = req.body;

    if (!subjectName || !code) {
      return res.status(400).json({ message: 'Subject name and code are required' });
    }

    const subject = new Subject({
      subjectName,
      code,
      assignedFaculty: assignedFaculty || []
    });
    await subject.save();

    const populatedSubject = await Subject.findById(subject._id).populate('assignedFaculty', 'name email');
    res.status(201).json(populatedSubject);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Subject with this code already exists' });
    }
    res.status(500).json({ message: 'Error creating subject', error: error.message });
  }
});

// Update subject (Admin only)
router.put('/:id', authenticate, authorize('Admin'), async (req, res) => {
  try {
    const { subjectName, code, assignedFaculty } = req.body;
    const updateData = {};

    if (subjectName) updateData.subjectName = subjectName;
    if (code) updateData.code = code;
    if (assignedFaculty !== undefined) updateData.assignedFaculty = assignedFaculty;

    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('assignedFaculty', 'name email');

    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    res.json(subject);
  } catch (error) {
    res.status(500).json({ message: 'Error updating subject', error: error.message });
  }
});

// Delete subject (Admin only)
router.delete('/:id', authenticate, authorize('Admin'), async (req, res) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }
    res.json({ message: 'Subject deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting subject', error: error.message });
  }
});

module.exports = router;

