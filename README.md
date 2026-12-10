# Mini-Projet Cinéma (1WEB1b)

Dépôt GitHub : https://github.com/8273benaAbd/1WEB1b-Mini-Projet-Cinema.git

## Explication
Ce projet est un site web permettant aux clients du cinéma d'un petit village (78660 Ablis) de consulter des films : films tendances, recherche, résumé, genre, acteurs, note IMDb et date de sortie DVD.

Pendant le développement, j'ai utilisé l'extension Live Server de VS Code pour accéder au site depuis une adresse IP locale sur mon réseau Wi-Fi. On peut aussi utiliser Node.js et npm. Le fichier `package.json` déclare `serve` comme dépendance et définit le script `npm start`, qui lance un serveur HTTP local.

Un serveur HTTP est nécessaire : les modules JS ne fonctionnent pas en ouvrant directement le fichier HTML.

Les données viennent de l'API OMDb. La clé est renseignée dans `site/config_js/api.js` (constante `API_KEY`).

## Prérequis
1. Un navigateur récent
2. Node.js (https://nodejs.org), npm est inclus

## Lancement avec npm
Dans un terminal, à la racine du projet :
1. `npm install`
2. `npm start`
3. Ouvrir l'adresse affichée (en général http://localhost:3000)

## Lancement avec Live Server (VS Code)
Clic droit sur `site/index.html`, puis « Open with Live Server ». Cette méthode permet aussi de tester sur un téléphone connecté au même Wi-Fi.

## Structure du projet
- `README.md`
- `package.json`
- `site/`
  - `index.html`, `search.html`, `movie.html`
  - `display/` : `style.css` et images
  - `config_js/`
    - `api.js` : clé API et requêtes OMDb
    - `carte.js` : carte d'un film (affiche, titre, résumé, lien)
    - `index.js`, `search.js`, `movie.js` : un script par page

## Guide du site
L'accueil est la première page affichée. L'icône loupe en haut à gauche permet de chercher un film.

Pour demander un film au cinéma, utilisez le téléphone ou le mail en bas du site (coordonnées de la mairie d'Ablis). Je compte développer par la suite une base de données avec Express pour recueillir ces demandes ; ce n'était pas demandé ici.