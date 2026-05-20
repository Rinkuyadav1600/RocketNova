const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Service = sequelize.define('Service', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  slug: { type: DataTypes.STRING, allowNull: false, unique: true },
  description: { type: DataTypes.TEXT, allowNull: false },
  features: { type: DataTypes.JSON, allowNull: false },
  pricing_tiers: { type: DataTypes.JSON, allowNull: false },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  category: { type: DataTypes.STRING }
}, { timestamps: true });

module.exports = Service;
