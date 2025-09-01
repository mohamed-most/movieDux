import "../styles.css";

export function Header() {
  return (
    <header className="header">
      <img src="logo.png" alt="movieDux logo" className="logo" />
      <h2 className="app-subtitle">
        it's time for popcorn! Find your next movie here
      </h2>
    </header>
  );
}
