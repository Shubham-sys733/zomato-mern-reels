const Food = require("../models/food.model");
const { v4: uuidv4 } = require("uuid");

// =====================
// Create food (food partner only)
// =====================
async function createFood(req, res) {
  try {
    const { name, price } = req.body;

    if (!name || !price) {
      return res.status(400).json({ message: "Name and price required" });
    }

    const foodItem = await Food.create({
      name,
      price,
      foodPartner: req.foodPartner._id
    });

    res.status(201).json({
      message: "Food item created successfully",
      food: foodItem
    });

  } catch (err) {
    console.error("createFood error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

// =====================
// Get all food (public)
// =====================
async function getAllFood(req, res) {
  try {
    const foods = await Food.find().populate("foodPartner", "businessName");
    res.status(200).json({ foods });
  } catch (err) {
    console.error("getAllFood error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { createFood, getAllFood };
