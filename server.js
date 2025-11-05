const express = require('express');
const cors = require('cors');
const path = require('path');

// Import routes
const blogRoutes = require('./routes/blogRoutes');
const imageRoutes = require('./routes/imageRoutes');

// Import middlewares
const requestLogger = require('./middlewares/requestLogger');

// Create Express app
const app = express();

// Port configuration
const PORT = process.env.PORT || 3000;

// Middlewares

// Custom request logger middleware
app.use(requestLogger);

// CORS middleware
app.use(cors());

// Built-in middlewares
app.use(express.json({ limit: '10mb' })); // Parse JSON requests
app.use(express.urlencoded({ extended: true, limit: '10mb' })); // Parse URL-encoded data

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/blogs', blogRoutes);
app.use('/images', imageRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Blog Management API is running!',
    version: '1.0.0',
    endpoints: {
      blogs: {
        'POST /blogs/create': 'Create a new blog (with optional image upload)',
        'GET /blogs': 'Get all blogs (with pagination and search)',
        'GET /blogs/:id': 'Get a single blog by ID',
        'PUT /blogs/:id': 'Update a blog (with optional image upload)',
        'DELETE /blogs/:id': 'Delete a blog'
      },
      images: {
        'GET /images/:filename': 'Get image by filename'
      }
    },
    features: [
      'MVC Architecture',
      'Custom Middlewares (validation, logging)',
      'Built-in Middlewares (JSON, URL-encoded, static)',
      'External Middleware (Multer for file uploads)',
      'File-based database (db.json)',
      'Image upload and serving',
      'Search and pagination',
      'Error handling'
    ]
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error handler:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Blog Management API is running on port ${PORT}`);
  console.log(`API Documentation available at http://localhost:${PORT}`);
  console.log(`Upload directory: ${path.join(__dirname, 'uploads')}`);
  console.log(`Database file: ${path.join(__dirname, 'db.json')}`);
});
