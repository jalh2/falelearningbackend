const asyncHandler = require('express-async-handler');
const Tracking = require('../models/Tracking');

// @desc    Start tracking a material
// @route   POST /api/tracking
// @access  Private/Student
const startTracking = asyncHandler(async (req, res) => {
  const { materialId, courseId, action } = req.body;

  const tracking = new Tracking({
    student: req.student._id,
    material: materialId,
    course: courseId,
    action,
  });

  const createdTracking = await tracking.save();
  res.status(201).json(createdTracking);
});

// @desc    Update tracking duration or completion
// @route   PUT /api/tracking/:id
// @access  Private/Student
const updateTracking = asyncHandler(async (req, res) => {
  const { duration, completed } = req.body;
  const tracking = await Tracking.findById(req.params.id);

  if (tracking) {
    tracking.duration = duration || tracking.duration;
    tracking.completed = completed !== undefined ? completed : tracking.completed;

    const updatedTracking = await tracking.save();
    res.json(updatedTracking);
  } else {
    res.status(404);
    throw new Error('Tracking record not found');
  }
});

// @desc    Get all tracking for a student
// @route   GET /api/tracking/student/:studentId
// @access  Private/Student
const getTrackingByStudent = asyncHandler(async (req, res) => {
  const tracking = await Tracking.find({ student: req.params.studentId }).populate('material course', 'title');
  res.json(tracking);
});

// @desc    Get all tracking records
// @route   GET /api/tracking
// @access  Private/Admin
const getAllTracking = asyncHandler(async (req, res) => {
  const tracking = await Tracking.find({})
    .populate('student', 'name email')
    .populate('material', 'title type')
    .populate('course', 'title');
  res.json(tracking);
});

module.exports = { startTracking, updateTracking, getTrackingByStudent, getAllTracking };
