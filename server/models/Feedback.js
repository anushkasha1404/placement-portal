const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true },
  email:   { type: String, trim: true },
  role:    { type: String, enum: ['student', 'recruiter', 'other'], default: 'student' },
  message: { type: String, required: true, trim: true },
  rating:  { type: Number, min: 1, max: 5, default: 5 },
  approved:{ type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Feedback', feedbackSchema);