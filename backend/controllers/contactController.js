const ContactInquiry = require("../models/ContactInquiry");

async function create(req, res) {
  const { name, email, phone, queryType, subject, message, customizationDetails } = req.body;
  const inquiry = await ContactInquiry.create({
    name,
    email,
    phone: phone || "",
    queryType,
    subject,
    message,
    customizationDetails: queryType === "custom-candles" ? customizationDetails : undefined,
  });
  res.status(201).json({
    message: "Thank you for reaching out! We'll get back to you shortly.",
    referenceId: inquiry.referenceId,
  });
}

async function list(req, res) {
  const inquiries = await ContactInquiry.find().sort({ createdAt: -1 }).lean();
  res.json({ count: inquiries.length, inquiries });
}

module.exports = { create, list };
