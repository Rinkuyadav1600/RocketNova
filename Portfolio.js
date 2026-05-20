const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Portfolio = sequelize.define('Portfolio', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  category: { type: DataTypes.STRING, allowNull: false },
  thumbnail_url: { type: DataTypes.STRING },
  live_url: { type: DataTypes.STRING },
  case_study: { type: DataTypes.JSON },
  is_visible: { type: DataTypes.BOOLEAN, defaultValue: true }
}, { timestamps: true });

module.exports = Portfolio;
