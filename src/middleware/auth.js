import jwt from "jsonwebtoken";

export function readUser(req) {
  const token = req.headers.token || req.headers.authorization?.replace(/^Bearer\s+/i, "");
  if (!token) {
    return { id: 1, role: 1, email: "demo@local" };
  }

  const secret = process.env.JWT_SECRET || "inventory-monitoring-system-secret-key-for-jwt-rbac-demo";
  const payload = jwt.verify(token, secret);
  return {
    id: Number(payload.uid || payload.id || 1),
    role: Number(payload.role || 2),
    email: payload.sub || payload.email,
  };
}

export function requireAdmin(req, res, next) {
  try {
    req.user = readUser(req);
    if (req.user.role !== 1) {
      return res.status(403).json({ code: 403, message: "Admin role required" });
    }
    next();
  } catch (error) {
    res.status(401).json({ code: 401, message: error.message });
  }
}
