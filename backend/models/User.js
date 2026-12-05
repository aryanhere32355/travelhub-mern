// File Path: my-website/backend/models/User.js

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    minlength: 8,
    select: false,
  },
  role: {
    type: String,
    default: 'user',
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  otpCode: {
    type: String,
    select: false,
  },
  otpExpires: {
    type: Date,
    select: false,
  },
  resetPasswordToken: {
    type: String,
    select: false,
  },
  resetPasswordExpire: {
    type: Date,
    select: false,
  },
  adminActionPassword: {
    type: String,
    minlength: 6,
    select: false, // Hide this field by default
  },
}, { timestamps: true });

// --- FIX START ---
// Hash passwords before saving, but handle them independently.
userSchema.pre('save', async function(next) {
  // Only hash the main password if it has been modified (or is new)
  if (this.isModified('password')) {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
  }

  // Only hash the admin action password if it has been modified (or is new)
  if (this.isModified('adminActionPassword')) {
    const salt = await bcrypt.genSalt(12);
    this.adminActionPassword = await bcrypt.hash(this.adminActionPassword, salt);
  }
  
  next();
});
// --- FIX END ---

// Method to compare main login password
userSchema.methods.matchPassword = async function(candidatePassword) {
  if (!this.password) return false;
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to compare admin action password
userSchema.methods.matchAdminPassword = async function(candidatePassword) {
    if (!this.adminActionPassword) return false;
    return await bcrypt.compare(candidatePassword, this.adminActionPassword);
};

const User = mongoose.model('User', userSchema);
export default User;