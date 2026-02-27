var express = require("express");
var router = express.Router();

const bcrypt = require("bcryptjs");
const User = require("../models/User");

/**
 * for signing in
 * post /users/signin
 */
router.post("/signin", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    console.log(req.body);

    if (!email || !password) {
      return res.status(400).json({ message: "email, password are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      return res.status(401).json({ message: "invalid email" });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);

    if (!ok) {
      return res.status(401).json({ message: "invalid email or password" });
    }

    return res.status(200).json({
      id: user._id,
      name: user.name,
      email: user.email,
      department: user.department,
      message: "Successfully signed in.",
    });
  } catch (err) {
    next(err);
  }
});

/**
 * for saving new user information
 * post /users/signup
 */
router.post("/signup", async (req, res, next) => {
  try {
    const { name, email, department, password } = req.body;

    if (!name || !email || !department || !password) {
      return res
        .status(400)
        .json({ message: "name, email, department, password are required" });
    }

    // email 중복 체크
    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ message: "email already exists" });
    }

    // password 해시
    const passwordHash = await bcrypt.hash(password, 12);

    const created = await User.create({
      name,
      email: email.toLowerCase().trim(),
      department,
      passwordHash,
    });

    res.status(201).json({
      id: created._id,
      message: "Successfully signed up.",
    });
  } catch (err) {
    next(err);
  }
});

/**
 * restore password
 * post /users/restore-password
 */
router.post("/restore-password", async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "email is required" });
    }

    const normalized = email.toLowerCase().trim();

    await User.findOne({ email: normalized });

    return res.status(200).json({
      message: "If the email exists, we sent a password reset link.",
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
