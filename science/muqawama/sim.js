/* لعبة البلعمة: أقود الكريّة البيضاء. الجراثيم تتكاثر، والدواء الذي يصفه الطبيب يبطئ تكاثرها */
{
  const {T, b} = LAB; let G, C, me, on, med, t0, msg;
  const m = LAB({t: "أقود الكريّة البيضاء", h: 380, label: "كريّة بيضاء تطارد جراثيم", bg: "#ffe3dc", svg: `<path d="M0 60Q400 10 800 60M0 330Q400 380 800 330" fill="none" stroke="#e98a86" stroke-width="30" opacity=".5"/><g class="g"></g>`,
    ctrl: `<button type="button" class="btn small mint st">▶ أبدأ</button><button type="button" class="btn small blue nx">🎯 أهاجم أقرب جرثومة</button><button type="button" class="btn small alt md">💊 مساعدة الطبيب</button>`, say: "أضغط داخل المشهد لأوجّه الكريّة البيضاء نحو الجراثيم قبل أن تتكاثر.", note: "في اللعبة الدواء زرّ، أمّا في الواقع فلا آخذ دواء إلّا بوصفة الطبيب ومع كهل."});
  const born = (x = 60 + Math.random() * 680, y = 70 + Math.random() * 240) => ({x, y, a: Math.random() * 6.3, z: 5 + Math.random() * 8, eat: 0});
  const reset = go => { G = Array.from({length: 6}, () => born()); C = {x: 400, y: 190}; me = {x: 400, y: 190}; on = go; med = 0; t0 = 0; msg = 0; m.n = 0; }; reset(false);
  m.on(".st", () => { reset(true); m.$(".st").textContent = "🔄 من جديد"; m.say("هيّا! أضغط على جرثومة لتتّجه الكريّة نحوها."); });
  m.on(".nx", () => { if (!on) return; const g = G.filter(g => !g.eat).sort((a, c) => Math.hypot(a.x - C.x, a.y - C.y) - Math.hypot(c.x - C.x, c.y - C.y))[0]; if (g) { me = g; } });
  m.on(".md", () => { if (on && !med) { med = 1; m.say("وصف الطبيب مضادًّا حيويًّا: صار تكاثر البكتيريا بطيئًا، والكريّة البيضاء تكمل العمل."); } });
  const s = m.$("svg"); s.style.cursor = "crosshair"; s.addEventListener("pointerdown", e => { const r = s.getBoundingClientRect(); me = {x: (e.clientX - r.left) / r.width * 800, y: (e.clientY - r.top) / r.height * 380}; });
  const STEP = ["1. الاقتراب", "2. الإحاطة", "3. الابتلاع", "4. القضاء عليها"];
  m.loop((t, d) => {
    let mouth = 0, stage = 0;
    if (on) {
      const dx = me.x - C.x, dy = me.y - C.y, D = Math.hypot(dx, dy) || 1, v = Math.min(D, 210 * d); C.x += dx / D * v; C.y += dy / D * v;
      for (const g of [...G]) {
        if (g.eat) { g.eat += d; g.x += (C.x - g.x) * d * 7; g.y += (C.y - g.y) * d * 7; if (g.eat > 1.1) { G.splice(G.indexOf(g), 1); m.n++; } continue; }
        g.a += (Math.random() - .5) * d * 6; g.x = Math.max(30, Math.min(770, g.x + Math.cos(g.a) * 26 * d)); g.y = Math.max(50, Math.min(330, g.y + Math.sin(g.a) * 26 * d));
        g.z -= d * (med ? .25 : 1); if (g.z < 0 && G.length < 26) { g.z = 8 + Math.random() * 6; G.push(born(g.x + 14, g.y + 8)); }
        if (Math.hypot(g.x - C.x, g.y - C.y) < 46) g.eat = .01;
      }
      if (!G.length) { on = false; m.say(`🏆 انتصر الجسم! ابتلعت الكريّة ${m.n} جراثيم. هذه هي البلعمة.`); }
      else if (G.length > 18 && !med && !msg) { msg = 1; m.say("⚠️ تكاثرت الجراثيم كثيرًا: المقاومة الطبيعيّة لا تكفي. أطلب مساعدة الطبيب."); }
    }
    const near = Math.min(999, ...G.filter(g => !g.eat).map(g => Math.hypot(g.x - C.x, g.y - C.y))), e = Math.max(0, ...G.map(g => g.eat)); stage = e > .7 ? 4 : e > .35 ? 3 : e > 0 ? 2 : near < 130 ? 1 : 0; mouth = e > 0 && e < .35 ? 1 : 0;
    const R = 40 + Math.sin(t * 3) * 2, pts = Array.from({length: 16}, (_, i) => { const a = i / 16 * 6.283, r = R + Math.sin(i * 2.4 + t * 4) * 5 + (mouth && i % 5 === 0 ? 12 : 0); return `${C.x + Math.cos(a) * r} ${C.y + Math.sin(a) * r}`; });
    m.$(".g").innerHTML = (on && me !== C ? `<circle cx="${me.x}" cy="${me.y}" r="12" fill="none" stroke="#7c5cff" stroke-width="3" stroke-dasharray="6 5"/>` : "") + `<path d="M${pts.join("L")}Z" fill="#fff" fill-opacity=".92" stroke="#6b5fb0" stroke-width="6" stroke-linejoin="round"/><path d="M${C.x - 16} ${C.y - 8}q14-18 26 0q8 18-10 24q-20 2-16-24Z" fill="#6b5fb0"/>` + G.map(g => { const k = g.eat ? Math.max(.1, 1 - g.eat * .8) : 1; return `<g transform="translate(${g.x} ${g.y}) rotate(${g.a * 57}) scale(${k})"><rect x="-15" y="-8" width="30" height="16" rx="8" fill="#2f8f4f" stroke="#14532d" stroke-width="2"/><path d="M-6-8v-6M4-8v-6M-6 8v6M4 8v6" stroke="#14532d" stroke-width="2"/></g>`; }).join("") + (stage ? `<rect x="${C.x - 90}" y="${C.y - 90}" width="180" height="34" rx="14" fill="#2b2350"/>` + T(C.x, C.y - 66, STEP[stage - 1], 20, "#fff") : "");
    m.bars([["🦠 جراثيم في الجسم", G.length, 26, G.length > 16 ? "#e34f4f" : "#2f8f4f"], ["⚪ جراثيم ابتُلعت", m.n || 0, 26, "#6b5fb0"]]);
  });
}
