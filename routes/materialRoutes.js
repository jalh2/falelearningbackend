const express = require('express');
const router = express.Router();
const { addMaterial, getMaterialsByCourse, getMaterialById, deleteMaterial } = require('../controllers/materialController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').post(protect, admin, addMaterial);
router.route('/course/:courseId').get(getMaterialsByCourse);
router.route('/:id').get(getMaterialById).delete(protect, admin, deleteMaterial);

module.exports = router;
