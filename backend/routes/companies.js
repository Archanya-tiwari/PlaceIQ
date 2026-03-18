const express = require("express");
const router = express.Router();

const mockCompanies = [
  { _id: "1", name: "Google", color: "#4285F4", headquarters: "California, USA", founded: "1998", employees: "180,000+", openings: 23 },
  { _id: "2", name: "Microsoft", color: "#00BCF2", headquarters: "Washington, USA", founded: "1975", employees: "220,000+", openings: 18 },
  { _id: "3", name: "Amazon", color: "#FF9900", headquarters: "Washington, USA", founded: "1994", employees: "1,500,000+", openings: 31 },
  { _id: "4", name: "OpenAI", color: "#10A37F", headquarters: "San Francisco, USA", founded: "2015", employees: "1,500+", openings: 14 },
  { _id: "5", name: "Razorpay", color: "#2D6CDF", headquarters: "Bangalore, India", founded: "2014", employees: "3,000+", openings: 17 },
  { _id: "6", name: "Stripe", color: "#635BFF", headquarters: "San Francisco, USA", founded: "2010", employees: "8,000+", openings: 9 },
];

router.get("/", async (req, res) => {
  try {
    const Company = require("../models/Company");
    const companies = await Company.find().sort({ openings: -1 });
    res.json(companies);
  } catch {
    res.json(mockCompanies);
  }
});

router.get("/:id", async (req, res) => {
  try {
    const Company = require("../models/Company");
    const company = await Company.findById(req.params.id);
    res.json(company || mockCompanies.find((c) => c._id === req.params.id) || {});
  } catch {
    res.json(mockCompanies.find((c) => c._id === req.params.id) || {});
  }
});

router.post("/", async (req, res) => {
  try {
    const Company = require("../models/Company");
    const company = await Company.create(req.body);
    res.status(201).json(company);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
