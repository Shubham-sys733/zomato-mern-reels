const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const FoodPartner = require("../models/foodPartner.model");

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_here";

function getToken(req) {
  if (req.cookies?.token) return req.cookies.token;
  if (req.headers.authorization?.startsWith("Bearer "))
    return req.headers.authorization.split(" ")[1];
  return null;
}

async function authUserMiddleware(req, res, next) {
  const token = getToken(req);
  if (!token) return res.status(401).json({ message: "Not authorized, token required" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ message: "Invalid token" });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token is invalid or expired" });
  }
}

async function authFoodPartnerMiddleware(req, res, next) {
  const token = getToken(req);
  if (!token) return res.status(401).json({ message: "Not authorized, token required" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const partner = await FoodPartner.findById(decoded.id).select("-password");
    if (!partner) return res.status(401).json({ message: "Invalid token" });
    req.foodPartner = partner;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token is invalid or expired" });
  }
}

module.exports = { authUserMiddleware, authFoodPartnerMiddleware };
