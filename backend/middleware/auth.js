const { verifyToken } = require("../services/tokenService");

/** Factory so the JWT secret comes from validated config rather than process.env at call time. */
function requireAdmin(jwtSecret) {
  return (req, res, next) => {
    const header = req.headers.authorization || "";
    const [scheme, token] = header.split(" ");
    if (scheme !== "Bearer" || !token) {
      return res.status(401).json({ message: "Authentication required." });
    }
    try {
      const payload = verifyToken(token, jwtSecret);
      if (payload.role !== "admin") return res.status(403).json({ message: "Forbidden." });
      req.auth = { userId: payload.sub, role: payload.role };
      next();
    } catch {
      res.status(401).json({ message: "Invalid or expired token." });
    }
  };
}

module.exports = { requireAdmin };
