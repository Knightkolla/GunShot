const mongoose = require('mongoose');

// SCHEMA with VALIDATION rules
const studentSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'],
          trim: true },
  usn: { type: String, required: [true, 'USN is required'],
          unique: true, uppercase: true },
  cgpa: { type: Number, min: [0, 'CGPA cannot be negative'],
          max: [10, 'CGPA cannot exceed 10'] }
}, { timestamps: true });   // adds createdAt & updatedAt

module.exports = mongoose.model('Student', studentSchema);
