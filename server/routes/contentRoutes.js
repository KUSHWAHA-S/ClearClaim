const express = require('express');
const { uploadContent, checkContentUnique } = require('../controllers/contentController');
const { getAllContent, getUserOwnedContent } = require('../controllers/getContentController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Route to check if content is unique by hash
router.get('/check-unique',authMiddleware, checkContentUnique);

// Route to upload content
router.post('/upload-content',authMiddleware, uploadContent);

router.get('/all-content',authMiddleware, getAllContent);

// Route to get logged-in user's own content
router.get('/my-content',authMiddleware, getUserOwnedContent);

module.exports = router;