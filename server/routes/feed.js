const express = require("express");
const router = express.Router();
const db = require("../database/db");

// GET /feed
router.get("/", (req, res) => {
  try {
    const profiles = db.prepare(`
      SELECT
        p.id,
        p.name,
        p.age,
        p.photo,
        p.bio,
        p.city,
        p.interests
      FROM profiles p
      WHERE p.id NOT IN (
        SELECT target_user_id FROM swipes
      )
      ORDER BY p.id ASC
    `).all();

    // Convert interests from JSON text to an array
    const formattedProfiles = profiles.map((profile) => ({
      ...profile,
      interests: JSON.parse(profile.interests)
    }));

    res.json({
      success: true,
      count: formattedProfiles.length,
      profiles: formattedProfiles
    });
  } catch (error) {
    console.error("Feed error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load discover feed."
    });
  }
});

module.exports = router;