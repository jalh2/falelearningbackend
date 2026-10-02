const asyncHandler = require('express-async-handler');
const Course = require('../models/Course');
const { deleteFile } = require('../utils/b2Storage');

// @desc    Create a new course
// @route   POST /api/courses
// @access  Private/Admin
const createCourse = asyncHandler(async (req, res) => {
  const { title, description, thumbnail, bannerImage, displayOnHomepage } = req.body;

  const course = new Course({
    title,
    description,
    teacher: req.user._id,
    thumbnail,
    bannerImage,
    displayOnHomepage,
  });

  const createdCourse = await course.save();
  res.status(201).json(createdCourse);
});

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
const getCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find({}).populate('teacher', 'name email');
  res.json(courses);
});

// @desc    Get courses for homepage
// @route   GET /api/courses/homepage
// @access  Public
const getHomepageCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find({ displayOnHomepage: true }).populate('teacher', 'name email');
  res.json(courses);
});

// @desc    Get single course
// @route   GET /api/courses/:id
// @access  Public
const getCourseById = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id).populate('materials quizzes students modules');

  if (course) {
    res.json(course);
  } else {
    res.status(404);
    throw new Error('Course not found');
  }
});

// @desc    Update a course
// @route   PUT /api/courses/:id
// @access  Private/Admin
const updateCourse = asyncHandler(async (req, res) => {
  const { title, description, thumbnail, bannerImage, displayOnHomepage } = req.body;
  const course = await Course.findById(req.params.id);

  if (course) {
    course.title = title || course.title;
    course.description = description || course.description;

    if (thumbnail !== undefined && thumbnail !== course.thumbnail) {
      await deleteFile(course.thumbnail);
      course.thumbnail = thumbnail;
    }
    if (bannerImage !== undefined && bannerImage !== course.bannerImage) {
      await deleteFile(course.bannerImage);
      course.bannerImage = bannerImage;
    }

    course.displayOnHomepage = displayOnHomepage !== undefined ? displayOnHomepage : course.displayOnHomepage;

    const updatedCourse = await course.save();
    res.json(updatedCourse);
  } else {
    res.status(404);
    throw new Error('Course not found');
  }
});

// @desc    Delete a course
// @route   DELETE /api/courses/:id
// @access  Private/Admin
const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (course) {
    await deleteFile(course.thumbnail);
    await deleteFile(course.bannerImage);
    await course.deleteOne();
    res.json({ message: 'Course removed' });
  } else {
    res.status(404);
    throw new Error('Course not found');
  }
});

module.exports = {
  createCourse,
  getCourses,
  getHomepageCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
};
