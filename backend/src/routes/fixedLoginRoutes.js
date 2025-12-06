const express = require("express");
const router = express.Router();

// Fixed login credentials
const admin = { email: "admin@sds.com", password: "admin123" };

const volunteers = [
  { email: "vol1@sds.com", password: "vol123", name: "Volunteer 1" },
  { email: "vol2@sds.com", password: "vol123", name: "Volunteer 2" },
  { email: "vol3@sds.com", password: "vol123", name: "Volunteer 3" },
  { email: "vol4@sds.com", password: "vol123", name: "Volunteer 4" },
  { email: "vol5@sds.com", password: "vol123", name: "Volunteer 5" },
];

// Login route
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Admin login
  if (email === admin.email && password === admin.password) {
    return res.json({ role: "admin", message: "Admin login successful" });
  }

  // Volunteer login
  const volunteer = volunteers.find(
    (v) => v.email === email && v.password === password
  );

  if (volunteer) {
    return res.json({
      role: "volunteer",
      name: volunteer.name,
      message: "Volunteer login successful",
    });
  }

  return res.status(401).json({ message: "Invalid credentials" });
});

module.exports = router;
