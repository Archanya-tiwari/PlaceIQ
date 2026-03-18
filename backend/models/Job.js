const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
    companyName: { type: String, required: true },
    type: { type: String, enum: ["Internship", "Full-time", "Part-time", "Contract"], required: true },
    location: { type: String, required: true },
    salary: { type: String },
    duration: { type: String },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    skills: [{ type: String }],
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    deadline: { type: Date },
    isActive: { type: Boolean, default: true },
    applicants: { type: Number, default: 0 },
  },
  { timestamps: true }
);

jobSchema.index({ title: "text", companyName: "text", skills: "text" });

module.exports = mongoose.model("Job", jobSchema);
