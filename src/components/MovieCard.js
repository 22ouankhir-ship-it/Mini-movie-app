import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.imdbID}`} style={{ textDecoration: "none", color: "black" }}>
      <div style={{ border: "1px solid #ddd", borderRadius: "10px", overflow: "hidden", width: "220px", cursor: "pointer" }}>
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/220x320"}
          alt={movie.Title}
          style={{ width: "100%", height: "320px", objectFit: "cover" }}
        />
        <div style={{ padding: "10px", textAlign: "center" }}>
          <h3 style={{ fontSize: "16px", margin: "5px 0" }}>{movie.Title}</h3>
          <p>{movie.Year}</p>
        </div>
      </div>
    </Link>
  );
}
export default MovieCard;