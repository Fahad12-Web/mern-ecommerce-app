const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcrypt");

// Register
router.post("/register", async (req, res) => {
  try {
    const hashed = await bcrypt.hash(req.body.password, 10);

    const user = new User({
      ...req.body,
      password: hashed,
    });

    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user) return res.status(400).send("User not found");

    const isMatch = await bcrypt.compare(
      req.body.password,
      user.password
    );

    if (!isMatch) return res.status(400).send("Wrong password");

    res.json(user);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

module.exports = router;