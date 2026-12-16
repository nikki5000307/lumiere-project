require("dotenv").config();

const required = ["MONGODB_URI", "JWT_SECRET"];

function loadEnv() {
  const missing = required.filter((k) => !process.env[k]);
  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
  if (process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET must be at least 32 characters long");
  }
  return {
    port: Number(process.env.PORT) || 5000,
    isProd: process.env.NODE_ENV === "production",
    mongoUri: process.env.MONGODB_URI,
    jwtSecret: process.env.JWT_SECRET,
    clientOrigins: (process.env.CLIENT_ORIGIN || "http://localhost:3000").split(",").map((s) => s.trim()),
  };
}

module.exports = { loadEnv };
