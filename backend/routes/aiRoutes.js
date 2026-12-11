const express = require('express');
const {
  listModels,
  askCourse,
  askCourseStream,
  indexOneLesson,
  indexAllLessons,
  generateQuizDraft,
} = require('../controllers/aiController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Any logged-in user
router.get('/models', protect, listModels);

// Students (must be declared BEFORE the admin guard below)
router.post('/courses/:courseId/ask', protect, authorize('student'), askCourse);
router.post('/courses/:courseId/ask/stream', protect, authorize('student'), askCourseStream);

// Admin only: everything below this line
router.use(protect, authorize('admin'));
router.post('/lessons/:lessonId/index', indexOneLesson);
router.post('/courses/:courseId/index', indexAllLessons);
router.post('/lessons/:lessonId/quiz-draft', generateQuizDraft);

module.exports = router;