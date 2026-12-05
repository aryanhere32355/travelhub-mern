// File Path: my-website/backend/utils/sendEmail.js

import nodemailer from 'nodemailer';
import colors from 'colors';

// This function creates the email transporter using your .env credentials
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS, // This must be a Google App Password
    },
  });
};

// Helper function for sending the OTP email for registration
const sendOtpEmail = async (toEmail, otp) => {
    const transporter = createTransporter();
    const mailOptions = {
        from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM}>`,
        to: toEmail,
        subject: 'Your TravelHub Verification Code',
        html: `
            <div style="font-family: Arial, sans-serif; text-align: center; color: #333;">
                <h2>Email Verification</h2>
                <p>Use the following code to complete your registration:</p>
                <div style="background: #f4f4f4; padding: 15px; margin: 20px 0;">
                    <h1 style="font-size: 36px; margin: 0;">${otp}</h1>
                </div>
                <p>This code is valid for 10 minutes.</p>
            </div>
        `,
    };
    await transporter.sendMail(mailOptions);
    console.log(`OTP email sent to ${toEmail}`.cyan);
};

// Helper function for sending the Password Reset email
const sendPasswordResetEmail = async (toEmail, resetUrl) => {
    const transporter = createTransporter();
    const mailOptions = {
        from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM}>`,
        to: toEmail,
        subject: 'Your TravelHub Password Reset Link',
        html: `
            <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: auto; border: 1px solid #ddd; padding: 20px;">
                <h2 style="text-align: center;">Password Reset Request</h2>
                <p>You requested a password reset. Please click the button below to set a new password:</p>
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${resetUrl}" style="background-color: #007bff; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-size: 16px;">Reset Password</a>
                </div>
                <p>This link is valid for 15 minutes.</p>
                <p>If you did not request this, please ignore this email.</p>
            </div>
        `,
    };
    await transporter.sendMail(mailOptions);
    console.log(`Password reset email sent to ${toEmail}`.cyan);
};

// This object exports all the email functions to be used in other files
export const emailUtils = {
    sendOtpEmail,
    sendPasswordResetEmail,
};

// This function can be used to test your email config when the server starts
export const testEmailConfig = async () => {
  try {
    const transporter = createTransporter();
    await transporter.verify();
    console.log('✅ Email configuration is valid.'.green);
  } catch (error) {
    console.error('❌ Email configuration error:'.red, error.message);
  }
};