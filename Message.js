const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');
const Order = require('./Order');

const Message = sequelize.define('Message', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  content: { type: DataTypes.TEXT, allowNull: false },
  attachment_url: { type: DataTypes.STRING },
  is_read: { type: DataTypes.BOOLEAN, defaultValue: false },
  sent_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { timestamps: true });

User.hasMany(Message, { foreignKey: 'sender_id' });
Message.belongsTo(User, { as: 'Sender', foreignKey: 'sender_id' });

User.hasMany(Message, { foreignKey: 'receiver_id' });
Message.belongsTo(User, { as: 'Receiver', foreignKey: 'receiver_id' });

Order.hasMany(Message, { foreignKey: 'order_id' });
Message.belongsTo(Order, { foreignKey: 'order_id' });

module.exports = Message;
