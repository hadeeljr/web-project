import { useState } from "react";
const API_URL = import.meta.env.VITE_API_URL || "";

function AddGame({ onGameAdded , onClose }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState("");
  const [image, setImage] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/games`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          title,
          genre: genre.split(",").map((g) => g.trim()).filter(Boolean),
          year: Number(year),
          rating: Number(rating),
          image,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add game.");
      }

      setSuccess("Game added successfully!");

      setTitle("");
      setGenre("");
      setYear("");
      setRating("");
      setImage("");

      onGameAdded();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-game-form">
      <h2>Add a New Game</h2>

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

        {error && <p className="form-error">{error}</p>}
        {success && <p className="form-success">{success}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Game"}
        </button>
      </form>
    </div>
  );
}

export default AddGame;