import { useState } from "react";

function AddGame({ onGameAdded }) {
    const [title, setTitle] = useState("");
    const [genre, setGenre] = useState("");
    const [year, setYear] = useState("");
    const [rating, setRating] = useState("");
    const [image, setImage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:5000/api/games", {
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

            alert("Game added successfully!");
            onGameAdded();
        } catch (error) {
            alert(error.message);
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
                    placeholder="Image filename (e.g. dead-cells.jpg)"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                />

                <button type="submit">Add Game</button>
            </form>
        </div>
    );
}

export default AddGame;