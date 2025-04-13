// /server/middlewares/authMiddleware.js
const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  let token;

  const publicRoutes = ["/api/auth/login", "/api/auth/signup"];

  // Skip authentication for public routes
  if (publicRoutes.includes(req.path)) {
    return next();
  }
  // Check if token is present in the Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1]; // Get token from header

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET); // JWT_SECRET is your secret key

      // Attach user information to request object
      req.user = decoded;  // `decoded` will contain the payload of the JWT (e.g., userId)
      next();
    } catch (error) {
      console.error('Error verifying token:', error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

module.exports = authMiddleware ;

// const protect = (req, res, next) => {
//   const token = req.header("Authorization")?.replace("Bearer ", "");

//   if (!token) {
//     return res.status(401).json({ message: "No token, authorization denied" });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded.userId;
//     next();
//   } catch (err) {
//     res.status(401).json({ message: "Token is not valid" });
//   }
// };
