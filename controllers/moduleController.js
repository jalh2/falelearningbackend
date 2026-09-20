const asyncHandler = require('express-async-handler');
const Module = require('../models/Module');
const Course = require('../models/Course');

// @desc    Create a new module for a course
// @route   POST /api/modules
// @access  Private/Admin
const createModule = asyncHandler(async (req, res) => {
  const { title, description, courseId, order, estimatedTime, hasInPersonComponent } = req.body;

  const module = new Module({
    title,
    description,
    course: courseId,
    order: order || 0,
    estimatedTime: estimatedTime || 0,
    hasInPersonComponent: !!hasInPersonComponent,
  });

  const createdModule = await module.save();

  const course = await Course.findById(courseId);
  if (course) {
    course.modules.push(createdModule._id);
    await course.save();
  }

  res.status(201).json(createdModule);
});

// @desc    Get all modules for a course
// @route   GET /api/modules/course/:courseId
// @access  Public
const getModulesByCourse = asyncHandler(async (req, res) => {
  const modules = await Module.find({ course: req.params.courseId }).sort({ order: 1, createdAt: 1 });
  res.json(modules);
});

// @desc    Get single module
// @route   GET /api/modules/:id
// @access  Public
const getModuleById = asyncHandler(async (req, res) => {
  const module = await Module.findById(req.params.id).populate('materials quizzes');

  if (module) {
    res.json(module);
  } else {
    res.status(404);
    throw new Error('Module not found');
  }
});

// @desc    Update a module
// @route   PUT /api/modules/:id
// @access  Private/Admin
const updateModule = asyncHandler(async (req, res) => {
  const { title, description, order, estimatedTime, hasInPersonComponent } = req.body;
  const module = await Module.findById(req.params.id);

  if (module) {
    module.title = title || module.title;
    module.description = description !== undefined ? description : module.description;
    module.order = order !== undefined ? order : module.order;
    module.estimatedTime = estimatedTime !== undefined ? estimatedTime : module.estimatedTime;
    module.hasInPersonComponent = hasInPersonComponent !== undefined ? hasInPersonComponent : module.hasInPersonComponent;

    const updatedModule = await module.save();
    res.json(updatedModule);
  } else {
    res.status(404);
    throw new Error('Module not found');
  }
});

// @desc    Delete a module
// @route   DELETE /api/modules/:id
// @access  Private/Admin
const deleteModule = asyncHandler(async (req, res) => {
  const module = await Module.findById(req.params.id);

  if (module) {
    const course = await Course.findById(module.course);
    if (course) {
      course.modules.pull(module._id);
      await course.save();
    }

    await module.deleteOne();
    res.json({ message: 'Module removed' });
  } else {
    res.status(404);
    throw new Error('Module not found');
  }
});

module.exports = {
  createModule,
  getModulesByCourse,
  getModuleById,
  updateModule,
  deleteModule,
};
