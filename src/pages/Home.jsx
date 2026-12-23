import { useState, useEffect } from "react";
import "../styles/Home.css";
//import GAMES from "../data/Games";
import GameList from "../components/GameList";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Filter from "../components/Filter";
import AddGame from "../components/AddGame";
import EditGame from "../components/EditGame";

const API_URL = import.meta.env.VITE_API_URL || "";

function Home() {
  //const [games] = useState(GAMES);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [favorites, setFavorites] = useState([]); // array of game ids
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [refreshGames, setRefreshGames] = useState(0);
  const [showAddGame, setShowAddGame] = useState(false);
  const [editingGame, setEditingGame] = useState(null);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    );
  };

  // sort
  const visibleGames = games
    .filter((g) => g.title.toLowerCase().includes(search.toLowerCase()))
    .filter(
      (g) =>
        selectedGenre === "all" ||
        (Array.isArray(g.genre)
          ? g.genre.includes(selectedGenre)
          : g.genre === selectedGenre),
    )
    .filter((g) => (showOnlyFavorites ? favorites.includes(g.id) : true))
    .sort((a, b) => {
      if (sortBy === "name") return a.title.localeCompare(b.title);
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "year") return b.year - a.year;
      return a.id - b.id;
    });

  const sortOptions = [
    { value: "default", label: "Default" },
    { value: "name", label: "Name (A-Z)" },
    { value: "rating", label: "Top Rated" },
    { value: "year", label: "Newest" },
  ];

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await fetch(`${API_URL}/api/games`, {
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch games.");
        }

        setGames(
          data.games.map((game) => ({
            ...game,
            id: game._id,
          })),
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, [refreshGames]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this game?",
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/api/games/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete game.");
      }

      setRefreshGames((prev) => prev + 1);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (game) => {
    setEditingGame(game);
  };

  return (
    <div className="home-page">
      <Header
        search={search}
        setSearch={setSearch}
        showSortMenu={showSortMenu}
        setShowSortMenu={setShowSortMenu}
        sortOptions={sortOptions}
        sortBy={sortBy}
        setSortBy={setSortBy}
        showOnlyFavorites={showOnlyFavorites}
        setShowOnlyFavorites={setShowOnlyFavorites}
        favorites={favorites}
      />

      {/* Main  */}
      <main className="home-content">
        <section className="home-intro">
          <h1>Explore the Realm</h1>
          <p>Discover, explore, and keep track of your favorite 2D games.</p>
        </section>

        {/* Game library */}
        <section className="game-library">
          <div className="library-heading">
            <h2>{showOnlyFavorites ? "My Favorites" : "Explore Games"}</h2>

            <div className="library-actions">
              <Filter
                games={games}
                selectedGenre={selectedGenre}
                setSelectedGenre={setSelectedGenre}
              />
              <button
                className="add-game-btn"
                onClick={() => setShowAddGame(!showAddGame)}
              >
                {showAddGame ? "Cancel" : "+ Add Game"}
              </button>
            </div>
          </div>
          {editingGame && (
            <EditGame
              game={editingGame}
              onGameUpdated={() => {
                setRefreshGames((prev) => prev + 1);
                setEditingGame(null);
              }}
              onCancel={() => setEditingGame(null)}
            />
          )}
          {showAddGame && (
            <AddGame
              onGameAdded={() => {
                setRefreshGames((prev) => prev + 1);
              }}
            />
          )}
          {loading ? (
            <p>Loading games...</p>
          ) : error ? (
            <p className="no-results">{error}</p>
          ) : (
            <>
              <GameList
                games={visibleGames}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />

              {visibleGames.length === 0 && (
                <p className="no-results">No games found.</p>
              )}
            </>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
