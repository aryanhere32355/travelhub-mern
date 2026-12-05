// File Path: my-website/backend/controllers/hotelController.js

import asyncHandler from 'express-async-handler';
import Hotel from '../models/Hotel.js'; 
import { hotels as hotelProviderData } from '../data/hotels.js';

// @desc    Fetch all complex hotel listings from the DB
export const getHotels = asyncHandler(async (req, res) => {
    const hotels = await Hotel.find({});
    res.json(hotels);
});

// @desc    Fetch the list of hotel booking providers from the local data file
export const getHotelProviders = asyncHandler(async (req, res) => {
    res.json(hotelProviderData);
});