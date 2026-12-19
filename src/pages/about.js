function About() {
  return (
    <div style={{ textAlign: "center", padding: "40px", maxWidth: "700px", margin: "auto" }}>
      <h1>À propos de Movie App</h1>
      <p style={{ marginTop: "20px", lineHeight: "1.7" }}>
        Cette application permet de rechercher des films, consulter leurs détails
        (synopsis, acteurs, genre, note IMDB) grâce à l'API OMDb.
        <br /><br />
        Développée avec React, React Router et les appels AJAX (fetch).
      </p>
    </div>
  );
}
export default About;