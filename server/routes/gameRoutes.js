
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


// Create a new game
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, genre, year, rating, image } = req.body;

    // Check required fields
    if (
      !title ||
      !genre ||
      !year ||
      rating === undefined ||
      rating === null
    ) {
      return res.status(400).json({
        message: "Please provide all required fields.",
      });
    }

    // Create new game
    const game = await Game.create({
      title,
      genre,
      year,
      rating,
      image,
      owner: req.session.userId,
    });

    res.status(201).json({
      message: "Game created successfully!",
      game,
    });

  } catch (error) {
    console.error("Create game error:", error);

    res.status(500).json({
      message: "Server error while creating game.",
    });
  }
});


module.exports = router;
