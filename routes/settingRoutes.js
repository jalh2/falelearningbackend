const express = require('express');
const router = express.Router();
const { getSettings, updateHeroBackground } = require('../controllers/settingController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getSettings);
router.route('/hero-background').put(protect, admin, updateHeroBackground);

module.exports = router;
