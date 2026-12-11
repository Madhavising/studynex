const Lesson = require('../models/Lesson');
const Enrollment = require('../models/Enrollment');

// How far a student has got through a course's lessons.
// allCompleted is what unlocks the course tests.
const courseProgress = async (studentId, courseId) => {
  const lessonIds = await Lesson.find({ course: courseId }).distinct('_id');
  const enrollment = await Enrollment.findOne({ student: studentId, course: courseId })
    .select('completedLessons');

  const valid = new Set(lessonIds.map(String));
  const completed = (enrollment?.completedLessons || [])
    .map(String)
    .filter((id) => valid.has(id)).length;
  const total = valid.size;

  return { total, completed, allCompleted: completed >= total };
};

module.exports = { courseProgress };