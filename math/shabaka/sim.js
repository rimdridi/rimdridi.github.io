/* 1) القرصان : أصل إلى الكنز حسب إحداثيّاته. 2) الرادار : أضغط على العقدة المطلوبة. 3) مسابقة */
{
  const {T, I, R, RED, BLUE, GREEN, VIO, opts, fig} = GEO, {lab, btn, box, co, grid} = K5, G = grid(6, 30), ri = () => R([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
  {
    const L = lab("سفينة الكنز", G.W, [btn("m r", "➡️ يمين", "blue") + btn("m l", "⬅️ شمال", "blue") + btn("m u", "⬆️ أمام") + btn("m d", "⬇️ وراء"), btn("ok", "⛏️ أحفر هنا", "alt") + btn("nw", "كنز آخر", "alt")], "سفينة على الشبكة", G.W + 260); let p, c, tr, n = 0;
    const draw = open => L.svg(`<rect width="${G.W + 260}" height="${G.W}" fill="#bfe6ff"/>${G.g.replace('fill="#fff"', 'fill="#eaf8ff"')}<path d="M${tr.map(q => `${G.X(q[0])} ${G.Y(q[1])}`).join("L")}" fill="none" stroke="${GREEN}" stroke-width="6" stroke-linejoin="round" stroke-dasharray="4 8" stroke-linecap="round"/><text x="${G.X(p[0])}" y="${G.Y(p[1]) + 12}" font-size="38" text-anchor="middle">${open ? "💰" : "⛵"}</text><g transform="translate(${G.W + 8} 60)"><rect width="240" height="250" rx="18" fill="#fdeed3" stroke="#a8713a" stroke-width="5"/>${T(120, 48, "خريطة الكنز", "#7a4a1e", 24)}${T(120, 104, co(...c), RED, 30)}${T(120, 160, "أنا في", I, 20)}${T(120, 200, open ? co(...p) : "؟", BLUE, 28)}${T(120, 236, `الكنوز: ${n}`, GREEN, 20)}</g>`);
    const nw = () => { p = [0, 0]; tr = [[0, 0]]; c = [ri(), ri()]; draw(); L.say(`أنطلق من الأصل نحو ${co(...c)}: أفقيًّا أوّلًا، ثمّ عموديًّا.`); };
    const mv = (x, y) => () => { const q = [p[0] + x, p[1] + y]; if (Math.max(Math.abs(q[0]), Math.abs(q[1])) > 6) return L.say("❌ هنا تنتهي الشبكة."); p = q; tr.push(q); draw(); L.say("أعدّ خطواتي من الأصل، ثمّ أحفر."); };
    L.$(".r").onclick = mv(1, 0); L.$(".l").onclick = mv(-1, 0); L.$(".u").onclick = mv(0, 1); L.$(".d").onclick = mv(0, -1);
    L.$(".ok").onclick = () => { if (p[0] === c[0] && p[1] === c[1]) { n++; draw(1); L.say(`🏆 وجدت الكنز في ${co(...c)}!`); c = [ri(), ri()]; setTimeout(() => L.el.isConnected && nw(), 2600); } else L.say(`❌ لا كنز هنا. أنا في ${co(...p)} والكنز في ${co(...c)}.`); }; L.$(".nw").onclick = nw; nw();
  }
  {
    const L = lab("رادار العقد", G.W, [btn("nw", "🔄 من جديد", "blue")], "شبكة نضغط على عقدها", G.W); let c, hit, bad; L.$("svg").style.maxWidth = "520px"; L.$("svg").style.margin = "auto"; L.$("svg").style.display = "block";
    const draw = () => L.svg(`<rect width="${G.W}" height="${G.W}" fill="#0f3b3a" opacity=".12"/>${G.g}<g>${hit.map((q, i) => G.P(q[0], q[1], "", GREEN)).join("")}${bad ? G.P(bad[0], bad[1], "✗", RED) : ""}</g>${Array.from({length: 169}, (_, i) => { const x = i % 13 - 6, y = 6 - Math.floor(i / 13); return `<circle cx="${G.X(x)}" cy="${G.Y(y)}" r="14" fill="transparent" data-n="${x},${y}" style="cursor:pointer"/>`; }).join("")}`);
    const ask = t => { c = R([[ri(), ri()], [ri(), ri()], [ri(), ri()], [0, ri()], [ri(), 0]]); L.say(`${t} (${hit.length} من 6) أضغط على العقدة ${co(...c)}.`); };
    const nw = () => { hit = []; bad = null; draw(); ask(""); }; L.$(".nw").onclick = nw;
    L.$("svg").onclick = e => { const a = e.target.dataset.n; if (!a || hit.length === 6) return; const q = a.split(",").map(Number); if (q[0] === c[0] && q[1] === c[1]) { hit.push(q); bad = null; draw(); hit.length === 6 ? L.say("🏆 وجدت 6 عقد! أحسنت.") : ask("✅ أحسنت!"); } else { bad = q; draw(); L.say(`❌ هذه ${co(...q)}. أبحث عن ${co(...c)}: ${c[0] ? `${Math.abs(c[0])} ${c[0] > 0 ? "يمينًا" : "شمالًا"}` : "0 أفقيًّا"}، ثمّ ${c[1] ? `${Math.abs(c[1])} ${c[1] > 0 ? "إلى الأمام" : "إلى الوراء"}` : "0 عموديًّا"}.`); } }; nw();
  }
  const F = p => fig(G.W, G.W, G.g + p.map(q => G.P(q[0], q[1], q[2] || "س")).join(""), "عقدة على الشبكة", 330);
  GEO.quiz(box(), "مسابقة القبطان", i => {
    let x = ri(), y = ri(); while (Math.abs(x) === Math.abs(y)) y = ri();
    if (i < 3) return {fig: F([[x, y]]), q: "ما إحداثيّات العقدة س؟", ...opts([co(x, y), co(y, x), co(-x, y)]), how: `${Math.abs(x)} ${x > 0 ? "يمينًا" : "شمالًا"} ثمّ ${Math.abs(y)} ${y > 0 ? "إلى الأمام" : "إلى الوراء"}: ${co(x, y)}`, tip: "أنطلق من الأصل، أفقيًّا أوّلًا."};
    if (i === 3) return {q: `كم خطوة من الأصل إلى ${co(x, y)}؟`, a: Math.abs(x) + Math.abs(y), u: "خطوات", how: `${Math.abs(x)} + ${Math.abs(y)} = ${Math.abs(x) + Math.abs(y)}`, tip: "أجمع الخطوات الأفقيّة والعموديّة."};
    if (i === 4) { const a = R([1, 2, 3]), b = R([1, 2, 3]); return {q: `أنا في ${co(a, 4)}. أتحرّك ${b} إلى اليمين. أين أصبحت؟`, ...opts([co(a + b, 4), co(a, 4 + b), co(a + b + 1, 4)]), how: `${a} + ${b} = ${a + b}، والعمودي لا يتغيّر`, tip: "التحرّك إلى اليمين يغيّر الإحداثيّة الأفقيّة."}; }
    return {q: "أيّ عقدة تقع على المحور العمودي؟", ...opts([co(0, y), co(x, 0), co(x, y)]), how: "إحداثيّتها الأفقيّة 0.", tip: "لا أتحرّك يمينًا ولا شمالًا."};
  });
}
