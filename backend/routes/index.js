const express = require("express");
const rateLimit = require("express-rate-limit");
const { z } = require("zod");
const { requireAdmin, requireCustomer } = require("../middleware/auth");
const { validateBody } = require("../middleware/validate");
const { SHAPES, PALETTES, SCENTS } = require("../services/catalog");
const newsletter = require("../controllers/newsletterController");
const customOrders = require("../controllers/customOrderController");
const auth = require("../controllers/authController");
const customers = require("../controllers/customerController");
const contact = require("../controllers/contactController");

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const limiter = (max) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: "Too many requests. Please try again later." },
  });

const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(254),
  source: z.string().trim().max(50).optional(),
});
const orderSchema = z.object({
  shape: z.enum(SHAPES),
  palette: z.enum(PALETTES),
  scent: z.enum(SCENTS),
});
const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required.").max(200),
});

// bcrypt only uses the first 72 bytes, so cap there rather than silently truncating.
const signupSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(100),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(254),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(20),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .refine(
      (v) => Buffer.byteLength(v) <= 72,
      "Password is too long (72 bytes max).",
    ),
  marketingConsent: z.boolean().optional().default(false),
});

const QUERY_TYPES = [
  "general",
  "order-status",
  "shipping",
  "product-info",
  "custom-candles",
  "bulk-orders",
  "returns",
  "other",
];

const customizationDetailsSchema = z
  .object({
    candleType: z.string().trim().max(100).optional().default(""),
    fragrance: z.string().trim().max(100).optional().default(""),
    color: z.string().trim().max(100).optional().default(""),
    sizeOrQuantity: z.string().trim().max(100).optional().default(""),
    customText: z.string().trim().max(500).optional().default(""),
    occasion: z.string().trim().max(100).optional().default(""),
    budgetRange: z.string().trim().max(100).optional().default(""),
    deliveryDate: z.string().trim().max(50).optional().default(""),
  })
  .optional();

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(100),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(254),
  phone: z
    .string()
    .trim()
    .max(20, "Please enter a valid phone number.")
    .refine(
      (v) => !v || (/^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, "").length >= 7),
      "Please enter a valid phone number.",
    )
    .optional()
    .default(""),
  queryType: z.enum(QUERY_TYPES, {
    errorMap: () => ({ message: "Please select a query type." }),
  }),
  subject: z.string().trim().min(1, "Subject is required.").max(200),
  message: z.string().trim().min(1, "Message is required.").max(5000),
  customizationDetails: customizationDetailsSchema,
});

function buildRouter({ jwtSecret, mailer = null }) {
  const router = express.Router();
  const adminOnly = requireAdmin(jwtSecret);
  const customerOnly = requireCustomer(jwtSecret);

  router.get("/health", (req, res) => res.json({ status: "ok" }));

  router.post(
    "/auth/login",
    limiter(20),
    validateBody(loginSchema),
    asyncHandler(auth.login(jwtSecret)),
  );
  router.get("/auth/me", adminOnly, asyncHandler(auth.me));

  router.post(
    "/newsletter",
    limiter(10),
    validateBody(newsletterSchema),
    asyncHandler(newsletter.subscribe),
  );
  router.get("/newsletter", adminOnly, asyncHandler(newsletter.list));

  router.post(
    "/custom-orders",
    limiter(10),
    validateBody(orderSchema),
    asyncHandler(customOrders.create),
  );
  router.get("/custom-orders", adminOnly, asyncHandler(customOrders.list));

  router.post(
    "/customers/signup",
    limiter(10),
    validateBody(signupSchema),
    asyncHandler(customers.signup(jwtSecret)),
  );
  router.post(
    "/customers/login",
    limiter(20),
    validateBody(loginSchema),
    asyncHandler(customers.login(jwtSecret)),
  );
  router.get("/customers/me", customerOnly, asyncHandler(customers.me));

  router.post(
    "/contact",
    limiter(10),
    validateBody(contactSchema),
    asyncHandler(contact.create(mailer)),
  );
  router.get("/contact", adminOnly, asyncHandler(contact.list));

  return router;
}

module.exports = { buildRouter };
