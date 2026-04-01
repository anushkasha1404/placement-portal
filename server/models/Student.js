const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    fname:      { type: String, required: true },
    lname:      { type: String, required: true },
    email:      { type: String, required: true, unique: true, lowercase: true },
    password:   { type: String, required: true },
    dob:        { type: String },
    gender:     { type: String },
    phone:      { type: String },
    city:       { type: String },
    state:      { type: String },
    address:    { type: String },
    roll:       { type: String },
    dept:       { type: String },
    course:     { type: String },
    year:       { type: String },
    cgpa:       { type: String },
    technical:  { type: String },
    softskills: { type: String },
    resume:     { type: String, default: '' },
    status:     { type: String, enum: ['pending', 'approved', 'dismissed'], default: 'pending' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);