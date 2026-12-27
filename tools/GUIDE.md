# دليل إضافة درس (للمساهمين) / Guide : ajouter une leçon

Site statique, sans build. `main` est publié par GitHub Pages. Dépôt public : aucune donnée personnelle (téléphone, courriel…), aucune page ni image de manuel scolaire, textes et dessins toujours originaux.

## 1. Travailler à plusieurs
- `git pull --rebase origin main` avant chaque push, puis `git push origin HEAD:main`. Jamais de force-push.
- **L'historique a été réécrit le 25 décembre 2026** (anciennes مذكّرات lisibles retirées). Un clone d'avant cette date ne doit plus servir : cloner de nouveau, ou, sans travail en cours, `git fetch origin main && git reset --hard origin/main`. Jamais de `pull --rebase`, de `merge` ni de push depuis un ancien historique : les fichiers retirés reviendraient. Test : `git log --oneline -- history/uthmani/mudhakkira.js` ne doit rien afficher.
- Chacun ne touche que ses dossiers de leçon. Fichiers partagés (`data.js`, `site.js`, `lesson.js`, `derasat.js`, `kharaet.js`, `*.css`) : modifications minimes, poussées vite. En cas de conflit dans `data.js`, garder les lignes des deux côtés.
- Une carte ou une simulation propre à une leçon va dans son dossier (`sim.js`), pas dans les fichiers partagés.

## 2. Une leçon = un dossier `<matière>/<id>/`
| Fichier | Rôle |
|---|---|
| `content.js` | **à écrire** : cours, rappel, exercices, étapes, tri (`window.LESSON`) |
| `mudhakkira.js` | **à écrire** : fiche de préparation (`window.FICHE`). **Privée, jamais publiée** : voir ci-dessous |
| `mudhakkira.enc` | **généré** par `node tools/mudhakkira.js <id>` : la fiche chiffrée, seule version publiée |
| `sim.js` | facultatif : simulation en plus, à ajouter dans `#sim` |
| `index, rappel, worksheet, correction, simulator, mudhakkira, fiche-1, fiche-2 .html` | **générés** par `node tools/lesson.js <id>` |

Modèle complet (matières sociales) : `history/uthmani/`. Modèle de maths : `math/ashari/` (figures et quiz dans `ashkal.js`, feuilles `fiche-*.html` écrites à la main avec `waraqa.js`; le générateur ne convient pas aux maths, copier les pages du modèle).

### مذكّرات : réservées à l'enseignante (demande de Rim)
- Seul `mudhakkira.enc` va dans le dépôt. Les sources lisibles sont dans le dossier privé du projet, `mudhakkirat/<matière>/<id>/mudhakkira.js` (chemin réglable avec la variable `MUDHAKKIRAT`). `.gitignore` bloque `mudhakkira.js` : ne jamais le forcer avec `git add -f`.
- Nouvelle fiche : écrire `mudhakkira.js` dans le dossier de la leçon, générer les pages (`tools/lesson.js` ou `lesson5.js`), puis `node tools/mudhakkira.js <id>` : il chiffre, range la source dans le dossier du projet et l'efface du dépôt. Aucun mot de passe nécessaire (clé publique dans `qufl/keys.json`).
- Modifier une fiche : `node tools/mudhakkira.js --open <id>`, corriger, puis `node tools/mudhakkira.js <id>`. Les outils (`check.js`, `hisab.js`, générateurs) trouvent la source aux deux endroits.
- Ne jamais écrire le mot de passe ni le texte d'une fiche dans le dépôt, un message de commit ou une page. `qufl.js` ouvre les fiches ; `site.js` ne montre leur lien que sur un appareil déverrouillé (page `suivi.html`).
- `rebase` : si git signale un conflit « deleted by them » sur un `mudhakkira.js`, garder la suppression (`git rm`), après avoir copié sa version dans le dossier du projet et rechiffré.

