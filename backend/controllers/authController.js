// const User = require('../models/User');
// const generateToken = require('../utils/generateToken');
// const AppError = require('../utils/AppError');
// const asyncHandler = require('../utils/asyncHandler');
// const { isValidEmail, requireFields } = require('../utils/validators');

// // POST /api/auth/register
// const register = asyncHandler(async (req, res) => {
//   requireFields(req.body, ['name', 'email', 'password']);

//   const { name, email, password } = req.body;

//   if (!isValidEmail(email)) throw new AppError('Invalid email format', 400);
//   if (password.length < 6) throw new AppError('Password must be at least 6 characters', 400);

//   // Role is always "student". Users cannot make themselves admins.
//   const user = await User.create({ name, email, password, role: 'student' });

//   res.status(201).json({
//     success: true,
//     token: generateToken(user),
//     user: { id: user._id, name: user.name, email: user.email, role: user.role },
//   });
// });

// // POST /api/auth/login
// const login = asyncHandler(async (req, res) => {
//   requireFields(req.body, ['email', 'password']);

//   const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+password');

//   // Same message for wrong email or wrong password (prevents guessing emails)
//   if (!user || !(await user.comparePassword(req.body.password))) {
//     throw new AppError('Invalid email or password', 401);
//   }

//   res.json({
//     success: true,
//     token: generateToken(user),
//     user: { id: user._id, name: user.name, email: user.email, role: user.role },
//   });
// });

// // GET /api/auth/me
// const getMe = asyncHandler(async (req, res) => {
//   res.json({ success: true, user: req.user });
// });

// module.exports = { register, login, getMe };

const User = require('../models/User');
const RefreshToken = require('../models/RefreshToken');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { isValidEmail, requireFields } = require('../utils/validators');
const { startSession, hashToken, cookieOptions, REFRESH_COOKIE } = require('../utils/tokens');

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });

// POST /api/auth/register
const register = asyncHandler(async (req, res) => {
  requireFields(req.body, ['name', 'email', 'password']);

  const { name, email, password } = req.body;

  if (!isValidEmail(email)) throw new AppError('Invalid email format', 400);
  if (password.length < 6) throw new AppError('Password must be at least 6 characters', 400);

  // Role is always "student". Users cannot make themselves admins.
  const user = await User.create({ name, email, password, role: 'student' });

  const accessToken = await startSession(user, req, res);
  res.status(201).json({ success: true, accessToken, user: publicUser(user) });
});

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  requireFields(req.body, ['email', 'password']);

  const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+password');

  // Same message for wrong email or wrong password (prevents guessing emails)
  if (!user || !(await user.comparePassword(req.body.password))) {
    throw new AppError('Invalid email or password', 401);
  }

  const accessToken = await startSession(user, req, res);
  res.json({ success: true, accessToken, user: publicUser(user) });
});

// POST /api/auth/refresh: swap the refresh cookie for a new access token
const refresh = asyncHandler(async (req, res) => {
  // const token = req.cookies?.[REFRESH_COOKIE];
  // if (!token) throw new AppError('No active session', 401);

  const token = req.cookies?.[REFRESH_COOKIE];
if (!token) return res.json({ success: true, accessToken: null, user: null }); // no session yet is normal

  const record = await RefreshToken.findOne({ tokenHash: hashToken(token) });
  if (!record) {
    res.clearCookie(REFRESH_COOKIE, { path: '/api/auth' });
    throw new AppError('Session not found, please log in again', 401);
  }

  // A token that was already rotated is being used again.
  // Assume it was stolen and log out every session for this user.
  if (record.revoked) {
    await RefreshToken.updateMany({ user: record.user }, { revoked: true });
    res.clearCookie(REFRESH_COOKIE, { path: '/api/auth' });
    throw new AppError('Session was revoked, please log in again', 401);
  }

  if (record.expiresAt < new Date()) {
    res.clearCookie(REFRESH_COOKIE, { path: '/api/auth' });
    throw new AppError('Session expired, please log in again', 401);
  }

  // Rotate: this refresh token works only once
  record.revoked = true;
  await record.save();

  const user = await User.findById(record.user);
  if (!user) throw new AppError('User no longer exists', 401);

  const accessToken = await startSession(user, req, res);
  res.json({ success: true, accessToken, user: publicUser(user) });
});

// POST /api/auth/logout
const logout = asyncHandler(async (req, res) => {
  const token = req.cookies?.[REFRESH_COOKIE];
  if (token) {
    await RefreshToken.updateOne({ tokenHash: hashToken(token) }, { revoked: true });
  }
  res.clearCookie(REFRESH_COOKIE, { path: '/api/auth' });
  res.json({ success: true, message: 'Logged out' });
});

// GET /api/auth/me
const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: publicUser(req.user) });
});

module.exports = { register, login, refresh, logout, getMe };