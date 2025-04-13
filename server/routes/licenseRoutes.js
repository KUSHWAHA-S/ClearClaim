const express = require('express');
const { requestLicense,getLicenseStatus } = require('../controllers/licenseController');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

// Route to request a license for content
router.post('/request-license',protect,  requestLicense);  // Protect the route with JWT authentication middleware
router.get('/license-status',protect,  getLicenseStatus);

module.exports = router;