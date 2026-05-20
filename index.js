require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const { connectDB, sequelize } = require('./config/db');

const app = express();

// Require models to sync
require('./models/User');
require('./models/Service');
require('./models/Order');
require('./models/Portfolio');
require('./models/Contact');
require('./models/Message');

const authRoutes = require('./routes/authRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const portfolioRoutes = require('./routes/portfolioRoutes');
const contactRoutes = require('./routes/contactRoutes');

app.use(cors({
    origin: 'http://localhost:5173', // Vite default port
    credentials: true
}));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/services', serviceRoutes);
app.use('/api/v1/portfolio', portfolioRoutes);
app.use('/api/v1/contact', contactRoutes);

// Basic Route
app.get('/api/v1/health', (req, res) => {
  res.json({ status: 'OK', message: 'RocketNova API is running' });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  
  // Sync DB (will implement models next)
  await sequelize.sync({ alter: true });
  console.log('Database Synced');

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
