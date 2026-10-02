const asyncHandler = require('express-async-handler');
const Material = require('../models/Material');
const Course = require('../models/Course');
const { deleteFile } = require('../utils/b2Storage');

// @desc    Add new material
// @route   POST /api/materials
// @access  Private/Admin
const addMaterial = asyncHandler(async (req, res) => {
  const { title, courseId, type, content, fileName, fileType } = req.body;

  const material = new Material({
    title,
    course: courseId,
    type,
    content,
    fileName,
    fileType,
  });

  const createdMaterial = await material.save();

  // Add material to course
  const course = await Course.findById(courseId);
  if (course) {
    course.materials.push(createdMaterial._id);
    await course.save();
  }

  res.status(201).json(createdMaterial);
});

// @desc    Get all materials for a course
// @route   GET /api/materials/course/:courseId
// @access  Public
const getMaterialsByCourse = asyncHandler(async (req, res) => {
  const materials = await Material.find({ course: req.params.courseId });
  res.json(materials);
});

// @desc    Get single material by ID
// @route   GET /api/materials/:id
// @access  Public
const getMaterialById = asyncHandler(async (req, res) => {
  const material = await Material.findById(req.params.id);
  if (material) {
    res.json(material);
  } else {
    res.status(404);
    throw new Error('Material not found');
  }
});

// @desc    Delete a material
// @route   DELETE /api/materials/:id
// @access  Private/Admin
const deleteMaterial = asyncHandler(async (req, res) => {
  const material = await Material.findById(req.params.id);

  if (material) {
    // Remove material from course
    const course = await Course.findById(material.course);
    if (course) {
      course.materials.pull(material._id);
      await course.save();
    }

    await deleteFile(material.content);
    await material.deleteOne();
    res.json({ message: 'Material removed' });
  } else {
    res.status(404);
    throw new Error('Material not found');
  }
});

module.exports = { addMaterial, getMaterialsByCourse, getMaterialById, deleteMaterial };
