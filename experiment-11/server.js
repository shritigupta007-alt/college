import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import compression from "compression";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "dist");

export function createOptimizedApp() {
  if (!fs.existsSync(distDir)) {
    throw new Error("dist/ not found. Run 'npm run build' first.");
  }

  const app = express();
  app.set("etag", "strong");
  app.use(compression());

  // Aggressive immutable browser caching for minified assets and images
  app.use(
    express.static(distDir, {
      etag: true,
      lastModified: true,
      setHeaders(res, filePath) {
        if (filePath.endsWith(".html")) {
          res.setHeader("Cache-Control", "no-cache");
        } else if (
          filePath.endsWith(".min.css") ||
          filePath.endsWith(".min.js") ||
          filePath.endsWith(".svg")
        ) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
      },
    })
  );

  return app;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const PORT = process.env.PORT || 3004;
  const app = createOptimizedApp();
  app.listen(PORT, () => {
    console.log(`Optimized server running on http://localhost:${PORT}`);
  });
}
