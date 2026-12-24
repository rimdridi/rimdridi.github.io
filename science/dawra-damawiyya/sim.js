/* رحلة كريّات الدم في الدورتين، والقلب يسرع مع النشاط */
{
  const {T, b} = LAB, L = LESSON, W = {all: [1, 1], s: [1, 0], g: [0, 1]}, A = {sleep: [65, "نائم"], sit: [80, "جالس"], walk: [105, "أمشي"], run: [150, "أجري"]};
  let view = "all", act = "sit", bpm = 80, ph = 0, k = 0, msg = "";
  const m = LAB({t: "الدم يدور", h: 450, label: "الدم يدور بين القلب والرئتين والجسم", bg: "#fff7f5", svg: `<g transform="translate(120 4)">${L.map}<g class="cells"></g>${L.lab}</g><g class="tx"></g>`,
    ctrl: `<span class="vw" style="display:contents">${b("all", "الدورتان", "blue")} ${b("s", "الصغرى فقط", "blue")} ${b("g", "الكبرى فقط", "blue")}</span><br><span class="ac" style="display:contents">${b("sleep", "😴 نوم", "mint")} ${b("sit", "🪑 جلوس", "mint")} ${b("walk", "🚶 مشي", "mint")} ${b("run", "🏃 جري", "mint")}</span>`, say: "أتابع كريّة واحدة: من القلب إلى أين؟", note: "أعداد النبض تقريبيّة وتختلف من طفل إلى آخر."});
  const paths = ["s1", "s2", "b1", "b2"].map(n => { const e = document.createElementNS("http://www.w3.org/2000/svg", "path"); e.setAttribute("d", L.P[n]); return e; }), len = paths.map(e => e.getTotalLength());
  const sel = (g, v) => m.all(g + " button").forEach(e => { const o = e.dataset.v === v; e.style.outline = o ? "4px solid #ffc93c" : ""; e.setAttribute("aria-pressed", o); });
  m.on(".vw button", e => { view = e.dataset.v; sel(".vw", view); m.say(view === "s" ? "الدورة الصغرى: القلب ⬅️ الرئتان ⬅️ القلب. الدم يأخذ الأكسجين." : view === "g" ? "الدورة الكبرى: القلب ⬅️ أعضاء الجسم ⬅️ القلب. الدم يعطي الأكسجين والغذاء." : "الدورتان معًا: كلّ كريّة تمرّ بالصغرى ثمّ بالكبرى."); });
  m.on(".ac button", e => { act = e.dataset.v; sel(".ac", act); m.say(act === "run" ? "العضلات تطلب الأكسجين: القلب يسرع والدم يدور أسرع!" : act === "sleep" ? "الجسم مرتاح: القلب ينبض ببطء لكنّه لا يتوقّف." : act === "walk" ? "مجهود خفيف: يسرع القلب قليلًا." : "أنا جالس: نبض هادئ."); });
  sel(".vw", view); sel(".ac", act);
  m.loop((t, d) => {
    bpm += (A[act][0] - bpm) * Math.min(1, d * 1.2); ph += d * bpm / 60; const p = ph % 1, beat = p < .16 ? p / .16 : p < .5 ? 1 - (p - .16) / .34 : 0; k += d * bpm / 60 * 36 * (.5 + beat);
    m.at(".ht", {transform: `translate(280 236) scale(${1 - beat * .09}) translate(-280 -236)`});
    // كلّ كريّة : صغرى ذهابًا، صغرى إيابًا، كبرى ذهابًا، كبرى إيابًا، مع فجوة قصيرة داخل الأعضاء
    const tot = len.reduce((a, c) => a + c); let s = "";
    for (let i = 0; i < 44; i++) { let u = (k + i * tot / 44) % tot, j = 0; while (u > len[j]) u -= len[j++]; if (!W[view][j < 2 ? 0 : 1]) continue; const q = paths[j].getPointAtLength(u), red = j === 1 || j === 2, me = i === 0 && view === "all"; s += `<circle cx="${q.x}" cy="${q.y}" r="${me ? 11 : 6.500}" fill="${red ? "#d6322d" : "#3767c8"}" stroke="${me ? "#ffc93c" : "#fff"}" stroke-width="${me ? 5 : 1.500}"/>`; }
    m.$(".cells").innerHTML = s; m.$(".tx").innerHTML = `${T(740, 200, "النبض", 20)}${T(740, 244, Math.round(bpm), 40, "#d6322d")}${T(740, 272, "في الدقيقة", 16)}${T(62, 200, "غنيّ", 16, "#d6322d")}${T(62, 222, "بالأكسجين", 16, "#d6322d")}${T(62, 262, "فقير من", 16, "#3767c8")}${T(62, 284, "الأكسجين", 16, "#3767c8")}`;
  });
}
