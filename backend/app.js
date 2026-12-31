const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { buildRouter } = require("./routes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

function createApp({ clientOrigins, jwtSecret, mailer }) {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: clientOrigins }));
  // 32kb leaves room for a 5,000-character contact message in any script.
  app.use(express.json({ limit: "32kb" }));
  app.use("/api", buildRouter({ jwtSecret, mailer }));
  app.use(notFound);
  app.use(errorHandler);
  return app;
}

module.exports = { createApp };
