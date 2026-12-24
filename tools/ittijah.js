/* اتّجاه العمليّات : الحدّ الأوّل على يمين الثاني في كلّ عمليّة أفقيّة، داخل النصّ والأوراق والرسوم.
   node tools/ittijah.js [page.html ...]   (بلا أسماء : كلّ الموقع ; serveur sur le port 8123). Utilisé aussi par check.js. */
const inPage = () => {
  const out = [], NUM = /[\d؟…]/, skip = "[lang=fr],.mono,.pv,pre,code,.code,script,style,select,option";
  const re = /\d[\d.,\u00a0\u202f ]*[^\d؟?.,،؛()«»|–:←→⬅=+×÷−<>]{0,8}[)\s]*[+×÷=−≈<>≠][\s(\u200f\u2066-\u2069]*(?:[^\d؟?.،؛()«»|–:←→⬅=+×÷−<>]{0,3})\d/g;
  const by = new Map(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) {
    let e = n.parentElement; if (e.closest(skip)) continue;
    const t = e.closest("svg text"); if (t) e = t; else { e = e.closest(".fr")?.parentElement || e; while (e && /^inline(?!-)|^inline-(block|flex)/.test(getComputedStyle(e).display) && !e.matches("button")) e = e.parentElement; }
    (by.get(e) || by.set(e, []).get(e)).push(n);
  }
  for (const ns of by.values()) {
    let s = "", m = [], k; for (const x of ns) for (let i = 0; i < x.data.length; i++) { s += x.data[i]; m.push([x, i]); }
    const box = i => { const q = m[i][0].parentElement.closest(".fr"); if (q) return q.getBoundingClientRect(); const r = document.createRange(); r.setStart(...m[i]); r.setEnd(m[i][0], m[i][1] + 1); return r.getBoundingClientRect(); };
    re.lastIndex = 0;
    while ((k = re.exec(s))) {
      const z = k.index + k[0].length - 1, A = box(k.index), Z = box(z); re.lastIndex = z;
      if (A.width && Z.width && A.top < Z.bottom && Z.top < A.bottom && Math.abs(A.top + A.bottom - Z.top - Z.bottom) < Math.max(A.height, Z.height) && A.left < Z.left) out.push(k[0].replace(/\s+/g, " ") + " ⟨" + s.slice(Math.max(0, k.index - 20), z + 14).replace(/\s+/g, " ") + "⟩");
    }
  }
  return [...new Set(out)];
};
module.exports = inPage;
if (require.main === module) (async () => {
  const {chromium} = require("playwright"), R = require("path").join(__dirname, ".."), a = process.argv.slice(2);
  const q = a.length ? a : require("child_process").execSync("git ls-files -co --exclude-standard '*.html'", {cwd: R}).toString().trim().split("\n"), n = q.length, b = await chromium.launch(); let bad = 0;
  await Promise.all([0, 1, 2, 3].map(async () => {
    const p = await b.newPage({viewport: {width: 1000, height: 1200}}); let f; await p.route(u => !u.href.startsWith("http://localhost") && !u.href.startsWith("data:"), r => r.abort());
    while ((f = q.shift())) {
      await p.goto(`http://localhost:${process.env.PORT || 8123}/${f}`); await p.waitForTimeout(150);
      await p.evaluate(() => { document.querySelectorAll("details").forEach(d => d.open = true); document.getElementById("s")?.tagName === "BUTTON" && document.getElementById("s").click(); });
      const r = await p.evaluate(inPage); if (r.length) { bad++; console.log("✗ " + f + "\n   " + r.join("\n   ")); }
    }
  }));
  console.log(bad ? `✗ ${bad} / ${n}` : `✓ ${n}`); process.exitCode = bad ? 1 : 0; await b.close();
})();
