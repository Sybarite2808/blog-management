const express = require('express');
const router = express.Router();
const ImageController = require('../controllers/imageController');

// GET /images/:filename - Check if file exists and serve it
router.get('/:filename', ImageController.getImage);

module.exports = router;
