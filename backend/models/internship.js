// backend/models/Internship.js

const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String },
  location: { type: String },
  stipend: { type: String },
  duration: { type: String },
  workMode: { type: String }, // e.g., Remote, Hybrid
  skills: [{ type: String }],

  description: { type: String },
  whyRecommended: { type: String }, // text explaining recommendation

  url: { type: String }, // Link to original internship posting

  matchScore: { type: Number, default: 0 }, // For personalized recommendations
}, { timestamps: true });

module.exports = mongoose.model("Internship", internshipSchema);
