const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    placementRate: 87,
    avgPackage: "₹12 LPA",
    highestPackage: "₹48 LPA",
    companiesVisited: 124,
    totalStudents: 5000,
    totalPlaced: 4350,
    departmentStats: [
      { dept: "CS", avg: 28, max: 48, placed: 95 },
      { dept: "ECE", avg: 22, max: 38, placed: 88 },
      { dept: "MBA", avg: 18, max: 35, placed: 82 },
      { dept: "ME", avg: 16, max: 28, placed: 78 },
      { dept: "Civil", avg: 12, max: 22, placed: 72 },
      { dept: "Data Sci", avg: 30, max: 52, placed: 92 },
    ],
    trendData: [
      { month: "Aug", placements: 12 },
      { month: "Sep", placements: 28 },
      { month: "Oct", placements: 45 },
      { month: "Nov", placements: 89 },
      { month: "Dec", placements: 134 },
      { month: "Jan", placements: 198 },
      { month: "Feb", placements: 256 },
      { month: "Mar", placements: 312 },
    ],
    topRecruiters: [
      { name: "Google", hired: 45 },
      { name: "Microsoft", hired: 38 },
      { name: "Amazon", hired: 52 },
      { name: "Razorpay", hired: 28 },
      { name: "Flipkart", hired: 35 },
    ],
  });
});

module.exports = router;
