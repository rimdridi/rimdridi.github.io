/* أيّ خليّة لأيّ مصباح؟ */
{
  const {T, b} = LAB, C = [1.5, 4.5, 9], B = [1.5, 3.5, 9]; const f = x => String(x).replace(".", ",");
  let c = 0, l = 1, on = 0, g = 0, ok = 1, hot = 0, u = 0, seen = new Set();
  const m = LAB({t: "الخليّة والمصباح المناسبان", h: 390, label: "مصباح ذو سليك موصول بخليّة", bg: "#2b2350", svg: `<rect class="r" width="800" height="390" fill="#2b2350"/><g class="g"></g>`,
    ctrl: `<span class="cc" style="display:contents">🔋 ${C.map((v, i) => `<button type="button" class="btn small" data-i="${i}">${f(v)} ف</button>`).join(" ")}</span> <span class="bb" style="display:contents">💡 ${B.map((v, i) => `<button type="button" class="btn small blue" data-i="${i}">${f(v)} ف</button>`).join(" ")}</span><br><button type="button" class="btn small mint go">🔌 أصل الدارة</button> <button type="button" class="btn small alt nw">🔄 مصباح جديد</button>`, say: "أختار خليّة ومصباحًا، ثمّ أصل الدارة.", note: "لا أجرّب خليّة قويّة مع مصباح صغير في الواقع: قد ينفجر زجاجه. ولا أكسر مصباحًا لأرى أجزاءه."});
  const mk = () => { [[".cc", c], [".bb", l]].forEach(([s, i]) => m.all(s + " button").forEach((e, j) => { e.style.outline = i === j ? "4px solid #ffc93c" : ""; e.setAttribute("aria-pressed", i === j); })); m.$(".go").textContent = on ? "✋ أفصل" : "🔌 أصل الدارة"; }; mk();
  const off = () => { on = 0; hot = 0; mk(); };
  m.on(".cc button", e => { c = +e.dataset.i; off(); m.say(`خليّة ${f(C[c])} فولط.`); }); m.on(".bb button", e => { l = +e.dataset.i; ok = 1; off(); m.say(`مصباح ${f(B[l])} فولط.`); });
  m.on(".nw", () => { ok = 1; off(); m.say("مصباح جديد بسليك سليم."); });
  m.on(".go", () => { if (!ok) return m.say("السليك منقطع: الدارة مفتوحة. أضع مصباحًا جديدًا."); on ^= 1; hot = 0; mk(); if (!on) return m.say("الدارة مفتوحة."); const r = C[c] / B[l]; seen.add(c + "-" + l); m.say(r > 1.6 ? "⚠️ إضاءة قويّة جدًّا… السليك لا يتحمّل!" : r < .3 ? "لا يضيء تقريبًا: الخليّة أضعف بكثير من حاجة المصباح." : r < .8 ? "إضاءة ضعيفة: فولط الخليّة أقلّ من فولط المصباح." : "✅ إضاءة جيّدة: القيمتان متقاربتان."); });
  m.loop((t, d) => {
    const r = C[c] / B[l], want = on && ok ? (r < .3 ? .04 : Math.min(1.7, r * r * .8)) : 0; g += (want - g) * Math.min(1, d * 6); if (on && ok) { u += d * 110; if (r > 1.6 && (hot += d) > 1.8) { ok = 0; on = 0; hot = 0; mk(); m.say("💥 احترق السليك! الفولط أكبر بكثير من اللازم. 🔄 أضع مصباحًا جديدًا."); } }
    m.at(".r", {fill: LAB.mix("#2b2350", "#8a7440", Math.min(1, g))}); const w = 70 + c * 22;
    let s = `<path d="M400 296V340H640V268M428 250H500V60H640V${200 - c * 18}" stroke="#e4572e" stroke-width="7" fill="none" stroke-linejoin="round"/>`;
    if (on && ok) s += `<path d="M400 296V340H640V268M428 250H500V60H640V${200 - c * 18}" stroke="#ffc93c" stroke-width="5" fill="none" stroke-dasharray="4 20" stroke-dashoffset="${u}" stroke-linecap="round"/>`;
    s += `<g transform="translate(400 188)">${LESSON.bulb(Math.min(1.6, g), ok)}</g><rect x="${640 - w / 2}" y="${200 - c * 18}" width="${w}" height="${72 + c * 18}" rx="9" fill="#d6322d" stroke="#fff" stroke-width="3"/>${T(640, 246, f(C[c]) + " ف", 23, "#fff")}`;
    s += `<g transform="translate(150 150)"><circle r="96" fill="#fff" opacity=".96"/><path d="M-80 0H-52${ok ? [...Array(8)].map((_, i) => `L${-46 + i * 13} ${i % 2 ? 20 : -20}`).join("") + "L52 0H80" : "L-40-20L-28 14M80 0H52L40-18L28 10"}" stroke="${ok ? LAB.mix("#555555", "#ff4a1f", Math.min(1, g * 1.4)) : "#222"}" stroke-width="${6 + Math.min(1, g) * 4}" fill="none" stroke-linejoin="round"/>${T(0, 66, ok ? "السليك مكبّر" : "منقطع!", 17, ok ? "#2b2350" : "#d62839")}</g>${T(150, 290, `مصباح ${f(B[l])} فولط`, 22, "#fff")}`;
    m.$(".g").innerHTML = s; m.bars([["شدّة الإضاءة", Math.min(100, g * 62), 100, g > 1.2 ? "#d62839" : "#ffc93c", g > 1.2 ? "خطر" : g > .55 ? "جيّدة" : g > .03 ? "ضعيفة" : "منعدمة"]]);
  });
}
