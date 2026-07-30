const asyncHandler = require('express-async-handler');
const Quiz = require('../models/Quiz');
const Course = require('../models/Course');

// @desc    Create a new quiz
// @route   POST /api/quizzes
// @access  Private/Admin
const createQuiz = asyncHandler(async (req, res) => {
  const { title, courseId, questions } = req.body;

  const quiz = new Quiz({
    title,
    course: courseId,
    questions,
  });

  const createdQuiz = await quiz.save();

  // Add quiz to course
  const course = await Course.findById(courseId);
  if (course) {
    course.quizzes.push(createdQuiz._id);
    await course.save();
  }

  res.status(201).json(createdQuiz);
});

// @desc    Get all quizzes for a course
// @route   GET /api/quizzes/course/:courseId
// @access  Public
const getQuizzesByCourse = asyncHandler(async (req, res) => {
  const quizzes = await Quiz.find({ course: req.params.courseId });
  res.json(quizzes);
});

// @desc    Get single quiz by ID
// @route   GET /api/quizzes/:id
// @access  Public
const getQuizById = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.id);
  if (quiz) {
    res.json(quiz);
  } else {
    res.status(404);
    throw new Error('Quiz not found');
  }
});

// @desc    Delete a quiz
// @route   DELETE /api/quizzes/:id
// @access  Private/Admin
const deleteQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.id);

  if (quiz) {
    // Remove quiz from course
    const course = await Course.findById(quiz.course);
    if (course) {
      course.quizzes.pull(quiz._id);
      await course.save();
    }

    await quiz.deleteOne();
    res.json({ message: 'Quiz removed' });
  } else {
    res.status(404);
    throw new Error('Quiz not found');
  }
});

module.exports = { createQuiz, getQuizzesByCourse, getQuizById, deleteQuiz };
