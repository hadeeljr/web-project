import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "";

function EditGame({ game, onGameUpdated, onCancel }) {
  const [title, setTitle] = useState(game.title);
  const [genre, setGenre] = useState(
    Array.isArray(game.genre) ? game.genre.join(", ") : game.genre,
  );
  const [year, setYear] = useState(game.year);
  const [rating, setRating] = useState(game.rating);
  const [image, setImage] = useState(game.image || "");
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/api/games/${game.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          title,
          genre: genre
            .split(",")
            .map((g) => g.trim())
            .filter(Boolean),
          year: Number(year),
          rating: Number(rating),
          image,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update game.");
      }

      onGameUpdated();
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <div className="add-game-form">
      <h2>Edit Game</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Game title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Genres (comma separated)"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Release year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Rating (0–10)"
          min="0"
          max="10"
          step="0.1"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Image filename or image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <button type="submit">Save Changes</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditGame;
