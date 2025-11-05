const fs = require('fs');
const path = require('path');

class ImageController {
  // Serve image file or return 404 if not found
  static async getImage(req, res) {
    try {
      const { filename } = req.params;
      
      // Validate filename
      if (!filename) {
        return res.status(400).json({
          success: false,
          message: 'Filename is required'
        });
      }
      
      // Construct file path
      const filePath = path.join(__dirname, '../uploads', filename);
      
      // Check if file exists
      if (!fs.existsSync(filePath)) {
        return res.status(404).json({
          success: false,
          message: 'Image not found'
        });
      }
      
      // Get file stats to check if it's actually a file
      const stats = fs.statSync(filePath);
      if (!stats.isFile()) {
        return res.status(404).json({
          success: false,
          message: 'Image not found'
        });
      }
      
      // Serve the file
      res.sendFile(filePath);
      
    } catch (error) {
      console.error('Error serving image:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
}

module.exports = ImageController;
