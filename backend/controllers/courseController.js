const fs = require('fs');
const path = require('path');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Lesson = require('../models/Lesson');
const Test = require('../models/Test');
const Attempt = require('../models/Attempt');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const buildLessons = require('../utils/curriculum');
const { isValidId, requireFields } = require('../utils/validators');

const DIFFICULTIES = ['beginner', 'intermediate', 'advanced'];
const STATUSES = ['active', 'inactive'];

const makeSlug = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// Whitelist the fields an admin may set
const parseCourseBody = (body) => {
  const data = {};

  ['title', 'description', 'thumbnail', 'duration', 'category'].forEach((field) => {
    if (body[field] !== undefined) data[field] = String(body[field]).trim();
  });
  if (data.category === '') data.category = 'General';

  if (body.difficulty !== undefined) {
    if (!DIFFICULTIES.includes(body.difficulty)) {
      throw new AppError(`Difficulty must be one of: ${DIFFICULTIES.join(', ')}`, 400);
    }
    data.difficulty = body.difficulty;
  }

  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) throw new AppError('Status must be active or inactive', 400);
    data.status = body.status;
  }

  if (body.price !== undefined) {
    const price = Number(body.price);
    if (Number.isNaN(price) || price < 0) throw new AppError('Price must be 0 or more', 400);
    data.price = price;
  }

  if (body.slug !== undefined) {
    const slug = makeSlug(body.slug);
    if (!slug) throw new AppError('Slug cannot be empty', 400);
    data.slug = slug;
  }

  return data;
};

// { courseId: lessonCount } for all courses in one query
const lessonCounts = async () => {
  const rows = await Lesson.aggregate([{ $group: { _id: '$course', count: { $sum: 1 } } }]);
  return Object.fromEntries(rows.map((r) => [r._id.toString(), r.count]));
};

// GET /api/courses (admin sees all with student counts; students see active only)
const getCourses = asyncHandler(async (req, res) => {
  if (req.user.role !== 'admin') {
    const courses = await Course.find({ status: 'active' }).sort({ createdAt: -1 });
    return res.json({ success: true, count: courses.length, data: courses });
  }

  const [courses, enrollCounts, lessonCountMap] = await Promise.all([
    Course.find().sort({ createdAt: -1 }),
    Enrollment.aggregate([{ $group: { _id: '$course', count: { $sum: 1 } } }]),
    lessonCounts(),
  ]);

  const enrollMap = Object.fromEntries(enrollCounts.map((r) => [r._id.toString(), r.count]));

  const data = courses.map((c) => ({
    ...c.toObject(),
    enrolledCount: enrollMap[c._id.toString()] || 0,
    lessonCount: lessonCountMap[c._id.toString()] || 0,
  }));

  res.json({ success: true, count: data.length, data });
});

// GET /api/courses/public (no login needed; active courses only)
const getPublicCourses = asyncHandler(async (req, res) => {
  const [courses, lessonCountMap] = await Promise.all([
    Course.find({ status: 'active' })
      .select('title slug description thumbnail price duration category difficulty')
      .sort({ createdAt: -1 }),
    lessonCounts(),
  ]);

  const data = courses.map((c) => ({
    ...c.toObject(),
    lessonCount: lessonCountMap[c._id.toString()] || 0,
  }));

  res.json({ success: true, count: data.length, data });
});

// GET /api/courses/slug/:slug (public): lesson names and topic titles only
const getCourseBySlug = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug, status: 'active' });
  if (!course) throw new AppError('Course not found', 404);

  const lessons = await buildLessons(course._id, 'public');

  res.json({
    success: true,
    data: { ...course.toObject(), lessons, lessonCount: lessons.length },
  });
});

// GET /api/courses/:id
const getCourseById = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid course ID', 400);

  const course = await Course.findById(req.params.id);
  if (!course) throw new AppError('Course not found', 404);

  res.json({ success: true, data: course });
});

// POST /api/courses (admin)
const createCourse = asyncHandler(async (req, res) => {
  requireFields(req.body, ['title', 'description']);

  const data = parseCourseBody(req.body);
  if (!data.slug) data.slug = makeSlug(data.title);
  if (!data.slug) throw new AppError('Could not create a slug from the title', 400);

  const course = await Course.create({ ...data, createdBy: req.user._id });
  res.status(201).json({ success: true, data: course });
});

