// index.js : page d'accueil = films tendances + bouton "Charger plus"
import { getMovieByTitle } from "./api.js";
import { createMovieCard } from "./carte.js";

const TRENDING_TITLES = [
  "Tron legacy",
  "Inception",
  "Taxi Driver",
  "The Blair witch project",
  "Spider-Man: Brand new day",
  "Scarface",
  "Fight Club",
  "28 days later",
  "Pacific rim",
  "Tenet",
  "dawn of the dead",
  "man of steel",
  "the dark knight",
  "final destination 3"
];

const PER_LOAD = 6;
const grid = document.querySelector("#moviesgrille");
const loadMoreButton = document.querySelector("#load-more");
const status = document.querySelector("#status");

let nextIndex = 0;

async function loadMovies() {
  loadMoreButton.disabled = true;
  status.textContent = "Chargement…";

  const titles = TRENDING_TITLES.slice(nextIndex, nextIndex + PER_LOAD);

  try {
    // On charge les films un par un, dans l'ordre
    for (const title of titles) {
      const movie = await getMovieByTitle(title);
      if (movie !== null) {
        grid.appendChild(createMovieCard(movie));
      }
    }

    nextIndex = nextIndex + PER_LOAD;
    status.textContent = "";

    // Si la grille est toujours vide, on dit pourquoi
    if (grid.children.length === 0) {
      status.textContent = "Aucun film n'a pu être chargé. Vérifie la clé API.";
    }
  } catch (error) {
    console.error(error);
    status.textContent = "Impossible de charger les films. Réessaie plus tard.";
    status.classList.add("is-error");
  }

  loadMoreButton.disabled = false;

  if (nextIndex >= TRENDING_TITLES.length) {
    loadMoreButton.hidden = true;
  } else {
    loadMoreButton.hidden = false;
  }
}
loadMoreButton.addEventListener("click", loadMovies);
loadMovies();
