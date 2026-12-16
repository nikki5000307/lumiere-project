const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const { loadEnv } = require("../config/env");
const { connectDb } = require("../config/db");
const User = require("../models/User");

async function main() {
  const env = loadEnv();
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  if (!email || password.length < 12) {
    throw new Error("Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters in .env");
  }
  await connectDb(env.mongoUri);
  const passwordHash = await bcrypt.hash(password, 12);
  await User.findOneAndUpdate({ email }, { email, passwordHash, role: "admin" }, { upsert: true, new: true });
  console.log(`Admin account ready: ${email}`);
}

main()
  .catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
