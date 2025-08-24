import mongoose from "mongoose";
import { resolve } from "node:path";
import { config } from "dotenv";

config({ path: resolve("./config/.env.development") });

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI as string;
    if (!uri) {
      throw new Error("❌ MongoDB URI is missing from environment variables");
    }

    await mongoose.connect(uri);
    console.log("✅ MongoDB connected =========");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
};

export default connectDB;
