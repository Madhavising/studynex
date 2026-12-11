const express = require('express');
const {
  createTest,
  getAllTests,
  updateTest,
  deleteTest,
  getAvailableTests,
  getTestForAttempt,
  submitTest,
  getMyHistory,
  getAttemptReview,
} = require('../controllers/testController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

// Student fixed paths (before /:id)
router.get('/available', authorize('student'), getAvailableTests);
router.get('/my/history', authorize('student'), getMyHistory);
router.get('/my/history/:attemptId', authorize('student'), getAttemptReview);

// Admin
router.post('/', authorize('admin'), createTest);
router.get('/', authorize('admin'), getAllTests);
router.put('/:id', authorize('admin'), updateTest);
router.delete('/:id', authorize('admin'), deleteTest);

// Student
router.get('/:id/attempt', authorize('student'), getTestForAttempt);
router.post('/:id/submit', authorize('student'), submitTest);

module.exports = router;