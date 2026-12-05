// File: my-website/backend/data/foods.js

export const foods = [
  {
    name: "Kaithi Kitchen",
    location: "Ranchi, Jharkhand",
    bestItems: ["Litti Chokha", "Dhuska"],
    menu: [
      { name: "Litti Chokha", price: 120 },
      { name: "Dhuska", price: 80 },
    ],
    image: "kaithi-kitchen/1.jpg", 
    deliveryLinks: {
      zomato: "https://www.zomato.com/ranchi/kaithi-kitchen-lalpur",
      swiggy: "https://www.swiggy.com/restaurants/kaithi-kitchen-lalpur-ranchi-12345",
    },
    isSeedData: true, // Tag to identify this as original seed data
  },
  {
    name: "The Reef - Rooftop Restaurant",
    location: "Ranchi, Jharkhand",
    bestItems: ["Dal Makhani"],
    menu: [
      { name: "Dal Makhani", price: 350 },
      { name: "Paneer Butter Masala", price: 320 },
    ],
    image: "the-reef/1.jpg",
    deliveryLinks: {
      zomato: "https://www.zomato.com/ranchi/the-reef-rooftop-restaurant-2-kantatoli"
    },
    isSeedData: true, // Tag to identify this as original seed data
  },
  {
    name: "Punjab Sweets",
    location: "New Delhi, Delhi",
    bestItems: ["Chole Bhature", "Jalebi"],
    menu: [ { name: "Chole Bhature", price: 150 } ],
    image: "punjab-sweets/1.jpg",
    deliveryLinks: {
      zomato: "https://www.zomato.com/delhi/punjab-sweets-karol-bagh",
    },
    isSeedData: true, // Tag to identify this as original seed data
  },
];