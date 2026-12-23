/* 1) عدّاد المليون : عجلات تدور ويُقرأ العدد بالأحرف. 2) المعداد : أقرأ الكرات. 3) مسابقة */
{
  const {T, I, R, f, RED, BLUE, GREEN, opts} = GEO, {lab, btn, box, anim, ease, words} = K5, HU = ["#ffe3a3", "#cfe3ff", "#c9f0dc"], GN = ["الملايين", "الآلاف", "الوحدات البسيطة"];
  {
    const L = lab("عدّاد المليون", 330, [btn("ad", "➕ أضيف 1") + btn("nn", "999 999", "alt") + btn("rd", "🎲 عدد آخر", "blue") + btn("cl", "أصفار", "alt")]); let d = [0, 0, 9, 9, 9, 9, 9, 9, 8], stop = () => {};
    const x = i => 34 + i * 80 + Math.floor(i / 3) * 10, draw = (off = {}) => {
      L.svg(`<rect width="800" height="330" fill="#eef4ff"/>${GN.map((g, i) => `<rect x="${x(i * 3) - 6}" y="12" width="246" height="306" rx="18" fill="${HU[i]}"/>${T(x(i * 3) + 117, 44, g, I, 24)}`).join("")}${d.map((v, i) => { const o = off[i] || 0; return `<g data-u="${i}" style="cursor:pointer"><path d="M${x(i) + 37} 58l24 28h-48z" fill="${GREEN}"/></g><svg x="${x(i)}" y="96" width="74" height="130" viewBox="0 0 74 130"><rect width="74" height="130" rx="12" fill="${I}"/>${[v, (v + 9) % 10].map((q, j) => `<text x="37" y="${88 - o * 120 + j * -120 + (o ? 120 : 0)}" font-size="70" font-weight="800" text-anchor="middle" fill="#fff">${q}</text>`).join("")}<path d="M0 0H74V22H0ZM0 108H74V130H0Z" fill="#000" opacity=".25"/></svg><g data-w="${i}" style="cursor:pointer"><path d="M${x(i) + 37} 266l24-28h-48z" fill="${RED}"/></g>${T(x(i) + 37, 300, "معآ"[i % 3], I, 22)}`; }).join("")}`);
    };
    const val = () => +d.join(""), tell = (p = "") => L.say(`${p}${f(val())}: ${words(val())}.`);
    const go = (nd, p) => { stop(); const ch = d.map((v, i) => v !== nd[i]); d = nd; stop = anim(500, k => draw(Object.fromEntries(ch.map((c, i) => [i, c ? 1 - ease(k) : 0]).filter(z => z[1]))), () => { draw(); tell(p); }); };
    L.$("svg").onclick = e => { const u = e.target.closest("[data-u]"), w = e.target.closest("[data-w]"); if (!u && !w) return; const i = +(u ? u.dataset.u : w.dataset.w), nd = [...d]; nd[i] = (nd[i] + (u ? 1 : 9)) % 10; go(nd, ""); };
    const set = v => String(v).padStart(9, "0").split("").map(Number); L.$(".ad").onclick = () => { const v = val() + 1; go(set(v % 1e9), v === 1e6 ? "✅ وُلد المليون! " : ""); }; L.$(".nn").onclick = () => go(set(999999), ""); L.$(".cl").onclick = () => go(set(0), ""); L.$(".rd").onclick = () => go(set(R([3, 7, 12, 45, 208]) * 1e6 + R([0, 40, 305, 620]) * 1000 + R([0, 9, 70, 418])), ""); draw(); L.say("أضغط على ➕ لأرى ماذا يحدث بعد 999 998. ثمّ أغيّر الأرقام بالأسهم وأقرأ العدد.");
  }
  {
    const L = lab("المعداد: أيّ عدد هذا؟", 330, [`<label>العدد: <input type="text" class="n" inputmode="numeric" autocomplete="off" style="font:inherit;font-weight:800;width:190px;min-height:44px;border:3px solid #cfd8ea;border-radius:14px;text-align:center;direction:ltr"></label>` + btn("ck", "✔ أتحقّق") + btn("nw", "معداد آخر", "blue")]); let v;
    const nw = () => { v = R([2, 3, 5]) * 1e6 + R([0, 1, 4]) * 1e5 + R([0, 3]) * 1e4 + R([2, 5]) * 1000 + R([0, 4]) * 100 + R([1, 3, 0]) * 10 + R([0, 2, 5]); const s = String(v), t0 = Math.random(); L.svg(`<rect width="800" height="330" fill="#fff8ec"/><rect x="40" y="270" width="720" height="26" rx="8" fill="#a8713a"/>${[...s].map((c, i) => { const x = 90 + i * 103, k = i ? Math.floor((i - 1) / 3) + 1 : 0; return `<rect x="${x - 4}" y="40" width="8" height="232" fill="#7a5230"/>${Array.from({length: +c}, (_, j) => `<ellipse cx="${x}" cy="${256 - j * 28}" rx="32" ry="13" fill="${["#ffb703", "#3a86ff", "#2ec4a0"][k]}" stroke="${I}" stroke-width="3"><animate attributeName="cy" from="-20" to="${256 - j * 28}" dur="${(.3 + j * .1).toFixed(1)}s" fill="freeze"/></ellipse>`).join("")}${T(x, 320, ["آ. الملايين", "م. الآلاف", "ع. الآلاف", "الآلاف", "المئات", "العشرات", "الآحاد"][i], I, 18)}`; }).join("")}`); L.$(".n").value = ""; L.say("أعدّ الكرات في كلّ عمود وأكتب العدد. العمود الفارغ هو 0."); };
    L.$(".ck").onclick = () => { const t = L.$(".n").value.replace(/\s/g, ""); L.say(!t ? "أكتب العدد أوّلًا." : +t === v ? `✅ ${f(v)}: ${words(v)}.` : "❌ ليس بعد. أبدأ من اليسار ولا أنسى الأصفار."); }; L.$(".nw").onclick = nw; nw();
  }
  GEO.quiz(box(), "مسابقة الأعداد الكبيرة", i => {
    const a = R([4, 6, 8]), b = R([20, 305, 70]), n = a * 1e6 + b * 1000;
    if (i === 0) return {q: `أكتب بالأرقام: ${words(n)}.`, a: n, how: f(n), tip: "ثلاثة أرقام في قسم الآلاف وثلاثة في قسم الوحدات."};
    if (i === 1) return {q: `كيف أقرأ ${f(n + 9)}؟`, ...opts([words(n + 9), words(a * 1e6 + b * 100 + 9), words(a * 1e5 + b * 1000 + 9)]), how: words(n + 9), tip: "أفصل الأقسام: الملايين، الآلاف، الوحدات."};
    if (i === 2) { const m = R([3999999, 5999999, 8999999]); return {q: `ما العدد الذي يلي ${f(m)}؟`, a: m + 1, how: `${f(m)} + 1 = ${f(m + 1)}`, tip: "أفكّر في العدّاد: كلّ 9 تصبح 0."}; }
    if (i === 3) { const m = R([27, 45, 61]); return {q: `ما عدد الملايين في ${f(m * 1e6 + 350120)}؟`, a: m, how: `عدد الملايين ${m}، أمّا رقم الملايين فهو ${m % 10}`, tip: "العدد هو كلّ ما في قسم الملايين."}; }
    if (i === 4) { const c = R([3, 5, 7]); return {q: `(${a} × 1 000 000) + (${c} × 1000) = ؟`, a: a * 1e6 + c * 1000, how: `${f(a * 1e6)} + ${f(c * 1000)} = ${f(a * 1e6 + c * 1000)}`, tip: "أكتب 0 في المنازل الفارغة."}; }
    return {q: "1 مليار كم مليونًا؟", ...opts(["1000", "100", "1 000 000"]), how: "1 مليار هو 1000 مليون.", tip: "كلّ قسم أكبر بـ 1000 مرّة من القسم الذي يليه."};
  });
}
