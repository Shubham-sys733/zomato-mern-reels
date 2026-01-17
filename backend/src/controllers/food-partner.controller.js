// food-partner.controller.js
const foodPartnerModel = require('../models/foodPartner.model');
const foodModel = require('../models/food.model');
const mongoose = require('mongoose');

async function getFoodPartnerById(req, res) {
  try {
    const { id: foodPartnerId } = req.params;

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(foodPartnerId)) {
      return res.status(400).json({ message: "Invalid Food Partner ID" });
    }

    // Find food partner
    const foodPartner = await foodPartnerModel.findById(foodPartnerId);
    if (!foodPartner) {
      return res.status(404).json({ message: "Food partner not found" });
    }

    // Get all food items for this partner
    const foodItemsByFoodPartner = await foodModel.find({ foodPartner: foodPartnerId });

    // Return combined response
    res.status(200).json({
      message: "Food partner retrieved successfully",
      foodPartner: {
        ...foodPartner.toObject(),
        foodItems: foodItemsByFoodPartner
      }
    });
  } catch (err) {
    console.error("getFoodPartnerById error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

module.exports = { getFoodPartnerById };
