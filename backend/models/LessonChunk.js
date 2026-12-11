const mongoose = require('mongoose');

const chunkSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true, index: true },
    lessonTitle: { type: String, default: '' },
    source: { type: String, enum: ['pdf', 'topic'], required: true },
    section: { type: String, default: '' },
    text: { type: String, required: true },
    tokenCount: { type: Number, default: 0 },
    position: { type: Number, default: 0 },
    hash: { type: String, index: true },       // sha256 of the exact text embedded
    embedModel: { type: String, index: true }, // vectors from different models are not comparable
    embedding: { type: [Number], required: true, select: false },
  },
  { timestamps: true }
);

chunkSchema.index({ course: 1, embedModel: 1 });

module.exports = mongoose.model('LessonChunk', chunkSchema);