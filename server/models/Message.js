const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  from:       { type: String, default: 'Admin' },
  to:         { type: String, enum: ['all', 'students', 'recruiters', 'individual'], required: true },
  recipientId:{ type: mongoose.Schema.Types.ObjectId, default: null },
  recipientModel: { type: String, enum: ['Student', 'Recruiter', null], default: null },
  subject:    { type: String, required: true, trim: true },
  body:       { type: String, required: true, trim: true },
  isRead:     { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Message', messageSchema);