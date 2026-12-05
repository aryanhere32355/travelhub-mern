// File Path: my-website/backend/controllers/foodController.js

import asyncHandler from "express-async-handler";
import Food from "../models/Food.js";

// @desc    Get all food shops
export const getFoods = asyncHandler(async (req, res) => {
  const keyword = req.query.search
    ? { $or: [
          { name: { $regex: req.query.search, $options: "i" } },
          { location: { $regex: req.query.search, $options: "i" } },
          { bestItems: { $regex: req.query.search, $options: "i" } },
        ],} : {};

  const foodShops = await Food.find({ ...keyword });
  res.json(foodShops);
});

// @desc    Get food shop by ID
export const getFoodById = asyncHandler(async (req, res) => {
  const food = await Food.findById(req.params.id);
  if (food) { res.json(food); }
  else { res.status(404); throw new Error("Food shop not found"); }
});

// @desc    Create a new food item
export const createFood = asyncHandler(async (req, res) => {
    const { name, location, bestItems, image, deliveryLinks } = req.body;
    if (!name || !location) {
        res.status(400);
        throw new Error('Name and location are required');
    }
    const food = new Food({
        name,
        location,
        bestItems: bestItems || [],
        image: image || '',
        deliveryLinks: deliveryLinks || {},
    });
    const createdFood = await food.save();
    res.status(201).json(createdFood);
});

// @desc    Update a food item
export const updateFood = asyncHandler(async (req, res) => {
    // --- FIX: Destructure deliveryLinks from the request body ---
    const { name, location, bestItems, image, deliveryLinks } = req.body;
    const food = await Food.findById(req.params.id);

    if (food) {
        food.name = name || food.name;
        food.location = location || food.location;
        food.bestItems = bestItems || food.bestItems;
        food.image = image || food.image;
        // --- FIX: Update the entire deliveryLinks object ---
        food.deliveryLinks = deliveryLinks || food.deliveryLinks;

        const updatedFood = await food.save();
        res.json(updatedFood);
    } else {
        res.status(404);
        throw new Error('Food not found');
    }
});

// @desc    Delete a food item
export const deleteFood = asyncHandler(async (req, res) => {
    const food = await Food.findById(req.params.id);
    if (food) {
        await food.deleteOne();
        res.json({ message: 'Food item removed' });
    } else {
        res.status(404);
        throw new Error('Food not found');
    }
});