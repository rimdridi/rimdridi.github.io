/* node tools/lycee2.js [matière ...] : crée les pages HTML de lycee-2/ (niveau, matières, chapitres rédigés). Sans nom : tout. */
const fs = require("fs"), path = require("path"), D = path.join(__dirname, "../lycee-2/"), v = Date.now().toString(36);
global.window = {}; eval(fs.readFileSync(D + "lycee.js", "utf8")); global.LY = window.LY;
const ordre = ["maths", "physique", "chimie", "svt"], rang = m => (ordre.indexOf(m) + 1) || 99;
const dossiers = fs.readdirSync(D).filter(d => fs.existsSync(`${D}${d}/plan.js`)).sort((a, b) => rang(a) - rang(b)); dossiers.forEach(d => eval(fs.readFileSync(`${D}${d}/plan.js`, "utf8")));
const page = (r, icone, titre, desc, corps) => `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titre} – Rim Dridi</title>
<meta name="description" content="${desc} Avec Rim Dridi.">
<meta name="author" content="Rim Dridi">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>${icone}</text></svg>">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&display=swap">
<link rel="stylesheet" href="${r}katex/katex.min.css">
<link rel="stylesheet" href="${r}lycee.css?v=${v}">
</head>
<body>
<script src="${r}katex/katex.min.js"></script>
<script src="${r}lycee.js?v=${v}"></script>
${corps}
</body>
</html>
`;
fs.writeFileSync(D + "index.html", page("", "🎓", "2e année secondaire", "2e année secondaire : leçons expliquées et exercices corrigés.", dossiers.map(d => `<script src="${d}/plan.js?v=${v}"></script>`).join("\n") + "\n<script>LY.niveau();</script>"));
for (const d of process.argv.length > 2 ? process.argv.slice(2) : dossiers) {
  const m = LY.matieres[d], prets = m.tous.filter(c => fs.existsSync(`${D}${d}/${c.id}.js`)).map(c => c.id), J = JSON.stringify, plan = `<script src="plan.js?v=${v}"></script>\n`, outils = fs.existsSync(`${D}${d}/outils.js`) ? `<script src="outils.js?v=${v}"></script>\n` : "";
  fs.writeFileSync(`${D}${d}/index.html`, page("../", "🎓", `${m.nom}, 2e année secondaire`, `${m.nom}, 2e année secondaire : leçons expliquées et exercices corrigés.`, `${plan}<script>LY.accueil(${J(d)}, ${J(prets)});</script>`));
  for (const c of m.tous.filter(c => prets.includes(c.id))) fs.writeFileSync(`${D}${d}/${c.id}.html`, page("../", "🎓", `${c.titre} – cours et exercices corrigés`, `${c.titre} : ${c.sous}. Leçon expliquée et exercices corrigés, 2e année secondaire.`, `${plan}<script>LY.ici = ${J([d, prets])};</script>\n${outils}<script src="${c.id}.js?v=${v}"></script>`));
  console.log("•", d, prets.length + "/" + m.tous.length, "chapitres");
}
