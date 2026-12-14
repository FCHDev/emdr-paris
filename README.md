# therapieemdr.fr

Site d'Étienne Duménil, psychologue clinicien et praticien EMDR (Paris 9 et Pontoise).

React 18, React Router 7, Tailwind CSS 3, construit avec Vite et hébergé sur Netlify.

## Commandes

- `npm install` : installe les dépendances.
- `npm start` : lance le site en local sur http://localhost:3000, avec rechargement automatique.
- `npm run build` : génère le site de production dans `build/` (Tina, Vite, puis prérendu du HTML de chaque page).
- `npm run build:local` : même chose sans Tina Cloud (pour tester en local).
- `npm run preview` : sert le contenu de `build/` en local pour le vérifier.

## Déploiement

Chaque push sur `main` déclenche un déploiement Netlify (réglages dans `netlify.toml` : commande
`npm run build`, dossier publié `build/`, Node 22).

## Repères

- `src/pages/` : une page par route (voir `src/App.jsx`). L'accueil est dans le bundle principal,
  les autres pages sont chargées à la demande puis préchargées en tâche de fond.
- `src/images.js` : variantes WebP des images (généré). Les photos de bandeau sont dans
  `public/img/hero/` et préchargées par le script en tête de `index.html` : si une photo de bandeau change,
  mettre à jour les deux.
- `src/fonts.js` : polices auto-hébergées (@fontsource).
- `public/__forms.html` : déclaration du formulaire de contact pour Netlify Forms.
- `public/_headers` : cache des fichiers statiques.
- Référencement : `src/seo.js` (titre et description de chaque page), `scripts/prerender.mjs` (HTML complet
  de chaque page, données structurées schema.org, `sitemap.xml`, `404.html`, `_redirects`). Une nouvelle page
  doit être ajoutée à `routes` dans `src/App.jsx` et à `src/seo.js`.
