/* أختار مقدار الأملاح وتمرّ ثلاثة أسابيع */
{
  const {T, E} = LAB; let dose = 0, wk = 0, run = 0, H = [30, 30], best = 0;
  const m = LAB({t: "مزرعتي بلا تربة", h: 390, label: "نبتتان في إناءين: نبتتي والشاهد في ماء مقطّر", bg: "#f1fbea", svg: `<g class="g"></g>`,
    ctrl: `<label>🧂 مقدار الأملاح <input type="range" class="ds" min="0" max="10" value="0"></label> <button type="button" class="btn small mint go">▶ 4 أسابيع تمرّ</button> <button type="button" class="btn small alt re">🌱 نبتة جديدة</button>`, say: "أختار مقدار الأملاح، ثمّ أترك الأسابيع تمرّ. ما أحسن مقدار؟", note: "تجربة على الشاشة: الأسمدة الحقيقيّة يستعملها الكبار فقط."});
  const re = () => { wk = run = 0; }; m.on(".ds", e => { dose = +e.value; re(); m.say(dose === 0 ? "ماء مقطّر: بلا أملاح." : `${dose} غ من الأملاح لكلّ لتر.`); }, "input"); m.on(".re", re); m.on(".go", () => { wk = 0; run = 1; });
  const q = x => x <= 3 ? .3 + x / 3 * .7 : x <= 5 ? 1 - (x - 3) * .12 : Math.max(.12, .76 - (x - 5) * .16), burn = x => Math.max(0, Math.min(1, (x - 5) / 4)), ht = (x, w) => 34 + w * 47 * q(x) * (1 - burn(x) * .5);
  m.loop((t, d) => {
    if (run) { wk = Math.min(4, wk + d * .55); if (wk >= 4) { run = 0; const h = Math.round(ht(dose, 4) / 4); best = Math.max(best, h); m.say(dose === 0 ? `نبتة صفراء صغيرة: ${h} صم. ينقصها شيء…` : burn(dose) > .3 ? `🔥 احترقت الأوراق! الأملاح كثيرة: ${h} صم فقط.` : dose < 2 ? `نموّ متوسّط: ${h} صم. الأملاح قليلة.` : dose < 5 ? `🏆 نبتة خضراء قويّة: ${h} صم. هذا مقدار مناسب!` : `${h} صم، والأوراق بدأت تتعب. أنقص المقدار.`); } }
    let s = `<rect width="800" height="390" fill="#e6f6ff"/><rect y="350" width="800" height="40" fill="#c79a6a"/><circle cx="730" cy="56" r="30" fill="#ffd23f"/>`;
    const pot = (x, D, n) => { const h = ht(D, wk), B = burn(D) * Math.min(1, wk / 2), ye = Math.max(0, 1 - D / 2.5) * Math.min(1, wk / 2), c = LAB.mix(LAB.mix("#4d9c55", "#d2cc55", ye * .85), "#8a5a2a", B * .85), col = LAB.mix("#9fdcf6", "#e39bd0", D / 10); let r = `<g transform="translate(${x} 262)">${LESSON.corn(h, c, B * .9 + ye * .25, Math.sin(t * 1.2 + x) * 6)}</g><path d="M${x - 74} 262H${x + 74}L${x + 60} 346H${x - 60}Z" fill="${col}"/>${[-34, -12, 12, 34].map((k, i) => `<path d="M${x} 262Q${x + k * .4} 290 ${x + k + Math.sin(t + i) * 3} ${290 + wk * 11}" stroke="#fff8e6" stroke-width="5" fill="none"/>`).join("")}`;
      for (let i = 0; i < D * 4; i++) { const p = (t * .16 + i * .137) % 1, sx = x - 56 + (i * 41) % 112; r += `<circle cx="${sx + (x - sx) * p}" cy="${338 - p * 70}" r="4" fill="${["#e0578a", "#7b5cff", "#ff9f1c"][i % 3]}"/>`; }
      return r + `<path d="M${x - 78} 256L${x - 62} 350H${x + 62}L${x + 78} 256" stroke="#6f8fb0" stroke-width="6" fill="none"/><path d="M${x + 112} 262V${262 - h}M${x + 104} 262h16M${x + 104} ${262 - h}h16" stroke="#2b2350" stroke-width="3"/>${T(x + 152, 268 - h / 2, Math.round(h / 4) + " صم", 20)}${T(x, 380, n, 20, "#fff")}`; };
    s += pot(540, 0, "الشاهد: ماء مقطّر") + pot(180, dose, `نبتتي: ${dose} غ في اللتر`) + `<rect x="310" y="14" width="150" height="40" rx="12" fill="#fff"/>${T(385, 41, "الأسبوع " + Math.floor(wk), 20)}<rect x="290" y="60" width="190" height="40" rx="12" fill="#fff"/>${T(385, 87, `أحسن طول: ${best} صم`, 18)}`; m.$(".g").innerHTML = s;
    m.bars([["الأملاح", dose, 10, dose > 5 ? "#d62839" : dose > 1 ? "#2ec4a6" : "#ff9f1c", dose > 5 ? "كثيرة" : dose > 1 ? "مناسبة" : "قليلة"]]);
  });
}
