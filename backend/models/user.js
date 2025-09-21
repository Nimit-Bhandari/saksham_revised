// backend/models/User.js

const mongoose = require("mongoose");

const languageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  proficiency: { type: String, required: true },
});

const preferencesSchema = new mongoose.Schema({
  duration: { type: String },
  location: { type: String },
  stipend: { type: String },
  industries: [{ type: String }],
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, sparse: true }, // sparse for optional email or phone
  phone: { type: String, unique: true, sparse: true },
  status: { type: String }, // e.g., student, professional
  location: { type: String },
  passwordHash: { type: String, required: true },

  bio: { type: String },
  degree: { type: String },
  institution: { type: String },
  yearOfStudy: { type: String },

  skills: [{ type: String }],
  languages: [languageSchema],

  preferences: preferencesSchema,
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
