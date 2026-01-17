// src/app.js
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const path = require("path");

// ===== ROUTES =====
const authRouter = require("./routes/auth.routes");
const foodRouter = require("./routes/food.routes");
const foodPartnerRoutes = require("./routes/food-partner.routes");

const app = express();

// =====================
// Allowed frontend URLs
// =====================
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
  "http://localhost:5176",
];

// =====================
// CORS configuration
// =====================
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // allow non-browser requests (Postman)
      if (!allowedOrigins.includes(origin)) {
        const msg = `❌ CORS blocked: ${origin} is not allowed.`;
        return callback(new Error(msg), false);
      }
      return callback(null, true);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// =====================
// Middleware
// =====================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// =====================
// Debug: log all requests
// =====================
app.use((req, res, next) => {
  console.log(`➡️ ${req.method} ${req.url}`);
  next();
});

// =====================
// API Routes
// =====================
app.use("/api/auth", authRouter);
app.use("/api/food", foodRouter);
app.use("/api/food-partner", foodPartnerRoutes);

// =====================
// React Frontend (Production)
// =====================
if (process.env.NODE_ENV === "production") {
  const buildPath = path.join(__dirname, "../client/dist"); // adjust if your React build folder is different
  app.use(express.static(buildPath));

  // Serve React index.html for all frontend routes except /api
  app.get("*", (req, res) => {
    if (req.url.startsWith("/api")) {
      return res.status(404).json({ message: "API route not found" });
    }
    res.sendFile(path.join(buildPath, "index.html"));
  });
} else {
  // =====================
  // Test route for development
  // =====================
  app.get("/", (req, res) => res.send("🚀 API is running on Development Mode"));
}

// =====================
// 404 handler for unknown routes
// =====================
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// =====================
// Global error handler
// =====================
app.use((err, req, res, next) => {
  console.error("❌ Global Error:", err.stack);
  res.status(500).json({ message: "Internal server error" });
});

module.exports = app;
