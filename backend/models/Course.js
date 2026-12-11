const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 150 },
    slug: { type: String, unique: true, sparse: true, lowercase: true, trim: true },
    description: { type: String, default: '' },
    thumbnail: { type: String, default: '' },
    price: { type: Number, default: 0, min: 0 },
    duration: { type: String, default: '' },
    category: { type: String, trim: true, default: 'General' },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' }, // active = published
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', courseSchema);