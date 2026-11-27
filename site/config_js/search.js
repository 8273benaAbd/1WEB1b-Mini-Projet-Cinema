const apiKey = "VOTRE_CLE_API"; // Clé obtenue gratuitement sur omdbapi.com
const input = document.querySelector('#mon-champ');
const titreFilm = input.value;

// Appel à l'API via fetch
fetch(`https://omdbapi.com{titreFilm}&apikey=${apiKey}`)
  .then(response => response.json()) // Convertit la réponse en objet JavaScript
  .then(data => {
    console.log(data); // Affiche toutes les infos du film (Année, Acteurs, Résumé...)
  })
  .catch(error => {
    console.error("Erreur lors de la récupération :", error);
  });