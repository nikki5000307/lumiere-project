const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { signToken } = require("../services/tokenService");

// Compared against when the email is unknown so response time doesn't reveal which emails exist.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 10);

function login(jwtSecret) {
  return async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+passwordHash");
    const ok = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH);
    if (!user || !ok) return res.status(401).json({ message: "Invalid email or password." });
    res.json({ token: signToken(user, jwtSecret), user: { id: String(user._id), email: user.email, role: user.role } });
  };
}

async function me(req, res) {
  const user = await User.findById(req.auth.userId);
  if (!user) return res.status(401).json({ message: "Account no longer exists." });
  res.json({ user: { id: String(user._id), email: user.email, role: user.role } });
}

module.exports = { login, me };
