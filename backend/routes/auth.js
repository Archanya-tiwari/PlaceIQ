const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

// Mock user store (when MongoDB is unavailable)
const mockUsers = [];

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required" });
    }

    // Try using User model if DB is connected
    try {
      const User = require("../models/User");
      const existing = await User.findOne({ email });
      if (existing) return res.status(400).json({ error: "Email already registered" });

      const user = await User.create({ name, email, password, role: role || "student" });
      const token = jwt.sign(
        { id: user._id, email: user.email, role: user.role },
        process.env.JWT_SECRET || "placeiq_secret",
        { expiresIn: "7d" }
      );

      res.status(201).json({
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role },
      });
    } catch (dbErr) {
      // Fallback mock mode
      const token = jwt.sign(
        { id: Date.now(), email, role: role || "student" },
        process.env.JWT_SECRET || "placeiq_secret",
        { expiresIn: "7d" }
      );
      mockUsers.push({ name, email, role });
      res.status(201).json({
        token,
        user: { id: Date.now(), name, email, role: role || "student" },
        mode: "mock",
      });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    try {
      const User = require("../models/User");
      const user = await User.findOne({ email });
      if (!user) return res.status(401).json({ error: "Invalid credentials" });

      const isMatch = await user.comparePassword(password);
      if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });

      const token = jwt.sign(
        { id: user._id, email: user.email, role: user.role },
        process.env.JWT_SECRET || "placeiq_secret",
        { expiresIn: "7d" }
      );

      res.json({
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role },
      });
    } catch (dbErr) {
      // Mock login
      const token = jwt.sign(
        { id: 1, email, role: "student" },
        process.env.JWT_SECRET || "placeiq_secret",
        { expiresIn: "7d" }
      );
      res.json({
        token,
        user: { id: 1, name: "Demo User", email, role: "student" },
        mode: "mock",
      });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
