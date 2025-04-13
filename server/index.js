// /server/server.js
const express = require("express");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const contentRoutes = require('./routes/contentRoutes');
const licenseRoutes = require('./routes/licenseRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const authMiddleware = require('./middleware/authMiddleware');
const cors = require("cors");

dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Enable CORS - allow requests from the frontend (you can specify the exact origin)
app.use(cors({
  origin: "http://localhost:5173",  // Allow requests only from this origin (your frontend)
  methods: ["GET", "POST"],        // Allow these HTTP methods
  allowedHeaders: ["Content-Type", "Authorization"], // Allow these headers
}));

// Middleware
app.use(express.json()); // Parse JSON data
app.use(authMiddleware); // All routes will require a valid token

// Routes
app.use("/api/auth", authRoutes);
app.use('/api', contentRoutes);
app.use('/api/license', licenseRoutes);
app.use('/api/notification', notificationRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
