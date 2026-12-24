/* 1) ضرب خطوة بخطوة. 2) سباق الدورات. 3) مسابقة */
{
  const {T, I, R, f, pt, RED, BLUE, GREEN, VIO, opts} = GEO, {lab, btn, rng, box, hms, anim, tSim} = K5, n = (a, b, k = 1) => k * (a + Math.floor(Math.random() * (b - a + 1)));
  tSim("ورشة ضرب الزمن", [["ساعات ودقائق", () => ["×", n(1, 4) * 3600 + n(4, 11, 5) * 60, n(2, 6)]], ["دقائق وثوانٍ", () => ["×", n(1, 9) * 60 + n(13, 55), n(3, 7)]], ["ثلاث وحدات", () => ["×", n(1, 3) * 3600 + n(12, 40) * 60 + n(15, 50), n(2, 5)]]]);
  {
    const L = lab("سباق الدورات", 370, [rng("p", "زمن الدورة بالثواني", 40, 150, 75, 5) + rng("r", "عدد الدورات", 2, 8, 4), btn("go", "🏃 أنطلق")], "عدّاء يدور حول ملعب"); let k = 0, stop = () => {};
    const draw = () => { const s = +L.$(".p").value, r = +L.$(".r").value, d = k * r, l = Math.min(r, Math.floor(d + 1e-9)), a = 90 - (d % 1) * 360, q = pt(250, 185, 1, a), x = 250 + (q[0] - 250) * 180, y = 185 + (q[1] - 185) * 118; L.svg(`<rect width="800" height="370" fill="#dff5d8"/><ellipse cx="250" cy="185" rx="205" ry="143" fill="#d96b43"/><ellipse cx="250" cy="185" rx="180" ry="118" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="12 9"/><ellipse cx="250" cy="185" rx="155" ry="93" fill="#7cc96a" stroke="#fff" stroke-width="4"/><path d="M250 42v50" stroke="#fff" stroke-width="8"/><text x="${x}" y="${y + 16}" font-size="46" text-anchor="middle">🏃</text>${T(250, 176, `${l}`, RED, 56)}${T(250, 214, l > 2 && l < 11 ? "دورات" : "دورة", I, 24)}<rect x="500" y="22" width="280" height="${r * 38 + 14}" rx="14" fill="#fff" stroke="${I}" stroke-width="3"/>${Array.from({length: r}, (_, i) => `<rect x="512" y="${32 + i * 38}" width="256" height="30" rx="8" fill="#eee"/><rect x="${512 + 256 * (1 - Math.max(0, Math.min(1, d - i)))}" y="${32 + i * 38}" width="${256 * Math.max(0, Math.min(1, d - i))}" height="30" rx="8" fill="hsl(${200 + i * 18} 80% 74%)"/>${i < l ? T(640, 54 + i * 38, hms(s), I, 18) : ""}`).join("")}`);
      if (k === 1) { const m = Math.floor(s / 60), c = s % 60; L.say(`${hms(s)} × ${r}: ${m ? `${c} × ${r} = ${c * r} ث، و${m} × ${r} = ${m * r} دق. ` : `${s} × ${r} = ${s * r} ث. `}الناتج: ${hms(s * r)} ✅`); } else if (!k) L.say(`الدورة الواحدة في ${hms(s)}. كم يحتاج العدّاء لـ ${r} دورات؟ أتوقّع ثمّ أنطلق.`); };
    L.$(".p").oninput = L.$(".r").oninput = () => { stop(); k = 0; draw(); }; L.$(".go").onclick = () => { stop(); stop = anim(1100 * +L.$(".r").value, t => { k = t; draw(); }); }; draw();
  }
  GEO.quiz(box(), "مسابقة ضرب الزمن", i => {
    const a = R([15, 20, 25, 35]), b = R([3, 4, 5]), h = R([1, 2]);
    if (i === 0) return {q: `${a} دق × ${b} كم دقيقة؟`, a: a * b, u: "دق", how: `${a} × ${b} = ${a * b}`, tip: "أضرب عاديًّا."};
    if (i === 1) { const s = h * 60 + a, g = hms(s * b * 60); return {q: `${h} س و${a} دق × ${b} = ؟`, ...opts([g, hms((s * b + 40) * 60), hms((s * b - 60) * 60)]), how: `${a} × ${b} = ${a * b} دق، و${h} × ${b} = ${h * b} س، ثمّ أحوّل.`, tip: "أحوّل كلّ 60 دقيقة إلى ساعة."}; }
    if (i === 2) return {q: `كم استراحة بين ${b + 2} أشواط؟`, a: b + 1, u: "", how: `${b + 2} − 1 = ${b + 1}`, tip: "أرسم الأشواط على خطّ."};
    if (i === 3) return {q: `${a} ث × 12 كم دقيقة؟`, a: a / 5, u: "دق", how: `${a} × 12 = ${a * 12} ث، و${a * 12} ÷ 60 = ${a / 5}`, tip: "أقسم على 60."};
    if (i === 4) return {q: "نصف ساعة × 5 = ؟", ...opts(["2 س و30 دق", "2 س و50 دق", "3 س"]), how: "30 × 5 = 150 دق", tip: "ساعتان في كلّ 4 أنصاف."};
    return {q: `حصّة رياضة مدّتها ${a + 30} دق، مرّتين في الأسبوع. كم دقيقة في 4 أسابيع؟`, a: (a + 30) * 8, u: "دق", how: `2 × 4 = 8 حصص، ثمّ ${a + 30} × 8 = ${(a + 30) * 8}`, tip: "أحسب عدد الحصص أوّلًا."};
  });
}
