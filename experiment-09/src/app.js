import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cookieParser from "cookie-parser";
import { User } from "./models/User.js";
import { createAuthMiddleware } from "./middleware/auth.js";
import { createAuthRouter } from "./routes/auth.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const mongooseUserStore = {
  findByEmail: (email) => User.findOne({ email }),
  findById: (id) => User.findById(id).select("-password"),
  createUser: (data) => User.create(data),
};

export function createAuthApp({
  userStore = mongooseUserStore,
  jwtSecret = process.env.JWT_SECRET || "dev-secret-key",
  jwtExpiresIn = process.env.JWT_EXPIRES_IN || "1d",
} = {}) {
  const app = express();
  const revokedTokens = new Set();

  app.use(express.json());
  app.use(cookieParser());
  app.use(express.static(path.join(__dirname, "..", "public")));

  const requireAuth = createAuthMiddleware({ jwtSecret, revokedTokens });
  app.use(
    "/api/auth",
    createAuthRouter({ userStore, jwtSecret, jwtExpiresIn, revokedTokens, requireAuth })
  );

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  return app;
}
