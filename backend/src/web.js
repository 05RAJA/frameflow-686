import express from 'express';
import mongoose from 'mongoose';
import projectRoutes from './routes/projectRoutes.js';
import constructionProjectRoutes from './routes/constructionProjectRoutes.js';
import detailedProjectRoutes from './routes/detailedProjectRoutes.js';
import portfolioProjectRoutes from './routes/portfolioProjectRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import newServiceRoutes from './routes/newServiceRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import adminContactRoutes from './routes/adminContactRoutes.js';
import companyInfoRoutes from './routes/companyInfoRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Global middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/projects', projectRoutes);
app.use('/api/construction-projects', constructionProjectRoutes);
app.use('/api/projects', detailedProjectRoutes);
app.use('/api/projects', portfolioProjectRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/services', newServiceRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/contact', adminContactRoutes);
app.use('/api/company', companyInfoRoutes);

// Health check
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'OK' });
});

// Centralized error handler
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ message: 'Resource not found' });
});

// Start server and connect to MongoDB
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/express-starter');
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
