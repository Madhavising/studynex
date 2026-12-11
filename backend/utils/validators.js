const mongoose = require('mongoose');
const AppError = require('./AppError');

const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const requireFields = (body, fields) => {
  const missing = fields.filter(
    (f) => body[f] === undefined || body[f] === null || body[f] === ''
  );
  if (missing.length) {
    throw new AppError(`Missing required fields: ${missing.join(', ')}`, 400);
  }
};

module.exports = { isValidEmail, isValidId, requireFields };