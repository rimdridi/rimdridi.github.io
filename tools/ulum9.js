/* node tools/ulum9.js : crée les pages HTML de annee-9/ulum/ à partir de plan.js et des leçons <id>.js présentes.
   Facultatif : t<n>-rusum.js = dessins communs aux leçons du thème n, chargé avant chaque leçon. */
const fs = require("fs"), path = require("path"), D = path.join(__dirname, "../annee-9/ulum/");
// version = empreinte du contenu : relancer sans rien changer ne modifie aucune page
const v = require("crypto").createHash("md5").update(fs.readdirSync(D).filter(f => /\.(js|css)$/.test(f)).sort().map(f => fs.readFileSync(D + f, "utf8")).join("\n")).digest("hex").slice(0, 7);
global.window = global; eval(fs.readFileSync(D + "ulum.js", "utf8")); eval(fs.readFileSync(D + "plan.js", "utf8"));
const prets = UL.tous().filter(c => fs.existsSync(`${D}${c.id}.js`)), ids = JSON.stringify(prets.map(c => c.id));
const page = (titre, desc, corps, k) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titre} – الأستاذة ريم الدريدي</title>
<meta name="description" content="${desc} مع الأستاذة ريم الدريدي.">
<meta name="author" content="ريم الدريدي">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🔬</text></svg>">
<link rel="stylesheet" href="../../style.css">
<link rel="stylesheet" href="../../lesson.css">${k ? `
<link rel="stylesheet" href="../../lycee-2/katex/katex.min.css">` : ""}
<link rel="stylesheet" href="ulum.css?v=${v}">
</head>
<body>
<script src="../../data.js"></script>
<script src="../../site.js"></script>${k ? `
<script src="../../lycee-2/katex/katex.min.js"></script>
<script src="../../istimaa.js"></script>` : ""}
<script src="ulum.js?v=${v}"></script>
<script src="plan.js?v=${v}"></script>
<script>UL.prets = ${ids};</script>
${corps}
</body>
</html>
`;
fs.writeFileSync(D + "index.html", page("علوم الحياة والأرض، السنة التاسعة", "علوم الحياة والأرض، السنة التاسعة أساسي: شرح الدروس وإصلاح تمارين الكتاب.", "<script>UL.index();</script>"));
for (const c of prets) fs.writeFileSync(`${D}${c.id}.html`, page(`${c.t} – علوم السنة التاسعة`, `${c.t}: ${c.s}. شرح الدرس وإصلاح التمارين، السنة التاسعة أساسي.`, `${fs.existsSync(`${D}${c.id.slice(0, 2)}-rusum.js`) ? `<script src="${c.id.slice(0, 2)}-rusum.js?v=${v}"></script>\n` : ""}<script src="${c.id}.js?v=${v}"></script>`, 1));
console.log("•", prets.length + "/" + UL.tous().length, prets.map(c => c.id).join(" "));
