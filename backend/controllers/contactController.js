const ContactInquiry = require("../models/ContactInquiry");

/** Runs after the response is sent. A mail failure is recorded, never surfaced to the visitor. */
async function notifyAdmin(mailer, inquiry) {
  let emailStatus = "SENT";
  try {
    await mailer.sendContactNotification(inquiry);
  } catch (err) {
    emailStatus = "FAILED";
    console.error(`Contact email failed for ${inquiry.referenceId}:`, err.message);
  }
  try {
    await ContactInquiry.updateOne({ _id: inquiry._id }, { emailStatus });
  } catch (err) {
    console.error(`Could not record email status for ${inquiry.referenceId}:`, err.message);
  }
}

function create(mailer) {
  return async (req, res) => {
    const { name, email, phone, queryType, subject, message, customizationDetails } = req.body;
    const inquiry = await ContactInquiry.create({
      name,
      email,
      phone: phone || "",
      queryType,
      subject,
      message,
      customizationDetails: queryType === "custom-candles" ? customizationDetails : undefined,
      emailStatus: mailer ? "PENDING" : "SKIPPED",
    });
    res.status(201).json({
      message: "Thank you for reaching out! We'll get back to you shortly.",
      referenceId: inquiry.referenceId,
    });

    if (mailer) void notifyAdmin(mailer, inquiry);
    else console.warn(`Email not configured; inquiry ${inquiry.referenceId} was saved only.`);
  };
}

async function list(req, res) {
  const inquiries = await ContactInquiry.find().sort({ createdAt: -1 }).lean();
  res.json({ count: inquiries.length, inquiries });
}

module.exports = { create, list };
