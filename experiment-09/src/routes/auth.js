import express from "express";
import jwt from "jsonwebtoken";
import { extractToken } from "../middleware/auth.js";

export function createAuthRouter({ userStore, jwtSecret, jwtExpiresIn, revokedTokens, requireAuth }) {
  const router = express.Router();

  function issueToken(user) {
    return jwt.sign(
      { sub: String(user._id), email: user.email, name: user.name },
      jwtSecret,
      { expiresIn: jwtExpiresIn }
    );
  }

  function setTokenCookie(res, token) {
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    });
  }

  router.post("/register", async (req, res) => {
    try {
      const { name, email, password } = req.body ?? {};
      if (!name || !email || !password || password.length < 6) {
        return res.status(400).json({
          error: "Name, valid email, and password (min 6 characters) are required.",
        });
      }

      const normalizedEmail = email.trim().toLowerCase();
      const existing = await userStore.findByEmail(normalizedEmail);
      if (existing) {
        return res.status(409).json({ error: "An account with this email already exists." });
      }

      const user = await userStore.createUser({
        name: name.trim(),
        email: normalizedEmail,
        password,
      });

      const token = issueToken(user);
      setTokenCookie(res, token);

      return res.status(201).json({
        message: "Registration successful",
        token,
        user: { id: String(user._id), name: user.name, email: user.email },
      });
    } catch (err) {
      return res.status(500).json({ error: err.message || "Registration failed" });
    }
  });

  router.post("/login", async (req, res) => {
    try {
      const { email, password } = req.body ?? {};
      if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required." });
      }

      const user = await userStore.findByEmail(email.trim().toLowerCase());
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ error: "Invalid email or password." });
      }

      const token = issueToken(user);
      setTokenCookie(res, token);

      return res.json({
        message: "Login successful",
        token,
        user: { id: String(user._id), name: user.name, email: user.email },
      });
    } catch (err) {
      return res.status(500).json({ error: err.message || "Login failed" });
    }
  });

  router.post("/logout", (req, res) => {
    const token = extractToken(req);
    if (token) {
      revokedTokens.add(token);
    }
    res.clearCookie("token");
    return res.json({ message: "Logged out successfully" });
  });

  router.get("/me", requireAuth, async (req, res) => {
    const user = await userStore.findById(req.user.sub);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    return res.json({
      user: { id: String(user._id), name: user.name, email: user.email },
    });
  });

  return router;
}
