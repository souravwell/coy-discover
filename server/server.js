const express = require("express");
const cors = require("cors");

// Connect database and seed mock profiles
require("./database/seed");

// Import routes
const feedRoutes = require("./routes/feed");
const swipeRoutes = require("./routes/swipe");
const matchesRoutes = require("./routes/matches");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/feed", feedRoutes);
app.use("/swipe", swipeRoutes);
app.use("/matches", matchesRoutes);

// Health check API
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Coy Discover API is running!"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Coy Discover server running at http://localhost:${PORT}`);
});