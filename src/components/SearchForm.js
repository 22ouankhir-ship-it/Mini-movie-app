import { useState } from "react";

function SearchForm({ onSearch }) {
  const [term, setTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (term.trim() !== "") {
      onSearch(term);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: "center", margin: "20px" }}>
      <input
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Rechercher un film..."
        style={{ padding: "10px", width: "300px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <button type="submit" style={{ padding: "10px 20px", marginLeft: "10px", cursor: "pointer" }}>
        Rechercher
      </button>
    </form>
  );
}
export default SearchForm;