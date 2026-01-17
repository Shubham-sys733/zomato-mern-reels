const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },   // ✅ price add
  description: { type: String },

  // ✅ Video optional kar diya
  video: { type: String, default: "" },

  foodPartner: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'FoodPartner',
    required: true
  },

}, { timestamps: true });

const Food = mongoose.model('Food', foodSchema);
module.exports = Food;
