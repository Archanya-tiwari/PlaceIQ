const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    logo: { type: String },
    description: { type: String },
    industry: { type: String },
    headquarters: { type: String },
    founded: { type: String },
    employees: { type: String },
    website: { type: String },
    color: { type: String, default: "#4f46e5" },
    openings: { type: Number, default: 0 },
    locations: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Company", companySchema);
