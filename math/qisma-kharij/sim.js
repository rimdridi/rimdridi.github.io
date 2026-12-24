/* 1) القسمة خطوة بخطوة. 2) آلة القوارير. 3) مسابقة */
{
  const {T, I, R, f, RED, BLUE, GREEN, VIO, opts} = GEO, {lab, btn, rng, sel, box, opSim, anim, eq} = K5, n = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  opSim("أواصل بعد الفاصلة", [["الخارج عشري", () => { const b = R([4, 5, 8]); let a; do a = n(11, 95); while (a % b === 0); return ["÷", a, b, 3]; }], ["قسمة لا تنتهي", () => { const b = R([3, 7, 9]); let a; do a = n(11, 80); while (a % b === 0); return ["÷", a, b, 2]; }], ["القاسم 0,...", () => { const b = R([.4, .6, .8, .5]); return ["÷", +(n(12, 48) * b).toFixed(1), b]; }], ["القاسم عشري", () => { const b = R([1.2, 1.5, 2.4, .25]); return ["÷", +(n(6, 28) * b).toFixed(2), b]; }]]);
  {
    const C = [.25, .5, .75, 1.5], L = lab("آلة القوارير", 380, [rng("v", "العصير في البرميل", 3, 15, 6) + sel("c", "سعة القارورة", C.map(x => f(x) + " ل"), 2), btn("go", "🧃 أملأ القوارير")], "برميل عصير وقوارير تمتلئ"); let k = 0, stop = () => {};
    const draw = () => { const v = +L.$(".v").value, c = C[L.$(".c").value], N = Math.floor(v / c + 1e-9), m = N * k, left = v - m * c, per = N > 40 ? 15 : N > 24 ? 12 : 8, sz = 460 / per, rows = Math.ceil(N / per), h = Math.min(sz * 1.9, 330 / rows); L.svg(`<rect width="800" height="380" fill="#fff8e6"/><rect x="560" y="60" width="200" height="270" rx="26" fill="#fff" stroke="${I}" stroke-width="6"/><rect x="566" y="${324 - left / 15 * 256}" width="188" height="${left / 15 * 256}" rx="16" fill="#ff9f43"/>${T(660, 40, `${f(+left.toFixed(2))} ل`, RED, 32)}<path d="M560 300h-30v22" stroke="${I}" stroke-width="10" fill="none"/>${Array.from({length: N}, (_, i) => { const x = 500 - (i % per) * sz - sz * .8, y = 24 + Math.floor(i / per) * h, q = Math.max(0, Math.min(1, m - i)), w = sz * .62, H = h * .84; return `<rect x="${x + w * .32}" y="${y}" width="${w * .36}" height="${H * .2}" fill="${GREEN}"/><rect x="${x}" y="${y + H * .18}" width="${w}" height="${H * .8}" rx="${w * .22}" fill="#fff" stroke="${I}" stroke-width="2"/><rect x="${x + 1.5}" y="${y + H * .97 - H * .77 * q}" width="${w - 3}" height="${H * .77 * q}" rx="${w * .16}" fill="#ff9f43"/>`; }).join("")}`);
      if (k === 1) { const p = c * 10 % 1 ? 100 : 10; L.say(`${f(v)} ÷ ${f(c)} = ${f(v * p)} ÷ ${f(c * p)} = ${f(+(v / c).toFixed(3))}. ${Math.abs(left) < 1e-6 ? `ملأنا ${N} قارورة ✅` : `ملأنا ${N} قوارير كاملة وبقي ${f(+left.toFixed(2))} ل.`}`); } else if (!k) L.say(`كم قارورة سعتها ${f(c)} ل نملأ من ${v} ل؟ أتوقّع: أكثر من ${v} أم أقلّ؟`); };
    L.$(".v").oninput = L.$(".c").onchange = () => { stop(); k = 0; draw(); }; L.$(".go").onclick = () => { stop(); stop = anim(2600, t => { k = t; draw(); }); }; draw();
  }
  GEO.quiz(box(), "مسابقة الخارج", i => {
    const a = R([3, 5, 7, 9]), b = R([3, 4, 6, 7]), s = v => f(+v.toFixed(4));
    if (i === 0) return {q: `${a} ÷ 2 = ؟`, a: a / 2, u: "", how: `${a} وحدات هي ${a * 10} عُشرًا: ${s(a / 2)}`, tip: "أواصل بعد الفاصلة."};
    if (i === 1) return {q: `${b} ÷ 0,5 = ؟`, a: b * 2, u: "", how: `${b * 10} ÷ 5 = ${b * 2}`, tip: "كم نصفًا؟"};
    if (i === 2) return {q: `${s(a * b / 10)} ÷ 0,${b} = ؟`, a, u: "", how: `${a * b} ÷ ${b} = ${a}`, tip: "أضرب العددين في 10."};
    if (i === 3) return {q: `أيّ قسمة لها نفس خارج ${a},2 ÷ 0,04؟`, ...opts([`${a}20 ÷ 4`, `${a}2 ÷ 4`, `${a},2 ÷ 4`]), how: "أضرب العددين في 100.", tip: "رقمان بعد الفاصلة في القاسم."};
    if (i === 4) return {q: `${a} ÷ 4 = ؟`, a: a / 4, u: "", how: `${s(a / 4)} × 4 = ${a}`, tip: "أقسم على 2 ثمّ على 2."};
    return {q: `كم قطعة طولها 0,2 م في شريط طوله ${b} م؟`, a: b * 5, u: "قطعة", how: `${b * 10} ÷ 2 = ${b * 5}`, tip: "أحوّل إلى الدسم."};
  });
}
