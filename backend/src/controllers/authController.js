const User = require("../models/user.model");
const FoodPartner = require("../models/foodPartner.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_here";

// =====================
// Helper: create JWT & set cookie
// =====================
const sendToken = (res, payload) => {
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
  return token;
};

// =====================
// User Register / Login / Logout
// =====================
const registerUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password)
      return res.status(400).json({ message: "All fields are required" });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ fullName, email, password: hashedPassword });
    await user.save();

    res.status(201).json({ message: "User registered successfully", user });
  } catch (err) {
    console.error("RegisterUser error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Login attempt:", email); // 🔹 Debug

    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    const token = sendToken(res, { id: user._id });

    res.status(200).json({
      message: "Login successful",
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email },
    });
  } catch (err) {
    console.error("LoginUser error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

const logoutUser = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
  res.status(200).json({ message: "User logged out successfully" });
};

// =====================
// Food Partner Register / Login / Logout
// =====================
const registerFoodPartner = async (req, res) => {
  try {
    const { businessName, name, email, password, phone, address } = req.body;
    if (!businessName || !name || !email || !password || !phone || !address)
      return res.status(400).json({ message: "All fields are required" });

    const existing = await FoodPartner.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const partner = new FoodPartner({
      businessName,
      name,
      email,
      password: hashedPassword,
      phone,
      address,
    });
    await partner.save();

    res
      .status(201)
      .json({ message: "Food Partner registered successfully", partner });
  } catch (err) {
    console.error("RegisterFoodPartner error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

const loginFoodPartner = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Food Partner login attempt:", email); // 🔹 Debug

    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const partner = await FoodPartner.findOne({ email });
    if (!partner)
      return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, partner.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    const token = sendToken(res, { id: partner._id });

    res.status(200).json({
      message: "Login successful",
      token,
      partner: {
        id: partner._id,
        name: partner.name,
        businessName: partner.businessName,
        email: partner.email,
      },
    });
  } catch (err) {
    console.error("LoginFoodPartner error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

const logoutFoodPartner = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
  res.status(200).json({ message: "Food Partner logged out successfully" });
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner,
};
