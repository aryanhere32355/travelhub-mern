// File Path: backend/seeder.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import colors from 'colors';
import connectDB from './config/db.js';

// Import all models
import User from './models/User.js';
import Place from './models/Place.js';
import Food from './models/Food.js';
import Ride from './models/Ride.js';
import Hotel from './models/Hotel.js';
import Ticket from './models/Ticket.js';

// Import all data files
import users from './data/users.js';
import { places } from './data/places.js';
import { foods } from './data/foods.js';
import { rides } from './data/rides.js';
import { hotels } from './data/hotels.js';
import { tickets } from './data/tickets.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    // --- NEW LOGIC: Only insert if data does NOT exist ---
    
    for (const user of users) {
      const userExists = await User.findOne({ email: user.email });
      if (!userExists) {
        await User.create(user);
      }
    }
    for (const place of places) {
      const placeExists = await Place.findOne({ name: place.name });
      if (!placeExists) {
        await Place.create(place);
      }
    }
    for (const food of foods) {
        const foodExists = await Food.findOne({ name: food.name });
        if (!foodExists) {
          await Food.create(food);
        }
    }
    for (const ride of rides) {
        const rideExists = await Ride.findOne({ provider: ride.provider });
        if (!rideExists) {
          await Ride.create(ride);
        }
    }
    for (const hotel of hotels) {
        const hotelExists = await Hotel.findOne({ provider: hotel.provider });
        if (!hotelExists) {
          await Hotel.create(hotel);
        }
    }
    for (const ticket of tickets) {
        const ticketExists = await Ticket.findOne({ provider: ticket.provider });
        if (!ticketExists) {
          await Ticket.create(ticket);
        }
    }

    console.log('Seed Data Checked and Synced!'.green.inverse);
    process.exit();
  } catch (error) {
    console.error(`Error during import: ${error}`.red.inverse);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    // This part is unchanged and remains safe.
    // It only deletes data that matches the entries in your local files.
    const seedUserEmails = users.map(u => u.email);
    await User.deleteMany({ email: { $in: seedUserEmails } });

    const seedPlaceNames = places.map(p => p.name);
    await Place.deleteMany({ name: { $in: seedPlaceNames } });
    
    const seedFoodNames = foods.map(f => f.name);
    await Food.deleteMany({ name: { $in: seedFoodNames } });

    const seedRideProviders = rides.map(r => r.provider);
    await Ride.deleteMany({ provider: { $in: seedRideProviders } });

    const seedHotelProviders = hotels.map(h => h.provider);
    await Hotel.deleteMany({ provider: { $in: seedHotelProviders } });

    const seedTicketProviders = tickets.map(t => t.provider);
    await Ticket.deleteMany({ provider: { $in: seedTicketProviders } });

    console.log('Seed Data Destroyed!'.red.inverse);
    process.exit();
  } catch (error) {
    console.error(`Error during deletion: ${error}`.red.inverse);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}