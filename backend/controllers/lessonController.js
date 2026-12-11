const fs = require('fs');
const path = require('path');
const Lesson = require('../models/Lesson');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const buildLessons = require('../utils/curriculum');
const { isValidId, requireFields } = require('../utils/validators');

const BACKEND_ROOT = path.join(__dirname, '..');

const removePdf = (pdfUrl) => {
  if (pdfUrl) fs.unlink(path.join(BACKEND_ROOT, pdfUrl), () => {});
};

const discardUpload = (file) => {
  if (file) fs.unlink(file.path, () => {});
};

const pdfFields = (file) => ({
  pdfUrl: `/uploads/lessons/${file.filename}`,
  pdfName: file.originalname,
});

// Topics arrive as a JSON string (multipart) or an array.
// Returns undefined when not sent, so updates leave topics alone.
const parseTopics = (raw) => {
  if (raw === undefined) return undefined;

  let topics;
  try {
    topics = typeof raw === 'string' ? JSON.parse(raw) : raw;
  } catch {
    throw new AppError('Topics data is invalid', 400);
  }
  if (!Array.isArray(topics)) throw new AppError('Topics must be a list', 400);

  return topics.map((t, i) => {
    const title = String(t?.title || '').trim();
    if (!title) throw new AppError(`Topic ${i + 1} needs a title`, 400);
    return { title, description: String(t.description || '').trim() };
  });
};

// GET /api/lessons/course/:courseId (admin): full lessons incl. PDFs
const getAdminLessons = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.courseId)) throw new AppError('Invalid course ID', 400);

  const lessons = await buildLessons(req.params.courseId, 'full');
  res.json({ success: true, count: lessons.length, data: lessons });
});

// POST /api/lessons/course/:courseId (admin, multipart: title, topics, pdf)
const createLesson = asyncHandler(async (req, res) => {
  try {
    if (!isValidId(req.params.courseId)) throw new AppError('Invalid course ID', 400);
    requireFields(req.body, ['title']);

    const course = await Course.findById(req.params.courseId);
    if (!course) throw new AppError('Course not found', 404);

    const count = await Lesson.countDocuments({ course: course._id });

    const lesson = await Lesson.create({
      course: course._id,
      title: String(req.body.title).trim(),
      topics: parseTopics(req.body.topics) || [],
      order: count,
      ...(req.file ? pdfFields(req.file) : {}),
    });

    res.status(201).json({ success: true, data: lesson });
  } catch (err) {
    discardUpload(req.file);
    throw err;
  }
});

// PUT /api/lessons/:id (admin, multipart; PDF optional and replaces the old one)
const updateLesson = asyncHandler(async (req, res) => {
  try {
    if (!isValidId(req.params.id)) throw new AppError('Invalid lesson ID', 400);

    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) throw new AppError('Lesson not found', 404);

    if (req.body.title !== undefined) {
      const title = String(req.body.title).trim();
      if (!title) throw new AppError('Lesson title is required', 400);
      lesson.title = title;
    }

    const topics = parseTopics(req.body.topics);
    if (topics !== undefined) lesson.topics = topics;

    const oldPdf = lesson.pdfUrl;
    if (req.file) Object.assign(lesson, pdfFields(req.file));

    await lesson.save();

    if (req.file && oldPdf) removePdf(oldPdf); // only after a successful save

    res.json({ success: true, data: lesson });
  } catch (err) {
    discardUpload(req.file);
    throw err;
  }
});

// DELETE /api/lessons/:id (admin)
const deleteLesson = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid lesson ID', 400);

  const lesson = await Lesson.findByIdAndDelete(req.params.id);
  if (!lesson) throw new AppError('Lesson not found', 404);

  removePdf(lesson.pdfUrl);
  await Enrollment.updateMany({}, { $pull: { completedLessons: lesson._id } });

  res.json({ success: true, message: 'Lesson deleted' });
});

// PUT /api/lessons/course/:courseId/reorder (admin)
// Body: { "order": ["lessonId1", ...] } listing every lesson of the course exactly once
const reorderLessons = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.courseId)) throw new AppError('Invalid course ID', 400);

  const lessons = await Lesson.find({ course: req.params.courseId }).select('_id');
  const existingIds = lessons.map((l) => l._id.toString());
  const order = req.body.order;

  const valid =
    Array.isArray(order) &&
    order.length === existingIds.length &&
    new Set(order).size === existingIds.length &&
    order.every((id) => existingIds.includes(id));

  if (!valid) throw new AppError('Order must list every lesson of this course exactly once', 400);

  await Lesson.bulkWrite(
    order.map((id, index) => ({
      updateOne: { filter: { _id: id }, update: { $set: { order: index } } },
    }))
  );

  res.json({ success: true, message: 'Lessons reordered' });
});

// Student: mark a lesson complete or incomplete
const updateCompletion = async (req, res, done) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid lesson ID', 400);

  const lesson = await Lesson.findById(req.params.id).select('course');
  if (!lesson) throw new AppError('Lesson not found', 404);

  const enrollment = await Enrollment.findOne({ student: req.user._id, course: lesson.course });
  if (!enrollment) throw new AppError('You must be enrolled in this course', 403);

  await Enrollment.updateOne(
    { _id: enrollment._id },
    done
      ? { $addToSet: { completedLessons: lesson._id } }
      : { $pull: { completedLessons: lesson._id } }
  );

  const updated = await Enrollment.findById(enrollment._id);
  res.json({
    success: true,
    data: { completedLessonIds: updated.completedLessons.map(String) },
  });
};

const markLessonComplete = asyncHandler((req, res) => updateCompletion(req, res, true));
const markLessonIncomplete = asyncHandler((req, res) => updateCompletion(req, res, false));

module.exports = {
  getAdminLessons,
  createLesson,
  updateLesson,
  deleteLesson,
  reorderLessons,
  markLessonComplete,
  markLessonIncomplete,
};