const mongoose = require('mongoose');

const topicSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true,  },
  description: { type: String, trim: true, default: '' },
});

const lessonSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    title: { type: String, required: true, trim: true,  },
    topics: { type: [topicSchema], default: [] },
    pdfUrl: { type: String, default: null }, // one PDF per lesson
    pdfName: { type: String, default: null },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

lessonSchema.index({ course: 1, order: 1 });

module.exports = mongoose.model('Lesson', lessonSchema);