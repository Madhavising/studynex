const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const RefreshToken = require('../models/RefreshToken');

const ACCESS_TOKEN_TTL = '15m';
const REFRESH_TTL_DAYS = 7;
const REFRESH_COOKIE = 'refreshToken';

// Short-lived token sent in the Authorization header
const signAccessToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: ACCESS_TOKEN_TTL,
  });

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

// Cookie is only sent to /api/auth routes, and JavaScript cannot read it
// const cookieOptions = () => ({
//   httpOnly: true,
//   secure: process.env.NODE_ENV === 'production',
//   sameSite: 'lax',
//   path: '/api/auth',
//   maxAge: REFRESH_TTL_DAYS * 24 * 60 * 60 * 1000,
// });

const isProd = process.env.NODE_ENV === 'production';

const cookieOptions = () => ({
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? 'none' : 'lax', // 'none' lets the cookie cross from Netlify to Render
  path: '/api/auth',
  maxAge: REFRESH_TTL_DAYS * 24 * 60 * 60 * 1000,
});

// Creates a new refresh token, stores its hash, sets the cookie, and returns an access token
const startSession = async (user, req, res) => {
  const refreshToken = crypto.randomBytes(48).toString('hex');

  await RefreshToken.create({
    user: user._id,
    tokenHash: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + REFRESH_TTL_DAYS * 24 * 60 * 60 * 1000),
    userAgent: req.get('user-agent') || '',
  });

  res.cookie(REFRESH_COOKIE, refreshToken, cookieOptions());
  return signAccessToken(user);
};

module.exports = {
  signAccessToken,
  startSession,
  hashToken,
  cookieOptions,
  REFRESH_COOKIE,
};