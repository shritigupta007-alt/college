import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { createBookApp } from "../src/app.js";

describe("Books RESTful CRUD API", () => {
  let server;
  let baseUrl;

  before(async () => {
    const app = createBookApp();
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it("GET /api/books returns initial book list", async () => {
    const res = await fetch(`${baseUrl}/api/books`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.length, 2);
  });

  it("POST /api/books creates a book and validates input", async () => {
    const badRes = await fetch(`${baseUrl}/api/books`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Incomplete" }),
    });
    assert.equal(badRes.status, 400);

    const res = await fetch(`${baseUrl}/api/books`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Designing Data-Intensive Applications",
        author: "Martin Kleppmann",
        year: 2017,
      }),
    });
    assert.equal(res.status, 201);
    const created = await res.json();
    assert.equal(created.id, 3);
    assert.equal(created.author, "Martin Kleppmann");
  });

  it("PUT /api/books/:id updates an existing book", async () => {
    const res = await fetch(`${baseUrl}/api/books/3`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Designing Data-Intensive Applications (2nd Ed)",
        author: "Martin Kleppmann",
        year: 2024,
      }),
    });
    assert.equal(res.status, 200);
    const updated = await res.json();
    assert.equal(updated.year, 2024);
  });

  it("DELETE /api/books/:id removes a book and returns 404 thereafter", async () => {
    const delRes = await fetch(`${baseUrl}/api/books/3`, { method: "DELETE" });
    assert.equal(delRes.status, 200);

    const getRes = await fetch(`${baseUrl}/api/books/3`);
    assert.equal(getRes.status, 404);
  });
});
