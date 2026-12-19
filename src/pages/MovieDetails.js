import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_KEY = "4a3b711b";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <p style={{ textAlign: "center" }}>Chargement...</p>;

  return (
    <div style={{ display: "flex", gap: "30px", padding: "30px", maxWidth: "900px", margin: "auto", flexWrap: "wrap" }}>
      <img src={movie.Poster} alt={movie.Title} style={{ width: "300px", borderRadius: "10px" }} />
      <div>
        <h1>{movie.Title} ({movie.Year})</h1>
        <p><b>Genre :</b> {movie.Genre}</p>
        <p><b>Acteurs :</b> {movie.Actors}</p>
        <p><b>Note IMDB :</b> {movie.imdbRating}</p>
        <p><b>Synopsis :</b> {movie.Plot}</p>
        <p><b>Réalisateur :</b> {movie.Director}</p>
        <p><b>Durée :</b> {movie.Runtime}</p>
        <Link to="/movies">← Retour à la recherche</Link>
      </div>
    </div>
  );
}
export default MovieDetails;