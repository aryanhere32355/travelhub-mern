// File Path: my-website/backend/routes/hotelRoutes.js

import express from 'express';
import { getHotels, getHotelProviders } from '../controllers/hotelController.js';

const router = express.Router();

// Route for static provider logos (Booking.com, etc.)
router.get('/providers', getHotelProviders);

// Route for dynamic hotel listings from the database
router.get('/', getHotels);

export default router;