import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "15px", background: "#111", color: "white" }}>
      <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Movie App</Link>
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
      <Link to="/movies" style={{ color: "white", textDecoration: "none" }}>Recherche</Link>
      <Link to="/about" style={{ color: "white", textDecoration: "none" }}>À propos</Link>
    </nav>
  );
}
export default Navbar;