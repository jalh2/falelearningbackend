const mongoose = require('mongoose');

const TrackingSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true,
  },
  material: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Material',
    required: true,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  action: {
    type: String,
    enum: ['view', 'listen', 'read', 'complete'],
    required: true,
  },
  duration: {
    type: Number, // in seconds
    default: 0,
  },
  completed: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

const Tracking = mongoose.model('Tracking', TrackingSchema);

module.exports = Tracking;
