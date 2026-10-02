const asyncHandler = require('express-async-handler');
const Student = require('../models/Student');
const generateToken = require('../utils/generateToken');

// @desc    Auth student & get token
// @route   POST /api/students/login
// @access  Public
const authStudent = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const student = await Student.findOne({ email });

  if (student && (await student.matchPassword(password))) {
    res.json({
      _id: student._id,
      name: student.name,
      email: student.email,
      courses: student.courses,
      token: generateToken(student._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Register a new student
// @route   POST /api/students/register
// @access  Public
const registerStudent = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const studentExists = await Student.findOne({ email });

  if (studentExists) {
    res.status(400);
    throw new Error('Student already exists');
  }

  const student = await Student.create({
    name,
    email,
    password,
  });

  if (student) {
    res.status(201).json({
      _id: student._id,
      name: student.name,
      email: student.email,
      courses: student.courses || [],
      token: generateToken(student._id),
    });
  } else {
    res.status(400);
    throw new Error('Invalid student data');
  }
});

// @desc    Get student profile
// @route   GET /api/students/profile
// @access  Private
const getStudentProfile = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.student._id);

  if (student) {
    res.json({
      _id: student._id,
      name: student.name,
      email: student.email,
      courses: student.courses,
    });
  } else {
    res.status(404);
    throw new Error('Student not found');
  }
});

// @desc    Get all students
// @route   GET /api/students
// @access  Private/Admin
const getAllStudents = asyncHandler(async (req, res) => {
  const students = await Student.find({}).select('-password').populate('courses', 'title');
  res.json(students);
});

// @desc    Delete a student
// @route   DELETE /api/students/:id
// @access  Private/Admin
const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (student) {
    await student.deleteOne();
    res.json({ message: 'Student removed' });
  } else {
    res.status(404);
    throw new Error('Student not found');
  }
});

module.exports = { authStudent, registerStudent, getStudentProfile, getAllStudents, deleteStudent };
