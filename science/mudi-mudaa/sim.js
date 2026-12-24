/* المشعل في الغرفة، ثمّ الشمس والقمر */
{
  const {T, E, b} = LAB; let v = "room", x = 400, on = 0, tor = 1, sun = 1, seen = new Set();
  const O = [[110, 262, "📕", "كتاب"], [250, 262, "⚽", "كرة"], [390, 262, "🧸", "دبّ"], [530, 262, "🪞", "مرآة"], [670, 262, "🪴", "نبتة"]];
  const m = LAB({t: "من يضيء ومن يعكس؟", h: 370, label: "غرفة مظلمة ومشعل متحرّك", bg: "#0d1030", svg: `<g class="g"></g>`,
    ctrl: `${b("room", "🚪 الغرفة", "blue")} ${b("moon", "🌕 القمر", "blue")} <button type="button" class="btn small mint lp"></button> <button type="button" class="btn small mint tr"></button> <label class="mv">🔦 أحرّك المشعل <input type="range" class="px" min="60" max="740" value="400"></label>`, say: "", note: "أوجّه المشعل إلى الأشياء، لا إلى العيون."});
  const lab = () => { const r = v === "room"; m.$(".lp").textContent = r ? (on ? "💡 أطفئ المصباح" : "💡 أشعل المصباح") : (sun ? "☀️ أطفئ الشمس (خيال!)" : "☀️ أعيد الشمس"); m.$(".tr").textContent = tor ? "🔦 أطفئ المشعل" : "🔦 أشعل المشعل"; m.$(".tr").hidden = m.$(".mv").hidden = !r; m.$(".mv").style.display = r ? "" : "none"; m.$(".tr").style.display = r ? "" : "none"; };
  m.pick("[data-v]", k => { v = k; lab(); m.say(k === "room" ? "الغرفة مظلمة وفيها خمسة أشياء. أحرّك المشعل لأكتشفها." : "الشمس مضيئة، والقمر مضاء يعكس ضوءها. ماذا لو انطفأت الشمس؟"); })("room");
  m.on(".px", e => { x = +e.value; const o = O.find(q => Math.abs(q[0] - x) < 56); if (tor && !on && o && !seen.has(o[3])) { seen.add(o[3]); m.say(seen.size === 5 ? "🏆 اكتشفت الأشياء الخمسة! كلّها أجسام مضاءة، والمشعل وحده مضيء." : `👀 ${o[3]}: جسم مضاء، يعكس ضوء المشعل نحو عينيّ. (${seen.size} من 5)`); } }, "input");
  m.on(".lp", () => { if (v === "room") { on ^= 1; m.say(on ? "💡 المصباح مضيء: ينير الغرفة كلّها، فنرى كلّ الأجسام المضاءة." : "🌑 الأشياء موجودة، لكن لا ضوء يصلها فلا نراها."); } else { sun ^= 1; m.say(sun ? "☀️ عاد ضوء الشمس، فعاد القمر منيرًا." : "🌑 اختفى القمر! هو لا يُصدر الضوء بنفسه."); } lab(); }); m.on(".tr", () => { tor ^= 1; lab(); m.say(tor ? "المشعل جسم مضيء." : "بلا جسم مضيء لا نرى شيئًا."); });
  let L = 0;
  m.loop((t, d) => {
    L += ((v === "room" ? on : sun) - L) * Math.min(1, d * 5); let s;
    if (v === "room") {
      s = `<rect width="800" height="370" fill="${LAB.mix("#0d1030", "#fff0cf", L)}"/><rect y="286" width="800" height="84" fill="${LAB.mix("#0a0c24", "#c08a58", L)}"/><path d="M400 0V46" stroke="${LAB.mix("#1c2148", "#555555", L)}" stroke-width="5"/><circle cx="400" cy="62" r="20" fill="${LAB.mix("#1c2148", "#ffe04d", L)}"/>${L > .1 ? `<circle cx="400" cy="62" r="${74 + Math.sin(t * 3) * 4}" fill="#ffe04d" opacity="${L * .3}"/>` : ""}`;
      if (tor && L < .9) s += `<path d="M${x - 9} 330L${x - 84} 176Q${x} 140 ${x + 84} 176L${x + 9} 330Z" fill="#fff3b0" opacity="${.3 * (1 - L)}"/><ellipse cx="${x}" cy="236" rx="84" ry="66" fill="#fff3b0" opacity="${.34 * (1 - L)}"/>`;
      O.forEach(([ox, oy, e, n]) => { const q = Math.max(L, tor ? Math.max(0, 1 - Math.max(0, Math.abs(ox - x) - 34) / 52) : 0); if (q > .02) s += `<g opacity="${q}">${E(ox, oy, e, 78)}${q > .8 ? `<rect x="${ox - 40}" y="${oy + 30}" width="80" height="28" rx="9" fill="#fff"/>${T(ox, oy + 50, n, 18)}` : ""}</g>`; if (q > .8) { const k = (t * .8) % 1; s += `<circle cx="${ox + (400 - ox) * k * .3}" cy="${oy - 40 + k * 60}" r="4" fill="#ffd23f" opacity="${1 - k}"/>`; } });
      s += `<g transform="translate(${x} 348)"><rect x="-10" y="-8" width="20" height="40" rx="5" fill="#e4572e"/><path d="M-10-8L-17-24H17L10-8Z" fill="${tor ? "#ffe04d" : "#889"}"/></g>`;
    } else {
      const ph = (a, i) => (t * .6 + i / 5) % 1; s = `<rect width="800" height="370" fill="#0d1030"/>${[...Array(30)].map((_, i) => `<circle cx="${(i * 131) % 800}" cy="${(i * 67) % 360}" r="1.800" fill="#fff" opacity="${.4 + .4 * Math.sin(t * 2 + i)}"/>`).join("")}<circle cx="690" cy="180" r="${98 + Math.sin(t * 2) * 5}" fill="#ffd23f" opacity="${L * .25}"/><circle cx="690" cy="180" r="70" fill="${LAB.mix("#1d2148", "#ffd23f", L)}"/><circle cx="170" cy="92" r="44" fill="${LAB.mix("#11153a", "#5b618c", L)}"/><path d="M170 48a44 44 0 0 1 0 88Z" fill="${LAB.mix("#11153a", "#f4f1dc", L)}"/><circle cx="330" cy="276" r="52" fill="${LAB.mix("#11153a", "#3f8fd0", L)}"/><path d="M296 260q26-28 50-8q18 22-10 32q-30 6-40-24Z" fill="${LAB.mix("#141a40", "#5fb05a", L)}"/>`;
      if (L > .3) for (let i = 0; i < 5; i++) { const p = ph(0, i); s += `<circle cx="${612 - p * 396}" cy="${168 - p * 74}" r="7" fill="#ffd23f"/><circle cx="${202 + p * 92}" cy="${126 + p * 108}" r="5" fill="#f4f1dc"/>`; }
      s += T(690, 284, "الشمس: مضيئة", 22, "#ffe27a") + (L > .3 ? T(170, 166, "القمر: مضاء", 22, "#fff") + T(330, 354, "الأرض", 20, "#fff") + T(420, 112, "ضوء الشمس", 18, "#ffe27a") + T(330, 176, "ضوء معكوس", 18, "#f4f1dc") : T(400, 60, "أين القمر؟", 28, "#fff"));
    } m.$(".g").innerHTML = s;
  });
}
