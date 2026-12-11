const crypto = require('crypto');
const mongoose = require('mongoose');

const COLLECTION = 'ai_answer_cache';
const TTL_SECONDS = 24 * 60 * 60;
const coll = () => mongoose.connection.db.collection(COLLECTION);

const keyFor = (courseId, question) =>
  crypto
    .createHash('sha256')
    .update(`${courseId}|${question.trim().toLowerCase().replace(/\s+/g, ' ')}`)
    .digest('hex');

// Cache problems never break an answer
const getCached = async (courseId, question) => {
  try {
    return await coll().findOne({ _id: keyFor(courseId, question) });
  } catch {
    return null;
  }
};

const setCached = async (courseId, question, value) => {
  try {
    await coll().updateOne(
      { _id: keyFor(courseId, question) },
      { $set: { courseId: String(courseId), ...value, createdAt: new Date() } },
      { upsert: true }
    );
  } catch (err) {
    console.warn('[ai] cache write skipped:', err.message);
  }
};

const invalidateAnswers = async (courseId) => {
  try {
    await coll().deleteMany({ courseId: String(courseId) });
  } catch {}
};

const ensureTtlIndex = () => coll().createIndex({ createdAt: 1 }, { expireAfterSeconds: TTL_SECONDS });

module.exports = { getCached, setCached, invalidateAnswers, ensureTtlIndex };