/* node tools/lesson5.js <id> [<id> ...]
   ينشئ صفحات درس من كتاب رياضيات السنة الخامسة (content.js + mudhakkira.js + sim.js مكتوبة مسبقًا، والدرس مسجّل في data.js). */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..");
global.window = {}; eval(fs.readFileSync(path.join(R, "data.js"), "utf8")); const S = window.SITE, T = `${S.teacher.title} ${S.teacher.name}`;
const P = [["index", "cours", "", ""], ["rappel", "rappel", "تذكير: ", ""], ["worksheet", "exercices", "تمارين: ", ""], ["correction", "correction", "تصحيح: ", ""], ["simulator", "simulation", "محاكي: ", "🎮"], ["mudhakkira", "mudhakkira", "مذكّرة العمل: ", "📒"]];
const head = (t, e, css) => `<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${t} – ${T}</title>\n<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>${e}</text></svg>">\n${css.map(c => `<link rel="stylesheet" href="../../${c}">`).join("\n")}\n</head>\n`;
const {read: memo} = require("./masdar.js");
const js = a => a.map(s => `<script src="${s}"></script>`).join("\n"), K = ["../../handasa.js", "../khamisa.js"];
for (const id of process.argv.slice(2)) {
  const L = S.lessons.find(l => l.id === id); if (!L) { console.error("غير موجود في data.js:", id); process.exitCode = 1; continue; }
  const w = (f, t) => fs.writeFileSync(path.join(R, L.dir, f), t);
  for (const [f, part, pre, e] of P) {
    const m = part === "mudhakkira", sim = part === "simulation";
    w(f + ".html", head(pre + L.title, e || L.icon, ["style.css", "lesson.css"]) + `<body data-lesson="${id}" data-part="${part}">\n<main class="page"${m ? ' style="max-width:1150px"' : ""}>${sim ? '<div id="sim"></div>' : ""}</main>\n${js(["../../data.js", "../../site.js", ...(m ? ["../../qufl.js"] : [...K, "content.js"]), ...(m ? [] : ["../../lesson.js"]), ...(sim ? ["sim.js"] : [])])}\n</body>\n</html>\n`);
  }
  // fiche-3 (ورقة التلميذ) : التمارين والتقييم وحدها، لا بقيّة المذكّرة
  { window.FICHE = null; eval(memo(L.dir)); const F = window.FICHE; w("tamrin.js", "window.FICHE = " + JSON.stringify({practice: F.practice, integ: F.integ.slice(0, 2), assess: F.assess}, null, 1) + ";\n"); }
  for (const n of [1, 2, 3]) w(`fiche-${n}.html`, head(["ورقة الدرس: ", "ورقة التمارين: ", "أتدرّب وأقيّم: "][n - 1] + L.title, L.icon, ["waraqa.css"]) + `<body data-lesson="${id}">\n${js(["../../data.js", "../../waraqa.js", ...K, "content.js", ...(n === 3 ? ["tamrin.js"] : [])])}\n<script>K5.sheet(${n});</script>\n</body>\n</html>\n`);
  console.log("✓", id);
}