- Liste des fiches par année et par matière : `khas/mudhakkirat.html`, tirée de `lessons` et `plan` (rien à faire pour une nouvelle fiche). Un bouton « 📒 مذكّراتي » y mène depuis chaque page, sur un appareil déverrouillé seulement.

### Coin privé de l'enseignante (`khas/`) : التوازيع et autres documents
- Même mot de passe, une seule saisie par appareil. `khas/#<nom>` ouvre un document, `khas/` en donne la liste (elle aussi chiffrée). Lien dans `suivi.html` une fois l'appareil déverrouillé.
- `node tools/khas.js <nom> <source.html> "<titre>" "<groupe>"` : chiffre et ajoute ou met à jour ; `--remove <nom>` ; `--list`. `<nom>` : lettres latines, chiffres et tirets, il est visible dans le dépôt. La source reste hors du dépôt ; une copie va dans `mudhakkirat/khas/` du dossier du projet.
- La source est un fragment HTML (sans `<html>` ni `<body>`), avec ses propres `<style>` et `<script>` si besoin. A4 paysage : `<style>@page{size:A4 landscape;margin:8mm}</style>`. Mettre la feuille dans `<section class="fiche">` ou `<section class="sheet">` pour le filigrane. L'en-tête du site et les boutons ne s'impriment pas. `UI` et `SITE` sont disponibles.

### Marche à suivre
1. Écrire `content.js` et `mudhakkira.js` en copiant le modèle.
2. Dans `data.js` : une ligne dans `lessons` et une dans `activities`, sous les repères « ⬇️ »; puis `lesson: "<id>"` sur la ligne correspondante de `plan` (la page de matière passe alors de ⏳ à ✅). `draft: true` tant que l'enseignante n'a pas relu.
3. `node tools/lesson.js <id>` (après toute modification du titre ou de l'icône aussi). S'il y a un `sim.js`, le créer avant. Puis `node tools/mudhakkira.js <id>`.
4. Vérifier (section 5), pousser.

### Leçons de lecture (`reading/`)
Les textes du manuel sont protégés : citer seulement titre, auteur et page. Le texte à lire en ligne (`nass`) est toujours un texte original, entièrement vocalisé. Outils dans `reading/adawat.js` (chargé par le générateur) : carte du texte, vocabulaire, questions, lecture guidée, jeu des mots, `fiche-3`. Modèle : `reading/darraja-safra/`. `FICHE.names` renomme les étapes de la مذكّرة.

### Leçons de langue et d'écriture (`writing/`, matière `writing`)
Grammaire, conjugaison, orthographe et production écrite, dans la même mise en page. `writing/adawat.js` (chargé par le générateur quel que soit le dossier de la leçon, 5e ou 6e année) : `content.js` appelle `LQ.lesson({...})` au lieu de `window.LESSON =`. Dans `nass.parts`, entourer de `[[ ]]` **tous** les mots visés par `hunt` : sinon le jeu refuse une bonne réponse. `sim.js` : `LQ.forge(); LQ.hunt();`. Modèle : `writing/naqis-madi/`. Dans `data.js`, `with: ["id"]` relie deux leçons, dans les deux sens.

### Leçons de français (`french/`)
Même mise en page que `reading/`, en français et de gauche à droite. `french/adawat.js` traduit les boutons des moteurs communs (`DICO`) ; `tools/check.js` signale tout libellé resté en arabe. La section est entièrement en français (demande de Rim) : aucun mot arabe dans les leçons, les fiches, l'en-tête, le pied de page ni les descriptions de `data.js`. La fiche de préparation a trois colonnes (étapes, activités de l'enseignant, activités de l'apprenant) et deux séances : « Communication orale », puis « Pratique écrite de la langue » ou « Étude de graphies » ; les champs sont décrits en tête de `french/adawat.js`. Titre, auteur et page du manuel seulement ; `nass` est un texte original. Écoute : `FR.dire`. Pour une nouvelle leçon : `FR.lecon({…})` dans `content.js`, `FR.fiche({…})` dans `mudhakkira.js` et `FR.jeux();` dans `sim.js`. Modèle : `french/parfumeuse/` (champs décrits en tête de `french/adawat.js`).

### Leçons d'anglais (`english/`)
Élèves débutants : page en anglais simple, de gauche à droite, avec une aide en arabe. Tout vient d'un contenu court : `EN.lesson({…})` dans `content.js`, `EN.fiche({…})` dans `mudhakkira.js`, `EN.games();` dans `sim.js` (champs et codes d'images décrits en tête de `english/adawat.js`). Aide arabe dans n'importe quel texte : `[[نصّ عربي]]`. Dans `data.js`, l'`id` commence par `en-`. Dialogues, textes et comptines toujours originaux ; du manuel, seulement le titre et la page. Écrire les calculs en toutes lettres. Modèle : `english/hello/`.

