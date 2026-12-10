// ici c'est le partie qui parle à l'API OMDb 
const API_KEY = "e3077daa"; 
const BASE_URL = "https://www.omdbapi.com/";

async function request(params) {
  const url = new URL(BASE_URL);
  url.search = new URLSearchParams({ apikey: API_KEY, ...params });

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Erreur réseau (${response.status})`);
  }
  return response.json();
}

// Recherche par mot-clé (s=) ; 10 résultats par page
export async function searchMovies(query, page = 1) {
  const data = await request({ s: query, type: "movie", page });
  if (data.Response === "False") {
    return { movies: [], total: 0, error: data.Error };
  }
  return { movies: data.Search, total: Number(data.totalResults), error: null };
}

// Un film à partir de son titre exact (t=) : utilisé pour les "tendances"
export async function getMovieByTitle(title) {
  const data = await request({ t: title, plot: "short" });
  return data.Response === "False" ? null : data;
}

// Détails complets d'un film à partir de son identifiant IMDb (i=)
export async function getMovieById(id) {
  const data = await request({ i: id, plot: "full" });
  return data.Response === "False" ? null : data;
}