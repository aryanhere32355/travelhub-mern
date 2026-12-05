// File: my-website/backend/controllers/placeController.js

import asyncHandler from "express-async-handler";
import Place from "../models/Place.js";

// @desc    Get all places
export const getPlaces = asyncHandler(async (req, res) => {
  const keyword = req.query.search
    ? { $or: [
          { name: { $regex: req.query.search, $options: "i" } },
          { address: { $regex: req.query.search, $options: "i" } },
          { description: { $regex: req.query.search, $options: "i" } },
        ],} : {};
  
  const places = await Place.find({ ...keyword });
  res.json(places);
});

// @desc    Get place by ID
export const getPlaceById = asyncHandler(async (req, res) => {
  const place = await Place.findById(req.params.id);
  if (place) { res.json(place); }
  else { res.status(404); throw new Error("Place not found"); }
});


// @desc    Create a new place
export const createPlace = asyncHandler(async (req, res) => {
    const { name, address, description, image, googleMapUrl } = req.body;
    if (!name || !address) {
        res.status(400);
        throw new Error('Name and address are required');
    }
    const place = new Place({
        name,
        address,
        description: description || '',
        image: image || '',
        googleMapUrl: googleMapUrl || 'https://maps.google.com/',
    });
    const createdPlace = await place.save();
    res.status(201).json(createdPlace);
});

// @desc    Update a place
export const updatePlace = asyncHandler(async (req, res) => {
    const { name, address, description, image, googleMapUrl } = req.body;
    const place = await Place.findById(req.params.id);

    if (place) {
        place.name = name || place.name;
        place.address = address || place.address;
        place.description = description || place.description;
        place.image = image || place.image;
        place.googleMapUrl = googleMapUrl || place.googleMapUrl;

        const updatedPlace = await place.save();
        res.json(updatedPlace);
    } else {
        res.status(404);
        throw new Error('Place not found');
    }
});

// @desc    Delete a place
export const deletePlace = asyncHandler(async (req, res) => {
    const place = await Place.findById(req.params.id);
    if (place) {
        await place.deleteOne();
        res.json({ message: 'Place removed' });
    } else {
        res.status(404);
        throw new Error('Place not found');
    }
});