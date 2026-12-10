// movie.js : fiche détaillée d'un film (id lu dans l'URL : movie.html?id=tt...)
import { getMovieById } from "./api.js";
import { getPoster } from "./carte.js";

const article = document.querySelector("#movie");
const status = document.querySelector("#status");

const MONTHS = {
  Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
  Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12",
};

// OMDb donne "09 Apr 2004" -> on veut "09/04/2004"
function formatDate(value) {
  if (!value || value === "N/A") return "Non disponible";
  const [day, month, year] = value.split(" ");
  return `${day.padStart(2, "0")}/${MONTHS[month] ?? "??"}/${year}`;
}

function valueOrDefault(value) {
  return value && value !== "N/A" ? value : "Non disponible";
}

function showMovie(movie) {
  document.title = `${movie.Title} – Cinéma`;

  article.querySelector("#movie-title").textContent = `${movie.Title} (${movie.Year})`;
  article.querySelector("#movie-plot").textContent = valueOrDefault(movie.Plot);
  article.querySelector("#movie-actors").textContent = valueOrDefault(movie.Actors);
  article.querySelector("#movie-dvd").textContent = formatDate(movie.DVD);
  article.querySelector("#movie-rating").textContent = valueOrDefault(movie.imdbRating);

  const poster = article.querySelector("#movie-poster");
  poster.src = getPoster(movie);
  poster.alt = `Affiche de ${movie.Title}`;

  // Genres : "Action, Sci-Fi" -> une pastille par genre
  const genres = article.querySelector("#movie-genres");
  valueOrDefault(movie.Genre)
    .split(", ")
    .forEach((genre) => {
      const li = document.createElement("li");
      li.textContent = genre;
      genres.append(li);
    });

  article.hidden = false;
  status.textContent = "";
}

async function init() {
  const id = new URLSearchParams(location.search).get("id");
  if (!id) {
    status.textContent = "Aucun film sélectionné.";
    return;
  }

  status.textContent = "Chargement…";
  try {
    const movie = await getMovieById(id);
    if (!movie) {
      status.textContent = "Film introuvable.";
      return;
    }
    showMovie(movie);
  } catch (error) {
    status.textContent = "Impossible de charger le film. Réessaie plus tard.";
    status.classList.add("is-error");
  }
}

init();
