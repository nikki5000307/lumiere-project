const jwt = require("jsonwebtoken");

const EXPIRES_IN = "7d";

function signToken(user, secret) {
  return jwt.sign({ sub: String(user._id), role: user.role }, secret, { expiresIn: EXPIRES_IN });
}

function verifyToken(token, secret) {
  return jwt.verify(token, secret);
}

module.exports = { signToken, verifyToken };
