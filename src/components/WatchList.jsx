import React from "react";
import "../styles.css";
import MovieCard from "./MovieCard";
export default function WatchList({ watchlist, toggleWatchlist, movies }) {
  return (
    <div>
      {watchlist.length === 0 ? (
        <p className="watchlist">Your watchlist is empty.</p>
      ) : (
        <div className="movies-grid">
          {watchlist.map((movieId) => {
            const movie = movies.find((m) => m.id === movieId);
            return (
              <MovieCard
                key={movie.id}
                movie={movie}
                isWatchlisted={watchlist.includes(movie.id)}
                toggleWatchlist={toggleWatchlist}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
