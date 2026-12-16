const { loadEnv } = require("./config/env");
const { connectDb } = require("./config/db");
const { createApp } = require("./app");

async function main() {
  const env = loadEnv();
  await connectDb(env.mongoUri);
  const app = createApp({ clientOrigins: env.clientOrigins, jwtSecret: env.jwtSecret });
  app.listen(env.port, () => console.log(`API listening on http://localhost:${env.port}`));
}

main().catch((err) => {
  console.error("Failed to start:", err.message);
  process.exit(1);
});
