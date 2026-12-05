// File Path: my-website/backend/routes/foodRoutes.js

import express from 'express';
import { getFoods, getFoodById, createFood, updateFood, deleteFood } from '../controllers/foodController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// 💡 ADDED CREATE, UPDATE, DELETE ROUTES
router.route('/')
    .get(getFoods)
    .post(protect, authorize('admin', 'editor'), createFood);

router.route('/:id')
    .get(getFoodById)
    .put(protect, authorize('admin'), updateFood)
    .delete(protect, authorize('admin', 'deleter'), deleteFood);

export default router;