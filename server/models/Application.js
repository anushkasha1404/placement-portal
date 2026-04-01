const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    jobId:      { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    studentId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    status:     { type: String, enum: ['pending', 'approved', 'dismissed'], default: 'pending' },
  },
  { timestamps: true }
);

// One student can apply to one job only once
applicationSchema.index({ jobId: 1, studentId: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);