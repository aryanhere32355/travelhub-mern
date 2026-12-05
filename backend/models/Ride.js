import mongoose from "mongoose";

const rideSchema = new mongoose.Schema({
  provider: { type: String, required: true },
  websiteUrl: { type: String, required: true },
  deepLinkFormat: String,
  logo: String,
}, { timestamps: true });

const Ride = mongoose.model("Ride", rideSchema);
export default Ride;
