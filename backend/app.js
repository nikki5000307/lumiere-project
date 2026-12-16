const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { buildRouter } = require("./routes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

function createApp({ clientOrigins, jwtSecret }) {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: clientOrigins }));
  app.use(express.json({ limit: "10kb" }));
  app.use("/api", buildRouter({ jwtSecret }));
  app.use(notFound);
  app.use(errorHandler);
  return app;
}

module.exports = { createApp };
