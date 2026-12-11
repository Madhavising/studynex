const express = require('express');
const {
  createCourse,
  getCourses,
  getPublicCourses,
  getCourseBySlug,
  getCourseById,
  updateCourse,
  deleteCourse,
  getCourseStudents,
  enrollInCourse,
  getMyEnrollments,
  getCourseLearning,
} = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public routes (no login needed)
router.get('/public', getPublicCourses);
router.get('/slug/:slug', getCourseBySlug);

// Every route below requires login
router.use(protect);

// Student: their own enrollments (before /:id)
router.get('/my/enrollments', authorize('student'), getMyEnrollments);

// Shared list and details
router.get('/', getCourses);
router.get('/:id', getCourseById);

// Admin only
router.post('/', authorize('admin'), createCourse);
router.put('/:id', authorize('admin'), updateCourse);
router.delete('/:id', authorize('admin'), deleteCourse);
router.get('/:id/students', authorize('admin'), getCourseStudents);


// Student only
router.post('/:id/enroll', authorize('student'), enrollInCourse);
router.get('/:id/learn', authorize('student'), getCourseLearning);

module.exports = router;