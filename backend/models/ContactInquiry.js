const mongoose = require("mongoose");
const crypto = require("crypto");

const customizationSchema = new mongoose.Schema(
  {
    candleType: { type: String, trim: true },
    fragrance: { type: String, trim: true },
    color: { type: String, trim: true },
    sizeOrQuantity: { type: String, trim: true },
    customText: { type: String, trim: true },
    occasion: { type: String, trim: true },
    budgetRange: { type: String, trim: true },
    deliveryDate: { type: String, trim: true },
  },
  { _id: false },
);

const contactInquirySchema = new mongoose.Schema(
  {
    referenceId: {
      type: String,
      required: true,
      unique: true,
      default: () => `LUM-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: "", trim: true },
    queryType: {
      type: String,
      required: true,
      enum: ["general", "order-status", "shipping", "product-info", "custom-candles", "bulk-orders", "returns", "other"],
    },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    customizationDetails: { type: customizationSchema, default: undefined },
    status: { type: String, enum: ["PENDING", "IN_PROGRESS", "RESOLVED"], default: "PENDING" },
    // Outcome of the admin notification, so failed sends can be found and followed up.
    emailStatus: { type: String, enum: ["PENDING", "SENT", "FAILED", "SKIPPED"], default: "PENDING" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("ContactInquiry", contactInquirySchema);