// PUT /api/courses/:id (admin)
const updateCourse = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid course ID', 400);

  const data = parseCourseBody(req.body);
  const course = await Course.findByIdAndUpdate(req.params.id, data, {
    new: true,
    runValidators: true,
  });
  if (!course) throw new AppError('Course not found', 404);

  res.json({ success: true, data: course });
});

// DELETE /api/courses/:id (admin): removes the course and everything under it
const deleteCourse = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid course ID', 400);

  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) throw new AppError('Course not found', 404);

  const lessons = await Lesson.find({ course: course._id }).select('pdfUrl');
  lessons.forEach((l) => {
    if (l.pdfUrl) fs.unlink(path.join(__dirname, '..', l.pdfUrl), () => {});
  });

  await Promise.all([
    Enrollment.deleteMany({ course: course._id }),
    Lesson.deleteMany({ course: course._id }),
    Test.deleteMany({ course: course._id }),
    Attempt.deleteMany({ course: course._id }),
  ]);

  res.json({ success: true, message: 'Course deleted' });
});

// GET /api/courses/:id/students (admin)
const getCourseStudents = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid course ID', 400);

  const enrollments = await Enrollment.find({ course: req.params.id })
    .populate('student', 'name email')
    .sort({ enrolledAt: -1 });

  res.json({ success: true, count: enrollments.length, data: enrollments });
});

// POST /api/courses/:id/enroll (student)
const enrollInCourse = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid course ID', 400);

  const course = await Course.findOne({ _id: req.params.id, status: 'active' });
  if (!course) throw new AppError('Course not found or not available', 404);

  const existing = await Enrollment.findOne({ student: req.user._id, course: course._id });
  if (existing) throw new AppError('You are already enrolled in this course', 409);

  const enrollment = await Enrollment.create({ student: req.user._id, course: course._id });
  res.status(201).json({ success: true, data: enrollment });
});

// GET /api/courses/my/enrollments (student)
const getMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ student: req.user._id })
    .populate('course', 'title slug description thumbnail price duration status')
    .sort({ enrolledAt: -1 });

  res.json({ success: true, count: enrollments.length, data: enrollments });
});

// GET /api/courses/:id/learn (student, enrolled): lessons with topics, PDFs and progress
// GET /api/courses/:id/learn (student, enrolled): lessons, tests, progress
const getCourseLearning = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid course ID', 400);

  const enrollment = await Enrollment.findOne({ student: req.user._id, course: req.params.id });
  if (!enrollment) throw new AppError('You must be enrolled to open this course', 403);

  const course = await Course.findById(req.params.id);
  if (!course || course.status !== 'active') throw new AppError('This course is not available', 404);

  const lessons = await buildLessons(course._id, 'full');
  const validIds = new Set(lessons.map((l) => String(l._id)));
  const totalLessons = lessons.length;

  const completedLessonIds = enrollment.completedLessons
    .map(String)
    .filter((id) => validIds.has(id));

  // Course tests (admin-created)
  const tests = await Test.find({ course: course._id, isActive: true })
    .select('title description durationMinutes questions._id')
    .sort({ createdAt: 1 })
    .lean();

  const attempts = await Attempt.find({
    student: req.user._id,
    test: { $in: tests.map((t) => t._id) },
  }).select('test score totalQuestions percentage');
  const attemptByTest = new Map(attempts.map((a) => [String(a.test), a]));

  const testsOut = tests.map((t) => {
    const a = attemptByTest.get(String(t._id));
    return {
      _id: t._id,
      title: t.title,
      description: t.description,
      durationMinutes: t.durationMinutes,
      questionCount: t.questions.length,
      attempt: a
        ? { _id: a._id, score: a.score, totalQuestions: a.totalQuestions, percentage: a.percentage }
        : null,
    };
  });

  res.json({
    success: true,
    data: {
      course: {
        _id: course._id,
        title: course.title,
        slug: course.slug,
        description: course.description,
        thumbnail: course.thumbnail,
        duration: course.duration,
      },
      lessons,
      totalLessons,
      completedLessonIds,
      completedCount: completedLessonIds.length,
      progressPercent: totalLessons
        ? Math.round((completedLessonIds.length / totalLessons) * 100)
        : 0,
      testsUnlocked: completedLessonIds.length >= totalLessons,
      tests: testsOut,
    },
  });
});

module.exports = {
  getCourses,
  getPublicCourses,
  getCourseBySlug,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getCourseStudents,
  enrollInCourse,
  getMyEnrollments,
  getCourseLearning,
};

