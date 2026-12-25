/* node tools/anglais9.js : crée les pages HTML de annee-9/english/ à partir de plan.js et des leçons <id>.js présentes. */
const fs = require("fs"), path = require("path"), D = path.join(__dirname, "../annee-9/english/"), v = Date.now().toString(36);
global.window = global; eval(fs.readFileSync(D + "plan.js", "utf8"));
const L = window.PLAN9.flatMap(m => m[3].map((l, j) => [...l, `${m[0]}, lesson ${j + 1}`])).filter(l => fs.existsSync(`${D}${l[0]}.js`)), P = JSON.stringify(L.map(l => l[0]));
const A = window.PLAN9.map((m, i) => i + 1).filter(n => fs.existsSync(`${D}act-m${n}.js`)); // corrigés de l'Activity Book
const page = (titre, desc, corps) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titre} – Rim Dridi</title>
<meta name="description" content="${desc} السنة التاسعة أساسي، مع الأستاذة ريم الدريدي.">
<meta name="author" content="Rim Dridi">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>9️⃣</text></svg>">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=Baloo+Bhaijaan+2:wght@500;700;800&display=swap">
<link rel="stylesheet" href="../../lycee-2/lycee.css?v=${v}">
<link rel="stylesheet" href="neuf.css?v=${v}">
</head>
<body>
<script src="../../lycee-2/lycee.js?v=${v}"></script>
<script src="plan.js?v=${v}"></script>
<script src="neuf.js?v=${v}"></script>
${corps}
</body>
</html>
`;
fs.writeFileSync(D + "index.html", page("English, 9th year", "English, 9th year: lessons, exercises and exam practice.", `<script>N9.accueil(${P}, ${JSON.stringify(A)});</script>`));
for (const l of L) fs.writeFileSync(`${D}${l[0]}.html`, page(`${l[1]} (${l[3]})`, `${l[1]}: words, grammar, exercises and exam practice.`, `<script>N9.prets = ${P};</script>\n<script src="${l[0]}.js?v=${v}"></script>`));
for (const n of A) { const m = window.PLAN9[n - 1]; fs.writeFileSync(`${D}act-m${n}.html`, page(`Activity Book, ${m[0]}: ${m[1]}`, `Activity Book, ${m[0]}, ${m[1]}: answers explained. إصلاح كتاب الأنشطة.`, `<script src="act.js?v=${v}"></script>\n<script>N9.actes = ${JSON.stringify(A)};</script>\n<script src="act-m${n}.js?v=${v}"></script>`)); }
console.log("•", L.length, "leçon(s),", A.length, "module(s) de l'Activity Book");
