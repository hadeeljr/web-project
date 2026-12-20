import GameCard from "./GameCard";

function GameList({ games, favorites, toggleFavorite, onEdit, onDelete }) {
  return (
    <div className="game-grid">
      {games.map((game) => (
        <GameCard key={game.id} game={game} favorites={favorites} toggleFavorite={toggleFavorite}
         onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
export default GameList;