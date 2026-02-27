var express = require("express");
var router = express.Router();

const Post = require("../models/Post");
const ContactMessage = require("../models/ContactMessage");

/**
 * for
 * get /api/posts
 * get /api/posts?category=Marketing
 */
router.get("/posts", async (req, res, next) => {
  try {
    const { category } = req.query;

    const filter = {};

    // Category filter (ignore when "All" or empty)
    if (category && category !== "All") {
      filter.category = category;
    }

    const items = await Post.find(filter).sort({ createdAt: -1 });

    res.json({ items });
  } catch (error) {
    next(error);
  }
});

/**
 * for
 * get /api/posts/<id>
 */
router.get("/posts/:id", async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (error) {
    next(error);
  }
});

/**
 * for saving contact information
 * post /api/contact
 */
router.post("/contact", async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ message: "name, email, message are required" });
    }

    const created = await ContactMessage.create({ name, email, message });

    res.status(201).json({
      id: created._id,
      message: "Successfully submitted your message.",
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
