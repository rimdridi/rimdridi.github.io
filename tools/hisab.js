/* node tools/hisab.js <id> ... : يتثبّت من كلّ عمليّة مكتوبة في content.js وmudhakkira.js (أ × ب = ج) ومن أجوبة تمارين num التي لها شرح */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..");
global.window = {}; eval(fs.readFileSync(R + "/data.js", "utf8")); const S = window.SITE;
const N = "\\d+(?:[ \\u00a0]\\d{3})*(?:,\\d+)?", E = new RegExp(`(?:\\(?\\s*${N}\\s*\\)?\\s*[+−×÷]\\s*)+\\(?\\s*${N}\\s*\\)?(?:\\s*[+−×÷]\\s*\\(?\\s*${N}\\s*\\)?)*(?:\\s*=\\s*${N}(?:\\s*[+−×÷]\\s*${N})*)+`, "g"), num = s => +s.replace(/[ \u00a0]/g, "").replace(",", ".");
const val = e => { const a = e.replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, "$1").replace(/,/g, ".").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-"); const o = (a.match(/\(/g) || []).length - (a.match(/\)/g) || []).length; return eval("(".repeat(Math.max(0, -o)) + a + ")".repeat(Math.max(0, o))); };
let n = 0; for (const id of process.argv.slice(2)) {
  const L = S.lessons.find(l => l.id === id), t = f => (f[0] === "m" ? require("./masdar.js").read(L.dir) : fs.readFileSync(`${R}/${L.dir}${f}`, "utf8")).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]*>/g, " | ");
  for (const f of ["content.js", "mudhakkira.js"]) {
    for (const m of t(f).match(E) || []) { const [l, ...r] = m.split("="); n++; try { const v = val(l); for (const x of r) if (Math.abs(v - val(x)) > 1e-6) console.log("✗", id, f, m, "→", v), process.exitCode = 1; } catch (e) { console.log("؟", id, f, m); } }
    if (f[0] === "c") for (const m of t(f).matchAll(/\["([^"]*)", ([\d.]+), "[^"]*"(?:, "([^"]*)")?\]/g)) { const [, q, a, how] = m, last = (how || "").match(new RegExp(N, "g")); if (/=\s*$/.test(q)) { n++; const v = (() => { try { return val(q.replace(/=\s*$/, "")); } catch { return null; } })(); if (v !== null && Math.abs(v - +a) > 1e-6) console.log("✗", id, q, a, "→", v), process.exitCode = 1; } if (how && last && !last.map(num).includes(+a)) console.log("؟", id, "الشرح لا يذكر الجواب:", q, a, "|", how); }
  }
}
console.log("•", n, "عمليّة");
