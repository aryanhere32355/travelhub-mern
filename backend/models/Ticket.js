import mongoose from "mongoose";

const ticketSchema = mongoose.Schema(
  {
    provider: { type: String, required: true },
    websiteUrl: { type: String, required: true },
    logo: { type: String, required: true },
  },
  { timestamps: true }
);

const Ticket = mongoose.model("Ticket", ticketSchema);

export default Ticket;
