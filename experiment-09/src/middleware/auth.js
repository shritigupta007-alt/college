import jwt from "jsonwebtoken";

export function extractToken(req) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }
  if (req.cookies && req.cookies.token) {
    return req.cookies.token;
  }
  return null;
}

export function createAuthMiddleware({ jwtSecret, revokedTokens }) {
  return function requireAuth(req, res, next) {
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({ error: "Authentication required" });
    }
    if (revokedTokens.has(token)) {
      return res.status(401).json({ error: "Token has been logged out" });
    }

    try {
      const payload = jwt.verify(token, jwtSecret);
      req.user = payload;
      req.token = token;
      return next();
    } catch {
      return res.status(401).json({ error: "Invalid or expired token" });
    }
  };
}
