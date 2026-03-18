const express = require("express");
const router = express.Router();

const mockJobs = [
  { _id: "1", title: "Software Engineering Intern", companyName: "Google", type: "Internship", location: "Bangalore, India", salary: "₹80,000/mo", duration: "3 months", skills: ["Python", "ML", "TensorFlow"], description: "Join Google's engineering team building next-gen ML infrastructure.", isActive: true, applicants: 234, createdAt: new Date() },
  { _id: "2", title: "Full Stack Developer", companyName: "Microsoft", type: "Full-time", location: "Hyderabad, India", salary: "₹32 LPA", duration: "Permanent", skills: ["React", "Node.js", "Azure"], description: "Build scalable cloud solutions with Microsoft Azure.", isActive: true, applicants: 189, createdAt: new Date() },
  { _id: "3", title: "Frontend Engineer", companyName: "Stripe", type: "Full-time", location: "Remote", salary: "₹45 LPA", duration: "Permanent", skills: ["React", "TypeScript", "CSS"], description: "Build beautiful financial UIs for millions.", isActive: true, applicants: 312, createdAt: new Date() },
  { _id: "4", title: "ML Research Intern", companyName: "OpenAI", type: "Internship", location: "Remote", salary: "$8,000/mo", duration: "4 months", skills: ["Python", "PyTorch", "LLMs"], description: "Work on cutting-edge AI research.", isActive: true, applicants: 567, createdAt: new Date() },
  { _id: "5", title: "Product Manager Intern", companyName: "Razorpay", type: "Internship", location: "Bangalore, India", salary: "₹50,000/mo", duration: "6 months", skills: ["SQL", "Analytics", "Figma"], description: "Drive product decisions for India's leading fintech platform.", isActive: true, applicants: 143, createdAt: new Date() },
  { _id: "6", title: "Data Scientist", companyName: "Flipkart", type: "Full-time", location: "Bangalore, India", salary: "₹28 LPA", duration: "Permanent", skills: ["Python", "Spark", "ML"], description: "Analyze billions of transactions and build predictive models.", isActive: true, applicants: 201, createdAt: new Date() },
];

// GET all jobs
router.get("/", async (req, res) => {
  try {
    const Job = require("../models/Job");
    const { type, search, page = 1, limit = 20 } = req.query;
    const query = { isActive: true };
    if (type && type !== "All") query.type = type;
    if (search) query.$text = { $search: search };

    const jobs = await Job.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await Job.countDocuments(query);

    res.json({ jobs, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch {
    res.json({ jobs: mockJobs, total: mockJobs.length, page: 1, pages: 1, mode: "mock" });
  }
});

// GET single job
router.get("/:id", async (req, res) => {
  try {
    const Job = require("../models/Job");
    const job = await Job.findById(req.params.id);
    res.json(job || mockJobs.find((j) => j._id === req.params.id) || {});
  } catch {
    res.json(mockJobs.find((j) => j._id === req.params.id) || {});
  }
});

// POST new job
router.post("/", async (req, res) => {
  try {
    const Job = require("../models/Job");
    const job = await Job.create(req.body);
    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
