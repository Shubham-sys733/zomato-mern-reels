const express = require("express");
const multer = require("multer");
const foodController = require("../controllers/food.controller");
const { authFoodPartnerMiddleware } = require("../middlewares/auth.middleware");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Create food item
router.post(
  "/add",
  authFoodPartnerMiddleware,
  upload.single("video"),
  foodController.createFood
);

// Get all food
router.get("/", foodController.getAllFood);

module.exports = router;
