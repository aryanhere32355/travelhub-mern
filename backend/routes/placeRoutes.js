// File: my-website/backend/routes/placeRoutes.js

import express from 'express';
import { getPlaces, getPlaceById, createPlace, updatePlace, deletePlace } from '../controllers/placeController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// 💡 ADDED CREATE, UPDATE, DELETE ROUTES
router.route('/')
    .get(getPlaces)
    .post(protect, authorize('admin', 'editor'), createPlace);

router.route('/:id')
    .get(getPlaceById)
    .put(protect, authorize('admin'), updatePlace)
    .delete(protect, authorize('admin', 'deleter'), deletePlace);

export default router;