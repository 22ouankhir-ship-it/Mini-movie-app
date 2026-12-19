# 🎬 Movie App - Mini Application React

Application web permettant de rechercher des films et de consulter leurs détails complets (synopsis, acteurs, genre, note IMDB) grâce à l'API **OMDb**.

Projet réalisé dans le cadre du module **React-js | Développement Front-End** - ISTA Ouarzazate.

## 🚀 Démo en ligne

**🔗 Application déployée sur Vercel :** [Cliquer ici pour voir l'application](https://TON-LIEN-VERCEL.vercel.app)

**🔗 Dépôt GitHub :** [https://github.com/TON-USERNAME/movie-app](https://github.com/TON-USERNAME/movie-app)

> ⚠️ Remplace les 2 liens ci-dessus par tes vrais liens après le déploiement.

## ✨ Fonctionnalités

- 🔍 **Recherche de films** : Saisir un terme dans le formulaire pour rechercher des films.
- 🎞️ **Affichage en cartes** : Titre, année et affiche du film.
- 📄 **Détails complets** : En cliquant sur une carte, affichage du synopsis, acteurs, genre, réalisateur, durée et note IMDB.
- 🔥 **Films en tendance** : Page d'accueil affichant 4 films populaires.
- ℹ️ **Page À propos** : Présentation de l'application.
- 🧭 **Navigation** : Barre de navigation avec React Router.

## 🛠️ Technologies utilisées

- **React.js** (Vite)
- **React Router DOM** - Pour le routage
- **OMDb API** - Pour les données des films
- **Fetch / AJAX** - Pour les appels API
- **CSS Inline** - Pour le style
- **Vercel** - Pour le déploiement

## 📁 Structure du projet
src/
├── components/
│   ├── SearchForm.js   # Formulaire de recherche (composant contrôlé)
│   ├── MovieCard.js    # Carte d'un film
│   └── Navbar.js       # Barre de navigation
├── pages/
│   ├── Home.js         # Page d'accueil + films en tendance
│   ├── Movies.js       # Page de recherche
│   ├── MovieDetails.js # Détails d'un film
│   └── About.js        # Page À propos
├── App.jsx             # Routes principales
└── main.jsx            # Point d'entrée + BrowserRouter
