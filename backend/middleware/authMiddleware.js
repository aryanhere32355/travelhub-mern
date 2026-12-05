// File Path: my-website/backend/middleware/authMiddleware.js
import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/User.js';

// --- (Existing protect and authorize functions are unchanged) ---
const protect = asyncHandler(async (req, res, next) => {
  let token;
  token = req.cookies.token;

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.userId).select('-password');
      next();
    } catch (error) {
      res.status(401);
      throw new Error('Not authorized, token failed');
    }
  } else {
    res.status(401);
    throw new Error('Not authorized, no token');
  }
});

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403);
      throw new Error(`User role ${req.user.role} is not authorized to access this route`);
    }
    next();
  };
};

// --- FIX START: Implement the Admin Password Verification ---
const verifyAdminPassword = asyncHandler(async (req, res, next) => {
  const { adminPassword } = req.body;

  if (!adminPassword) {
    res.status(400);
    throw new Error('Admin confirmation password is required for this action.');
  }

  // Find the currently logged-in admin from the 'protect' middleware
  const adminUser = await User.findById(req.user.id).select('+adminActionPassword');

  // Check if the admin has set an action password at all
  if (!adminUser.adminActionPassword) {
    res.status(400);
    throw new Error('Admin action password has not been set. Please set it in your profile settings.');
  }

  // Check if the provided password matches the stored one
  const isMatch = await adminUser.matchAdminPassword(adminPassword);

  if (!isMatch) {
    res.status(401);
    throw new Error('Admin confirmation password is not correct.');
  }

  // If password is correct, proceed to the next function (e.g., updateUser)
  next();
});
// --- FIX END ---


export { protect, authorize, verifyAdminPassword };