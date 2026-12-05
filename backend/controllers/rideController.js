import asyncHandler from "express-async-handler";
import Ride from "../models/Ride.js";

// @desc    Get all rides
// @route   GET /api/rides
// @access  Public
const getRides = asyncHandler(async (req, res) => {
  const rides = await Ride.find({});
  res.json(rides);
});

// @desc    Get ride by ID
// @route   GET /api/rides/:id
// @access  Public
const getRideById = asyncHandler(async (req, res) => {
  const ride = await Ride.findById(req.params.id);
  if (ride) res.json(ride);
  else {
    res.status(404);
    throw new Error("Ride not found");
  }
});

export { getRides, getRideById };
