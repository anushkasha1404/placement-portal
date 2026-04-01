const mongoose = require('mongoose');

const recruiterSchema = new mongoose.Schema(
  {
    company:     { type: String, required: true },
    industry:    { type: String },
    website:     { type: String },
    location:    { type: String },
    about:       { type: String },
    hrName:      { type: String, required: true },
    designation: { type: String },
    email:       { type: String, required: true, unique: true, lowercase: true },
    password:    { type: String, required: true },
    phone:       { type: String },
    logo:        { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Recruiter', recruiterSchema);