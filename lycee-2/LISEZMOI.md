# 2e année secondaire : ajouter une matière ou un chapitre

- `lycee.js`, `lycee.css`, `katex/` : moteur commun. `index.html` : page du niveau, une carte par matière.
- `<matière>/plan.js` : `LY.matiere({id, nom, icone, c, sous, sections, tomes: [{court, titre, ch: [[id, titre, sous-titre], …]}]})`. `id` = nom du dossier, `c` = couleur foncée (texte blanc lisible dessus), `court` = « Tome 1 » ou `""`.
- `<matière>/<id>.js` : un chapitre. `LY.page({id, cours: LY.R`…`, ex: LY.R`…`})`. Un chapitre sans fichier s'affiche « Bientôt ».
- Facultatif : `de: 9` dans une partie de `tomes` = numéro de son premier chapitre (numérotation continue). `<matière>/outils.js` = fonctions de dessin propres à la matière, chargées avant chaque chapitre.
- `node tools/lycee2.js <matière>` crée les `.html` (jamais à la main). Puis `python3 -m http.server 8123` et `node tools/lycee2-check.js <matière>`.

## Écrire un chapitre
`cours` : `# Titre de la partie`, puis le texte. `ex` : `# = Nom du groupe`, puis `# 3 | 52 | Titre court` (numéro | page du manuel | sujet) suivi du corrigé. Un numéro qui n'est pas un chiffre s'affiche tel quel (`# Activité 4 | 7 | …`).

- Paragraphes séparés par une ligne vide. Listes : `- `. Gras : `**…**`. Tableaux : `| a | b |` (première ligne = en-têtes).
- Encadrés : ligne qui commence par `> ` (à retenir), `! ` (attention), `? ` (méthode).
- Formules KaTeX : `$…$` dans le texte, `$$…$$` centrée. Raccourcis `\R \N \Z \Q \D`, `\v{AB}` (vecteur). Virgule décimale normale (`2,5`), séparateur de couples `\,;`. Pas de `|` seul dans un tableau : écrire `\lvert`.
- Figure : `${LY.F({x: [min, max], y: [min, max], axes: 1, grille: 1, p: {A: [1, 2, "h"]}, s: [["A", "B", "r-"]], f: [["x*x", "b"]], c: [["O", 2]], poly, v, d, t, l: "légende"})}` ou un `<figure><svg>…</svg></figure>` original.
- Solides en perspective : `${LY.F({x: [-0.6, 5.6], y: [-0.7, 5.2], ...LY.tetra("ABCD", {I: [1.1, 2.95, "g"]}, [["I", "C", "r"]], "légende")})}` ; pour un cube, `LY.cube("ABCDEFGH")` donne `p` (points) et `s` (arêtes).
- `$` suivi de `{` est réservé aux figures : ne jamais commencer une formule par une accolade.

Le nom de l'enseignante, Rim Dridi, est ajouté par le moteur. Aucun énoncé, page ni image du manuel : numéro, page et corrigé rédigé.

## Anglais (`english/`)
Six étapes par leçon, sur le manuel Perform to Learn : la leçon appelle `EL.page({…})` (moteur dans `english/outils.js`, champs décrits en tête, modèle `english/l01.js`) et non `LY.page`. Page en anglais simple ; `[[نص عربي]]` = aide arabe cachée derrière un bouton.
Lecture à voix haute posée automatiquement sur chaque bloc (voix de l’appareil, phrase surlignée, vitesse lente, arabe si l’appareil a une voix arabe).

## Français (`francais/`)
Tout en français, sans arabe (demande de Rim). Une séquence = `<module>-<séquence>.js`, avec `FR.page({id, cours, ex, fiche, test})` au lieu de `LY.page` : `fiche` = résumé d'une page à imprimer, `test` = 9 questions `[question, [choix], numéro du bon choix, explication]` (varier la place du bon choix). `${FR.mots([[mot, sens, exemple], …])}` = vocabulaire avec prononciation. Italique : `<i>…</i>`. Textes du manuel : page, lignes et quelques mots cités seulement. Modèle : `francais/m1-s1.js`. Le moteur ajoute un bouton d'écoute à chaque partie, corrigé, fiche et question (voix du navigateur). `${FR.texte(source, [paragraphes])}` = texte à écouter phrase par phrase, seulement si l'auteur est mort depuis plus de 70 ans.
