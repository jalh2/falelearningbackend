const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const { users, students } = require('./data');
const User = require('../models/User');
const Student = require('../models/Student');
const Course = require('../models/Course');
const Material = require('../models/Material');
const Quiz = require('../models/Quiz');
const Enrollment = require('../models/Enrollment');
const Tracking = require('../models/Tracking');
const connectDB = require('../config/db');

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Student.deleteMany();
    await Course.deleteMany();
    await Material.deleteMany();
    await Quiz.deleteMany();
    await Enrollment.deleteMany();
    await Tracking.deleteMany();

    const createdUsers = await User.create(users);
    const adminUser = createdUsers[0]._id;
    const teacherUser = createdUsers[1]._id;

    const createdStudents = await Student.create(students);
    const studentUser = createdStudents[0]._id;

    const sampleCourse = new Course({
      title: 'Sample Course',
      description: 'This is a sample course',
      teacher: teacherUser,
    });

    const createdCourse = await sampleCourse.save();

    await Enrollment.create({ student: studentUser, course: createdCourse._id });

    console.log('Data Imported!'.green.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await Student.deleteMany();
    await Course.deleteMany();
    await Material.deleteMany();
    await Quiz.deleteMany();
    await Enrollment.deleteMany();
    await Tracking.deleteMany();

    console.log('Data Destroyed!'.red.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
