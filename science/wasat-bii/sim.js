/* أعمّر الوسط : أختار مكانًا وأضع فيه من يناسبه */
{
  const {T, E, b} = LAB, W = {
    forest: {n: "غابة عين دراهم", c: ["#cfe9ff", "#6da85a"], t: "🌧️ أمطار كثيرة", ok: ["🌳", "🐗", "🦉", "🦌"]}, desert: {n: "الصحراء", c: ["#ffe9b8", "#e8bd6a"], t: "☀️ حرارة وجفاف", ok: ["🌵", "🐪", "🦊", "🦂"]}, sea: {n: "الشاطئ والبحر", c: ["#c8efff", "#3b8fc9"], t: "🌊 ماء مالح", ok: ["🐟", "🐙", "🦀", "🐬"]}};
  const NM = {"🌳": "شجرة فلّين", "🐗": "خنزير برّي", "🦉": "بومة", "🦌": "أيل الأطلس", "🌵": "نبتة شوكيّة", "🐪": "جمل", "🦊": "ثعلب الفنك", "🦂": "عقرب", "🐟": "سردين", "🐙": "أخطبوط", "🦀": "سلطعون", "🐬": "دلفين"};
  const all = DR.mix(["🌳", "🐪", "🐟", "🐗", "🌵", "🐙", "🦉", "🦊", "🦀", "🦌", "🦂", "🐬"], 23); let w = "forest", put = [], bad = null, bt = 0;
  const m = LAB({t: "أعمّر الوسط البيئي", h: 380, label: "وسط بيئي فارغ نضع فيه الكائنات", svg: `<g class="g"></g>`,
    ctrl: `${b("forest", "🌳 الغابة", "mint")} ${b("desert", "🏜️ الصحراء", "mint")} ${b("sea", "🌊 البحر", "mint")}<br>${all.map(e => `<button type="button" class="btn small alt an" data-e="${e}">${e} ${NM[e]}</button>`).join(" ")}`, say: ""});
  m.pick("[data-v]", v => { w = v; put = []; bad = null; bt = 0; m.say(`${W[w].n}: ${W[w].t}. من يستطيع أن يعيش هنا؟ أجد أربعة كائنات.`); })("forest");
  m.on(".an", e => { const x = e.dataset.e; if (put.includes(x)) return m.say(`${NM[x]} هنا من قبل.`); if (!W[w].ok.includes(x)) { bad = x; bt = 1.6; const h = Object.values(W).find(q => q.ok.includes(x)); return m.say(`❌ ${NM[x]} لا يناسبه هذا الوسط. وسطه: ${h.n}.`); } put.push(x); m.say(put.length === 4 ? `🏆 ${W[w].n} حيّة! كلّ كائن وجد ما يناسبه.` : `✅ ${NM[x]}: وسط مناسب. بقي ${4 - put.length}.`); });
  m.loop((t, d) => {
    const q = W[w], sea = w === "sea"; let s = `<rect width="800" height="380" fill="${q.c[0]}"/><circle cx="700" cy="60" r="${w === "desert" ? 46 : 30}" fill="#ffd23f"/><path d="M0 ${sea ? 130 : 200}Q200 ${sea ? 118 + Math.sin(t) * 8 : 160} 400 ${sea ? 132 : 196}T800 ${sea ? 128 : 186}V380H0Z" fill="${q.c[1]}"/>`;
    if (w === "forest") s += [60, 170, 640, 750].map((x, i) => `<path d="M${x} 250v-60" stroke="#6b4a2b" stroke-width="13"/><circle cx="${x}" cy="${164 + i % 2 * 10}" r="42" fill="#3f8347"/>`).join("") + [...Array(26)].map((_, i) => { const y = (i * 41 + t * 260) % 200; return `<path d="M${(i * 71) % 520} ${y}l-3 12" stroke="#4aa3df" stroke-width="2.500" opacity=".7"/>`; }).join("");
    if (w === "desert") s += `<path d="M0 290Q220 220 460 296T800 270V380H0Z" fill="#dba94f"/>`; if (sea) s += `<path d="M0 340Q200 316 400 344T800 336V380H0Z" fill="#e6cd94"/>${[120, 300, 560, 690].map((x, i) => `<path d="M${x} 350Q${x + Math.sin(t + i) * 14} 310 ${x} 270" stroke="#2f7d4f" stroke-width="9" fill="none"/>`).join("")}`;
    put.forEach((e, i) => { const fixed = "🌳🌵".includes(e), x = 640 - i * 165 + (fixed ? 0 : Math.sin(t * .8 + i * 2) * 34), y = (sea ? 230 + (i % 2) * 60 : 300 + (i % 2) * 40) + (fixed ? 0 : Math.abs(Math.sin(t * 2.4 + i)) * -7); s += E(x, y, e, 74) + `<rect x="${x - 66}" y="${y + 6}" width="132" height="27" rx="9" fill="#fff" opacity=".9"/>` + T(x, y + 26, NM[e], 17); });
    if (bt > 0) { bt -= d; s += `<g opacity="${Math.min(1, bt)}">${E(400, 190 - bt * 20, bad, 100)}${T(400, 236, "ليس مكاني!", 24, "#b0342e")}</g>`; }
    m.$(".g").innerHTML = s + `<rect x="16" y="14" width="230" height="70" rx="14" fill="#fff" opacity=".93"/>${T(131, 43, q.n, 21)}${T(131, 71, q.t, 17, "#3a86c8")}`;
  });
}
