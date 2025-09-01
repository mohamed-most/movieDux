import "./styles.css";
import { Header } from "./components/Header";
import Footer from "./components/footer";
import MoviesGrid from "./components/MoviesGrid";
import WatchList from "./components/WatchList";
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
function App() {
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  useEffect(() => {
    // Fetch movies from an API or other source
    const fetchMovies = async () => {
      const response = await fetch("movies.json");
      const data = await response.json();
      setMovies(data);
    };

    fetchMovies();
  }, []);

  const toggleWatchlist = (movieId) => {
    if (watchlist.includes(movieId)) {
      setWatchlist(watchlist.filter((id) => id !== movieId));
    } else {
      setWatchlist([...watchlist, movieId]);
    }
  };

  return (
    <>
      <div className="App">
        <div className="container">
          <Header />
          {/* Main content can go here */}
          <Router>
            <nav>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/watchlist">Watchlist</Link>
                </li>
              </ul>
            </nav>
            <Routes>
              <Route
                path="/"
                element={
                  <MoviesGrid
                    movies={movies}
                    watchlist={watchlist}
                    toggleWatchlist={toggleWatchlist}
                  />
                }
              />
              <Route
                path="/watchlist"
                element={
                  <WatchList
                    watchlist={watchlist}
                    toggleWatchlist={toggleWatchlist}
                    movies={movies}
                  />
                }
              />
            </Routes>
          </Router>
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
