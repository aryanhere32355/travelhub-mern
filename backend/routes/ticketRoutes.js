import express from "express";
import { getTickets /*, createTicket, deleteTicket */ } from "../controllers/ticketController.js";
// ✅ We import 'protect' and 'authorize' to secure the routes
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// --- PUBLIC ROUTE ---
// Everyone can view the list of tickets
router.get("/", getTickets);

// --- PROTECTED ADMIN/EDITOR ROUTES (Examples) ---
// An admin or editor could create a new ticket listing
// router.post("/", protect, authorize('admin', 'editor'), createTicket);

// Only an admin could delete a ticket listing
// router.delete("/:id", protect, authorize('admin'), deleteTicket);

export default router;
