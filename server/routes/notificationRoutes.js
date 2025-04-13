const express = require('express');
const { markNotificationAsRead } = require('../controllers/notificationController');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

// Route to request a license for content
router.post('/mark-notification',protect,  markNotificationAsRead);  // Protect the route with JWT authentication middleware


module.exports = router;