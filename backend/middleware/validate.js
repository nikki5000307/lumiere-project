/** Validate req.body against a zod schema; replaces req.body with the parsed value. */
function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const errors = {};
      for (const issue of result.error.issues) {
        errors[issue.path.join(".") || "body"] ??= issue.message;
      }
      return res.status(400).json({ message: "Please check the highlighted fields.", errors });
    }
    req.body = result.data;
    next();
  };
}

module.exports = { validateBody };
