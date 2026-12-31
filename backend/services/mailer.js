const nodemailer = require("nodemailer");

const DETAIL_LABELS = {
  candleType: "Candle type",
  fragrance: "Fragrance",
  color: "Color",
  sizeOrQuantity: "Size or quantity",
  customText: "Custom text",
  occasion: "Occasion",
  budgetRange: "Budget range",
  deliveryDate: "Delivery date",
};

/** Plain text only, so nothing a visitor types is ever interpreted as HTML. */
function formatInquiry(inquiry) {
  const lines = [
    `Reference: ${inquiry.referenceId}`,
    `Submitted: ${new Date(inquiry.createdAt).toISOString()}`,
    `Status: ${inquiry.status}`,
    "",
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone || "Not provided"}`,
    `Query type: ${inquiry.queryType}`,
    `Subject: ${inquiry.subject}`,
    "",
    "Message:",
    inquiry.message,
  ];

  const details = Object.entries(DETAIL_LABELS)
    .filter(([key]) => inquiry.customizationDetails?.[key])
    .map(([key, label]) => `${label}: ${inquiry.customizationDetails[key]}`);
  if (details.length) lines.push("", "Customization details:", ...details);

  return lines.join("\n");
}

/** Returns null when email is not configured, so the API can still run without it. */
function createMailer(config, transport) {
  const { host, port, user, pass, from, adminEmail } = config || {};
  if (!host || !user || !pass || !adminEmail) return null;

  const smtp =
    transport ||
    nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: { user, pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });

  return {
    sendContactNotification(inquiry) {
      return smtp.sendMail({
        from: from || user,
        to: adminEmail,
        replyTo: { name: inquiry.name, address: inquiry.email },
        subject: `[Lumière contact] ${inquiry.subject} (${inquiry.referenceId})`.replace(/[\r\n]+/g, " "),
        text: formatInquiry(inquiry),
      });
    },
  };
}

module.exports = { createMailer };
