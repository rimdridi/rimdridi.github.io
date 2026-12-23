/* ملقَّح وغير ملقَّح أمام نفس الجرثومة. نموذج مبسّط: ab أجسام مضادّة، g جراثيم، mem ذاكرة */
{
  const {T, E, b} = LAB, P = [{n: "سلمى", v: 0}, {n: "يوسف", v: 0}]; let day = 0, H = [[], []], ex = 0, told = 0;
  const zero = () => { P.forEach(p => Object.assign(p, {ab: 0, g: 0, mem: 0, tv: -1, sick: 0})); day = 0; H = [[], []]; ex = 0; told = 0; };
  const m = LAB({t: "من يردّ أسرع؟", h: 380, label: "طفلان ومنحنى الأجسام المضادّة", bg: "#f3efff", svg: `<g class="p"></g><rect x="60" y="226" width="680" height="136" rx="12" fill="#fff" stroke="#c9c2d8" stroke-width="3"/><path class="l0" fill="none" stroke="#2ec4a6" stroke-width="6"/><path class="l1" fill="none" stroke="#e34f4f" stroke-width="6"/>${T(400, 218, "الأجسام المضادّة مع مرور الأيّام", 18)}`,
    ctrl: `<button type="button" class="btn small mint vac">💉 ألقّح سلمى</button><button type="button" class="btn small ex">🦠 تدخل الجرثومة إلى الجسمين</button><button type="button" class="btn small blue rs">🔄 من جديد</button>`, say: "ألقّح سلمى، أنتظر أسبوعين (الأيّام تمرّ بسرعة)، ثمّ أُدخل الجرثومة إلى الجسمين.", note: "شخصيّات خياليّة ونموذج مبسّط. في الواقع يختلف الردّ من شخص إلى آخر، والطبيب هو من يقرّر."});
  zero();
  m.on(".vac", () => { if (!P[0].v && !ex) { P[0].v = 1; P[0].tv = day; m.say("تلقّت سلمى جراثيم مُضعَفة. جسمها يتدرّب ويصنع أجسامًا مضادّة…"); } });
  m.on(".ex", () => { if (ex) return; ex = day || .01; P.forEach(p => p.g = 12); m.say(P[0].v && day - P[0].tv > 9 ? "دخلت نفس الجرثومة إلى الجسمين. من يردّ أسرع؟" : "⚠️ دخلت الجرثومة قبل أن يكتمل التدريب! أراقب."); });
  m.on(".rs", () => { P[0].v = 0; zero(); m.say("ألقّح سلمى، أنتظر أسبوعين، ثمّ أُدخل الجرثومة."); });
  m.loop((t, d) => {
    const s = d * 1.8; if (P[0].v || ex) day += s;
    P.forEach((p, i) => { if (p.v && day - p.tv > 3 && !p.g) { p.ab += (42 - p.ab) * s * .3; } if (p.v) p.mem = Math.min(1, (day - p.tv) / 12);
      if (p.g > 0) { const wait = p.mem > .8 ? .4 : 6 - p.mem * 4; if (day - ex > wait) p.ab += (100 - p.ab) * s * (p.mem > .8 ? .9 : .28); p.g += p.g * s * (.42 - p.ab / 75); p.g = Math.min(100, p.g); if (p.g < 1) p.g = 0; } p.sick = p.g > 45;
      if ((P[0].v || ex) && day < 60) H[i].push([day, p.ab]); });
    const mx = Math.max(30, day); H.forEach((h, i) => m.at(".l" + i, {d: h.length ? "M" + h.filter((_, k) => k % 4 === 0).map(([x, y]) => `${70 + x / mx * 660} ${352 - y * 1.12}`).join("L") : ""}));
    m.$(".p").innerHTML = P.map((p, i) => { const x = i ? 220 : 580, f = p.sick ? "🤒" : p.g > 20 ? "😕" : "😀"; return `<rect x="${x - 170}" y="14" width="340" height="176" rx="22" fill="#fff" stroke="${i ? "#e34f4f" : "#2ec4a6"}" stroke-width="5"/>${E(x + 110, 104 + Math.sin(t * 2 + i) * 3, f, 72)}${T(x + 110, 150, p.n, 22)}${T(x + 110, 176, p.v ? "ملقَّحة" : i ? "غير ملقَّح" : "لم تُلقَّح بعد", 17)}${Array.from({length: Math.round(p.g / 7)}, (_, k) => E(x - 130 + k * .7549 % 1 * 160 + Math.sin(t * 2 + k) * 5, 60 + k * .5698 % 1 * 110, "🦠", 24)).join("")}${Array.from({length: Math.round(p.ab / 7)}, (_, k) => `<path transform="translate(${x - 130 + k * .5698 % 1 * 165 + Math.cos(t * 1.7 + k) * 6} ${40 + k * .7549 % 1 * 130}) rotate(${k * 40 + t * 30})" d="M0 10V0L-8-9M0 0L8-9" fill="none" stroke="#14735f" stroke-width="4" stroke-linecap="round"/>`).join("")}`; }).join("");
    m.bars([["سلمى: أجسام مضادّة", P[0].ab, 100, "#2ec4a6"], ["يوسف: أجسام مضادّة", P[1].ab, 100, "#e34f4f"]]);
    if (!told && !ex && P[0].v && day - P[0].tv > 13) { told = 1; m.say("✅ اليوم 14: صنعت سلمى أجسامًا مضادّة وذاكرة. الآن أُدخل الجرثومة إلى الجسمين."); }
    if (ex && told < 2 && P[0].mem > .8 && !P[0].g && P[1].g > 30) { told = 2; m.say("🎉 ردّ جسم سلمى بسرعة لأنّه يتذكّر الجرثومة. أمّا يوسف فما زال جسمه يتعلّم."); }
    if (ex && told < 3 && !P[0].g && !P[1].g && day - ex > 2) { told = 3; m.say(P[0].v ? "تعافى يوسف بعد أيّام من المرض. بعض الأمراض خطيرة ولا ينتظر معها أحد: التلقيح أسلم." : "مرض الطفلان لأنّهما غير ملقَّحين. أعيد التجربة مع التلقيح."); }
  });
}
