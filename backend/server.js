require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/auth");
const jobRoutes = require("./routes/jobs");
const companyRoutes = require("./routes/companies");
const applicationRoutes = require("./routes/applications");
const analyticsRoutes = require("./routes/analytics");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json({ limit: "10mb" }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: { error: "Too many requests, please try again later." },
  })
);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/analytics", analyticsRoutes);

// Health checks & Root
app.get("/", (req, res) => {
  res.json({ message: "👋 Welcome to the PlaceIQ Backend API! The server is running successfully." });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Connect to MongoDB and start server
async function start() {
  try {
    const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/placeiq";
    await mongoose.connect(mongoUri);
    console.log("✅ Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`🚀 PlaceIQ API server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to connect to MongoDB:", err.message);
    console.log("⚠️  Starting server without database (mock mode)...");

    app.listen(PORT, () => {
      console.log(`🚀 PlaceIQ API server running on http://localhost:${PORT} (no DB)`);
    });
  }
}

start();
