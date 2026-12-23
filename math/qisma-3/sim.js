/* 1) القسمة خطوة بخطوة. 2) شاحنات التوزيع : أقدّر الخارج. 3) مسابقة */
{
  const {T, I, R, f, RED, BLUE, GREEN, opts} = GEO, {lab, btn, rng, box, opSim, anim} = K5, ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  opSim("مصنع القسمة", [["الباقي 0", () => { const b = ri(112, 480); return ["÷", b * ri(21, 98), b]; }], ["مع باقٍ", () => { const b = ri(112, 480); return ["÷", b * ri(21, 98) + ri(5, b - 1), b]; }], ["صفر في الخارج", () => { const b = ri(105, 420); return ["÷", b * (R([1, 2, 3]) * 100 + ri(2, 9)), b]; }], ["قاسم ذو 4 أرقام", () => { const b = ri(1050, 2400); return ["÷", b * ri(12, 46), b]; }]]);
  {
    const L = lab("شاحنات البرتقال", 340, [rng("q", "كم شاحنة؟", 1, 30, 10), btn("go", "🚚 أحمّل") + btn("nw", "طلب جديد", "blue")], "شاحنات تنقل صناديق"); let b, n, q0, stop = () => {};
    const draw = (k, st = "") => { const q = +L.$(".q").value, sum = Math.min(q, Math.floor(k * q)) * b, col = sum > n ? RED : sum + b > n && k === 1 ? GREEN : BLUE; L.svg(`<rect width="800" height="340" fill="#fff4e0"/><rect y="210" width="800" height="130" fill="#cfd4de"/><path d="M0 275H800" stroke="#fff" stroke-width="6" stroke-dasharray="30 22"/>${T(400, 38, `${f(n)} صندوقًا، وفي كلّ شاحنة ${b}`, I, 26)}<rect x="60" y="60" width="680" height="42" rx="12" fill="#fff" stroke="${I}" stroke-width="3"/><rect x="60" y="60" width="${Math.min(700, 600 * sum / n)}" height="42" rx="12" fill="${col}"/><path d="M660 52V112" stroke="${RED}" stroke-width="5"/>${T(660, 134, f(n), RED, 20)}${T(200, 134, `محمّل: ${f(sum)}`, col, 22)}${Array.from({length: Math.min(q, Math.floor(k * q))}, (_, i) => `<text x="${760 - i % 15 * 50}" y="${i < 15 ? 262 : 322}" font-size="42" text-anchor="middle">🚚</text>`).join("")}`); };
    const nw = () => { stop(); b = R([125, 150, 215, 240, 320]); q0 = ri(8, 28); n = b * q0 + ri(0, b - 1); draw(0); L.say(`كم شاحنة أستطيع ملأها تمامًا؟ أقدّر: ${f(n)} ÷ ${b}. أختار العدد ثمّ أحمّل.`); }; L.$(".nw").onclick = nw; L.$(".q").oninput = () => { stop(); draw(0); L.say(`${L.$(".q").value} شاحنة × ${b} صندوقًا. هل يكفي؟ أحمّل لأرى.`); };
    L.$(".go").onclick = () => { stop(); const q = +L.$(".q").value; stop = anim(1500, k => draw(k), () => { draw(1); const s = q * b; L.say(s > n ? `❌ ${b} × ${q} = ${f(s)}: أكثر من ${f(n)}. أنقص عدد الشاحنات.` : n - s >= b ? `❌ ${b} × ${q} = ${f(s)}، ويبقى ${f(n - s)}: يمكن ملء شاحنة أخرى.` : `✅ ${b} × ${q} = ${f(s)}. الخارج ${q} والباقي ${n - s}، وهو أصغر من ${b}.`); }); }; nw();
  }
  GEO.quiz(box(), "مسابقة القسمة", i => {
    const b = R([125, 150, 200, 250]), q = R([12, 20, 30, 40]), r = R([5, 40, 99]);
    if (i === 0) { const [x, y, k] = R([[8640, 240, 2], [31200, 260, 3], [1750, 350, 1], [97500, 125, 3]]); return {q: `كم رقمًا في خارج ${f(x)} ÷ ${y}؟`, a: k, how: `${f(x)} ÷ ${y} = ${f(x / y)}`, tip: "أصغر عدد من اليسار يحتوي على القاسم، ثمّ أعدّ ما بقي."}; }
    if (i === 1) return {q: `${f(b * q)} ÷ ${b} = ؟`, a: q, how: `${b} × ${q} = ${f(b * q)}`, tip: `أبحث: ${b} × ؟ = ${f(b * q)}`};
    if (i === 2) return {q: `القاسم ${b}، الخارج ${q}، الباقي ${r}. ما المقسوم؟`, a: b * q + r, how: `${b} × ${q} + ${r} = ${f(b * q + r)}`, tip: "القاسم × الخارج + الباقي."};
    if (i === 3) return {q: `ما أكبر باقٍ ممكن عند القسمة على ${b}؟`, a: b - 1, how: `الباقي أصغر من ${b}: ${b - 1}`, tip: "الباقي أصغر من القاسم."};
    if (i === 4) { const m = R([[72, 9], [56, 8], [45, 5]]); return {q: `${f(m[0] * 1000)} ÷ ${f(m[1] * 100)} = ؟`, a: m[0] * 10 / m[1], how: `${m[0] * 10} ÷ ${m[1]} = ${m[0] * 10 / m[1]}`, tip: "أقسم العددين على 100."}; }
    return {q: "24 480 ÷ 240 = ؟", ...opts(["102", "12", "120"]), how: "240 × 102 = 24 480", tip: "244 يكفي مرّة، ثمّ 48 لا يكفي: 0."};
  });
}
