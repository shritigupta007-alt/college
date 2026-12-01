import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import { ProjectItem } from "./models/ProjectItem.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDistDir = path.resolve(__dirname, "../../client/dist");

export const mongooseItemStore = {
  list: () => ProjectItem.find().sort({ createdAt: -1 }),
  create: (data) => ProjectItem.create(data),
  updateStatus: (id, status) =>
    ProjectItem.findByIdAndUpdate(id, { status }, { new: true, runValidators: true }),
  remove: (id) => ProjectItem.findByIdAndDelete(id),
};

export function createMernApp({ itemStore = mongooseItemStore } = {}) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", stack: "MERN" });
  });

  app.get("/api/items", async (_req, res) => {
    const items = await itemStore.list();
    res.json(items);
  });

  app.post("/api/items", async (req, res) => {
    const { title, status } = req.body ?? {};
    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ error: "Title is required." });
    }
    const created = await itemStore.create({
      title: title.trim(),
      status: status || "pending",
    });
    return res.status(201).json(created);
  });

  app.patch("/api/items/:id", async (req, res) => {
    const { status } = req.body ?? {};
    if (!["pending", "in-progress", "completed"].includes(status)) {
      return res.status(400).json({ error: "Invalid status value." });
    }
    const updated = await itemStore.updateStatus(req.params.id, status);
    if (!updated) return res.status(404).json({ error: "Item not found" });
    return res.json(updated);
  });

  app.delete("/api/items/:id", async (req, res) => {
    const removed = await itemStore.remove(req.params.id);
    if (!removed) return res.status(404).json({ error: "Item not found" });
    return res.json({ deleted: req.params.id });
  });

  if (fs.existsSync(clientDistDir)) {
    app.use(express.static(clientDistDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(clientDistDir, "index.html"));
    });
  }

  return app;
}
