const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');
const Service = require('./Service');

const Order = sequelize.define('Order', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  status: { type: DataTypes.ENUM('pending', 'in_progress', 'under_review', 'completed', 'cancelled'), defaultValue: 'pending' },
  price: { type: DataTypes.DECIMAL(10, 2) },
  assigned_to: { type: DataTypes.UUID, allowNull: true },
  deadline: { type: DataTypes.DATE }
}, { timestamps: true });

User.hasMany(Order, { foreignKey: 'user_id' });
Order.belongsTo(User, { foreignKey: 'user_id' });

Service.hasMany(Order, { foreignKey: 'service_id' });
Order.belongsTo(Service, { foreignKey: 'service_id' });

module.exports = Order;
