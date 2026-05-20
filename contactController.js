const fs = require('fs');
const path = require('path');
const Contact = require('../models/Contact');

const ALLOWED_EXT = new Set(['.pdf', '.doc', '.docx', '.png', '.jpg', '.jpeg']);

exports.submitContact = async (req, res) => {
  try {
    const name = (req.body.name || '').trim();
    const email = (req.body.email || '').trim();
    const phone = (req.body.phone || '').trim() || null;
    const subject = (req.body.subject || '').trim();
    const service = (req.body.service || '').trim() || null;
    const message = (req.body.message || '').trim();

    if (!name || !email || !subject || !message) {
      if (req.file?.path && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: 'Name, email, subject, and message are required.' });
    }

    if (req.file) {
      const ext = path.extname(req.file.originalname).toLowerCase();
      if (!ALLOWED_EXT.has(ext)) {
        fs.unlinkSync(req.file.path);
        return res.status(400).json({ message: 'Invalid attachment type. Use PDF, Word, or PNG/JPEG.' });
      }
    }

    const attachment_url = req.file ? `/uploads/contacts/${req.file.filename}` : null;

    await Contact.create({
      name,
      email,
      phone,
      subject,
      service,
      message,
      attachment_url
    });

    res.status(201).json({ success: true });
  } catch (err) {
    if (req.file?.path && fs.existsSync(req.file.path)) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (_) {
        /* ignore */
      }
    }
    console.error(err);
    res.status(500).json({ message: 'Could not save your inquiry. Please try again.' });
  }
};
