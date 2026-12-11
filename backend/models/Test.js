const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true, trim: true },
  options: {
    type: [String],
    validate: {
      validator: (arr) => arr.length >= 2,
      message: 'Each question needs at least 2 options',
    },
  },
  correctOptionIndex: {
    type: Number,
    required: true,
    select: false, // hidden from every normal query
    validate: {
      validator: function (value) {
        // "this" is the question being validated, so this.options is available
        return Array.isArray(this.options) && value >= 0 && value < this.options.length;
      },
      message: 'Correct answer must match one of the options',
    },
  },
});

const testSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    title: { type: String, required: true, trim: true, maxlength: 150 },
    description: { type: String, default: '' },
    durationMinutes: { type: Number, required: true, min: 1 },
    questions: {
      type: [questionSchema],
      validate: {
        validator: (arr) => arr.length >= 1,
        message: 'A test needs at least 1 question',
      },
    },
    isActive: { type: Boolean, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Test', testSchema);