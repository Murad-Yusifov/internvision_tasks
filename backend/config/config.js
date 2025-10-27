import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); // make sure this line runs before using process.env

export const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URL;
    if (!uri) throw new Error("MONGO_URL not found in .env");

    await mongoose.connect(uri);
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
  }
};
