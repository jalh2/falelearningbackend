const asyncHandler = require('express-async-handler');
const Tracking = require('../models/Tracking');
const Course = require('../models/Course');

// @desc    Start tracking a material
// @route   POST /api/tracking
// @access  Private/Student
const startTracking = asyncHandler(async (req, res) => {
  const { materialId, courseId, action } = req.body;
  const material = req.body.material || materialId;
  const course = req.body.course || courseId;

  const tracking = new Tracking({
    student: req.student._id,
    material,
    course,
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

// @desc    Get progress summary for the logged-in student across enrolled courses
// @route   GET /api/tracking/progress
// @access  Private/Student
const getStudentProgress = asyncHandler(async (req, res) => {
  const studentId = req.student._id;
  const courses = await Course.find({ students: studentId });

  const progress = await Promise.all(courses.map(async (course) => {
    const totalMaterials = course.materials?.length || 0;
    const completedMaterials = await Tracking.countDocuments({
      student: studentId,
      course: course._id,
      completed: true,
    });

    return {
      courseId: course._id.toString(),
      courseTitle: course.title,
      totalMaterials,
      completedMaterials,
      percentage: totalMaterials > 0 ? Math.round((completedMaterials / totalMaterials) * 100) : 0,
    };
  }));

  res.json(progress);
});

module.exports = { startTracking, updateTracking, getTrackingByStudent, getAllTracking, getStudentProgress };
