import { useAuth } from "../context/useAuth";

function GameCard({ game, favorites, toggleFavorite, onEdit, onDelete }) {
  const isFavorite = favorites.includes(game.id);
  const { user } = useAuth();
  const ownerId = typeof game.owner === "object" ? game.owner?._id : game.owner;
  const isOwner = user && ownerId === user.id;
  const imageSrc =
    game.image?.startsWith("http://") || game.image?.startsWith("https://")
      ? game.image
      : `/images/games/${game.image}`;
  return (
    <article className="game-card">
      <div className="game-image-wrapper">
        <img src={imageSrc} alt={game.title} />
        <button
          className="fav-btn"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          onClick={() => toggleFavorite(game.id)}
        >
          <img
            src={isFavorite ? "/images/heart-active.png" : "/images/heart.png"}
            alt=""
          />
        </button>
      </div>

      <div className="game-info">
        <h3>{game.title}</h3>
        <p className="game-owner">
          Added by: {game.owner?.username || "Unknown"}
        </p>

        <p className="game-meta">
          {Array.isArray(game.genre) ? game.genre.join(", ") : game.genre} •{" "}
          {game.year}
        </p>

        <p className="game-rating">
          <img src="/images/star.png" alt="" className="star-icon" />
          {game.rating}
        </p>

        {isOwner && (
          <div className="game-actions">
            <button onClick={() => onEdit(game)}>Edit</button>
            <button onClick={() => onDelete(game.id)}>Delete</button>
          </div>
        )}
      </div>
    </article>
  );
}

export default GameCard;
