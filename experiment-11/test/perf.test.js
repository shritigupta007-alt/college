import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createOptimizedApp } from "../server.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, "..");

describe("Performance Optimization Build & Server", () => {
  let server;
  let baseUrl;

  before(async () => {
    const app = createOptimizedApp();
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        baseUrl = `http://127.0.0.1:${server.address().port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it("minifies CSS and JS smaller than source", () => {
    const srcCss = fs.statSync(path.join(rootDir, "src", "styles.css")).size;
    const minCss = fs.statSync(path.join(rootDir, "dist", "styles.min.css")).size;
    const srcJs = fs.statSync(path.join(rootDir, "src", "app.js")).size;
    const minJs = fs.statSync(path.join(rootDir, "dist", "app.min.js")).size;

    assert.ok(minCss < srcCss);
    assert.ok(minJs < srcJs);
  });

  it("serves HTML with no-cache and lazy-loaded images, and static assets with immutable Cache-Control", async () => {
    const htmlRes = await fetch(`${baseUrl}/`);
    assert.equal(htmlRes.status, 200);
    assert.equal(htmlRes.headers.get("cache-control"), "no-cache");
    const html = await htmlRes.text();
    assert.ok(html.includes('loading="lazy"'));
    assert.ok(html.includes("styles.min.css"));

    const cssRes = await fetch(`${baseUrl}/styles.min.css`);
    assert.equal(cssRes.status, 200);
    assert.equal(cssRes.headers.get("cache-control"), "public, max-age=31536000, immutable");
    assert.ok(cssRes.headers.get("etag"));
  });
});
