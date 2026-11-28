# TalcoTime

Horloges du monde personnalisables, installables (PWA) et utilisables hors-ligne.

## Fonctions
- 7 affichages : analogique, flip, arcs, néon, digital, barres, en lettres, avec bande jour/nuit
- 29 modèles prêts à l'emploi + tes propres modèles, favoris, recherche, tri, sauvegarde JSON
- Une quarantaine de réglages par horloge (police, épaisseur, séparateur, animation, surface, cadran…), avec aperçu en direct
- Plein écran immersif : glisse ← → pour changer de style, ↑ ↓ pour changer d'horloge (flèches du clavier aussi)
- 7 ambiances de couleurs, adapté à tous les écrans (téléphone, tablette, ordinateur, TV, paysage, encoches)
- Tout est stocké dans le `localStorage` du navigateur

## Fichiers
- `index.html` : la page
- `style.css` : tout le design
- `app.js` : toute la logique
- `manifest.json` + `sw.js` : PWA hors-ligne
- `favicon.svg`, `favicon.ico`, `icon-*.png` : icônes (régénérables avec `python gen_icons.py`, Pillow requis)
- `serve.py` : serveur local (`python serve.py`)
- `build.py` : vérifie le projet, met à jour le cache hors-ligne et crée `talcotime.zip`

## Workflows (`.github/workflows/`)
- `deploy.yml` : déploie sur GitHub Pages à chaque push sur `main` (Réglages → Pages → Source : **GitHub Actions**)
- `check.yml` : vérifie `app.js` et la cohérence du projet
- `icons.yml` : lancement manuel, régénère les icônes avec Python
