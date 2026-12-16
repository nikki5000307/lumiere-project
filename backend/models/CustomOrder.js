const mongoose = require("mongoose");

const customOrderSchema = new mongoose.Schema(
  {
    shape: { type: String, required: true },
    palette: { type: String, required: true },
    scent: { type: String, required: true },
    priceCents: { type: Number, required: true },
    status: { type: String, enum: ["queued", "poured", "shipped", "cancelled"], default: "queued" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("CustomOrder", customOrderSchema);
