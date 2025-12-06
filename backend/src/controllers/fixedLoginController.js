const fixedUsers = [
  { role: "admin", email: "admin@smart.com", password: "admin123" },

  { role: "volunteer", email: "vol1@smart.com", password: "vol123" },
  { role: "volunteer", email: "vol2@smart.com", password: "vol123" },
  { role: "volunteer", email: "vol3@smart.com", password: "vol123" },
  { role: "volunteer", email: "vol4@smart.com", password: "vol123" },
  { role: "volunteer", email: "vol5@smart.com", password: "vol123" }
];

exports.fixedLogin = (req, res) => {
  const { email, password } = req.body;

  const user = fixedUsers.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(400).json({ msg: "Invalid Credentials" });
  }

  return res.json({
    msg: "Login successful",
    role: user.role,
    email: user.email
  });
};
