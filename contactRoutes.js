const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { submitContact } = require('../controllers/contactController');

const uploadDir = path.join(__dirname, '../../uploads/contacts');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => {
    const ext = path.extname(file.originalname).slice(0, 12) || '';
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2, 10)}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }
});

const router = express.Router();

router.post('/', (req, res, next) => {
  upload.single('attachment')(req, res, (err) => {
    if (!err) return next();
    if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'File too large. Maximum size is 5 MB.' });
    }
    return res.status(400).json({ message: err.message || 'Upload failed.' });
  });
}, submitContact);

module.exports = router;
