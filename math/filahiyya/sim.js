/* 1) الضيعة : أغيّر البعدين وأقرأ المساحة. 2) جدول تحويل. 3) مسابقة */
{
  const {T, I, R, f, RED, BLUE, GREEN, opts} = GEO, {lab, btn, rng, box, conv, anim} = K5;
  {
    const L = lab("ضيعتي الجميلة", 380, [rng("a", "الطول", 50, 400, 200, 10) + rng("b", "العرض", 50, 300, 150, 10), btn("go", "🌾 أزرع") + btn("rc", "🎯 تحدٍّ", "blue")], "ضيعة مستطيلة"); let stop = () => {}, k = 0, goal = 0;
    const say = () => { const a = +L.$(".a").value, b = +L.$(".b").value, s = a * b, h = Math.floor(s / 1e4), r = Math.round(s % 1e4 / 100), t = [h && `${h} هآ`, r && `${r} آر`].filter(Boolean).join(" و"); return {a, b, s, t}; };
    const draw = () => { const {a, b, s, t} = say(), u = 1.12, W = a * u, H = b * u, x = 270 - W / 2 + 10, y = 344 - H; L.svg(`<rect width="800" height="380" fill="#dff3ff"/><path d="M0 200Q200 150 400 200T800 190V380H0Z" fill="#cbe8b0"/><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="#a86f3a" stroke="${I}" stroke-width="4"/><path d="${Array.from({length: Math.floor(a / 10)}, (_, i) => i ? `M${x + i * 10 * u} ${y}v${H}` : "").join("")}${Array.from({length: Math.floor(b / 10)}, (_, i) => i ? `M${x} ${y + i * 10 * u}h${W}` : "").join("")}" stroke="#8a5524" stroke-width="1"/>${Array.from({length: Math.floor(k * Math.floor(a / 25) * Math.floor(b / 25))}, (_, i) => { const c = Math.floor(a / 25); return `<text x="${x + (i % c + .5) * W / c}" y="${y + H - (Math.floor(i / c) + .25) * H / Math.floor(b / 25)}" font-size="21" text-anchor="middle">${["🌾", "🌳", "🌾"][i % 3]}</text>`; }).join("")}${a >= 100 && b >= 100 ? `<rect x="${x}" y="${y + H - 100 * u}" width="${100 * u}" height="${100 * u}" fill="none" stroke="#ffe066" stroke-width="6"/>` : ""}${T(280, 370, `${a} م`, BLUE, 22)}<rect x="548" y="22" width="236" height="170" rx="18" fill="#fff" stroke="${I}" stroke-width="4"/>${T(666, 62, "المساحة", I, 24)}${T(666, 112, `${f(s)} م²`, RED, 30)}${T(666, 162, t, GREEN, 28)}${T(666, 232, `العرض ${b} م`, BLUE, 22)}${a >= 100 && b >= 100 ? T(666, 280, "المربّع الأصفر: 1 هآ", "#8a6a00", 20) : ""}`); };
    const upd = () => { stop(); k = 0; draw(); const {a, b, s, t} = say(); L.say(goal ? (s === goal * 1e4 ? `🏆 ${a} × ${b} = ${f(s)} م²، أي ${goal} هآ بالضبط!` : `التحدّي: ضيعة مساحتها ${goal} هآ. الآن ${t}.`) : `${a} × ${b} = ${f(s)} م²، أي ${t}. كلّ مربّع صغير 1 آر.`); }; L.$(".a").oninput = L.$(".b").oninput = upd; L.$(".go").onclick = () => { stop(); stop = anim(1400, q => { k = q; draw(); }); }; L.$(".rc").onclick = () => { goal = R([2, 3, 4, 6, 8].filter(x => x !== goal)); upd(); }; upd();
  }
  conv("جدول التحويل الفلاحي", {units: ["هآ", "آر", "صآ"], per: 2, whole: true, ex: [[7, 0, 2], [45, 1, 2], [2608, 2, 1], [50000, 2, 0], [12, 0, 1], [800, 1, 0]]});
  GEO.quiz(box(), "مسابقة الفلّاح الذكي", i => {
    const a = R([3, 5, 7, 12]), b = R([8, 25, 60]);
    if (i === 0) return {q: `${a} هآ كم م²؟`, a: a * 1e4, u: "م²", how: `${a} × 10 000 = ${f(a * 1e4)}`, tip: "الهكتار مربّع ضلعه 100 م."};
    if (i === 1) return {q: `${b} آر كم م²؟`, a: b * 100, u: "م²", how: `${b} × 100 = ${f(b * 100)}`, tip: "الآر مربّع ضلعه 10 م."};
    if (i === 2) return {q: `${a} هآ و${b} آر كم آر؟`, a: a * 100 + b, u: "آر", how: `${a * 100} + ${b} = ${f(a * 100 + b)}`, tip: "1 هآ فيه 100 آر."};
    if (i === 3) return {q: "ما الأكبر؟", ...opts(["1 هآ", "90 آر", "9 500 م²"]), how: "1 هآ = 10 000 م²، و90 آر = 9 000 م².", tip: "أحوّل كلّ شيء إلى م²."};
    if (i === 4) { const [x, y] = R([[200, 150], [400, 50], [500, 80], [250, 200]]); return {q: `حقل بعداه ${x} م و${y} م. ما مساحته بالهكتار؟`, a: x * y / 1e4, u: "هآ", how: `${x} × ${y} = ${f(x * y)} م²، أي ${x * y / 1e4} هآ`, tip: "أحسب بالم² ثمّ أقسم على 10 000."}; }
    const q = R([18, 22, 30]); return {q: `ينتج الهكتار ${q} قنطارًا. كم تنتج ${a} هآ؟`, a: q * a, u: "ق", how: `${q} × ${a} = ${q * a}`, tip: "أضرب إنتاج الهكتار في عدد الهكتارات."};
  });
}
