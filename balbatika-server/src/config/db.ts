import mongoose from "mongoose";
import { env } from "../config/env.js";

export const connectDB = async () => {
    try{
        await mongoose.connect(env.MONGO_DB_URI);
        console.log("Connected to MongoDB successfully");
    }
    catch(err){
        console.error('Failed to connect to MongoDB:', err);
        process.exit(1);
    }
        
}