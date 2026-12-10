// components.js : construit la carte d'un film (utilisée par index et search)

// Image de remplacement si l'affiche n'existe pas ("N/A" dans OMDb)
// Ajustez le chemin selon l'emplacement de votre fichier JS par rapport au dossier display
export const NO_POSTER = "/display/not_found.png"; 

export function getPoster(movie) {
  return movie.Poster && movie.Poster !== "N/A" ? movie.Poster : NO_POSTER;
}

export function createMovieCard(movie) {
  const li = document.createElement("li");
  li.className = "movie-card";

  const img = document.createElement("img");
  img.src = getPoster(movie);
  img.alt = `Affiche de ${movie.Title}`;
  img.loading = "lazy";
  img.onerror = () => {
    img.onerror = null; // Évite une boucle infinie si not_found.png est aussi introuvable
    img.src = NO_POSTER;
  };

  const body = document.createElement("div");
  body.className = "movie-card__body";

  const title = document.createElement("h3");
  title.className = "movie-card__title";
  title.textContent = movie.Title; // textContent = pas d'injection de HTML

  body.append(title);

  // Résumé (bonus) : seulement si on l'a (cas de la page d'accueil)
  if (movie.Plot && movie.Plot !== "N/A") {
    const summary = document.createElement("p");
    summary.className = "movie-card__summary";
    summary.textContent = movie.Plot;
    body.append(summary);
  }

  const link = document.createElement("a");
  link.className = "movie-card__link";
  link.href = `movie.html?id=${encodeURIComponent(movie.imdbID)}`;
  link.textContent = "En savoir plus";
  link.setAttribute("aria-label", `En savoir plus sur ${movie.Title}`);
  body.append(link);

  li.append(img, body);
  return li;
}