Anglais de 5e année : dossiers `english/w-…`, `level: 5`, programme `plan.english5Kitab` (livre Wonderland Junior A, affiché sur `annee-5/#english`). Mêmes champs, plus `book` (titre du livre) et `drill` : le jeu « My book, page by page », des questions originales dans l'ordre des pages (6 par partie). Aucun personnage ni texte du livre. Modèle : `english/w-u01/`.

### Fiches de sciences, 6e année (modèle choisi par Rim)
`science/mudhakkira6.js` : titre, cadres, tableau à 5 colonnes et 6 étapes, taux de réussite, carte mentale. Dans `mudhakkira.js`, ajouter aux champs habituels `rendu: main => MD6(main)` et `sessions: [...]` (champs décrits en tête du fichier). Le générateur charge le script. `map` : liste `[[titre, [lignes]]]` (carte à flèches) ; une ligne `@fig` dans une cellule = la figure de `content.js`. Toutes les leçons de 6e l’utilisent. Modèle : `science/wajba/` ou `science/jild/`. `dam`, `aghdhiya`, `tanaffus` et `ihtiraq` ont des pages écrites à la main : ne pas les régénérer.

5e année : même modèle, mais avec `rendu: main => MD5(main)` et une seule `hissa: {...}` plus courte (`science/mudhakkira5.js`, champs décrits en tête du fichier). Modèle : `science/masadir-daw/`.

### Niveaux
L'accueil montre les années côte à côte : `annee-6/`, `annee-5/`, `lycee-2/`. `level: 6` = cartes de `annee-6/`, qui ouvrent les pages de matière (`pages6` dans `data.js`). `level: 5` = page `annee-5/` seulement (cartes des matières, puis `#math`, `#science`, `#reading`, `#writing`…; tout se met à jour depuis `data.js`). `level: 6, also: [5]` = les deux. Ne jamais déplacer un dossier : des liens sont déjà imprimés.

