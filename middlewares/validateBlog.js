// Custom middleware to validate blog data
const validateBlogMiddleware = (req, res, next) => {
  const { title, content } = req.body;
  
  // Check if required fields are present and not empty
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Title is required and must be a non-empty string'
    });
  }
  
  if (!content || typeof content !== 'string' || content.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Content is required and must be a non-empty string'
    });
  }
  
  // Trim whitespace from title and content
  req.body.title = title.trim();
  req.body.content = content.trim();
  
  next();
};

module.exports = validateBlogMiddleware;
