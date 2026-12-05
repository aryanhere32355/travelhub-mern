import asyncHandler from "express-async-handler";
import Ticket from "../models/Ticket.js";

// @desc    Get all tickets
// @route   GET /api/tickets
// @access  Public
const getTickets = asyncHandler(async (req, res) => {
  const tickets = await Ticket.find({});
  res.json(tickets);
});

// @desc    Get ticket by ID
// @route   GET /api/tickets/:id
// @access  Public
const getTicketById = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (ticket) res.json(ticket);
  else {
    res.status(404);
    throw new Error("Ticket not found");
  }
});

export { getTickets, getTicketById };
