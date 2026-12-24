/* node tools/lesson.js <id> [<id> ...]
   ينشئ صفحات HTML لدرس مسجّل في data.js (لا يلمس content.js ولا mudhakkira.js). */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..");
global.window = {}; eval(fs.readFileSync(path.join(R, "data.js"), "utf8")); const S = window.SITE;
const T = `${S.teacher.title} ${S.teacher.name}`;
const P = [["index", "cours", "", ""], ["rappel", "rappel", "تذكير: ", "🧠"], ["worksheet", "exercices", "تمارين: ", "✏️"], ["correction", "correction", "تصحيح: ", "✅"], ["simulator", "simulation", "محاكي: ", "🎮"], ["mudhakkira", "mudhakkira", "مذكّرة عمل: ", "📒"]];
const head = (t, e, css) => `<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${t} – ${T}</title>\n<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>${e}</text></svg>">\n${css.map(c => `<link rel="stylesheet" href="../../${c}">`).join("\n")}\n</head>\n`;
// leçons de français : page en français, de gauche à droite
const FRA = [['lang="ar" dir="rtl"', 'lang="fr" dir="ltr"'], [T, "Rim Dridi"], ["<title>تذكير: ", "<title>Rappel : "], ["<title>تمارين: ", "<title>Exercices : "], ["<title>تصحيح: ", "<title>Correction : "], ["<title>محاكي: ", "<title>Jeux : "], ["<title>مذكّرة عمل: ", "<title>Fiche de préparation : "], ["<title>ورقة التلخيص: ", "<title>Résumé : "], ["<title>ورقة التمارين: ", "<title>Fiche d’exercices : "], ["<title>ورقة القراءة: ", "<title>Fiche de lecture : "]];
// دروس الإنجليزيّة : الصفحة بالإنجليزيّة من اليسار إلى اليمين
const ENG = [['lang="ar" dir="rtl"', 'lang="en" dir="ltr"'], [T, "Rim Dridi"], ["<title>تذكير: ", "<title>Remember: "], ["<title>تمارين: ", "<title>Exercises: "], ["<title>تصحيح: ", "<title>Answers: "], ["<title>محاكي: ", "<title>Games: "], ["<title>مذكّرة عمل: ", "<title>Lesson plan: "], ["<title>ورقة التلخيص: ", "<title>Words and sentences: "], ["<title>ورقة التمارين: ", "<title>Exercise sheet: "], ["<title>ورقة القراءة: ", "<title>Reading sheet: "]];
const js = a => a.map(s => `<script src="${s}"></script>`).join("\n");
for (const id of process.argv.slice(2)) {
  const L = S.lessons.find(l => l.id === id); if (!L) { console.error("غير موجود في data.js:", id); process.exitCode = 1; continue; }
  const TRA = {french: FRA, english: ENG}[L.subject], fr = !!TRA, D = path.join(R, L.dir); fs.mkdirSync(D, {recursive: true}); const mgh = L.subject === "writing" ? ["../../reading/adawat.js", "../../writing/adawat.js"] : fr ? ["../../reading/adawat.js", "../adawat.js"] : /\bMGH\b/.test(fs.readFileSync(path.join(D, "content.js"), "utf8")) ? ["../maghrib.js"] : fs.existsSync(path.join(D, "../adawat.js")) ? ["../adawat.js"] : [], has = (f, r) => fs.existsSync(path.join(D, f)) && r.test(fs.readFileSync(path.join(D, f), "utf8")), tn = has("content.js", /\bTN\./) || has("sim.js", /\bTN\./) ? ["../tunis-map.js"] : [], jx = has("sim.js", /\bJX\b/) ? ["../jeux.js"] : [], w = (f, t) => fs.writeFileSync(path.join(D, f), fr ? TRA.reduce((x, [a, b]) => x.replace(a, b), t) : t);
  for (const [f, part, pre, e] of P) {
    const m = part === "mudhakkira", sim = part === "simulation";
    w(f + ".html", head(pre + L.title, e || L.icon, ["style.css", "lesson.css"]) + `<body data-lesson="${id}" data-part="${part}">\n<main class="page"${m ? ' style="max-width:1150px"' : ""}>${sim ? '<div id="sim"></div>' : ""}</main>\n`
      + js(["../../data.js", "../../site.js", ...(m ? [...(TRA === FRA ? ["../../reading/adawat.js", "../adawat.js", "content.js"] : fr ? ["../adawat.js"] : []), "mudhakkira.js"] : ["../../kharaet.js", ...mgh, ...tn, ...(sim ? ["../../derasat.js"] : []), "content.js"]), "../../lesson.js", ...(sim ? [...jx, L.subject === "science" ? "../makhbar.js" : "", fs.existsSync(path.join(D, "sim.js")) ? "sim.js" : ""].filter(Boolean) : [])]) + (sim ? "\n<script>DR.sim();</script>" : "") + "\n</body>\n</html>\n");
  }
  for (const n of [1, 2]) w(`fiche-${n}.html`, head((n === 1 ? "ورقة التلخيص: " : "ورقة التمارين: ") + L.title, L.icon, ["waraqa.css"]) + `<body data-lesson="${id}">\n${js(["../../data.js", "../../waraqa.js", "../../kharaet.js", ...mgh, ...tn, "../../derasat.js", "content.js"])}\n<script>DR.sheet${n}();</script>\n</body>\n</html>\n`);
  if (["reading", "writing"].includes(L.subject) || fr) w("fiche-3.html", head("ورقة القراءة: " + L.title, L.icon, ["waraqa.css"]) + `<body data-lesson="${id}">\n${js(["../../data.js", "../../waraqa.js", "../../kharaet.js", ...mgh, "content.js"])}\n<script>QR.sheet3();</script>\n</body>\n</html>\n`);
  console.log("✓", L.dir);
}
