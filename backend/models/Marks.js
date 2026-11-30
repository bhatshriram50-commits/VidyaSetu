const mongoose = require('mongoose');

const marksSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
    required: true
  },
  marks: {
    type: Number,
    required: true,
    min: 0
  },
  maxMarks: {
    type: Number,
    required: true,
    min: 1
  },
  assessmentType: {
    type: String,
    default: 'IA'
  }
}, {
  timestamps: true
});

// Compound index to prevent duplicate marks entries for same assessment
marksSchema.index({ studentId: 1, subjectId: 1, assessmentType: 1 }, { unique: true });

module.exports = mongoose.model('Marks', marksSchema);

