const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const AppError = require('../utils/AppError');

const uploadDir = path.join(__dirname, '..', 'uploads', 'lessons');
fs.mkdirSync(uploadDir, { recursive: true });

const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}-${crypto.randomBytes(4).toString('hex')}-${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_SIZE },
  fileFilter: (req, file, cb) => {
    const isPdf =
      file.mimetype === 'application/pdf' && path.extname(file.originalname).toLowerCase() === '.pdf';
    if (!isPdf) return cb(new AppError('Only PDF files are allowed', 400));
    cb(null, true);
  },
}).single('pdf');

// Wraps multer so upload errors become normal 400 responses
const uploadLessonPdf = (req, res, next) => {
  upload(req, res, (err) => {
    if (!err) return next();
    if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
      return next(new AppError('PDF must be 10 MB or smaller', 400));
    }
    next(err instanceof AppError ? err : new AppError(err.message || 'Upload failed', 400));
  });
};

module.exports = { uploadLessonPdf };