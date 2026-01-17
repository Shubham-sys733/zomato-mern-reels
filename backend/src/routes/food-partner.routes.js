// src/routes/food-partner.routes.js
console.log("food-partner.routes.js loaded");

const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const foodPartnerController = require("../controllers/food-partner.controller");

// =====================
// GET food partner by ID
// =====================
// For testing in Postman without JWT, comment out authMiddleware
router.get(
  "/:id",
  // authMiddleware.authUserMiddleware, // ✅ comment this out if testing without token
  foodPartnerController.getFoodPartnerById
);

module.exports = router;
