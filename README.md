# Site de Rim Dridi, enseignante primaire (école Bilel, Menzeh 6)

https://rimdridi.github.io/ : cours, rappels, exercices, corrections et simulations en arabe.

## Ajouter une leçon ou une activité
1. Ouvrir https://rimdridi.github.io/suivi.html et remplir le formulaire.
2. Copier la ligne obtenue.
3. La coller dans `data.js`, juste sous le repère « ⬇️ », puis valider avec *Commit changes*.

## Niveaux
- `level: 6` : page `annee-6/` (cartes) et pages de matière. `level: 5` : uniquement la page `annee-5/` (cartes des matières, puis `annee-5/#math`, `#science`, `#reading`, `#writing`…). `level: 6, also: [5]` : les deux.
- Feuilles isolées de 5e : liste `sheets5` dans `data.js`. Les dossiers et adresses ne changent pas selon le niveau.

Guide complet pour créer une leçon : `tools/GUIDE.md`.

## Signature automatique
Le nom de l'enseignante est défini une seule fois, dans `data.js` (`teacher`). `site.js` l'ajoute à toutes les pages et à toutes les impressions.
Toute nouvelle page doit donc charger `data.js` puis `site.js`. Les feuilles `fiche-*.html` portent le nom dans leur propre mise en page (`waraqa.js` + `waraqa.css` pour les feuilles illustrées, qui lisent aussi `teacher`).

## Organisation
- `data.js` : matières, leçons, programme et activités (le seul fichier à modifier au quotidien).
- `<matière>/<leçon>/content.js` : cours, rappel et exercices d'une leçon. Le corrigé est produit à partir de ce fichier.
- `<matière>/<leçon>/mudhakkira.enc` : مذكّرة العمل chiffrée, réservée à l'enseignante (voir `tools/GUIDE.md`).
- `<matière>/<leçon>/sim.js` : simulation de la leçon.
- `decouvertes/<page>/app.js` : pages du coin des curieux (liste dans `data.js`, `discover`).
- `fx.js` : étoiles, sons et confettis des simulateurs.
- `site.js`, `lesson.js`, `style.css`, `lesson.css` : affichage commun.