## 3. Règles de contenu
- Arabe simple, à la première personne (« ألاحظ، أرتّب »), chiffres 0-9, virgule décimale, noms de mois tunisiens (جانفي… ديسمبر).
- **Toujours 3 ou 6 propositions** : points 6, cards 6 (réponses toutes différentes), quiz 6 (vrai/faux mélangés), steps 6, sort 6, exercises 6 de 3 items; fiche : rev 3, explore 3, conclude 3, practice 6, integ 3, assess 3 (et mental 6 en maths).
- Chiffres et institutions : vérifier dans une source actuelle, noter l'année dans le texte. Les manuels sont anciens.
- **Calculs de droite à gauche, comme dans le manuel** : premier terme à droite, puis l'opérateur, le terme suivant, « = », et le résultat à gauche. Les chiffres d'un nombre gardent leur ordre. Écrire dans l'ordre logique (`18 ÷ 6 = 3`, `2 < 5`), avec une espace de chaque côté de l'opérateur : `site.js`, `handasa.js` et `waraqa.js` font le reste, y compris dans les `<text>` des SVG, et le navigateur retourne `<` et `>`. Ne jamais mettre `dir="ltr"` autour d'un calcul ; pour isoler : `<bdi dir="rtl">`. Avec des lettres latines ou π, entourer l'opérateur de `&rlm;`. Les opérations posées (`.mono`) et les tableaux de numération restent en `ltr`, signe à gauche.
- L'en-tête des مذكّرات (nom, école, « الدائرة: أريانة ») vient de `teacher` dans `data.js`, via `UI.who` ; en français, de `french/adawat.js`. Ne pas l'écrire dans une fiche.
- Le nom de l'enseignante est ajouté automatiquement (`teacher` dans `data.js`, par `site.js` et `waraqa.js`). Ne pas l'écrire à la main.
- Le nom en filigrane (écran, impression, PDF) vient de `ism.js`, chargé par `site.js`, `waraqa.js` et `lycee-2/lycee.js` : rien à faire dans une page qui utilise l'un d'eux. Page autonome : ajouter `<script src="…/ism.js"></script>` à la fin. Nom en arabe si `<html lang="ar">`, sinon « Rim Dridi ». Ne pas définir d'autre `::after` sur `main`, `.sheet` et `.fiche`. Un PDF ajouté au site doit être produit depuis une de ces pages, pour porter le nom.
- Grands nombres : écrire `17 564 406` avec des espaces simples, `site.js` et `waraqa.js` corrigent l’ordre d’affichage.
- Titres `short` courts (une ligne sur la feuille A4).

### Vidéo (facultatif)
`video: {src, poster, title, note}` dans `content.js` : affichée en tête du cours. Modèle : `history/himaya/` (`hikaya.mp4`, H.264, moins de 20 Mo, sous-titres incrustés). Personnages inventés signalés comme tels, aucune parole prêtée à un personnage historique.

