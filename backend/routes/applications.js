const express = require("express");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const Application = require("../models/Application");
    const apps = await Application.find()
      .populate("student", "name email")
      .populate("job", "title companyName");
    res.json(apps);
  } catch {
    res.json([
      { _id: "1", studentName: "Arjun Mehta", jobTitle: "SDE Intern", company: "Google", status: "Interview", matchScore: 92, createdAt: new Date() },
      { _id: "2", studentName: "Arjun Mehta", jobTitle: "Frontend Eng", company: "Stripe", status: "Applied", matchScore: 95, createdAt: new Date() },
    ]);
  }
});

router.post("/", async (req, res) => {
  try {
    const Application = require("../models/Application");
    const app = await Application.create(req.body);
    res.status(201).json(app);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.patch("/:id/status", async (req, res) => {
  try {
    const Application = require("../models/Application");
    const app = await Application.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
        $push: { timeline: { status: req.body.status, note: req.body.note } },
      },
      { new: true }
    );
    res.json(app);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
