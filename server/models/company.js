const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  industry:    { type: String },
  website:     { type: String },
  location:    { type: String },
  package:     { type: String },
  about:       { type: String },
  isActive:    { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema);