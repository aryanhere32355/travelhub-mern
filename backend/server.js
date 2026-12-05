// File Path: my-website/backend/server.js
import path from 'path';
import express from 'express';
import dotenv from 'dotenv';
import colors from 'colors';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoSanitize from 'express-mongo-sanitize';
import connectDB from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import hotelRoutes from './routes/hotelRoutes.js';
import foodRoutes from './routes/foodRoutes.js';
import placeRoutes from './routes/placeRoutes.js';
import rideRoutes from './routes/rideRoutes.js';
import ticketRoutes from './routes/ticketRoutes.js';
// 💡 UPLOAD ROUTE IS REMOVED
import userRoutes from './routes/userRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import { testEmailConfig } from './utils/sendEmail.js';

dotenv.config();
connectDB();

const app = express();
app.set('trust proxy', 1);

// 💡 INCREASED PAYLOAD LIMIT FOR BASE64 IMAGES
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use(cookieParser());
app.use(mongoSanitize());
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use('/api/auth', authRoutes);
app.use('/api/hotels', hotelRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/places', placeRoutes);
app.use('/api/rides', rideRoutes);
app.use('/api/tickets', ticketRoutes);
// 💡 UPLOAD ROUTE IS REMOVED
app.use('/api/users', userRoutes);
// 💡 STATIC FOLDER LOGIC IS REMOVED

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5001;
app.listen(PORT, async () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow.bold);
    if (process.env.NODE_ENV !== 'test') {
        await testEmailConfig();
    }
});