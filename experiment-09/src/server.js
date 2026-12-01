import "dotenv/config";
import mongoose from "mongoose";
import { createAuthApp } from "./app.js";

const PORT = process.env.PORT || 3002;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/exp09_auth";

async function start() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");

  const app = createAuthApp();
  app.listen(PORT, () => {
    console.log(`Auth server running at http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start auth server:", err.message);
  process.exit(1);
});
