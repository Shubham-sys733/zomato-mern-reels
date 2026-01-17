const mongoose = require("mongoose");

const foodPartnerSchema = new mongoose.Schema(
  {
    businessName: { type: String, required: true, trim: true }, // 👈 changed restaurantName → businessName
    name: { type: String, required: true, trim: true }, // contact person
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const FoodPartner = mongoose.model("FoodPartner", foodPartnerSchema);
module.exports = FoodPartner;
