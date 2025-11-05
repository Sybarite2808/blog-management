const express = require('express');
const router = express.Router();
const BlogController = require('../controllers/blogController');
const validateBlogMiddleware = require('../middlewares/validateBlog');
const { uploadImage, handleMulterError } = require('../middlewares/upload');

// POST /blogs/create - Create a new blog (with optional image upload)
router.post('/create', uploadImage, handleMulterError, validateBlogMiddleware, BlogController.createBlog);

// GET /blogs - Get all blogs (with pagination and search)
router.get('/', BlogController.getAllBlogs);

// GET /blogs/:id - Get a single blog by ID
router.get('/:id', BlogController.getBlogById);

// PUT /blogs/:id - Update a blog (with optional image upload)
router.put('/:id', uploadImage, handleMulterError, validateBlogMiddleware, BlogController.updateBlog);

// DELETE /blogs/:id - Delete a blog
router.delete('/:id', BlogController.deleteBlog);

module.exports = router;
