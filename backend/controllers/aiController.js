const Lesson = require('../models/Lesson');
const Enrollment = require('../models/Enrollment');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { isValidId } = require('../utils/validators');
const { indexLesson } = require('../services/ai/ingestion/indexer');
const { streamAnswer } = require('../services/ai/rag/answer');
const { draftQuiz } = require('../services/ai/agents/quizAgent');
const { getModelStatus, MODELS } = require('../services/ai/llm/runner');

// Only accept model IDs from our config. Anything else means Auto.
const pickModel = (value) => (MODELS.some((m) => m.id === value) ? value : undefined);

// Shared checks for both ask endpoints
const prepareAsk = async (req) => {
  if (!isValidId(req.params.courseId)) throw new AppError('Invalid course ID', 400);

  const question = String(req.body.question || '').trim();
  if (!question) throw new AppError('Please enter a question', 400);
  if (question.length > 500) throw new AppError('Question must be 500 characters or fewer', 400);

  const enrolled = await Enrollment.findOne({ student: req.user._id, course: req.params.courseId });
  if (!enrolled) throw new AppError('You must be enrolled to use the course assistant', 403);

  return { question, preferredModelId: pickModel(req.body.model) };
};

// GET /api/ai/models (any logged-in user)
const listModels = asyncHandler(async (req, res) => {
  res.json({ success: true, data: getModelStatus() });
});

// POST /api/ai/courses/:courseId/ask (students): full answer in one response
const askCourse = asyncHandler(async (req, res) => {
  const { question, preferredModelId } = await prepareAsk(req);
  const { answer, sources, ...meta } = await streamAnswer(req.params.courseId, question, { preferredModelId });
  res.json({ success: true, data: { answer, sources, ...meta } });
});

// POST /api/ai/courses/:courseId/ask/stream (students): Server-Sent Events
const askCourseStream = asyncHandler(async (req, res) => {
  const { question, preferredModelId } = await prepareAsk(req);

  res.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
  res.flushHeaders();

  const send = (event, data) => res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);

  try {
    const { answer, sources, ...meta } = await streamAnswer(req.params.courseId, question, {
      preferredModelId,
      onSources: (s) => send('sources', s),
      onToken: (t) => send('token', { t }),
    });
    send('meta', meta);
  } catch (err) {
    send('error', { message: err.message });
  } finally {
    res.end();
  }
});

// POST /api/ai/lessons/:lessonId/index (admin)
const indexOneLesson = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.lessonId)) throw new AppError('Invalid lesson ID', 400);
  const lesson = await Lesson.findById(req.params.lessonId);
  if (!lesson) throw new AppError('Lesson not found', 404);

  const stats = await indexLesson(lesson);
  res.json({ success: true, data: [{ lesson: lesson.title, ...stats }] });
});

// POST /api/ai/courses/:courseId/index (admin)
const indexAllLessons = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.courseId)) throw new AppError('Invalid course ID', 400);
  const lessons = await Lesson.find({ course: req.params.courseId }).sort({ order: 1 });

  const data = [];
  for (const lesson of lessons) {
    data.push({ lesson: lesson.title, ...(await indexLesson(lesson)) });
  }
  res.json({ success: true, data });
});

// POST /api/ai/lessons/:lessonId/quiz-draft (admin): drafts only, nothing is saved
const generateQuizDraft = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.lessonId)) throw new AppError('Invalid lesson ID', 400);
  const lesson = await Lesson.findById(req.params.lessonId);
  if (!lesson) throw new AppError('Lesson not found', 404);

  const count = Math.min(Math.max(Number(req.body.count) || 5, 1), 10);
  const draft = await draftQuiz(lesson, count, { preferredModelId: pickModel(req.body.model) });
  res.json({ success: true, data: draft });
});

module.exports = {
  listModels,
  askCourse,
  askCourseStream,
  indexOneLesson,
  indexAllLessons,
  generateQuizDraft,
};