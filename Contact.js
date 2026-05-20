const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Contact = sequelize.define('Contact', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING },
  subject: { type: DataTypes.STRING, allowNull: false },
  service: { type: DataTypes.STRING },
  message: { type: DataTypes.TEXT, allowNull: false },
  attachment_url: { type: DataTypes.STRING },
  is_read: { type: DataTypes.BOOLEAN, defaultValue: false },
  replied_at: { type: DataTypes.DATE }
}, { timestamps: true });

module.exports = Contact;
