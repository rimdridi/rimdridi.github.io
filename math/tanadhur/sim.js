/* 1) الورقة المطويّة : الشكل ينقلب حول المحور. 2) أرسم الصورة بالضغط على العقد. 3) مسابقة */
{
  const {T, I, R, RED, BLUE, GREEN, GREY, opts, fig} = GEO, {lab, btn, sel, box, co, grid, anim, ease} = K5, G = grid(6, 30);
  const SH = [["مثلّث", [[1, 1], [5, 1], [2, 5]]], ["منزل", [[1, 1], [5, 1], [5, 4], [3, 6], [1, 4]]], ["زورق", [[1, 2], [2, 1], [5, 1], [6, 2], [3, 2], [3, 5]]], ["سهم", [[1, 2], [3, 2], [3, 1], [6, 3], [3, 5], [3, 4], [1, 4]]]];
  const axis = v => `<path d="${v ? `M${G.X(0)} ${G.Y(6)}V${G.Y(-6)}` : `M${G.X(-6)} ${G.Y(0)}H${G.X(6)}`}" stroke="${RED}" stroke-width="7"/>`, name = v => v ? "العمودي" : "الأفقي", im = (p, v) => p.map(([x, y]) => v ? [-x, y] : [x, -y]);
  {
    const L = lab("الورقة المطويّة", G.W, [sel("s", "الشكل", SH.map(x => x[0]), 1) + sel("v", "المحور", ["الأفقي", "العمودي"]), btn("go", "🔁 أطوي الورقة") + btn("rs", "أعيد", "alt")], "شكل ينطوي حول المحور", G.W + 260); let stop = () => {};
    const draw = k => {
      const v = +L.$(".v").value, p = SH[L.$(".s").value][1], c = Math.cos(Math.PI * k), q = p.map(([x, y]) => v ? [x * c, y] : [x, y * c]), lift = Math.sin(Math.PI * k);
      L.svg(`<rect width="${G.W + 260}" height="${G.W}" fill="#f5f0ff"/>${G.g}${axis(v)}${k ? p.map((a, i) => k === 1 ? `<path d="M${G.X(a[0])} ${G.Y(a[1])}L${G.X(q[i][0])} ${G.Y(q[i][1])}" stroke="${GREY}" stroke-width="2" stroke-dasharray="6 5"/>` : "").join("") : ""}${G.poly(p, "#ffd166")}<g style="filter:drop-shadow(0 ${lift * 16}px ${lift * 8}px #0005)">${k ? G.poly(q, "#8fd0ff", .85) : ""}</g>${p.map(a => G.P(a[0], a[1], "", "#b05c00")).join("")}${k === 1 ? q.map(a => G.P(a[0], a[1], "", BLUE)).join("") : ""}
        <g transform="translate(${G.W + 6} 40)"><rect width="246" height="${60 + p.length * 40}" rx="16" fill="#fff" stroke="${I}" stroke-width="3"/>${T(184, 34, "الأصل", "#b05c00", 20)}${T(66, 34, "الصورة", BLUE, 20)}${p.map((a, i) => T(184, 74 + i * 40, co(...a), I, 20) + T(66, 74 + i * 40, k === 1 ? co(...im([a], v)[0]) : "؟", BLUE, 20)).join("")}</g>`);
    };
    const rs = () => { stop(); draw(0); L.say(`المحور ${name(+L.$(".v").value)} بالأحمر. أين ستقع صورة كلّ رأس؟ أتوقّع، ثمّ أطوي.`); }; L.$(".s").onchange = L.$(".v").onchange = L.$(".rs").onclick = rs;
    L.$(".go").onclick = () => { stop(); stop = anim(1700, k => draw(ease(k)), () => { draw(1); L.say(+L.$(".v").value ? "✅ يمين أصبح شمالًا، والعمودي لم يتغيّر." : "✅ أمام أصبح وراء، والأفقي لم يتغيّر."); }); }; rs();
  }
  {
    const L = lab("أرسم الصورة بنفسي", G.W, [btn("nw", "🎲 شكل آخر", "blue") + btn("un", "↩️ أمحو آخر عقدة", "alt")], "شبكة أرسم عليها الصورة", G.W); let p, v, d; const s = L.$("svg"); Object.assign(s.style, {maxWidth: "540px", margin: "auto", display: "block"});
    const draw = () => { const fin = d.length === p.length; L.svg(`${G.g}${axis(v)}${G.poly(p, "#ffd166")}${fin ? G.poly(d, "#8fe0b8", .9) : d.length > 1 ? `<path d="M${d.map(a => `${G.X(a[0])} ${G.Y(a[1])}`).join("L")}" fill="none" stroke="${GREEN}" stroke-width="4"/>` : ""}${p.map((a, i) => G.P(a[0], a[1], "", i === d.length ? RED : "#b05c00")).join("")}${!fin ? `<circle cx="${G.X(p[d.length][0])}" cy="${G.Y(p[d.length][1])}" r="14" fill="none" stroke="${RED}" stroke-width="3"><animate attributeName="r" values="9;17;9" dur="1.2s" repeatCount="indefinite"/></circle>` : ""}${d.map(a => G.P(a[0], a[1], "", GREEN)).join("")}${Array.from({length: 169}, (_, i) => `<circle cx="${G.X(i % 13 - 6)}" cy="${G.Y(6 - Math.floor(i / 13))}" r="14" fill="transparent" data-n="${i % 13 - 6},${6 - Math.floor(i / 13)}" style="cursor:pointer"/>`).join("")}`); };
    const nw = () => { v = R([0, 1]); p = R(SH.slice(0, 2).concat([["", [[1, 2], [4, 2], [4, 5], [1, 5]]], ["", [[2, 1], [6, 1], [4, 5]]]]))[1]; d = []; draw(); L.say(`المحور ${name(v)}. أضغط على صورة العقدة الحمراء.`); }; L.$(".nw").onclick = nw; L.$(".un").onclick = () => { d.pop(); draw(); };
    s.onclick = e => { const a = e.target.dataset.n; if (!a || d.length === p.length) return; const q = a.split(",").map(Number), o = p[d.length], g = im([o], v)[0]; if (q[0] === g[0] && q[1] === g[1]) { d.push(q); draw(); L.say(d.length === p.length ? "🏆 رسمت الصورة كاملة: نفس الشكل ونفس القيس!" : `✅ صورة ${co(...o)} هي ${co(...g)}. أواصل.`); } else L.say(`❌ من ${co(...o)} إلى المحور ${Math.abs(v ? o[0] : o[1])} خطوات. أعدّ مثلها في الجهة الأخرى.`); }; nw();
  }
  GEO.quiz(box(), "مسابقة المرآة", i => {
    const x = R([1, 2, 3, 4, 5]) * R([1, -1]), y = R([1, 2, 3, 4, 5]) * R([1, -1]), v = i % 2;
    if (i < 3) return {q: `ما صورة ${co(x, y)} بالمحور ${name(v)}؟`, ...opts([co(...im([[x, y]], v)[0]), co(...im([[x, y]], 1 - v)[0]), co(-x, -y)]), how: v ? "يمين وشمال يتبادلان، والعمودي لا يتغيّر." : "أمام ووراء يتبادلان، والأفقي لا يتغيّر.", tip: "أتخيّل الطيّ على المحور."};
    if (i === 3) return {q: `كم خطوة بين ${co(x, y)} وصورتها بالمحور العمودي؟`, a: 2 * Math.abs(x), u: "خطوات", how: `${Math.abs(x)} + ${Math.abs(x)} = ${2 * Math.abs(x)}`, tip: "نفس البعد من جهتي المحور."};
    if (i === 4) { const s = R([["المربّع", 4], ["المستطيل", 2], ["المثلّث المتقايس الأضلاع", 3]]); return {q: `كم محور تناظر ل${s[0].replace(/^ال/, "ل")}؟`, a: s[1], how: `${s[0]}: ${s[1]}`, tip: "أطوي الشكل في ذهني."}; }
    return {fig: fig(G.W, G.W, G.g + axis(1) + G.poly([[1, 1], [4, 1], [1, 4]]) + G.poly(im([[1, 1], [4, 1], [1, 4]], 1), "#8fd0ff"), "شكلان", 300), q: "بأيّ محور حصلنا على الشكل الأزرق؟", ...opts(["المحور العمودي", "المحور الأفقي", "القطر"]), how: "الشكلان على جانبي المحور العمودي.", tip: "أين خطّ الطيّ؟"};
  });
}
