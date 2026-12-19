import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const API_KEY = "4a3b711b";
const TRENDING_IDS = ["tt0111161", "tt0068646", "tt0468569", "tt0167260"];

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      const results = await Promise.all(
        TRENDING_IDS.map(async (id) => {
          const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`);
          return res.json();
        })
      );
      setMovies(results);
      setLoading(false);
    };
    fetchTrending();
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Chargement...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Films en Tendance</h1>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center", marginTop: "20px" }}>
        {movies.map((m) => (
          <MovieCard key={m.imdbID} movie={m} />
        ))}
      </div>
    </div>
  );
}
export default Home;