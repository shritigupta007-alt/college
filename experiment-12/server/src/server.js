import "dotenv/config";
import mongoose from "mongoose";
import { createMernApp } from "./app.js";

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/exp12_mern";

async function start() {
  await mongoose.connect(MONGODB_URI);
  console.log("MongoDB connected for MERN app");

  const app = createMernApp();
  app.listen(PORT, () => {
    console.log(`MERN server running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start MERN server:", err.message);
  process.exit(1);
});
