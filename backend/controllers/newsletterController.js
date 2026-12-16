const Subscriber = require("../models/Subscriber");

async function subscribe(req, res) {
  const { email, source } = req.body;
  const existing = await Subscriber.findOne({ email });
  if (existing) {
    return res.status(200).json({ message: "You're already subscribed.", alreadySubscribed: true });
  }
  try {
    await Subscriber.create({ email, source });
  } catch (err) {
    // Lost a race with a concurrent signup for the same address.
    if (err.code === 11000) {
      return res.status(200).json({ message: "You're already subscribed.", alreadySubscribed: true });
    }
    throw err;
  }
  res.status(201).json({ message: "Welcome to the Glow Club!", alreadySubscribed: false });
}

async function list(req, res) {
  const subscribers = await Subscriber.find().sort({ createdAt: -1 }).lean();
  res.json({ count: subscribers.length, subscribers });
}

module.exports = { subscribe, list };
