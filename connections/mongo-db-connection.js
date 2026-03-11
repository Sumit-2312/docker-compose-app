import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
export const ConnectToMongoDB = async () => {
    console.log('Connecting to MongoDB...');
    try {
        console.log('DATABASE_URL:', process.env.DATABASE_URL); // Log the DATABASE_URL for debugging
        await mongoose.connect(`${process.env.DATABASE_URL}`);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1); // Exit the process with an error code
    }
};