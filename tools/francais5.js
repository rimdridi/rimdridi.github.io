/* node tools/francais5.js : crée french/5e/index.html, une page par leçon de french/5e/livre.js, et les lignes de ces leçons dans data.js.
   À relancer après un ajout ou un changement de titre, d'icône ou de description. */
const fs = require("fs"), R = require("path").join(__dirname, ".."), DIR = R + "/french/5e/";
global.window = {}; eval(fs.readFileSync(DIR + "livre.js", "utf8")); const L = window.LIVRE5.flatMap(m => m.l);
const page = (t, e, d, attr, up) => `<!DOCTYPE html>
<html lang="fr" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}, français 5e année – Rim Dridi</title>
<meta name="description" content="${d}">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>${e}</text></svg>">
<link rel="stylesheet" href="${up}style.css">
<link rel="stylesheet" href="${up}lesson.css">
</head>
<body ${attr}>
<script src="${up}data.js"></script>
<script src="${up}site.js"></script>
<script src="${up}french/adawat.js"></script>
<script src="${up}french/5e/livre.js"></script>
<script src="${up}french/5e/lecture.js"></script>
</body>
</html>
`;
fs.writeFileSync(DIR + "index.html", page("Le français… un pas de plus", "🗼", "Les 24 leçons de lecture de 5e année, préparées par Rim Dridi : je lis, je réponds, je comprends.", 'data-livre="1"', "../../"));
for (const l of L) { fs.mkdirSync(DIR + l.id, {recursive: true}); fs.writeFileSync(`${DIR}${l.id}/index.html`, page(l.t, l.e, l.desc, `data-lesson="f5-${l.id}"`, "../../../")); }
// data.js : on remplace les lignes f5- existantes, sans toucher au reste (la date d'une ligne existante est gardée)
let s = fs.readFileSync(R + "/data.js", "utf8"); const old = Object.fromEntries([...s.matchAll(/\{id: "(f5-[^"]+)".*?date: "([^"]+)"/g)].map(m => [m[1], m[2]])), today = new Date().toISOString().slice(0, 10);
const rows = L.map(l => `    {id: "f5-${l.id}", subject: "french", level: 5, seul: true, icon: "${l.e}", title: ${JSON.stringify(l.t)}, desc: ${JSON.stringify(l.desc)}, date: "${old["f5-" + l.id] || today}", dir: "french/5e/${l.id}/"},\n`).join("");
s = s.replace(/^    \{id: "f5-.*\n/gm, ""); const b = s.indexOf("⬇️", s.indexOf("\n  lessons: [")), a = s.indexOf("\n", b) + 1; if (b < 0) throw new Error("data.js : liste lessons introuvable");
fs.writeFileSync(R + "/data.js", s.slice(0, a) + rows + s.slice(a)); console.log(L.length + " leçons");
