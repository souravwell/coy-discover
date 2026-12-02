const express = require("express");
const router = express.Router();
const db = require("../database/db");

// GET /matches
router.get("/", (req, res) => {
  try {
    const matches = db.prepare(`
      SELECT
        p.id,
        p.name,
        p.age,
        p.photo,
        p.bio,
        p.city,
        p.interests,
        m.created_at AS matched_at
      FROM matches m
      INNER JOIN profiles p ON p.id = m.profile_id
      ORDER BY m.created_at DESC
    `).all();

    const formattedMatches = matches.map((match) => ({
      ...match,
      interests: JSON.parse(match.interests)
    }));

    res.json({
      success: true,
      count: formattedMatches.length,
      matches: formattedMatches
    });

  } catch (error) {
    console.error("Matches error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load matches."
    });
  }
});

module.exports = router;