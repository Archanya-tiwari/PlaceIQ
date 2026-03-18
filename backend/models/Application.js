const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    status: {
      type: String,
      enum: ["Applied", "OA Pending", "Interview", "Offer", "Rejected", "Withdrawn"],
      default: "Applied",
    },
    matchScore: { type: Number, default: 0 },
    resume: { type: String },
    coverLetter: { type: String },
    timeline: [
      {
        status: String,
        date: { type: Date, default: Date.now },
        note: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
