// const Lesson = require('../models/Lesson');

// // mode 'public': lesson names and topic titles only (no descriptions, no PDFs)
// // mode 'full': everything, including PDFs
// const buildLessons = async (courseId, mode = 'full') => {
//   const fields =
//     mode === 'public'
//       ? '_id title order topics.title'
//       : '_id title order topics pdfUrl pdfName';

//   const lessons = await Lesson.find({ course: courseId })
//     .select(fields)
//     .sort({ order: 1 })
//     .lean();

//   // .lean() skips schema defaults, so older lessons may have no topics array
//   return lessons.map((l) => ({ ...l, topics: l.topics || [] }));
// };

// module.exports = buildLessons;

const Lesson = require('../models/Lesson');

// mode 'public': lesson names and topic titles only (no descriptions, no PDFs)
// mode 'full': everything, including PDFs
const buildLessons = async (courseId, mode = 'full') => {
  const fields =
    mode === 'public'
      ? '_id title order topics._id topics.title'
      : '_id title order topics pdfUrl pdfName';

  const lessons = await Lesson.find({ course: courseId })
    .select(fields)
    .sort({ order: 1 })
    .lean();

  // .lean() skips schema defaults, so older lessons may have no topics array
  return lessons.map((l) => ({ ...l, topics: l.topics || [] }));
};

module.exports = buildLessons;