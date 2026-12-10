// search.js : recherche en temps réel, sans rechargement de la page
import { searchMovies } from "./api.js";
import { createMovieCard } from "./carte.js";

const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const grid = document.querySelector("#moviesgrille");
const status = document.querySelector("#status");
const loadMoreButton = document.querySelector("#load-more");

const DELAY = 300; // ms d'attente après la dernière lettre tapée
let timer = null;
let currentQuery = "";
let currentPage = 1;
let displayed = 0;
let requestId = 0; // pour ignorer les réponses "en retard"

// IMPORTANT : empêche le rechargement de la page (touche Entrée)
form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearTimeout(timer);
  runSearch(input.value.trim());
});

// À chaque lettre tapée
input.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => runSearch(input.value.trim()), DELAY);
});

loadMoreButton.addEventListener("click", () => fetchPage(currentPage + 1));

function reset() {
  requestId++;
  grid.replaceChildren();
  loadMoreButton.hidden = true;
  displayed = 0;
  currentPage = 1;
}

function setStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle("is-error", isError);
}

async function runSearch(query) {
  currentQuery = query;
  reset();

  if (query === "") {
    setStatus("");
    return;
  }
  await fetchPage(1);
}

async function fetchPage(page) {
  const myRequest = ++requestId;
  setStatus("Recherche en cours…");
  loadMoreButton.disabled = true;

  try {
    const { movies, total, error } = await searchMovies(currentQuery, page);

    // Une recherche plus récente a été lancée entre-temps : on abandonne
    if (myRequest !== requestId) return;

    if (movies.length === 0) {
      setStatus(
        error === "Too many results."
          ? "Tape encore quelques lettres pour préciser la recherche."
          : "Aucun film trouvé.",
        false
      );
      return;
    }

    currentPage = page;
    movies.forEach((movie) => grid.append(createMovieCard(movie)));
    displayed += movies.length;

    setStatus(`${total} résultat(s)`);
    loadMoreButton.hidden = displayed >= total;
  } catch (err) {
    if (myRequest === requestId) {
      setStatus("Erreur lors de la recherche. Vérifie ta connexion.", true);
    }
  } finally {
    loadMoreButton.disabled = false;
  }
}
