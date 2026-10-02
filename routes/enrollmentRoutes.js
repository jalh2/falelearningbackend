const express = require('express');
const router = express.Router();
const {
  enrollStudent,
  getEnrollmentsByCourse,
  getMyEnrollments,
  unenrollStudent,
} = require('../controllers/enrollmentController');
const { protect, admin, protectStudent } = require('../middleware/authMiddleware');

router.route('/').post(protect, admin, enrollStudent);
router.route('/mine').get(protectStudent, getMyEnrollments);
router.route('/:courseId/:studentId').delete(protect, admin, unenrollStudent);
router.route('/course/:courseId').get(getEnrollmentsByCourse);

module.exports = router;
