
const mongoose = require("mongoose");

const gameSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, },

    genre: { type: [String], required: true, },

    year: { type: Number, required: true, },

    rating: { type: Number, min: 0, max: 10, required: true, },

    image: { type: String, default: "", },

    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, },
  },
  {
    timestamps: true,
  }
);

const Game = mongoose.model("Game", gameSchema);

module.exports = Game;
