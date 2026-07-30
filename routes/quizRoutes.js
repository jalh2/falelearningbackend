const express = require('express');
const router = express.Router();
const { createQuiz, getQuizzesByCourse, getQuizById, deleteQuiz } = require('../controllers/quizController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').post(protect, admin, createQuiz);
router.route('/course/:courseId').get(getQuizzesByCourse);
router.route('/:id').get(getQuizById).delete(protect, admin, deleteQuiz);

module.exports = router;
