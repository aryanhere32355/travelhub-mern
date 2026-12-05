import express from "express";
import { getRides /*, createRide, deleteRide */ } from "../controllers/rideController.js";
// ✅ We import 'protect' and 'authorize' to secure the routes
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// --- PUBLIC ROUTE ---
// Everyone can view the list of available rides
router.get("/", getRides);

// --- PROTECTED ADMIN ROUTES (Examples) ---
// Only an admin could add a new ride service
// router.post("/", protect, authorize('admin'), createRide);

// Only an admin could delete a ride service
// router.delete("/:id", protect, authorize('admin'), deleteRide);

export default router;
