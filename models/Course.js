const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  materials: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Material',
  }],
  quizzes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz',
  }],
  students: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
  }],
  modules: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Module',
  }],
  thumbnail: {
    type: String, // Base64 encoded image
  },
  bannerImage: {
    type: String, // Base64 encoded image for course cards
  },
  displayOnHomepage: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

const Course = mongoose.model('Course', CourseSchema);

module.exports = Course;
