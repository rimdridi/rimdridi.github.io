/* مخبر الدارة : قاطعة، سلك مقطوع، صهيرة، وتبديل بين الصورة والرسم البياني */
{
  const {T, E} = LAB, S = LESSON.S; let on = 0, cut = 0, fuse = 1, sym = 0, surge = 0, glow = 0, u = 0, lampOk = 1, hasF = 1;
  const m = LAB({t: "مخبر الدارة الآمن", h: 400, label: "دارة كهربائيّة تفاعليّة", bg: "#fffbe8", svg: `<g class="g"></g>`,
    ctrl: `<button type="button" class="btn small mint sw">🎚️ أغلق القاطعة</button> <button type="button" class="btn small alt cu">✂️ أقطع السلك</button> <button type="button" class="btn small sg">⚡ تيّار شديد!</button> <button type="button" class="btn small alt fx">🛡️ أنزع الصهيرة</button> <button type="button" class="btn small blue sy">📐 رسم بياني</button> <button type="button" class="btn small alt rp">🔧 أصلح كلّ شيء</button>`, say: "الدارة مفتوحة: المصباح لا يضيء. أغلق القاطعة!", note: "هذه التجارب على الشاشة فقط. في الواقع: خلايا صغيرة، ومع المعلّمة، ولا نلمس مآخذ المنزل."});
  const live = () => on && !cut && (fuse || !hasF) && lampOk;
  const lbl = () => { m.$(".sw").textContent = on ? "🎚️ أفتح القاطعة" : "🎚️ أغلق القاطعة"; m.$(".cu").textContent = cut ? "🔗 أصل السلك" : "✂️ أقطع السلك"; m.$(".sy").textContent = sym ? "🖼️ صورة" : "📐 رسم بياني"; m.$(".fx").textContent = hasF ? "🛡️ أنزع الصهيرة" : "🛡️ أضع صهيرة"; };
  const st = () => m.say(live() ? "✅ الدارة مغلقة: التيّار يمرّ والمصباح يضيء." : !lampOk ? "المصباح محروق: الدارة مفتوحة." : cut ? "السلك مقطوع: الدارة مفتوحة حتّى لو أغلقت القاطعة." : hasF && !fuse ? "الصهيرة منصهرة: يجب أن يعوّضها كهل بعد إصلاح السبب." : "القاطعة مفتوحة: التيّار لا يمرّ.");
  const go = f => () => { f(); lbl(); st(); };
  m.on(".sw", go(() => on ^= 1)); m.on(".cu", go(() => cut ^= 1)); m.on(".sy", go(() => sym ^= 1)); m.on(".fx", go(() => { hasF ^= 1; fuse = 1; })); m.on(".rp", go(() => { cut = 0; fuse = 1; hasF = 1; lampOk = 1; on = 1; }));
  m.on(".sg", () => { if (!live()) return m.say("التيّار لا يمرّ الآن. أغلق الدارة أوّلًا."); surge = 1.3; m.say(hasF ? "⚡ التيّار اشتدّ… الصهيرة تسخن!" : "⚡ لا توجد صهيرة تحمي المصباح…"); });
  const P = document.createElementNS("http://www.w3.org/2000/svg", "path"); P.setAttribute("d", "M400 320H180V90H620V320Z"); const len = P.getTotalLength();
  const g = (x, y, k, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(1.25)">${S[k]}</g>`;
  m.loop((t, d) => {
    if (surge > 0) { surge -= d; if (surge <= 0) { if (hasF) { fuse = 0; m.say("🛡️ انصهر سلك الصهيرة ففُتحت الدارة: المصباح نجا!"); } else { lampOk = 0; m.say("💥 احترق المصباح لأنّه لا توجد صهيرة تحميه."); } } }
    const lv = live() ? 1 : 0; glow += (lv * (surge > 0 ? 1.6 : 1) - glow) * Math.min(1, d * 9); u += lv * d * (surge > 0 ? 330 : 120);
    const w = c => `<path d="M345 320H180V255M180 155V90H340M460 90H620V155M620 255V320H455" stroke="${c}" stroke-width="${sym ? 6 : 9}" fill="none" stroke-linejoin="round"/>`; let s = w(sym ? "#2b2350" : "#e4572e");
    if (cut) s += `<rect x="506" y="306" width="46" height="28" fill="#fffbe8"/>${E(529, 316, "✂️", 34)}`;
    if (lv) for (let i = 0; i < 26; i++) { const q = P.getPointAtLength((u + i * len / 26) % len); s += `<circle cx="${q.x}" cy="${q.y}" r="6" fill="#ffc93c" stroke="#a86c00" stroke-width="1.500"/>`; }
    s += `<circle cx="400" cy="${sym ? 90 : 62}" r="${60 + glow * 34}" fill="#ffe14d" opacity="${glow * .42}"/>`;
    if (sym) s += `<g><rect x="345" y="50" width="110" height="80" fill="#fffbe8" opacity="0"/>${g(400, 90, "lamp")}<path d="M340 90H350M450 90H460" stroke="#2b2350" stroke-width="6"/>${g(400, 320, "cell")}<rect x="172" y="150" width="16" height="110" fill="#fffbe8"/>${g(180, 205, on ? "closed" : "open", 90)}<rect x="612" y="150" width="16" height="110" fill="${hasF ? "#fffbe8" : "none"}"/>${hasF ? g(620, 205, "fuse", 90) + (fuse ? "" : `<path d="M600 185L640 225M640 185L600 225" stroke="#d62839" stroke-width="7"/>`) : `<path d="M620 150V260" stroke="#2b2350" stroke-width="6"/>`}</g>`;
    else s += `<path d="M362 90H438V104H362Z" fill="#6b5a44"/><rect x="380" y="70" width="40" height="24" fill="#b8bccb" stroke="#7b8194" stroke-width="3"/><circle cx="400" cy="46" r="32" fill="${lampOk ? LAB.mix("#f4f7fb", "#ffe14d", glow) : "#77706a"}" stroke="#8a83a3" stroke-width="3"/>${lampOk ? `<path d="M390 70V46l5 8 5-10 5 10 5-8V70" stroke="${glow > .4 ? "#e4572e" : "#6b7080"}" stroke-width="3" fill="none"/>` : `<path d="M390 70V52M410 70V54" stroke="#222" stroke-width="3"/>`}
      <rect x="340" y="284" width="120" height="82" rx="8" fill="#d6322d" stroke="#8e1b17" stroke-width="4"/>${T(400, 338, "4,5 فولط", 20, "#fff")}<path d="M352 284V268H372M448 284V268H428" stroke="#c9a23a" stroke-width="8" fill="none"/>
      <rect x="152" y="150" width="56" height="110" rx="12" fill="#fff" stroke="#3a86c8" stroke-width="5"/><path d="M180 ${240}L${on ? 180 : 214} ${on ? 172 : 180}" stroke="#2b2350" stroke-width="10" stroke-linecap="round"/><circle cx="180" cy="240" r="8" fill="#e4572e"/><circle cx="180" cy="172" r="8" fill="#e4572e"/>
      ${hasF ? `<rect x="600" y="150" width="40" height="110" rx="10" fill="#e6f5ff" stroke="#c9a23a" stroke-width="5"/>${fuse ? `<path d="M620 156Q${612 + (surge > 0 ? Math.sin(t * 40) * 6 : 0)} 205 620 254" stroke="${surge > 0 ? "#ff3b1f" : "#8a8f9c"}" stroke-width="${surge > 0 ? 5 : 3}" fill="none"/>` : `<path d="M620 156V188M620 224V254" stroke="#555" stroke-width="3"/>${E(620, 216, "💨", 26)}`}` : `<path d="M620 150V260" stroke="#e4572e" stroke-width="9"/>`}`;
    s += T(80, 210, "القاطعة", 21) + T(714, 210, hasF ? "الصهيرة" : "دون صهيرة", 21) + T(400, 392, "الخليّة", 19) + T(sym ? 400 : 510, sym ? 34 : 54, "المصباح", 20) + `<rect x="300" y="180" width="200" height="52" rx="16" fill="${lv ? "#2ea36a" : "#8a83a3"}"/>${T(400, 214, lv ? "دارة مغلقة" : "دارة مفتوحة", 23, "#fff")}`;
    m.$(".g").innerHTML = s;
  });
}
