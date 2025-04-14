const express = require('express');
const { getNotifications, markAsRead } = require('../controllers/notificationController');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

// Route to request a license for content
router.get('/', protect, getNotifications);        // Fetch user notifications
router.post('/read/:id', protect, markAsRead);     // Mark single notification as read


module.exports = router;