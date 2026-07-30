const express = require('express');
const router = express.Router();
const { authUser, registerUser, getUserProfile, getAllUsers } = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/login', authUser);
router.route('/').post(protect, admin, registerUser).get(protect, admin, getAllUsers);
router.route('/me').get(protect, getUserProfile);
router.route('/profile').get(protect, getUserProfile);

module.exports = router;
