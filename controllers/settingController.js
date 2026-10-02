const asyncHandler = require('express-async-handler');
const Setting = require('../models/Setting');
const { deleteFile } = require('../utils/b2Storage');

// @desc    Get site settings
// @route   GET /api/settings
// @access  Public
const getSettings = asyncHandler(async (req, res) => {
  const settings = await Setting.findOne().sort({ createdAt: -1 });
  res.json(settings || {});
});

// @desc    Update hero background image
// @route   PUT /api/settings/hero-background
// @access  Private/Admin
const updateHeroBackground = asyncHandler(async (req, res) => {
  const { heroBackground } = req.body;

  let settings = await Setting.findOne();
  if (settings) {
    if (heroBackground !== settings.heroBackground) {
      await deleteFile(settings.heroBackground);
    }
    settings.heroBackground = heroBackground;
    settings = await settings.save();
  } else {
    settings = await Setting.create({ heroBackground });
  }

  res.json(settings);
});

module.exports = { getSettings, updateHeroBackground };
