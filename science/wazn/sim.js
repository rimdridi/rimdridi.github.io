/* نفس الجسم على الأرض والقمر والمرّيخ: ميزان بكفّتين، ربيعة، وسقوط (دون هواء). الجاذبيّة: 9,8 و1,6 و3,7 */
{
  const {T, E, b} = LAB, P = {earth: ["الأرض", 9.8, "#bfe6ff", "#7bc856", "🌍"], moon: ["القمر", 1.6, "#1d1a3a", "#b9b7c6", "🌙"], mars: ["المرّيخ", 3.7, "#f3c39a", "#c8643a", "🔴"]}, O = [["🍊", "برتقالات", 1], ["🎒", "محفظة", 4], ["🐕", "كلب", 12]]; let p = "earth", o = 1, str = 0, vs = 0, fy = -1, fv = 0, ft = 0, seen = {};
  const m = LAB({t: "الوزن يتغيّر والكتلة لا تتغيّر", h: 400, label: "ربيعة وميزان وجسم يسقط", svg: `<g class="g"></g>`,
    ctrl: b("earth", "🌍 الأرض", "") + b("moon", "🌙 القمر", "blue") + b("mars", "🔴 المرّيخ", "mint") + O.map((q, i) => `<button type="button" class="btn small alt ob" data-i="${i}">${q[0]} ${q[2]} كغ</button>`).join("") + `<button type="button" class="btn small dp">⬇️ أسقطه</button>`, say: ""});
  const f = x => (Math.round(x * 10) / 10 + "").replace(".", ","), W = () => O[o][2] * P[p][1];
  const talk = () => { seen[p] = 1; m.say(`${P[p][4]} ${P[p][0]}: كتلة الجسم ${O[o][2]} كغ، ووزنه ${f(W())} نيوتن.` + (Object.keys(seen).length === 3 ? " الكتلة ثابتة في الأماكن الثلاثة!" : " ماذا يحدث في مكان آخر؟")); };
  m.pick("[data-v]", v => { p = v; fy = -1; talk(); })("earth"); m.on(".ob", e => { o = +e.dataset.i; fy = -1; talk(); });
  m.on(".dp", () => { fy = 0; fv = 0; ft = 0; m.say(`يسقط من علوّ 2 متر على ${P[p][0]}…`); });
  m.loop((t, d) => {
    const q = P[p], dark = p === "moon", ink = dark ? "#fff" : "#2b2350", goal = W() / 120; vs += ((goal - str) * 60 - vs * 5) * d; str += vs * d;
    if (fy >= 0 && fy < 2) { ft += d; fy = Math.min(2, .5 * q[1] * ft * ft); if (fy >= 2) m.say(`${p === "earth" ? "✅" : "🎉"} وصل بعد ${f(Math.sqrt(4 / q[1]))} ثانية${p === "moon" ? ": أبطأ بكثير من الأرض (0,6 ثانية)!" : "."}`); }
    const hy = 112 + str * 150, by = fy < 0 ? 112 : 112 + fy * 98, stars = dark ? [...Array(34)].map((_, i) => `<circle cx="${(i * .7549 % 1) * 800}" cy="${(i * .5698 % 1) * 250}" r="${1.5 + i % 3 * .6}" fill="#fff" opacity="${.5 + .5 * Math.sin(t * 2 + i)}"/>`).join("") + E(90, 74, "🌍", 48) : "";
    m.$(".g").innerHTML = `<rect width="800" height="400" fill="${q[2]}"/>${stars}<path d="M0 338Q400 ${dark ? 322 : 330} 800 338V400H0Z" fill="${q[3]}"/>${dark ? [[120, 366, 30], [420, 376, 22], [650, 364, 34]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="7" fill="#8f8da0"/>`).join("") : ""}`
      // الربيعة
      + `<path d="M590 26H730" stroke="${ink}" stroke-width="9"/><path d="M660 26V44" stroke="${ink}" stroke-width="6"/><path d="M660 44${[...Array(8)].map((_, i) => `L${660 + (i % 2 ? -13 : 13)} ${50 + (i + .5) * (hy - 58) / 8}`).join("")}L660 ${hy}" fill="none" stroke="#7c5cff" stroke-width="5"/><rect x="694" y="100" width="76" height="172" rx="10" fill="#fff" stroke="#2b2350" stroke-width="4"/>${[0, 40, 80, 120].map((v, i) => `<path d="M694 ${112 + i * 50}h14" stroke="#2b2350" stroke-width="3"/>${T(738, 119 + i * 50, String(v), 18)}`).join("")}<path d="M664 ${hy}H706" stroke="#d62839" stroke-width="6"/><path d="M660 ${hy}v14" stroke="${ink}" stroke-width="5"/>${E(660, hy + 56, O[o][0], 48)}<path d="M612 ${hy + 24}v${14 + Math.min(1, str) * 46}m-10-11l10 11 10-11" stroke="#d62839" stroke-width="7" fill="none"/>${T(560, hy + 46, f(W()) + " ن", 23, dark ? "#ffb3a0" : "#b3261e")}${T(660, 388, "الربيعة: الوزن", 20, "#2b2350")}`
      // الميزان
      + `<g transform="translate(376 0) rotate(${Math.sin(t * 1.4) * 1.5} 0 170)"><path d="M-96 170H96M-96 170v34M96 170v34" stroke="${ink}" stroke-width="7"/><path d="M-134 204h76q-8 24-38 24t-38-24ZM58 204h76q-8 24-38 24t-38-24Z" fill="#dfe3ee" stroke="#2b2350" stroke-width="4"/>${E(-96, 200, O[o][0], 46)}<path d="M74 204l5-34h34l5 34Z" fill="#ffc93c" stroke="#2b2350" stroke-width="4"/>${T(96, 196, O[o][2] + "", 20)}</g><path d="M376 170V322" stroke="${ink}" stroke-width="9"/><path d="M326 338h100l-16-20h-68Z" fill="#7c5cff" stroke="#2b2350" stroke-width="4"/>${T(376, 134, O[o][2] + " كغ", 26, ink)}${T(376, 388, "الميزان: الكتلة", 20, "#2b2350")}`
      // السقوط
      + `<path d="M110 134V326" stroke="${ink}" stroke-width="4" stroke-dasharray="6 7"/>${T(82, 236, "2 م", 20, ink)}${E(170, by + 16, O[o][0], 50)}${T(140, 388, "السقوط", 20, "#2b2350")}`;
    m.bars([["الكتلة (كغ)", O[o][2], 12, "#ffc93c", O[o][2] + " كغ"], ["الوزن (نيوتن)", W(), 120, "#d62839", f(W()) + " ن"]]);
  });
}
