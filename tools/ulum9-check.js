/* python3 -m http.server 8123, puis : node tools/ulum9-check.js [--shots DIR] [t1-1 ...]
   Vérifie sur téléphone et ordinateur : erreurs, débordement, balises oubliées, textes SVG hors cadre ou superposés, nom de l'enseignante. */
const {chromium} = require("playwright"), fs = require("fs"); let a = process.argv.slice(2), dir = ""; if (a[0] === "--shots") { dir = a[1]; a = a.slice(2); fs.mkdirSync(dir, {recursive: true}); }
const D = __dirname + "/../annee-9/ulum/"; if (!a.length) a = fs.readdirSync(D).filter(f => f.endsWith(".html")).map(f => f.slice(0, -5));
(async () => { const b = await chromium.launch(); for (const id of a) { const er = []; let n = 0;
  for (const w of [375, 1200]) { const p = await b.newPage({viewport: {width: w, height: 900}}); p.on("pageerror", e => er.push(e.message)); p.on("response", r => r.status() >= 400 && er.push(r.status() + " " + r.url()));
    if (!process.env.POLICES) await p.route(u => !u.href.startsWith("http://localhost"), r => r.abort());
    await p.goto(`http://localhost:8123/annee-9/ulum/${id}.html`); await p.evaluate(() => { document.querySelectorAll("details").forEach(d => d.open = true); return document.fonts.ready; }); await p.waitForTimeout(400);
    const r = await p.evaluate(() => { const o = [], W = document.documentElement.clientWidth; if (document.documentElement.scrollWidth > W + 1) o.push("LARGE " + document.documentElement.scrollWidth);
      const c = document.body.cloneNode(true); c.querySelectorAll("script,.katex,style").forEach(e => e.remove()); for (const m of c.textContent.matchAll(/.{0,30}(\$|\*\*|undefined|NaN|\u0001|\\|\| ).{0,30}/g)) o.push("TEXTE " + m[0]); if (!c.textContent.includes("ريم الدريدي")) o.push("NOM");
      document.querySelectorAll("figure svg").forEach((s, i) => { const S = s.getBoundingClientRect(), T = [...s.querySelectorAll("text")].map(e => [e.textContent, e.getBoundingClientRect()]); T.forEach(([x, q], j) => { if (q.left < S.left - 1 || q.right > S.right + 1 || q.top < S.top - 2 || q.bottom > S.bottom + 2) o.push(`HORS figure ${i + 1} : ${x}`);
        T.slice(j + 1).forEach(([y, z]) => { const dx = Math.min(q.right, z.right) - Math.max(q.left, z.left), dy = Math.min(q.bottom, z.bottom) - Math.max(q.top, z.top); if (dx > 2 && dy > q.height * .45) o.push(`SUPERPOSE figure ${i + 1} : ${x} / ${y}`); }); }); });
      return [o, document.querySelectorAll(".ex").length]; });
    er.push(...r[0].map(x => w + " " + x)); n = r[1]; if (dir) await p.screenshot({path: `${dir}/${id}-${w}.png`, fullPage: true}); await p.close(); }
  console.log(er.length ? "✗" : "•", id, n, "corrigés", [...new Set(er)].join("\n   ")); if (er.length) process.exitCode = 1; } await b.close(); })();
