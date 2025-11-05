const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../db.json');

// Helper function to read data from db.json
const readData = () => {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data:', error);
    return { blogs: [] };
  }
};

// Helper function to write data to db.json
const writeData = (data) => {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing data:', error);
    return false;
  }
};

// Generate next ID
const getNextId = (blogs) => {
  if (blogs.length === 0) return 1;
  return Math.max(...blogs.map(blog => blog.id)) + 1;
};

class BlogModel {
  // Get all blogs with optional pagination and search
  static getAll(page = 1, limit = 10, search = '') {
    const data = readData();
    let blogs = data.blogs || [];
    
    // Search functionality
    if (search) {
      blogs = blogs.filter(blog => 
        blog.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedBlogs = blogs.slice(startIndex, endIndex);
    
    return {
      blogs: paginatedBlogs,
      total: blogs.length,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(blogs.length / limit)
    };
  }

  // Get blog by ID
  static getById(id) {
    const data = readData();
    const blogs = data.blogs || [];
    return blogs.find(blog => blog.id === parseInt(id));
  }

  // Create new blog
  static create(blogData) {
    const data = readData();
    const blogs = data.blogs || [];
    
    const newBlog = {
      id: getNextId(blogs),
      title: blogData.title,
      content: blogData.content,
      image: blogData.image || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    blogs.push(newBlog);
    data.blogs = blogs;
    
    if (writeData(data)) {
      return newBlog;
    }
    return null;
  }

  // Update blog
  static update(id, blogData) {
    const data = readData();
    const blogs = data.blogs || [];
    const index = blogs.findIndex(blog => blog.id === parseInt(id));
    
    if (index === -1) return null;
    
    blogs[index] = {
      ...blogs[index],
      title: blogData.title || blogs[index].title,
      content: blogData.content || blogs[index].content,
      image: blogData.image !== undefined ? blogData.image : blogs[index].image,
      updatedAt: new Date().toISOString()
    };
    
    data.blogs = blogs;
    
    if (writeData(data)) {
      return blogs[index];
    }
    return null;
  }

  // Delete blog
  static delete(id) {
    const data = readData();
    const blogs = data.blogs || [];
    const index = blogs.findIndex(blog => blog.id === parseInt(id));
    
    if (index === -1) return false;
    
    const deletedBlog = blogs.splice(index, 1)[0];
    data.blogs = blogs;
    
    if (writeData(data)) {
      return deletedBlog;
    }
    return false;
  }

  // Check if blog exists
  static exists(id) {
    const data = readData();
    const blogs = data.blogs || [];
    return blogs.some(blog => blog.id === parseInt(id));
  }
}

module.exports = BlogModel;
