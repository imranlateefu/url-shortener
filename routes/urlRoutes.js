const express = require("express");
const { nanoid } = require("nanoid");
const Url = require("../models/Url");

const router = express.Router();

// POST /api/shorten → create short URL
router.post("/api/shorten", async (req, res) => {
  const { originalUrl } = req.body;
  if (!originalUrl) return res.status(400).json({ error: "URL is required" });

  try {
    new URL(originalUrl);
  } catch {
    return res.status(400).json({ error: "Invalid URL format" });
  }

  try {
    const existing = await Url.findOne({ originalUrl });
    if (existing) {
      return res.json({
        shortUrl: `${process.env.BASE_URL}/${existing.shortCode}`,
        shortCode: existing.shortCode,
        clicks: existing.clicks,
      });
    }

    const shortCode = nanoid(7);
    const url = await Url.create({ originalUrl, shortCode });

    res.status(201).json({
      shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
      shortCode: url.shortCode,
      clicks: url.clicks,
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/stats/:shortCode → get link stats
router.get("/api/stats/:shortCode", async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.shortCode });
    if (!url) return res.status(404).json({ error: "Not found" });
    res.json({ originalUrl: url.originalUrl, clicks: url.clicks, createdAt: url.createdAt });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /:shortCode → redirect
router.get("/:shortCode", async (req, res) => {
  try {
    const url = await Url.findOneAndUpdate(
      { shortCode: req.params.shortCode },
      { $inc: { clicks: 1 } },
      { new: true }
    );
    if (!url) return res.status(404).json({ error: "Short URL not found" });
    res.redirect(url.originalUrl);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
