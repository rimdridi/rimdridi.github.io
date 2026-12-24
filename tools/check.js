/* python3 -m http.server 8123 (من جذر المستودع) ثمّ: node tools/check.js [--shots DIR] <id> ...   (بلا أسماء: كلّ الدروس المبنيّة بـ derasat.js)
   يتثبّت من: عدد الاقتراحات، أخطاء الصفحات، عرض الهاتف والحاسوب، الإصلاح الآلي للتمارين، المحاكي، الورقة في صفحة واحدة، العمليّات من اليمين إلى اليسار (ittijah.js). */
const fs = require("fs"), path = require("path"), {chromium} = require("playwright"), ittijah = require("./ittijah.js"), masdar = require("./masdar.js"), R = path.join(__dirname, "..");
let a = process.argv.slice(2), shots = ""; if (a[0] === "--shots") { shots = a[1]; a = a.slice(2); fs.mkdirSync(shots, {recursive: true}); }
global.window = {}; eval(fs.readFileSync(R + "/data.js", "utf8")); const S = window.SITE, LS = S.lessons.filter(l => a.length ? a.includes(l.id) : fs.existsSync(`${R}/${l.dir}simulator.html`) && fs.readFileSync(`${R}/${l.dir}simulator.html`, "utf8").includes("DR.sim"));
(async () => {
  const b = await chromium.launch(), bad = (...x) => { console.log("✗", ...x); process.exitCode = 1; };
  // المذكّرات مقفلة : نفتحها بكلمة السرّ المحفوظة في مجلّد المشروع. من دونها لا تُفحص صفحاتها
  const ctx = await b.newContext(), word = fs.existsSync(masdar.WORD) && fs.readFileSync(masdar.WORD, "utf8").replace(/[^\da-z]/gi, "");
  if (word) { const p = await ctx.newPage(); await p.route(u => !u.href.startsWith("http://localhost"), r => r.abort()); await p.goto("http://localhost:8123/suivi.html"); await p.evaluate(w => QUFL.unlock(w), word); await p.close(); } else console.log("! المذكّرات لم تُفحص: كلمة السرّ غير موجودة");
  for (const L of LS) {
    window = {}; global.FR = global.EN = {typo: x => x, fiche: x => x}; eval(masdar.read(L.dir)); const F = window.FICHE;
    for (const [k, n] of Object.entries({rev: 3, explore: 3, conclude: 3, practice: 6, integ: 3, assess: 3})) if (F[k]?.length !== n || F[k].some(x => x.length !== 2)) bad(L.id, "mudhakkira", k, F[k]?.length);
    for (const w of [375, 1200]) for (const f of ["index", "rappel", "worksheet", "correction", "simulator", ...(word ? ["mudhakkira"] : []), "fiche-1", "fiche-2", ...(fs.existsSync(`${R}/${L.dir}fiche-3.html`) ? ["fiche-3"] : [])]) {
      const sheet = f.startsWith("fiche"); if (sheet && w === 375) continue;
      const p = await ctx.newPage(), er = []; p.on("pageerror", e => er.push(e.message)); p.on("response", r => r.status() >= 400 && er.push(r.status() + " " + r.url()));
      await p.setViewportSize({width: w, height: 900}); await p.route(u => !u.href.startsWith("http://localhost"), r => r.abort()); await p.goto(`http://localhost:8123/${L.dir}${f}.html`); if (f === "mudhakkira") await p.waitForSelector("footer", {timeout: 5000}).catch(() => er.push("المذكّرة لم تُفتح")); await p.waitForTimeout(sheet ? 400 : 100);
      if (f === "index" && w === 375) { const c = await p.evaluate(() => { const L = LESSON, o = []; const n = (k, v, w) => v === w || o.push(k + "=" + v); n("points", L.recap.points.length, 6); n("cards", L.recap.cards.length, 6); n("quiz", L.recap.quiz.length, 6); n("exercises", L.exercises.length, 6); if (L.steps) n("steps", L.steps.length, 6); if (L.sort) n("sort", L.sort.items.length, 6); L.sort?.items.forEach(i => L.sort.bins.includes(i[1]) || o.push("sort? " + i)); L.exercises.forEach((x, k) => [3, 4, 6].includes(x.items.length) || o.push("ex" + (k + 1) + "=" + x.items.length)); new Set(L.recap.cards.map(c => c[1])).size === 6 || o.push("cards dup"); return o; }); if (c.length) er.push(...c); }
      if (f === "worksheet") er.push(...await p.evaluate(() => { document.querySelectorAll("select[data-a]").forEach(s => s.value = s.dataset.a); document.querySelectorAll("input[data-n]").forEach(s => s.value = s.dataset.n); document.querySelectorAll(".ch").forEach(s => s.children[+s.dataset.a].click()); document.querySelectorAll(".ord").forEach(o => { for (let i = 0; i < +o.dataset.n; i++) o.querySelector(`.pool [data-i="${i}"]`).click(); }); return [...document.querySelectorAll(".chk")].map(b => { b.click(); return b.closest(".exo").querySelector(".feedback").textContent; }).filter(t => !t.includes("🏆")); }));
      if (f === "simulator") for (let i = 0; i < 90; i++) await p.evaluate(() => { const e = [...document.querySelectorAll("#sim button:not(:disabled)")]; e[Math.floor(Math.random() * e.length)].click(); });
      er.push(...await p.evaluate(() => { const o = [], W = document.documentElement.clientWidth; if (/undefined|NaN|\[object/.test(document.body.innerText)) o.push("BADTEXT"); if (document.documentElement.scrollWidth > W + 1) o.push("OVERFLOW " + document.documentElement.scrollWidth); const a = document.querySelector(".a4"); if (a && a.scrollHeight > a.clientHeight + 2) o.push("ONE PAGE? " + a.scrollHeight + ">" + a.clientHeight); return o; }));
      if (["french", "english"].includes(L.subject)) er.push(...await p.evaluate(fr => { const o = [], w = document.createTreeWalker(document.body, 4); while (w.nextNode()) { const n = w.currentNode; if (/[ء-ي]/.test(n.data) && !n.parentElement.closest(fr ? "script,style" : ".topbar,footer,script,style,[lang=ar]")) o.push("ARABE " + n.data.trim().slice(0, 60)); } if (fr) document.querySelectorAll("[aria-label],[alt],title").forEach(e => { const t = e.getAttribute("aria-label") || e.getAttribute("alt") || (e.matches("title") ? e.textContent : ""); if (/[ء-ي]/.test(t)) o.push("ARABE " + t); }); document.querySelectorAll(".f3 tr[data-k]").forEach(t => [3, 6].includes(t.querySelectorAll("td:nth-child(2) li").length) && t.querySelectorAll("li").length === 2 * t.querySelectorAll(".nums2 button").length || o.push("PROPOSITIONS " + t.innerText.slice(0, 40))); return o; }, L.subject === "french"));
      er.push(...(await p.evaluate(ittijah)).map(x => "LTR " + x));
      if (er.length) bad(L.id, f, w, er);
      if (shots) await p.screenshot({path: `${shots}/${L.id}-${f}-${w}.png`, fullPage: !sheet || true}); await p.close();
    }
    console.log("•", L.id);
  }
  await b.close();
})();
