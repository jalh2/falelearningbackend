const express = require('express');
const router = express.Router();
const { authStudent, registerStudent, getStudentProfile, getAllStudents, deleteStudent } = require('../controllers/studentController');
const { protect, admin, protectStudent } = require('../middleware/authMiddleware');

router.post('/login', authStudent);
router.post('/register', registerStudent);
router.route('/').get(protect, admin, getAllStudents);
router.route('/profile').get(protectStudent, getStudentProfile);
router.route('/:id').delete(protect, admin, deleteStudent);

module.exports = router;
