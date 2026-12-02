const db = require("./db");
const profiles = require("../data/profiles");

// Check whether profiles already exist
const existingProfiles = db
  .prepare("SELECT COUNT(*) AS count FROM profiles")
  .get();

if (existingProfiles.count === 0) {
  const insertProfile = db.prepare(`
    INSERT INTO profiles (
      name,
      age,
      photo,
      bio,
      city,
      interests,
      liked_user
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const insertMany = db.transaction((profileList) => {
    for (const profile of profileList) {
      insertProfile.run(
        profile.name,
        profile.age,
        profile.photo,
        profile.bio,
        profile.city,
        JSON.stringify(profile.interests),
        profile.liked_user
      );
    }
  });

  insertMany(profiles);

  console.log(`${profiles.length} mock profiles inserted successfully!`);
} else {
  console.log("Profiles already exist. Skipping seeding.");
}