// Route-level smoke tests. Mongoose models are stubbed so no database is needed.
const test = require("node:test");
const assert = require("node:assert/strict");
const bcrypt = require("bcryptjs");
const Subscriber = require("../models/Subscriber");
const CustomOrder = require("../models/CustomOrder");
const User = require("../models/User");
const { createApp } = require("../app");
const ContactInquiry = require("../models/ContactInquiry");
const { createMailer } = require("../services/mailer");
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

test("contact: validates, saves as PENDING, and survives a mail failure", async () => {
  const saved = [];
  const statuses = [];
  const sent = [];
  let failMail = false;
  ContactInquiry.create = async (doc) => {
    const inquiry = new ContactInquiry(doc);
    inquiry.createdAt = new Date();
    saved.push(inquiry);
    return inquiry;
  };
  ContactInquiry.updateOne = async (_filter, update) => statuses.push(update.emailStatus);
  const mailer = createMailer(
    { host: "smtp.test", port: 587, user: "site@example.com", pass: "x", adminEmail: "owner@example.com" },
    {
      sendMail: async (mail) => {
        if (failMail) throw new Error("SMTP down");
        sent.push(mail);
      },
    },
  );
  const app = createApp({ clientOrigins: [], jwtSecret: SECRET, mailer });
  const mailServer = await new Promise((r) => {
    const s = app.listen(0, () => r(s));
  });
  const submit = (body) =>
    fetch(`http://localhost:${mailServer.address().port}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  const valid = {
    name: "Priya",
    email: "priya@example.com",
    phone: "+91 98765 43210",
    queryType: "general",
    subject: "Hello",
    message: "नमस्ते".repeat(800),
  };

  try {
    const bad = await submit({ phone: "abc" });
    assert.equal(bad.status, 400);
    const { errors } = await bad.json();
    for (const field of ["name", "email", "phone", "queryType", "subject", "message"]) assert.ok(errors[field], field);
    assert.equal(saved.length, 0);

    assert.equal((await submit(valid)).status, 201);
    await new Promise((r) => setImmediate(r));
    assert.equal(saved[0].status, "PENDING");
    assert.equal(sent[0].to, "owner@example.com");
    for (const value of [valid.name, valid.email, valid.phone, valid.queryType, valid.subject, valid.message]) {
      assert.ok(sent[0].text.includes(value));
    }

    failMail = true;
    assert.equal((await submit(valid)).status, 201);
    await new Promise((r) => setImmediate(r));
    assert.equal(saved.length, 2);
    assert.deepEqual(statuses, ["SENT", "FAILED"]);
  } finally {
    mailServer.close();
  }
});

test("unknown route returns JSON 404", async () => {
  const res = await fetch(`${base}/api/nope`);
  assert.equal(res.status, 404);
  assert.ok((await res.json()).message);
});
