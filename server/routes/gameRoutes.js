
const express = require("express");
const Game = require("../models/Game");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Get all games
router.get("/", authMiddleware, async (req, res) => {
  try {
    const games = await Game.find()
      .populate("owner", "username")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Games retrieved successfully!",
      count: games.length,
      games,
    });
  } catch (error) {
    console.error("Get games error:", error);

    res.status(500).json({
      message: "Server error while retrieving games.",
    });
  }
});

module.exports = router;
