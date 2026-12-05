// File Path: my-website/backend/routes/userRoutes.js
import express from 'express';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  setAdminPassword,
} from '../controllers/userController.js';
import { protect, authorize, verifyAdminPassword } from '../middleware/authMiddleware.js';

const router = express.Router();

// Routes for the admin to manage the entire user list
router.route('/')
    .get(protect, authorize('admin'), getUsers)
    .post(protect, authorize('admin'), createUser);
    
// --- FIX: Added 'verifyAdminPassword' to the delete route ---
router.route('/:id')
    .get(protect, authorize('admin'), getUserById)
    .put(protect, authorize('admin'), verifyAdminPassword, updateUser)
    .delete(protect, authorize('admin'), verifyAdminPassword, deleteUser); // <-- APPLIED HERE

// Route for an admin to update their own action password
router.route('/profile/set-admin-password')
    .put(protect, authorize('admin'), setAdminPassword);

export default router;