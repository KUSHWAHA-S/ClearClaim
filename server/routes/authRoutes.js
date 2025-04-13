// /server/routes/authRoutes.js
const express = require("express");
const { signUp, login } = require("../controllers/authController");
const protect = require('../middleware/authMiddleware');

const router = express.Router();

// Route for signing up a new user
router.post("/signup", signUp);

// Login route
router.post("/login", login);

module.exports = router;
