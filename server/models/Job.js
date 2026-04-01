const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Recruiter', required: true },
    company:     { type: String, required: true },
    role:        { type: String, required: true },
    package:     { type: String, required: true },
    branches:    { type: String, default: 'All Branches' },
    minCgpa:     { type: String, default: '0' },
    location:    { type: String },
    deadline:    { type: String },
    jobType:     { type: String, default: 'Full Time' },
    openings:    { type: String },
    skills:      { type: String },
    desc:        { type: String },
    process:     { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);