// One-off migration: old lowercase contact statuses to the new values. Safe to run more than once.
const mongoose = require("mongoose");
const { loadEnv } = require("../config/env");
const { connectDb } = require("../config/db");
const ContactInquiry = require("../models/ContactInquiry");

const RENAMES = { new: "PENDING", in_progress: "IN_PROGRESS", resolved: "RESOLVED" };

async function main() {
  const env = loadEnv();
  await connectDb(env.mongoUri);
  for (const [from, to] of Object.entries(RENAMES)) {
    const result = await ContactInquiry.updateMany({ status: from }, { status: to }, { timestamps: false });
    console.log(`${from} -> ${to}: ${result.modifiedCount} updated`);
  }
}

main()
  .catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
