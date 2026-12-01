import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { createMernApp } from "../src/app.js";

function createInMemoryItemStore() {
  const items = [];
  let seq = 1;

  return {
    async list() {
      return [...items];
    },
    async create({ title, status }) {
      const item = { _id: String(seq++), title, status };
      items.unshift(item);
      return item;
    },
    async updateStatus(id, status) {
      const item = items.find((i) => i._id === id);
      if (!item) return null;
      item.status = status;
      return item;
    },
    async remove(id) {
      const idx = items.findIndex((i) => i._id === id);
      if (idx === -1) return null;
      return items.splice(idx, 1)[0];
    },
  };
}

describe("MERN Backend API", () => {
  let server;
  let baseUrl;

  before(async () => {
    const app = createMernApp({ itemStore: createInMemoryItemStore() });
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

  it("supports create, list, update status, and delete", async () => {
    const createRes = await fetch(`${baseUrl}/api/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Deploy MERN to cloud" }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.equal(created.status, "pending");

    const patchRes = await fetch(`${baseUrl}/api/items/${created._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "completed" }),
    });
    assert.equal(patchRes.status, 200);
    const updated = await patchRes.json();
    assert.equal(updated.status, "completed");

    const listRes = await fetch(`${baseUrl}/api/items`);
    const list = await listRes.json();
    assert.equal(list.length, 1);

    const delRes = await fetch(`${baseUrl}/api/items/${created._id}`, {
      method: "DELETE",
    });
    assert.equal(delRes.status, 200);
  });
});
