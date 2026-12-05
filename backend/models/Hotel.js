import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  name: String,
  price: Number,
  amenities: [String],
  available: { type: Boolean, default: true },
});

const hotelSchema = new mongoose.Schema({
  provider: { type: String, required: true, index: true },
  description: String,
  location: {
    type: { type: String, default: "Point" },
    coordinates: { type: [Number], default: [0, 0] },
    address: String,
    city: String,
  },
  images: [String],
  rooms: [roomSchema],
  rating: { type: Number, default: 0 },
  metadata: mongoose.Schema.Types.Mixed,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

hotelSchema.index({ location: "2dsphere" });

const Hotel = mongoose.model("Hotel", hotelSchema);
export default Hotel;
