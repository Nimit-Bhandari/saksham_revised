// backend/routes/internships.js

const express = require("express");
const Internship = require("../models/Internship");

const router = express.Router();

// Get internships with optional filters, pagination, sorting
router.get("/", async (req, res) => {
  try {
    // Extract filters and pagination from query params
    const {
      location,
      stipend,
      workMode,
      skills,
      page = 1,
      limit = 10,
      sortBy = "createdAt",
      order = "desc",
    } = req.query;

    const filter = {};

    if (location) {
      filter.location = { $regex: new RegExp(location, "i") };
    }
    if (stipend) {
      filter.stipend = { $regex: new RegExp(stipend, "i") };
    }
    if (workMode) {
      filter.workMode = { $regex: new RegExp(workMode, "i") };
    }
    if (skills) {
      // skills as comma separated string
      const skillsArray = skills.split(",").map((s) => s.trim());
      filter.skills = { $all: skillsArray };
    }

    const internships = await Internship.find(filter)
      .sort({ [sortBy]: order === "desc" ? -1 : 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Internship.countDocuments(filter);

    res.json({ total, page: parseInt(page), limit: parseInt(limit), internships });
  } catch (err) {
    console.error("Error fetching internships:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Add or update internship (for scraper or admin)
router.post("/", async (req, res) => {
  try {
    const internshipData = req.body;
    // Check if internship with same title and company exists
    let internship = await Internship.findOne({
      title: internshipData.title,
      company: internshipData.company,
    });

    if (internship) {
      // Update existing
      internship = await Internship.findByIdAndUpdate(internship._id, internshipData, { new: true });
    } else {
      internship = new Internship(internshipData);
      await internship.save();
    }

    res.json(internship);
  } catch (err) {
    console.error("Error saving internship:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
