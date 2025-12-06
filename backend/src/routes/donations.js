const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Donation = require("../models/Donation");
const User = require("../models/User");
require("dotenv").config();

// Middleware to verify token
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

// ------------------------ ROUTES ------------------------

// ✅ GET all donations (both roles)
router.get("/", authMiddleware, async (req, res) => {
  try {
    const donations = await Donation.find().populate("donor", "name email");
    res.json(donations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching donations" });
  }
});

// ✅ POST new donation (Donor only)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description, city, pincode } = req.body;
    if (!title || !description || !city || !pincode)
      return res.status(400).json({ message: "All fields required" });

    const donor = await User.findById(req.userId);
    if (!donor || donor.role !== "donor")
      return res.status(403).json({ message: "Only donors can upload donations" });

    const newDonation = await Donation.create({
      donor: req.userId,
      title,
      description,
      city,
      pincode,
      status: "pending",
    });

    res.status(201).json(newDonation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating donation" });
  }
});

// ✅ PUT - Accept donation (NGO only)
router.put("/:id/accept", authMiddleware, async (req, res) => {
  try {
    const ngo = await User.findById(req.userId);
    if (!ngo || ngo.role !== "ngo")
      return res.status(403).json({ message: "Only NGOs can accept donations" });

    const donation = await Donation.findById(req.params.id);
    if (!donation)
      return res.status(404).json({ message: "Donation not found" });

    donation.status = "accepted";
    donation.acceptedBy = req.userId;
    await donation.save();

    res.json({ message: "Donation accepted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error accepting donation" });
  }
});

module.exports = router;
