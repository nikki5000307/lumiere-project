const { loadEnv } = require("./config/env");
const { connectDb } = require("./config/db");
const { createApp } = require("./app");
const { createMailer } = require("./services/mailer");

async function main() {
  const env = loadEnv();
  await connectDb(env.mongoUri);
  const mailer = createMailer(env.mail);
  if (!mailer) console.warn("Email is not configured: contact inquiries will be saved but not emailed.");
  const app = createApp({ clientOrigins: env.clientOrigins, jwtSecret: env.jwtSecret, mailer });
  app.listen(env.port, () => console.log(`API listening on http://localhost:${env.port}`));
}

main().catch((err) => {
  console.error("Failed to start:", err.message);
  process.exit(1);
});
