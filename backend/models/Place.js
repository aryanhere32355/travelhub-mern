// File: my-website/backend/models/Place.js

import mongoose from 'mongoose';

const placeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    address: { type: String, required: true },
    description: { type: String, required: true },
    // ✅ This line is critical and ensures the image field is handled correctly.
    image: { type: String, required: true },
    googleMapUrl: { type: String, required: true },
}, {
    timestamps: true,
});

const Place = mongoose.model('Place', placeSchema);

export default Place;