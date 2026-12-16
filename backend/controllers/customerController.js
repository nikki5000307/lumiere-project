const Customer = require("../models/Customer");

async function register(req, res) {
  const { name, email, phone, marketingConsent } = req.body;
  const existing = await Customer.findOne({ email });
  if (existing) {
    // Update name/phone if changed, never downgrade consent
    existing.name = name;
    existing.phone = phone;
    if (marketingConsent) existing.marketingConsent = true;
    await existing.save();
    return res.status(200).json({ message: "Welcome back to Lumière!", returning: true });
  }
  try {
    await Customer.create({ name, email, phone, marketingConsent });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(200).json({ message: "Welcome back to Lumière!", returning: true });
    }
    throw err;
  }
  res.status(201).json({ message: "Welcome to Lumière! We're glad you're here.", returning: false });
}

module.exports = { register };
