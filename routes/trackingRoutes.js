const express = require('express');
const router = express.Router();
const {
  startTracking,
  updateTracking,
  getTrackingByStudent,
  getAllTracking,
} = require('../controllers/trackingController');
const { protect, admin, protectStudent } = require('../middleware/authMiddleware');

router.route('/').post(protectStudent, startTracking).get(protect, admin, getAllTracking);
router.route('/student/:studentId').get(protect, getTrackingByStudent);
router.route('/:id').put(protectStudent, updateTracking);

module.exports = router;
