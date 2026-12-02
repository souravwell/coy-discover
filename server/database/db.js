
const Database = require("better-sqlite3");
const path = require("path");

// Create or connect to SQLite database
const dbPath = path.join(__dirname, "coy.db");
const db = new Database(dbPath);

// Enable foreign key relationships
db.pragma("foreign_keys = ON");

// Create profiles table
db.exec(`
  CREATE TABLE IF NOT EXISTS profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    age INTEGER NOT NULL,
    photo TEXT NOT NULL,
    bio TEXT NOT NULL,
    city TEXT NOT NULL,
    interests TEXT NOT NULL,
    liked_user INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS swipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    target_user_id INTEGER NOT NULL,
    action TEXT NOT NULL CHECK(action IN ('like', 'pass')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(target_user_id)
  );

  CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    profile_id INTEGER NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(profile_id) REFERENCES profiles(id)
  );
`);

console.log("SQLite database connected successfully!");

module.exports = db;
