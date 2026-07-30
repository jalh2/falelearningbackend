const express = require('express');
const router = express.Router();
const {
  enrollStudent,
  getEnrollmentsByCourse,
} = require('../controllers/enrollmentController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').post(protect, admin, enrollStudent);
router.route('/course/:courseId').get(getEnrollmentsByCourse);

module.exports = router;
