const express = require("express");
const router = express.Router();
const db = require("../database/db");

// POST /swipe
router.post("/", (req, res) => {
  try {
    const { profileId, action } = req.body;

    // Validate request
    if (!profileId || !["like", "pass"].includes(action)) {
      return res.status(400).json({
        success: false,
        message: "Valid profileId and action (like/pass) are required."
      });
    }

    // Check whether profile exists
    const profile = db.prepare(`
      SELECT id, name, age, photo, bio, city, interests, liked_user
      FROM profiles
      WHERE id = ?
    `).get(profileId);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found."
      });
    }

    // Check whether the user already swiped
    const existingSwipe = db.prepare(`
      SELECT id FROM swipes WHERE target_user_id = ?
    `).get(profileId);

    if (existingSwipe) {
      return res.status(409).json({
        success: false,
        message: "You have already swiped on this profile."
      });
    }

    // Save swipe and create match atomically
    const saveSwipe = db.transaction(() => {
      db.prepare(`
        INSERT INTO swipes (target_user_id, action)
        VALUES (?, ?)
      `).run(profileId, action);

      let matched = false;

      // Match only when both users liked each other
      if (action === "like" && profile.liked_user === 1) {
        db.prepare(`
          INSERT INTO matches (profile_id)
          VALUES (?)
        `).run(profileId);

        matched = true;
      }

      return matched;
    });

    const matched = saveSwipe();

    res.json({
      success: true,
      message: matched
        ? "It's a match!"
        : action === "like"
          ? "Profile liked successfully."
          : "Profile passed successfully.",
      matched,
      ...(matched && {
        match: {
          id: profile.id,
          name: profile.name,
          age: profile.age,
          photo: profile.photo,
          bio: profile.bio,
          city: profile.city,
          interests: JSON.parse(profile.interests)
        }
      })
    });

  } catch (error) {
    console.error("Swipe error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to process swipe."
    });
  }
});

module.exports = router;