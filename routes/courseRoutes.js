const express = require('express');
const router = express.Router();
const {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  getHomepageCourses,
} = require('../controllers/courseController');
const { getCommentsByCourse, createComment } = require('../controllers/commentController');
const { protect, admin, protectAny } = require('../middleware/authMiddleware');

router.route('/').post(protect, admin, createCourse).get(getCourses);
router.route('/homepage').get(getHomepageCourses);
router.route('/:courseId/comments').get(getCommentsByCourse).post(protectAny, createComment);
router
  .route('/:id')
  .get(getCourseById)
  .put(protect, admin, updateCourse)
  .delete(protect, admin, deleteCourse);

module.exports = router;
