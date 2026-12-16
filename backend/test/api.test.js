// Route-level smoke tests. Mongoose models are stubbed so no database is needed.
const test = require("node:test");
const assert = require("node:assert/strict");
const bcrypt = require("bcryptjs");
const Subscriber = require("../models/Subscriber");
const CustomOrder = require("../models/CustomOrder");
const User = require("../models/User");
const { createApp } = require("../app");
const { signToken } = require("../services/tokenService");

const SECRET = "x".repeat(40);
let server;
let base;
const subscribers = new Map();

test.before(async () => {
  Subscriber.findOne = async ({ email }) => subscribers.get(email) || null;
  Subscriber.create = async (doc) => {
    subscribers.set(doc.email, doc);
    return doc;
  };
  Subscriber.find = () => ({ sort: () => ({ lean: async () => [...subscribers.values()] }) });
  CustomOrder.create = async () => ({ _id: "order123" });
  const hash = bcrypt.hashSync("correct-horse-battery", 4);
  User.findOne = ({ email }) => ({
    select: async () => (email === "admin@example.com" ? { _id: "u1", email, role: "admin", passwordHash: hash } : null),
  });
  const app = createApp({ clientOrigins: ["http://localhost:3000"], jwtSecret: SECRET });
  await new Promise((r) => (server = app.listen(0, r)));
  base = `http://localhost:${server.address().port}`;
});
test.after(() => server.close());

const post = (path, body, headers = {}) =>
  fetch(base + path, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });

test("health", async () => {
  assert.equal((await fetch(`${base}/api/health`)).status, 200);
});

test("newsletter: validates, creates, then reports duplicate", async () => {
  const bad = await post("/api/newsletter", { email: "nope" });
  assert.equal(bad.status, 400);
  assert.ok((await bad.json()).errors.email);

  const first = await post("/api/newsletter", { email: "Hi@Example.com" });
  assert.equal(first.status, 201);
  const again = await post("/api/newsletter", { email: "hi@example.com" });
  assert.equal(again.status, 200);
  assert.equal((await again.json()).alreadySubscribed, true);
});

test("custom orders: rejects unknown options, accepts valid", async () => {
  assert.equal((await post("/api/custom-orders", { shape: "Cube", palette: "x", scent: "y" })).status, 400);
  const ok = await post("/api/custom-orders", {
    shape: "Wave Helix",
    palette: "Cotton Blossom Palette",
    scent: "Strawberry Milk & Sweet Amber",
  });
  assert.equal(ok.status, 201);
  assert.equal((await ok.json()).orderId, "order123");
});

test("admin endpoints require a valid admin JWT", async () => {
  assert.equal((await fetch(`${base}/api/newsletter`)).status, 401);
  assert.equal((await fetch(`${base}/api/newsletter`, { headers: { Authorization: "Bearer junk" } })).status, 401);
  const token = signToken({ _id: "u1", role: "admin" }, SECRET);
  const res = await fetch(`${base}/api/newsletter`, { headers: { Authorization: `Bearer ${token}` } });
  assert.equal(res.status, 200);
});

test("login: wrong password 401, right password returns token without hash", async () => {
  assert.equal((await post("/api/auth/login", { email: "admin@example.com", password: "wrong" })).status, 401);
  assert.equal((await post("/api/auth/login", { email: "ghost@example.com", password: "whatever" })).status, 401);
  const ok = await post("/api/auth/login", { email: "admin@example.com", password: "correct-horse-battery" });
  assert.equal(ok.status, 200);
  const body = await ok.json();
  assert.ok(body.token);
  assert.equal(body.user.passwordHash, undefined);
});

test("unknown route returns JSON 404", async () => {
  const res = await fetch(`${base}/api/nope`);
  assert.equal(res.status, 404);
  assert.ok((await res.json()).message);
});
