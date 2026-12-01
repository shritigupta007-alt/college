import express from "express";

const app = express();
const PORT = process.env.PORT || 3003;
let requestCount = 0;

app.get("/health", (_req, res) => {
  res.json({ status: "healthy", uptimeSeconds: Math.round(process.uptime()) });
});

app.get("/api/info", (_req, res) => {
  requestCount += 1;
  res.json({
    service: "Experiment 10 Dynamic App",
    environment: process.env.NODE_ENV || "development",
    serverTime: new Date().toISOString(),
    visits: requestCount,
  });
});

app.get("/", (_req, res) => {
  requestCount += 1;
  res.type("html").send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dynamic Node.js App — Heroku / AWS Ready</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 680px; margin: 3rem auto; padding: 0 1.25rem; line-height: 1.6; }
    .box { border: 1px solid #cbd5e1; border-radius: 0.75rem; padding: 1.5rem; background: #f8fafc; }
    code { background: #e2e8f0; padding: 0.15rem 0.35rem; border-radius: 0.25rem; }
  </style>
</head>
<body>
  <div class="box">
    <h1>Dynamic Express Server</h1>
    <p>Rendered dynamically on the server at <strong>${new Date().toISOString()}</strong>.</p>
    <p>Total dynamic visits since boot: <strong>${requestCount}</strong></p>
    <p>JSON API endpoint: <a href="/api/info"><code>/api/info</code></a> • Health check: <a href="/health"><code>/health</code></a></p>
  </div>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`Dynamic app listening on http://localhost:${PORT}`);
});
