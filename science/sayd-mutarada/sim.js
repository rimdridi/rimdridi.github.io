/* الفهد والغزال : أقترب خلسة ثمّ أختار لحظة الهجوم */
{
  const {T, E} = LAB; let gap, near, alert, st, en, fx, gx, run, wind = 1, res = [0, 0], said;
  const m = LAB({t: "أنا الفهد", h: 370, label: "فهد يقترب من غزال في السهل", bg: "#ffeec2", svg: `<g class="g"></g>`,
    ctrl: `<button type="button" class="btn small mint cr">🐾 أقترب خلسة</button> <button type="button" class="btn small at">💨 أهجم!</button> <button type="button" class="btn small alt wi">🌬️ أغيّر جهة الاقتراب</button> <button type="button" class="btn small blue re">🔄 مطاردة جديدة</button>`, say: "", note: "نموذج مبسّط: في الطبيعة تفلت الفريسة مرّات كثيرة."});
  const start = () => { near = 0; gap = 460; alert = 0; st = "sneak"; en = 1; fx = 690; gx = 690 - gap; run = 0; said = 0; m.say(wind ? "🌬️ الريح تهبّ من الغزال نحوي: لن يشمّني. أقترب خلسة، ثمّ أهجم في اللحظة المناسبة." : "⚠️ الريح تحمل رائحتي إلى الغزال! أغيّر جهة الاقتراب."); };
  m.on(".cr", () => { if (st !== "sneak") return; near = Math.min(1.2, near + .42); alert += wind ? .055 : .24; if (alert >= 1) { st = "chase"; m.say("❗ تفطّن الغزال وهرب!"); alert = 1; } else m.say(alert > .6 ? "رفع الغزال رأسه… أتوقّف قليلًا أو أهجم!" : "أزحف ببطء في العشب…"); });
  m.on(".at", () => { if (st === "sneak") { st = "chase"; m.say("💨 هجوم بأقصى سرعة!"); } }); m.on(".wi", () => { wind ^= 1; start(); }); m.on(".re", start); start();
  m.loop((t, d) => {
    if (st === "sneak") { const v = Math.min(near, d * .5); near -= v; fx -= v * 120; alert = Math.max(0, alert - d * .035); if (fx - gx < 60) { fx = gx + 60; } }
    if (st === "chase") { run += d; en = Math.max(0, en - d / 3.1); const vf = 60 + 190 * Math.min(1, run * 2) * (en > .02 ? 1 : .2), vg = run < .35 ? 20 : 165; fx -= (vf - vg) * d; if (fx - gx < 46) { st = "win"; res[0]++; m.say(`🏆 انقضاض ناجح! ${res[0]} نجاح و${res[1]} فشل. الاقتراب الجيّد هو السرّ.`); } else if (en <= 0 && !said) { said = 1; st = "lose"; res[1]++; m.say(`😮‍💨 تعب الفهد وأفلت الغزال. ${res[0]} نجاح و${res[1]} فشل. أقترب أكثر قبل الهجوم.`); } }
    if (st === "lose" && gx > -80) gx -= d * 160;
    const mv = st === "chase" ? run * 420 : 0, hop = st === "chase" ? Math.abs(Math.sin(t * 13)) * 14 : 0;
    let s = `<rect width="800" height="370" fill="#ffe9b5"/><circle cx="120" cy="64" r="34" fill="#ffb347"/><path d="M0 200Q220 160 460 196T800 180V370H0Z" fill="#e2c26a"/>`;
    s += [0, 1, 2, 3].map(i => { const x = (i * 270 + mv * .4) % 1080 - 120; return `<path d="M${x} 214v-60" stroke="#7a5230" stroke-width="10"/><ellipse cx="${x}" cy="142" rx="60" ry="17" fill="#7da453"/>`; }).join("");
    s += `<g opacity="${st === "win" ? .6 : 1}">${E(gx, 292 - hop, "🦌", 82)}</g>${st === "sneak" && alert > .55 ? T(gx - 4, 205, "؟!", 34, "#d62839") : ""}`;
    s += E(fx, 306 - (st === "chase" ? Math.abs(Math.sin(t * 11)) * 9 : 0), "🐆", 92) + (st === "chase" ? E(fx + 74, 300, "💨", 40) : "");
    s += [...Array(34)].map((_, i) => { const x = (i * 53 + mv) % 880 - 40, y = 330 + i % 4 * 9; return `<path d="M${x} ${y}q${Math.sin(t * 2 + i) * 6 - 5}-26-6-38M${x + 6} ${y}q6-22 9-32" stroke="${i % 2 ? "#a8893a" : "#8f9b45"}" stroke-width="4" fill="none"/>`; }).join("");
    s += `<g transform="translate(400 44)">${T(0, -6, "الريح", 17)}<path d="M${wind ? "-50 12H50m-14-9 14 9-14 9" : "50 12H-50m14-9-14 9 14 9"}" stroke="#3a86c8" stroke-width="6" fill="none"/></g>`; m.$(".g").innerHTML = s;
    m.bars([["انتباه الغزال", alert * 100, 100, alert > .6 ? "#d62839" : "#ff9f1c", alert > .6 ? "منتبه!" : "هادئ"], ["طاقة الفهد", en * 100, 100, "#2ec4a6", en > .5 ? "قويّة" : en > .05 ? "تنفد" : "تعب"], ["المسافة", Math.max(0, fx - gx), 460, "#3a86c8", Math.max(0, Math.round((fx - gx - 46) / 5)) + " م"]]);
  });
}
