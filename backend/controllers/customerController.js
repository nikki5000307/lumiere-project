const bcrypt = require("bcryptjs");
const Customer = require("../models/Customer");
const { signToken } = require("../services/tokenService");

const BCRYPT_ROUNDS = 12;
// Compared against when the email is unknown so response time doesn't reveal which emails exist.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", BCRYPT_ROUNDS);

const publicCustomer = (c) => ({
  id: String(c._id),
  name: c.name,
  email: c.email,
  phone: c.phone,
  marketingConsent: !!c.marketingConsent,
});

const issueToken = (c, secret) =>
  signToken({ _id: c._id, role: "customer" }, secret);

const EXISTS = {
  message: "An account with this email already exists. Please sign in instead.",
  errors: { email: "An account with this email already exists." },
};

function signup(jwtSecret) {
  return async (req, res) => {
    const { name, email, phone, password, marketingConsent } = req.body;
    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

    const existing = await Customer.findOne({ email }).select("+passwordHash");
    if (existing) {
      if (existing.passwordHash) return res.status(409).json(EXISTS);
      // Legacy record from before passwords existed: let the first sign-up claim it.
      existing.name = name;
      existing.phone = phone;
      existing.passwordHash = passwordHash;
      if (marketingConsent) existing.marketingConsent = true;
      await existing.save();
      return res.status(200).json({
        message: "Welcome back to Lumière! Your account is ready.",
        token: issueToken(existing, jwtSecret),
        customer: publicCustomer(existing),
      });
    }

    let customer;
    try {
      customer = await Customer.create({
        name,
        email,
        phone,
        passwordHash,
        marketingConsent,
      });
    } catch (err) {
      if (err.code === 11000) return res.status(409).json(EXISTS);
      throw err;
    }
    res.status(201).json({
      message: "Welcome to Lumière! We're glad you're here.",
      token: issueToken(customer, jwtSecret),
      customer: publicCustomer(customer),
    });
  };
}

function login(jwtSecret) {
  return async (req, res) => {
    const { email, password } = req.body;
    const customer = await Customer.findOne({ email }).select("+passwordHash");
    const ok = await bcrypt.compare(
      password,
      customer?.passwordHash || DUMMY_HASH,
    );
    if (!customer || !customer.passwordHash || !ok) {
      return res.status(401).json({ message: "Invalid email or password." });
    }
    res.json({
      message: `Welcome back, ${customer.name.split(" ")[0]}!`,
      token: issueToken(customer, jwtSecret),
      customer: publicCustomer(customer),
    });
  };
}

async function me(req, res) {
  const customer = await Customer.findById(req.auth.userId);
  if (!customer)
    return res.status(401).json({ message: "Account no longer exists." });
  res.json({ customer: publicCustomer(customer) });
}

module.exports = { signup, login, me };
