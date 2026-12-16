const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: { type: String, required: true, trim: true },
    // Absent for legacy records created before accounts had passwords.
    passwordHash: { type: String, select: false },
    marketingConsent: { type: Boolean, default: false },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Customer", customerSchema);
