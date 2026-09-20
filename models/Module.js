const mongoose = require('mongoose');

const ModuleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  order: {
    type: Number,
    default: 0,
  },
  estimatedTime: {
    type: Number, // estimated time to complete, in minutes
    default: 0,
  },
  hasInPersonComponent: {
    type: Boolean,
    default: false,
  },
  materials: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Material',
  }],
  quizzes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz',
  }],
}, { timestamps: true });

const Module = mongoose.model('Module', ModuleSchema);

module.exports = Module;