### Écouter la leçon (`istimaa.js`)
Bouton commun « أستمع » : par partie ou pour toute la leçon, avec partie surlignée et vitesse lente. Mode d'emploi en tête du fichier.
- Leçon enregistrée (modèle : `history/uthmani/`) : écrire `sawt.txt` (texte pour l'oreille, **entièrement vocalisé**, nombres en lettres, une phrase par ligne, `# n` = partie n du cours en partant de 0), puis `python3 tools/sawt.py history/<id>` et `sawt: true` dans `data.js`. Relire les phrases signalées « ? ». Un cours modifié = `sawt.txt` à modifier et à réenregistrer.
- Page qui a son propre moteur : charger `istimaa.js` puis appeler `ISTIMAA([{head, els}, …])`, voix de l'appareil. `data-say` donne le texte à dire à la place du contenu (formules) ; KaTeX, dessins, boutons et `details` fermés ne sont pas lus. Sans voix arabe sur l'appareil, aucun bouton n'apparaît.
- Ne pas l'ajouter aux pages qui ont déjà leur lecture (`reading/sawt.js`, `lycee-2/english`, `annee-9/english`).

### Types d'exercices
`fill [avant, réponse, après]` · `tf [phrase, bool, pourquoi]` · `mcq {q, opts, a, why}` · `match [gauche, réponse]` (+ `opts`) · `num [question, nombre, unité, comment]` · `order` : `items` dans le bon ordre + `notes` · `open [question, réponse]`. Les feuilles A4 impriment tous les types sauf `mcq`. `{3/4}` s'affiche en fraction.

### Histoires des lettres (`qisas/`)
44 histoires originales, héroïne : la petite ريم. `hikayat1.js` (une par lettre) et `hikayat2.js` (lettres qui se ressemblent) contiennent tout : `Q(id, [lettres], titre, valeur, couleur, 8 × [scène, texte vocalisé], [question, bonne réponse, 2 fausses])`. Une scène est une ligne de mots (`garden; rim.happy.wave 200 450 1.2; batta.sad 540 430`) dessinée par `rusum.js` (mode d'emploi en tête). `adawat.js` : index, lecteur, jeux, version A4 (`tibaa.html?q=<id>`). Pas de lecture à voix haute (demande de Rim). Aucune page à générer.

## 4. Outils partagés
- `derasat.js` : `DR.sim()` (voyage animé, tri, questions rapides), `DR.sheet1()` (résumé A4), `DR.sheet2()` (exercices A4), tous construits depuis `content.js`. Décors `bg` : sea city palace land desert office school factory lab garden body clinic. Titre du voyage : `simT`. Sans dates, laisser `d: ""`.
- `kharaet.js` : `KH.draw("mag" | "tun" | "med", {fill, labels, marks, arrows})`, `KH.key`, `KH.bars` (mode d'emploi en tête du fichier). Limites simplifiées, contour du Sahara occidental en pointillés. Dans `"tun"`, l'Ariana est fusionnée avec la Manouba (`14`).
- `geography/tunis-map.js` : `TN.map({fill, label, over, w})`, carte des 24 gouvernorats avec population 2024, superficie et densité (© OpenStreetMap, mention affichée). `geography/jeux.js` : `JX.place` (retrouver un lieu sur la carte), `JX.bars`. Le générateur les charge si la leçon s'en sert.
- `science/makhbar.js` : `LAB({...})`, mini-moteur des simulations de sciences (scène, boutons, jauges, boucle animée), chargé avant `sim.js` par le générateur. Exemple : `science/khasais-hawa/sim.js`.
- `fx.js` : étoiles et confettis, déclenchés par ✅ 🏆 ❌ dans `.say`. Ne pas utiliser la classe `ok` sur un bouton.
- Couleurs, boîtes : `.tbl`, `.tip`, `.k` (mot clé), `.remember`, `.stage`, `.ctrl`, `.btn small mint|blue|alt`.

## 5. Vérifier
```
python3 -m http.server 8123        # à la racine, dans un autre terminal
node tools/check.js <id> ...       # --shots DOSSIER pour les captures
node tools/ittijah.js [page ...]   # sens des calculs, sur tout le site par défaut
```
Contrôle : nombre de propositions, erreurs JavaScript, liens cassés, débordement sur téléphone et ordinateur, corrigé automatique, simulation, feuille sur une seule page. Regarder ensuite soi-même quelques captures (cours, fiche-1, fiche-2, simulateur).

## Leçons du manuel de maths de 5e année

- Programme : `plan.math5Kitab` dans `data.js` (affiché sur `annee-5/`). Une leçon = `level: 5`.
- On n'écrit que `math/<id>/content.js` (`K5.lesson`), `mudhakkira.js` et `sim.js`. Puis `node tools/lesson5.js <id>` crée toutes les pages, les trois fiches A4 et `tamrin.js` (les exercices de `fiche-3`, seuls publics), puis `node tools/mudhakkira.js <id>`.
- Outils communs : `math/khamisa.js` (opérations posées, opérations sur les durées, tableaux de conversion, horloge, rapporteur ; mode d'emploi en tête du fichier).
- `node tools/hisab.js <id>` recalcule chaque opération écrite : les seules lignes « ✗ » admises sont les énoncés volontairement faux. Puis `node tools/check.js <id>`.

## Leçons du manuel de lecture de 5e année

Les 64 leçons `reading/a5q-*` suivent « مسالك القراءة » (programme `reading5Kitab` dans `data.js`). Les textes et images du manuel sont protégés : on ne publie que le titre, l'auteur et la page, et chaque `nass` est un texte original. `with` relie chaque leçon à une leçon d'écriture `a5-*`. `QR.star` et `QR.chain` (`reading/adawat.js`) dessinent les schémas. La section « أقرأ النصّ » appelle `QR.kitab(de, à)` (`reading/kitab.js` + PDF.js dans `reading/pdfjs/`) : l’élève choisit son propre PDF du manuel, qui s’ouvre à la page du texte et reste dans son navigateur (IndexedDB). Ne jamais ajouter ce PDF ni son texte au dépôt. Juste après, `QR.kitab` place aussi un enregistreur (`reading/sawt.js`) : la lecture du texte du manuel par l’enseignante reste dans son navigateur (IndexedDB `sawt`), ne jamais l’ajouter au dépôt. Notre `nass` a une voix de synthèse : `sawt.mp3` + `nass.sawt` = [[début en s, nombre de mots], …] par partie. Si on change un `nass`, il faut refaire son audio ou supprimer `nass.sawt` (scripts dans `/mnt/project-files/sawt-qiraa/source/`).

## Leçons du livre de français de 5e année (`french/5e/`)
Les 24 leçons du livre « Le français… un pas de plus », en trois étapes seulement (demande de Rim) : je lis, je réponds, je comprends. Pas de jeux, de fiches ni de مذكّرة. Tout est en français.
- Contenu : `french/5e/livre.js` (champs décrits en tête). Affichage : `french/5e/lecture.js`. Après un ajout ou un changement de titre : `node tools/francais5.js` crée les pages et met à jour les lignes `f5-*` de `data.js`.
- Livre protégé : titre, auteur, page et numéro de question seulement. L'élève ouvre son propre PDF (`reading/kitab.js`, réglage `fr5` ; les pages 4 et 72 manquent dans ce fichier).
- Dans `data.js`, `seul: true` = leçon sans autres parties ; `pages5` = matière de 5e qui a sa propre page.

## Leçons du manuel de sciences sociales de 5e année
- `history/t5-*` (20), `geography/j5-*` (23), `civics/m5-*` (21) : programme `history5Kitab`, `geography5Kitab`, `civics5Kitab` dans `data.js` (titres et pages seulement, jamais les textes ni les images du manuel).
- `ijtima.js` (objet `IJ`) : tableaux `T`, listes `U`, cartes `G`, frise `zaman`, arbre `nasab`, paysage `mashhad`, plan `tasmim` ; jeux pour `sim.js` : `liba` (situations), `where` (carte), `tartib` (ordre), `zamanSim`, `explore`, `azwaj` (paires), `stage` (cadre libre).
- `kharaet5.js` : cartes « world », « arab » et « fr » pour `KH.draw`, en plus de « med », « mag » et « tun ».

## 2e année secondaire
Section à part, en français, dans `lycee-2/` (une matière par dossier : leçon expliquée et exercices corrigés, rien d'autre). Elle n'utilise ni `data.js` ni les listes de 5e et 6e. Mode d'emploi : `lycee-2/LISEZMOI.md`.

## Maths de 9e année de base (`annee-9/math/`)
Demande de Rim : uniquement le corrigé des exercices qui suivent la synthèse « أحوصل » de chaque chapitre du manuel. Pas de leçon, d'indices, de quiz ni de synthèse à nous. Section à part, en arabe, sans les listes de `data.js`.
- `plan.js` : les 13 chapitres ; ajouter les pages des exercices et la page de « أحوصل » quand le corrigé est prêt. `<n>.js` : `D9.bab("<n>", R`…`)`, syntaxe décrite en tête de `dars.js`. `<n>.html` : copier `01.html`, changer le titre, la description et le numéro. Après un changement, augmenter `?v=` dans les pages.
- Formules entre `$ $`, de gauche à droite comme dans le manuel de 9e. Jamais l'énoncé : numéro, page, sujet, puis corrigé rédigé.

## 9e année de base
Section `annee-9/` : l'accueil est `annee-9/index.html` (une ligne par matière dans `MAWAD`). Comme la 2e secondaire, elle n'utilise ni `data.js` ni les listes de 5e et 6e.
- Anglais (`annee-9/english/`, livre « Proceed with English ») : programme dans `plan.js`, une leçon = `<id>.js` en six étapes (champs décrits en tête de `neuf.js`, modèle `m1-l1.js`). Puis `node tools/anglais9.js` (pages), `node tools/anglais9-check.js --dits dits.json` (contrôle et liste des phrases), `python3 tools/anglais9-son.py` (audios manquants). Textes du livre protégés : numéro et page seulement.
