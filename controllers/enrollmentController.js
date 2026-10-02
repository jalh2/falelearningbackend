const asyncHandler = require('express-async-handler');
const Enrollment = require('../models/Enrollment');
const Student = require('../models/Student');
const Course = require('../models/Course');

// @desc    Enroll a student in a course
// @route   POST /api/enrollments
// @access  Private/Admin
const enrollStudent = asyncHandler(async (req, res) => {
  const { studentId, courseId } = req.body;

  const enrollmentExists = await Enrollment.findOne({ student: studentId, course: courseId });

  if (enrollmentExists) {
    res.status(400);
    throw new Error('Student already enrolled in this course');
  }

  const enrollment = new Enrollment({
    student: studentId,
    course: courseId,
  });

  const createdEnrollment = await enrollment.save();

  // Add course to student's list and student to course's list
  await Student.findByIdAndUpdate(studentId, { $addToSet: { courses: courseId } });
  await Course.findByIdAndUpdate(courseId, { $addToSet: { students: studentId } });

  res.status(201).json(createdEnrollment);
});

// @desc    Get all enrollments for a course
// @route   GET /api/enrollments/course/:courseId
// @access  Public
const getEnrollmentsByCourse = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ course: req.params.courseId }).populate('student', 'name email');
  res.json(enrollments);
});

// @desc    Get courses the logged-in student is enrolled in
// @route   GET /api/enrollments/mine
// @access  Private/Student
const getMyEnrollments = asyncHandler(async (req, res) => {
  const courses = await Course.find({ students: req.student._id })
    .select('title description thumbnail bannerImage displayOnHomepage');
  res.json(courses);
});

// @desc    Unenroll a student from a course
// @route   DELETE /api/enrollments/:courseId/:studentId
// @access  Private/Admin
const unenrollStudent = asyncHandler(async (req, res) => {
  const { courseId, studentId } = req.params;

  const enrollment = await Enrollment.findOne({ student: studentId, course: courseId });
  if (!enrollment) {
    res.status(404);
    throw new Error('Enrollment not found');
  }

  await enrollment.deleteOne();

  // Remove the course from the student's list and the student from the course's list
  await Student.findByIdAndUpdate(studentId, { $pull: { courses: courseId } });
  await Course.findByIdAndUpdate(courseId, { $pull: { students: studentId } });

  res.json({ message: 'Student unenrolled from course' });
});

module.exports = { enrollStudent, getEnrollmentsByCourse, getMyEnrollments, unenrollStudent };
