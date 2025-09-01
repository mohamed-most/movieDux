import { useState } from "react";
import MovieCard from "./MovieCard";
import "../styles.css";

export default function MoviesGrid({ movies, watchlist, toggleWatchlist }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [genre, setGenre] = useState("All Genres");
  const [rating, setRating] = useState("All Ratings");

  const matchGenre = (movie, genre) => {
    if (genre === "All Genres") return true;
    return movie.genre.toLowerCase() === genre.toLowerCase();
  };

  const matchRating = (movie, rating) => {
    if (rating === "All Ratings") return true;
    else if (rating === "Good") return movie.rating >= 8;
    else if (rating === "Ok") return movie.rating >= 5;
    else return movie.rating < 5;
  };
  const matchSearchTerm = (movie, searchTerm) => {
    return movie.title.toLowerCase().includes(searchTerm.toLowerCase());
  };

  return (
    <div>
      {/* Search bar */}

      <input
        type="text"
        placeholder="Search movies..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <div className="filter-bar">
        <div className="filter-slot">
          <label>Genre</label>
          <select
            name="genre"
            className="filter-dropdown"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="All Genres">All Genres</option>
            <option value="Action">Action</option>
            <option value="Horror">Horror</option>
            <option value="Drama">Drama</option>
            <option value="Fantasy">Fantasy</option>
          </select>
        </div>
        <div className="filter-slot">
          <label>Rating</label>
          <select
            name="rating"
            className="filter-dropdown"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option>All Ratings</option>
            <option>Good</option>
            <option>Ok</option>
            <option>Bad</option>
          </select>
        </div>
      </div>

      <div className="movies-grid">
        {movies
          .filter((movie) => matchGenre(movie, genre))
          .filter((movie) => matchRating(movie, rating))
          .filter((movie) => matchSearchTerm(movie, searchTerm))
          .map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isWatchlisted={watchlist.includes(movie.id)}
              toggleWatchlist={toggleWatchlist}
            />
          ))}
      </div>
    </div>
  );
}
