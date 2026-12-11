const Test = require('../models/Test');
const Enrollment = require('../models/Enrollment');
const Attempt = require('../models/Attempt');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { isValidId, requireFields } = require('../utils/validators');
const { courseProgress } = require('../utils/progress');
// ---------- ADMIN ----------

// POST /api/tests (admin)
const createTest = asyncHandler(async (req, res) => {
  requireFields(req.body, ['course', 'title', 'durationMinutes', 'questions']);

  const test = await Test.create({
    ...req.body,
    createdBy: req.user._id,
  });

  res.status(201).json({ success: true, data: test });
});

// GET /api/tests (admin): all tests, including correct answers
const getAllTests = asyncHandler(async (req, res) => {
  const tests = await Test.find()
    .select('+questions.correctOptionIndex')
    .populate('course', 'title')
    .sort({ createdAt: -1 });

  res.json({ success: true, count: tests.length, data: tests });
});

// PUT /api/tests/:id (admin)
const updateTest = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid test ID', 400);

  const test = await Test.findById(req.params.id);
  if (!test) throw new AppError('Test not found', 404);

  // Apply changes, then run validation (so the correct answer check still works)
  const allowed = ['title', 'description', 'durationMinutes', 'questions', 'isActive'];
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) test[field] = req.body[field];
  });

  await test.save();
  res.json({ success: true, data: test });
});

// DELETE /api/tests/:id (admin)
const deleteTest = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid test ID', 400);

  const test = await Test.findByIdAndDelete(req.params.id);
  if (!test) throw new AppError('Test not found', 404);

  await Attempt.deleteMany({ test: test._id });
  res.json({ success: true, message: 'Test deleted' });
});

// ---------- STUDENT ----------

// GET /api/tests/available (student): tests from courses they are enrolled in
const getAvailableTests = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ student: req.user._id }).select('course');
  const courseIds = enrollments.map((e) => e.course);

  // .select() without correctOptionIndex, so answers stay hidden
  const tests = await Test.find({ course: { $in: courseIds }, isActive: true })
    .select('-questions.correctOptionIndex')
    .populate('course', 'title');

  // Mark which tests the student already finished
  const attempts = await Attempt.find({ student: req.user._id }).select('test');
  const doneIds = new Set(attempts.map((a) => a.test.toString()));

  const data = tests.map((t) => ({
    ...t.toObject(),
    alreadyAttempted: doneIds.has(t._id.toString()),
  }));

  res.json({ success: true, count: data.length, data });
});

// GET /api/tests/:id/attempt (student): open the test to take it
const getTestForAttempt = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid test ID', 400);

  const test = await Test.findById(req.params.id)
    .select('-questions.correctOptionIndex')
    .populate('course', 'title');

  if (!test || !test.isActive) throw new AppError('Test not found', 404);
  const progress = await courseProgress(req.user._id, test.course._id);
  if (!progress.allCompleted) {
    throw new AppError(
      `Complete all lessons before taking this test (${progress.completed}/${progress.total} done)`,
      403
    );
  }
  // Only enrolled students can attend
  const enrolled = await Enrollment.findOne({
    student: req.user._id,
    course: test.course._id,
  });
  if (!enrolled) throw new AppError('You must be enrolled in this course to attend the test', 403);

  // Block if already submitted
  const alreadyDone = await Attempt.findOne({ student: req.user._id, test: test._id });
  if (alreadyDone) throw new AppError('You have already submitted this test', 409);

  res.json({ success: true, data: test });
});

// POST /api/tests/:id/submit (student)
// Body: { "answers": [ { "questionId": "...", "selectedOptionIndex": 2 } ] }
const submitTest = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid test ID', 400);

  // Load the test WITH correct answers (backend only)
  const test = await Test.findById(req.params.id).select('+questions.correctOptionIndex');
  if (!test || !test.isActive) throw new AppError('Test not found', 404);

  const enrolled = await Enrollment.findOne({
    student: req.user._id,
    course: test.course,
  });
  
  if (!enrolled) throw new AppError('You must be enrolled in this course to submit', 403);
  const progress = await courseProgress(req.user._id, test.course);
  if (!progress.allCompleted) {
    throw new AppError(
      `Complete all lessons before submitting this test (${progress.completed}/${progress.total} done)`,
      403
    );
  }
  const alreadyDone = await Attempt.findOne({ student: req.user._id, test: test._id });
  if (alreadyDone) throw new AppError('You have already submitted this test', 409);

  const submitted = Array.isArray(req.body.answers) ? req.body.answers : [];

  // Score each question
  let score = 0;
  const answers = test.questions.map((question) => {
    const given = submitted.find((a) => a.questionId === question._id.toString());
    const selected = given ? Number(given.selectedOptionIndex) : null;
    const isCorrect = selected !== null && selected === question.correctOptionIndex;

    if (isCorrect) score++;

    return {
      questionId: question._id,
      selectedOptionIndex: selected ?? -1,
      isCorrect,
    };
  });

  const total = test.questions.length;
  const attempt = await Attempt.create({
    student: req.user._id,
    test: test._id,
    course: test.course,
    answers,
    score,
    totalQuestions: total,
    percentage: Math.round((score / total) * 100),
  });

  res.status(201).json({
    success: true,
    message: 'Test submitted',
    data: {
      attemptId: attempt._id,
      score: attempt.score,
      totalQuestions: attempt.totalQuestions,
      percentage: attempt.percentage,
    },
  });
});

// GET /api/tests/my/history (student)
const getMyHistory = asyncHandler(async (req, res) => {
  const attempts = await Attempt.find({ student: req.user._id })
    .populate('test', 'title')
    .populate('course', 'title')
    .sort({ submittedAt: -1 })
    .select('-answers');

  res.json({ success: true, count: attempts.length, data: attempts });
});

// GET /api/tests/my/history/:attemptId (student): review after submitting
const getAttemptReview = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.attemptId)) throw new AppError('Invalid attempt ID', 400);

  const attempt = await Attempt.findOne({
    _id: req.params.attemptId,
    student: req.user._id, // students can only review their own attempts
  });
  if (!attempt) throw new AppError('Attempt not found', 404);

  // Correct answers are released here, only after submission
  const test = await Test.findById(attempt.test)
    .select('+questions.correctOptionIndex')
    .populate('course', 'title');
  if (!test) throw new AppError('This test no longer exists', 404);

  const review = test.questions.map((q) => {
    const given = attempt.answers.find((a) => a.questionId.toString() === q._id.toString());
    return {
      questionId: q._id,
      questionText: q.questionText,
      options: q.options,
      selectedOptionIndex: given ? given.selectedOptionIndex : -1,
      correctOptionIndex: q.correctOptionIndex,
      isCorrect: given ? given.isCorrect : false,
    };
  });

  res.json({
    success: true,
    data: {
      testTitle: test.title,
      courseTitle: test.course?.title,
      score: attempt.score,
      totalQuestions: attempt.totalQuestions,
      percentage: attempt.percentage,
      submittedAt: attempt.submittedAt,
      questions: review,
    },
  });
});

module.exports = {
  createTest,
  getAllTests,
  updateTest,
  deleteTest,
  getAvailableTests,
  getTestForAttempt,
  submitTest,
  getMyHistory,
  getAttemptReview,
};