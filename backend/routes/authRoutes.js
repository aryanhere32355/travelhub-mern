// File Path: my-website/backend/routes/authRoutes.js

import express from 'express';
import {
    sendOtp,
    verifyOtpAndRegister,
    loginUser,
    logoutUser,
    getUserProfile,
    forgotPassword,
    resetPassword,
    validateResetToken // <-- Import new controller function
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// --- OTP REGISTRATION ROUTES ---
router.post('/send-otp', sendOtp);
router.post('/verify-otp-register', verifyOtpAndRegister);

// --- STANDARD LOGIN ROUTE ---
router.post('/login', loginUser);

// --- PASSWORD RESET ROUTES ---
router.post('/forgot-password', forgotPassword);
router.get('/validate-reset-token/:token', validateResetToken); // <-- Add new GET route here
router.put('/reset-password/:token', resetPassword);

// --- PROTECTED ROUTES ---
router.post('/logout', protect, logoutUser);
router.get('/profile', protect, getUserProfile);

export default router;