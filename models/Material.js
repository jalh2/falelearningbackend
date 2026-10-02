const mongoose = require('mongoose');

const MaterialSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  type: {
    type: String,
    enum: ['video', 'audio', 'pdf', 'text', 'image', 'powerpoint'],
    required: true,
  },
  content: {
    type: String, // Can be text or Base64 for files
    required: true,
  },
  fileName: {
    type: String, 
  },
  fileType: {
    type: String,
  },
}, { timestamps: true });

const Material = mongoose.model('Material', MaterialSchema);

module.exports = Material;
