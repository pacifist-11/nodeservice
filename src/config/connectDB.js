import mongoose from "mongoose";

let connected = false;
let memoryStore = false;

export async function connectDB() {
  const url = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/inventory_tasks_db";
  try {
    await mongoose.connect(url, { serverSelectionTimeoutMS: 2500 });
    connected = true;
    memoryStore = false;
    console.log("MongoDB connected");
  } catch (error) {
    connected = false;
    memoryStore = true;
    console.log(`MongoDB unavailable, using memory fallback: ${error.message}`);
  }
}

export function hasMongoConnection() {
  return connected;
}

export function usingMemoryStore() {
  return memoryStore;
}
