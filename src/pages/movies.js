import { useState } from "react";
import SearchForm from "../components/SearchForm";
import MovieCard from "../components/MovieCard";

const API_KEY = "4a3b711b";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async (term) => {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${term}`);
    const data = await res.json();
    if (data.Response === "True") {
      setMovies(data.Search);
      setError("");
    } else {
      setMovies([]);
      setError("Aucun film trouvé !");
    }
  };

  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>Rechercher un film</h1>
      <SearchForm onSearch={handleSearch} />
      {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center", padding: "20px" }}>
        {movies.map((m) => (
          <MovieCard key={m.imdbID} movie={m} />
        ))}
      </div>
    </div>
  );
}
export default Movies;