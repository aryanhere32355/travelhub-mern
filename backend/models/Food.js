// File: my-website/backend/models/Food.js

import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
});

const deliveryLinksSchema = new mongoose.Schema({
    zomato: { type: String },
    swiggy: { type: String },
});

const foodSchema = new mongoose.Schema({
    name: { type: String, required: true },
    location: { type: String, required: true },
    bestItems: [String],
    menu: [menuItemSchema],
    image: { type: String, required: true },
    deliveryLinks: deliveryLinksSchema,
}, {
    timestamps: true,
});

const Food = mongoose.model('Food', foodSchema);

export default Food;