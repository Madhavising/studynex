const express = require('express');
const {
  getAdminLessons,
  createLesson,
  updateLesson,
  deleteLesson,
  reorderLessons,
  markLessonComplete,
  markLessonIncomplete,
} = require('../controllers/lessonController');
const { uploadLessonPdf } = require('../middleware/upload');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Student actions (before the admin guard)
router.post('/:id/complete', protect, authorize('student'), markLessonComplete);
router.delete('/:id/complete', protect, authorize('student'), markLessonIncomplete);

// Admin actions
router.use(protect, authorize('admin'));

router.get('/course/:courseId', getAdminLessons);
router.post('/course/:courseId', uploadLessonPdf, createLesson);
router.put('/course/:courseId/reorder', reorderLessons);
router.put('/:id', uploadLessonPdf, updateLesson);
router.delete('/:id', deleteLesson);

module.exports = router;