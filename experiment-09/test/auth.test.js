import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcryptjs";
import { createAuthApp } from "../src/app.js";

function createInMemoryUserStore() {
  const users = [];
  let seq = 1;

  return {
    async findByEmail(email) {
      return users.find((u) => u.email === email) || null;
    },
    async findById(id) {
      return users.find((u) => String(u._id) === String(id)) || null;
    },
    async createUser({ name, email, password }) {
      const passwordHash = await bcrypt.hash(password, 10);
      const user = {
        _id: String(seq++),
        name,
        email,
        password: passwordHash,
        comparePassword(candidate) {
          return bcrypt.compare(candidate, passwordHash);
        },
      };
      users.push(user);
      return user;
    },
  };
}

describe("JWT Authentication API", () => {
  let server;
  let baseUrl;

  before(async () => {
    const app = createAuthApp({
      userStore: createInMemoryUserStore(),
      jwtSecret: "test-secret",
    });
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

  it("registers, logs in, accesses protected /me, and invalidates token on logout", async () => {
    const regRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Shriti",
        email: "shriti@example.com",
        password: "password123",
      }),
    });
    assert.equal(regRes.status, 201);
    const regData = await regRes.json();
    assert.ok(regData.token);

    const dupRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Shriti",
        email: "shriti@example.com",
        password: "password123",
      }),
    });
    assert.equal(dupRes.status, 409);

    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "shriti@example.com",
        password: "password123",
      }),
    });
    assert.equal(loginRes.status, 200);
    const { token } = await loginRes.json();

    const meRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(meRes.status, 200);
    const meData = await meRes.json();
    assert.equal(meData.user.email, "shriti@example.com");

    const logoutRes = await fetch(`${baseUrl}/api/auth/logout`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(logoutRes.status, 200);

    const afterLogoutRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(afterLogoutRes.status, 401);
  });
});
