const mongoose = require("mongoose");
const express = require("express");
const Game = require("../models/Game");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

// Validate game data
const validateGame = (data) => {
  const { title, genre, year, rating, image } = data;

  // Check required fields
  if (
    typeof title !== "string" ||
    !title.trim() ||
    !Array.isArray(genre) ||
    genre.length === 0 ||
    !genre.every((item) => typeof item === "string" && item.trim()) ||
    year === undefined ||
    rating === undefined
  ) {
    return "Please provide valid title, genre, year, and rating.";
  }

  // Check year
  if (!Number.isInteger(year) || year < 1970 || year > new Date().getFullYear()) {
    return "Please provide a valid release year.";
  }

  // Check rating
  if (typeof rating !== "number" || rating < 0 || rating > 10) {
    return "Rating must be a number between 0 and 10.";
  }

  // Check image if provided
  if (image !== undefined && typeof image !== "string") {
    return "Image must be a string.";
  }

  return null;
};

// Get all games
router.get("/", async (req, res) => {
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

// Get user's favorites
router.get("/favorites", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.session.userId)
      .populate("favorites");
    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    res.status(200).json({
      favorites: user.favorites.map((game) => game._id.toString()),
    });
  } catch (error) {
    console.error("Get favorites error:", error);
    res.status(500).json({
      message: "Server error while retrieving favorites.",
    });
  }
});

// Update user's favorites
router.put("/favorites", authMiddleware, async (req, res) => {
  try {
    const { favorites } = req.body;

    if (!Array.isArray(favorites)) {
      return res.status(400).json({
        message: "Favorites must be an array.",
      });
    }

    const validIds = favorites.every((id) =>
      mongoose.Types.ObjectId.isValid(id)
    );

    if (!validIds) {
      return res.status(400).json({
        message: "Invalid game ID in favorites.",
      });
    }

    const games = await Game.find({
      _id: { $in: favorites },
    });

    if (games.length !== new Set(favorites).size) {
      return res.status(400).json({
        message: "One or more games do not exist.",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.session.userId,
      { favorites: [...new Set(favorites)] },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    res.status(200).json({
      message: "Favorites updated successfully!",
      favorites: user.favorites.map((id) => id.toString()),
    });
  } catch (error) {
    console.error("Update favorites error:", error);
    res.status(500).json({
      message: "Server error while updating favorites.",
    });
  }
});

// Create a new game
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, genre, year, rating, image } = req.body;

    // Check required fields
    const validationError = validateGame(req.body);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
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


// Update an existing game
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, genre, year, rating, image } = req.body;

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid game ID.",
      });
    }
    // Find the game
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({
        message: "Game not found.",
      });
    }

    // Check ownership
    if (game.owner.toString() !== req.session.userId.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this game.",
      });
    }

    // Validate the updated game data
    const validationError = validateGame({
      title: title !== undefined ? title : game.title,
      genre: genre !== undefined ? genre : game.genre,
      year: year !== undefined ? year : game.year,
      rating: rating !== undefined ? rating : game.rating,
      image: image !== undefined ? image : game.image,
    });

    if (validationError) {
      return res.status(400).json({
        message: validationError,
      });
    }

    // Update fields
    if (title !== undefined) game.title = title;
    if (genre !== undefined) game.genre = genre;
    if (year !== undefined) game.year = year;
    if (rating !== undefined) game.rating = rating;
    if (image !== undefined) game.image = image;

    await game.save();

    res.status(200).json({
      message: "Game updated successfully!",
      game,
    });

  } catch (error) {
    console.error("Update game error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    res.status(500).json({
      message: "Server error while updating game.",
    });
  }
});


// Delete a game
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({
        message: "Game not found.",
      });
    }

    // Check ownership
    if (game.owner.toString() !== req.session.userId.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this game.",
      });
    }

    await game.deleteOne();
    await User.updateMany(
      { favorites: game._id },
      { $pull: { favorites: game._id } }
    );

    res.status(200).json({
      message: "Game deleted successfully!",
    });

  } catch (error) {
    console.error("Delete game error:", error);

    res.status(500).json({
      message: "Server error while deleting game.",
    });
  }
});

// Get one game by ID
router.get("/:id", async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({
        message: "Game not found.",
      });
    }

    res.status(200).json(game);
  } catch (error) {
    res.status(500).json({
      message: "Server error.",
    });
  }
});

module.exports = router;
