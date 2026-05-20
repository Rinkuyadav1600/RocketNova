const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = sequelize.define('User', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING },
  role: { type: DataTypes.ENUM('user', 'admin', 'superadmin'), defaultValue: 'user' },
  plan: { type: DataTypes.ENUM('free', 'starter', 'professional', 'enterprise'), defaultValue: 'free' },
  avatar_url: { type: DataTypes.STRING },
  is_verified: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { timestamps: true });

module.exports = User;
