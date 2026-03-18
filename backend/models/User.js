const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 8 },
    role: { type: String, enum: ["student", "recruiter", "admin"], default: "student" },
    avatar: { type: String },
    college: { type: String },
    department: { type: String },
    graduationYear: { type: Number },
    skills: [{ type: String }],
    resume: { type: String }, // file URL
    xp: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    profileCompletion: { type: Number, default: 30 },
    github: { type: String },
    linkedin: { type: String },
    bio: { type: String, maxlength: 500 },
  },
  { timestamps: true }
);

// Hash password before save
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
