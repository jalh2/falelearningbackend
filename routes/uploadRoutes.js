const express = require('express');
const router = express.Router();
const multer = require('multer');
const asyncHandler = require('express-async-handler');
const { uploadFile } = require('../utils/b2Storage');
const { protect, admin } = require('../middleware/authMiddleware');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 }, // 100 MB
});

// @desc    Upload a file to Backblaze B2
// @route   POST /api/upload
// @access  Private/Admin
router.post('/', protect, admin, upload.single('file'), asyncHandler(async (req, res) => {
  const file = req.file;
  if (!file) {
    res.status(400);
    throw new Error('No file uploaded');
  }

  const result = await uploadFile(file.buffer, file.originalname, file.mimetype);
  res.status(201).json(result);
}));

module.exports = router;
