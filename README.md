lien github : https://github.com/8273benaAbd/1WEB1b-Mini-Projet-Cinema.git
## explication
Ce projet est un site web permettant aux clients de visualiser (rechercher, voir les horaires, disponibilité (places), la distribution, la filmographie des acteurs, resumé/synthèse) les films disponibles au cinéma d'un petit village réel (78660 Ablis).

j'ai utiliser l'extension Live Server de VS CODE pour que le site tourne depuis une adresse ip local sur mon réseau wifi durant le développement du site.
On peut cependant aussi utiliser Node.js et npm mais il faut les installer sur son PC (voir ## prérequis). Le fichier package.json de mon projet déclare le programme serve comme dépendance et définit le script npm start. Quand je lance npm start, serve démarre un serveur HTTP local qui envoie mes fichiers HTML, CSS et JS au navigateur à chaque requête.

Le site nécessite un serveur HTTP pour fonctionner (les requêtes fetch et les modules JS ne marchent pas en ouvrant directement le fichier HTML) et accéder au pages.

Les données viennent de l'API OMDb. La clé API est déjà renseignée dans `site/js/api.js` (constante `API_KEY`).

## Prérequis
  1. Un navigateur récent
  2. Node.js (https://nodejs.org), npm est inclus
  
## Avec npm
Dans un terminal, à la racine du projet :
1. `npm install`
2. `npm start`
3. Ouvrir l'adresse affichée dans le terminal (en général http://localhost:3000)

Le script `npm start` lance `serve`, qui envoie les fichiers du dossier
`site/` au navigateur.

## Avec Live Server (VS Code)
Clic droit sur `site/index.html`, puis « Open with Live Server ».
C'est la méthode utilisée pendant le développement : elle permet aussi de tester sur un téléphone connecté au même réseau Wi-Fi.

## diagrame du projet

- README.md
- .git 
- package.json           
-  site/
       - index.html
       - search.html
       - movie.html
       - css/
            - style.css (commun : menu, cartes, boutons responsive)
       - js/
            - api.js (p: clé API + fonctions fetch OMDb)
            - carte.js (p: carte du film (affiche, titre, lien api, avis du film))
            - index.js
            - search.js
            - movie.js
