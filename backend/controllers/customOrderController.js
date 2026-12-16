const CustomOrder = require("../models/CustomOrder");
const { CUSTOM_CANDLE_PRICE_CENTS } = require("../services/catalog");

async function create(req, res) {
  const { shape, palette, scent } = req.body;
  const order = await CustomOrder.create({ shape, palette, scent, priceCents: CUSTOM_CANDLE_PRICE_CENTS });
  res.status(201).json({ message: "Your custom wax creation is in the pour queue!", orderId: String(order._id) });
}

async function list(req, res) {
  const orders = await CustomOrder.find().sort({ createdAt: -1 }).lean();
  res.json({ count: orders.length, orders });
}

module.exports = { create, list };
