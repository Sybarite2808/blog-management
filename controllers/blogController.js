const BlogModel = require('../models/blogModel');
const fs = require('fs');
const path = require('path');

class BlogController {
  // Create a new blog
  static async createBlog(req, res) {
    try {
      const { title, content } = req.body;
      
      // Handle image upload
      let imagePath = null;
      if (req.file) {
        imagePath = req.file.filename;
      }
      
      const blogData = {
        title,
        content,
        image: imagePath
      };
      
      const newBlog = BlogModel.create(blogData);
      
      if (newBlog) {
        res.status(201).json({
          success: true,
          message: 'Blog created successfully',
          data: newBlog
        });
      } else {
        // If blog creation failed, delete uploaded file
        if (imagePath) {
          const filePath = path.join(__dirname, '../uploads', imagePath);
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }
        }
        res.status(500).json({
          success: false,
          message: 'Failed to create blog'
        });
      }
    } catch (error) {
      console.error('Error creating blog:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get all blogs with pagination and search
  static async getAllBlogs(req, res) {
    try {
      const { page = 1, limit = 10, search = '' } = req.query;
      
      const result = BlogModel.getAll(page, limit, search);
      
      res.status(200).json({
        success: true,
        message: 'Blogs retrieved successfully',
        data: result.blogs,
        pagination: {
          total: result.total,
          page: result.page,
          limit: result.limit,
          totalPages: result.totalPages
        }
      });
    } catch (error) {
      console.error('Error getting blogs:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Get a single blog by ID
  static async getBlogById(req, res) {
    try {
      const { id } = req.params;
      
      // Validate ID
      if (!id || isNaN(parseInt(id))) {
        return res.status(400).json({
          success: false,
          message: 'Invalid blog ID'
        });
      }
      
      const blog = BlogModel.getById(id);
      
      if (!blog) {
        return res.status(404).json({
          success: false,
          message: 'Blog not found'
        });
      }
      
      res.status(200).json({
        success: true,
        message: 'Blog retrieved successfully',
        data: blog
      });
    } catch (error) {
      console.error('Error getting blog:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Update a blog
  static async updateBlog(req, res) {
    try {
      const { id } = req.params;
      const { title, content } = req.body;
      
      // Validate ID
      if (!id || isNaN(parseInt(id))) {
        return res.status(400).json({
          success: false,
          message: 'Invalid blog ID'
        });
      }
      
      // Check if blog exists
      const existingBlog = BlogModel.getById(id);
      if (!existingBlog) {
        // If blog doesn't exist and file was uploaded, delete the file
        if (req.file) {
          const filePath = path.join(__dirname, '../uploads', req.file.filename);
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }
        }
        return res.status(404).json({
          success: false,
          message: 'Blog not found'
        });
      }
      
      // Handle image update
      let imagePath = existingBlog.image;
      if (req.file) {
        // Delete old image if it exists
        if (existingBlog.image) {
          const oldImagePath = path.join(__dirname, '../uploads', existingBlog.image);
          if (fs.existsSync(oldImagePath)) {
            fs.unlinkSync(oldImagePath);
          }
        }
        imagePath = req.file.filename;
      }
      
      const blogData = {
        title,
        content,
        image: imagePath
      };
      
      const updatedBlog = BlogModel.update(id, blogData);
      
      if (updatedBlog) {
        res.status(200).json({
          success: true,
          message: 'Blog updated successfully',
          data: updatedBlog
        });
      } else {
        res.status(500).json({
          success: false,
          message: 'Failed to update blog'
        });
      }
    } catch (error) {
      console.error('Error updating blog:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Delete a blog
  static async deleteBlog(req, res) {
    try {
      const { id } = req.params;
      
      // Validate ID
      if (!id || isNaN(parseInt(id))) {
        return res.status(400).json({
          success: false,
          message: 'Invalid blog ID'
        });
      }
      
      // Get blog to check for image
      const blog = BlogModel.getById(id);
      if (!blog) {
        return res.status(404).json({
          success: false,
          message: 'Blog not found'
        });
      }
      
      const deletedBlog = BlogModel.delete(id);
      
      if (deletedBlog) {
        // Delete associated image if it exists
        if (deletedBlog.image) {
          const imagePath = path.join(__dirname, '../uploads', deletedBlog.image);
          if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
          }
        }
        
        res.status(200).json({
          success: true,
          message: 'Blog deleted successfully',
          data: deletedBlog
        });
      } else {
        res.status(500).json({
          success: false,
          message: 'Failed to delete blog'
        });
      }
    } catch (error) {
      console.error('Error deleting blog:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
}

module.exports = BlogController;
