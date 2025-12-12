const mongoose = require('mongoose');

const ClassSchema = new mongoose.Schema({
  user_id: { type: String, required: true },
  courseName: { type: String, required: true },
  credits: { type: Number, required: true },
  letterGrade: { type: String, required: true },
  year: { type: Number, required: true },
  semester: { type: String, required: true }
});

module.exports = mongoose.model('Class', ClassSchema);
