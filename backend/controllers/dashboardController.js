const User = require('../models/User');
const Course = require('../models/Course');
const Test = require('../models/Test');
const Attempt = require('../models/Attempt');
const Enrollment = require('../models/Enrollment');
const Lesson = require('../models/Lesson');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/dashboard/admin
const getAdminDashboard = asyncHandler(async (req, res) => {
  const [students, courses, tests, attempts, recentEnrollments, recentSubmissions] =
    await Promise.all([
      User.countDocuments({ role: 'student' }),
      Course.countDocuments(),
      Test.countDocuments(),
      Attempt.countDocuments(),
      Enrollment.find()
        .sort({ enrolledAt: -1 })
        .limit(5)
        .populate('student', 'name email')
        .populate('course', 'title'),
      Attempt.find()
        .sort({ submittedAt: -1 })
        .limit(5)
        .populate('student', 'name')
        .populate('test', 'title'),
    ]);

  res.json({
    success: true,
    data: {
      stats: { students, courses, tests, attempts },
      recentEnrollments,
      recentSubmissions,
    },
  });
});

// GET /api/dashboard/student
const getStudentDashboard = asyncHandler(async (req, res) => {
  const enrollments = (
    await Enrollment.find({ student: req.user._id })
      .populate('course', 'title slug description thumbnail duration price status')
      .sort({ enrolledAt: -1 })
  ).filter((e) => e.course); // skip enrollments whose course was deleted

  const progress = await Promise.all(
    enrollments.map(async (e) => {
      const totalLessons = await Lesson.countDocuments({ course: e.course._id });
      const completedLessons = e.completedLessons.length;
      return {
        enrolledAt: e.enrolledAt,
        course: e.course,
        totalLessons,
        completedLessons,
        progressPercent: totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100),
      };
    })
  );

  const attempts = await Attempt.find({ student: req.user._id });
  const averageScore =
    attempts.length === 0
      ? 0
      : Math.round(attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length);

  res.json({
    success: true,
    data: {
      enrolledCourses: enrollments.length,
      testsTaken: attempts.length,
      averageScore,
      progress,
    },
  });
});

module.exports = { getAdminDashboard, getStudentDashboard };