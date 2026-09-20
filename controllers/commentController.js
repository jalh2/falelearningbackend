const asyncHandler = require('express-async-handler');
const Comment = require('../models/Comment');

// @desc    Get comments for a course
// @route   GET /api/courses/:courseId/comments
// @access  Public
const getCommentsByCourse = asyncHandler(async (req, res) => {
  const comments = await Comment.find({ course: req.params.courseId })
    .sort({ createdAt: 1 });
  res.json(comments);
});

// @desc    Create a comment on a course
// @route   POST /api/courses/:courseId/comments
// @access  Private (Teacher or Student)
const createComment = asyncHandler(async (req, res) => {
  const { text } = req.body;
  const accountType = req.accountType;
  const author = req.user || req.student;

  if (!author) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const comment = new Comment({
    course: req.params.courseId,
    authorName: author.name,
    authorType: accountType === 'staff' ? 'teacher' : 'student',
    authorId: author._id,
    text,
  });

  const createdComment = await comment.save();
  res.status(201).json(createdComment);
});

module.exports = { getCommentsByCourse, createComment };
