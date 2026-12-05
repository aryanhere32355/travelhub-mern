// File Path: my-website/backend/controllers/authController.js
import asyncHandler from 'express-async-handler';
import crypto from 'crypto';
import User from '../models/User.js';
import { emailUtils } from '../utils/sendEmail.js';
import generateToken from '../utils/generateToken.js'; // 💡 IMPORT THE NEW UTILITY

// --- UPDATED UTILITY FUNCTION ---
const sendTokenResponse = (user, statusCode, res) => {
    generateToken(res, user._id); // 💡 USE THE UTILITY TO SET THE COOKIE
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(statusCode).json({
        success: true,
        user: userResponse,
        // The token is no longer sent here, it's in the cookie
    });
};

// --- REGISTRATION FLOW ---
export const sendOtp = asyncHandler(async (req, res) => {
    const { email } = req.body;
    if (!email) { res.status(400); throw new Error('Please provide an email'); }
    let user = await User.findOne({ email }).select('+password');
    if (user && user.password) { res.status(400); throw new Error('An account with this email already exists.'); }
    if (!user) { user = await User.create({ email }); }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otpCode = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000;
    await user.save({ validateBeforeSave: false });
    try {
        await emailUtils.sendOtpEmail(user.email, otp);
        res.status(200).json({ success: true, message: `OTP sent to ${email}` });
    } catch (error) {
        user.otpCode = undefined; user.otpExpires = undefined;
        await user.save({ validateBeforeSave: false });
        throw new Error('OTP email could not be sent');
    }
});

export const verifyOtpAndRegister = asyncHandler(async (req, res) => {
    const { email, otp, name, password } = req.body;
    if (!email || !otp || !name || !password) { res.status(400); throw new Error('Please provide all details'); }
    const user = await User.findOne({ email, otpCode: otp, otpExpires: { $gt: Date.now() } });
    if (!user) { res.status(400); throw new Error('Invalid or expired OTP'); }
    user.name = name;
    user.password = password;
    user.isVerified = true;
    user.otpCode = undefined;
    user.otpExpires = undefined;
    await user.save();
    sendTokenResponse(user, 201, res);
});

// --- LOGIN & PROFILE ---
export const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) { res.status(400); throw new Error('Please provide email and password'); }
    const user = await User.findOne({ email }).select('+password');
    if (user && (await user.matchPassword(password))) {
        if (!user.isVerified) { res.status(401); throw new Error('Account not verified'); }
        sendTokenResponse(user, 200, res);
    } else {
        res.status(401); throw new Error('Invalid credentials');
    }
});

export const getUserProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    if (user) { res.json(user); }
    else { res.status(404); throw new Error('User not found'); }
});
// @desc    Logout user / clear cookie
export const logoutUser = asyncHandler(async (req, res) => {
    res.cookie('token', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV !== 'development',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        expires: new Date(0),
    });
    res.status(200).json({ success: true, message: 'Logout successful' });
});

// --- PASSWORD RESET FLOW ---
export const forgotPassword = asyncHandler(async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) { res.status(404); throw new Error('User not found'); }
    const resetToken = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;
    await user.save({ validateBeforeSave: false });
    const clientUrl = process.env.CLIENT_URL || 'http://localhost:3000';
    const resetUrl = `${clientUrl}/reset-password/${resetToken}`;
    try {
        await emailUtils.sendPasswordResetEmail(user.email, resetUrl);
        res.status(200).json({ success: true, message: `Password reset email sent to ${email}` });
    } catch (error) {
        user.resetPasswordToken = undefined; user.resetPasswordExpire = undefined;
        await user.save({ validateBeforeSave: false });
        throw new Error('Reset email could not be sent');
    }
});

export const validateResetToken = asyncHandler(async (req, res) => {
    const { token } = req.params;
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    const user = await User.findOne({ resetPasswordToken: hashedToken, resetPasswordExpire: { $gt: Date.now() } });
    if (!user) { res.status(400); throw new Error('Token is invalid or has expired'); }
    res.status(200).json({ success: true, message: 'Token is valid' });
});

export const resetPassword = asyncHandler(async (req, res) => {
    const { token } = req.params;
    const { password } = req.body;
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    const user = await User.findOne({ resetPasswordToken: hashedToken, resetPasswordExpire: { $gt: Date.now() } }).select('+password');
    if (!user) { res.status(400); throw new Error('Invalid or expired token'); }
    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();
    sendTokenResponse(user, 200, res);
});