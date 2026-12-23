/* الجراثيم أمام الجلد: سليم، مجروح، مضمّد */
{
  const {T, E, b} = LAB, G = [], Y = 190; let st = "ok", inn = 0, blk = 0;
  const m = LAB({t: "هل تدخل الجراثيم؟", h: 360, label: "جراثيم تتحرّك فوق مقطع من الجلد", bg: "#e8f7ff",
    svg: `<path d="M0 ${Y}H800V360H0Z" fill="#ffc9a8"/><path d="M0 ${Y}H800V${Y + 44}Q700 ${Y + 60} 600 ${Y + 44}T400 ${Y + 44}T200 ${Y + 44}T0 ${Y + 44}Z" fill="#c97b4e"/><path d="M0 ${Y + 3}H800" stroke="#8a4b2a" stroke-width="10"/><path d="M0 320Q200 296 400 320T800 316" fill="none" stroke="#e34f4f" stroke-width="26"/>${T(90, 224, "البشرة", 20, "#fff")}${T(90, 280, "الأدمة", 20)}<g class="cut"></g><g class="gm"></g><g class="wc"></g>`,
    ctrl: b("ok", "🛡️ جلد سليم", "mint") + b("cut", "🔪 جلد مجروح", "") + b("fix", "🩹 أنظّف وأضمّد", "blue"), say: "", note: "جرح حقيقيّ؟ أخبر كهلًا فورًا ولا ألمسه بيدين غير نظيفتين."});
  const born = i => ({x: Math.random() * 760 + 20, y: Math.random() * 60 + 14, a: Math.random() * 90 - 45, v: 50 + Math.random() * 40, i});
  for (let i = 0; i < 14; i++) G.push(born(i));
  m.pick("[data-v]", v => { st = v; inn = blk = 0; G.forEach((g, i) => Object.assign(g, born(i), {in: 0}));
    m.$(".cut").innerHTML = v === "ok" ? "" : `<path d="M366 ${Y - 4}L400 ${Y + 86}L434 ${Y - 4}Z" fill="${v === "fix" ? "#f7a58c" : "#b3202a"}"/>` + (v === "fix" ? `<rect x="330" y="${Y - 22}" width="140" height="24" rx="12" fill="#f3d9b1" stroke="#b98a5e" stroke-width="3"/><rect x="378" y="${Y - 20}" width="44" height="20" fill="#fff"/>` : "");
    m.say({ok: "أراقب: ماذا يحدث للجراثيم عندما تصل إلى البشرة؟", cut: "⚠️ فُتح منفذ! أعدّ الجراثيم التي دخلت.", fix: "✅ نُظّف الجرح وعُزل بالضمادة: عاد الحاجز. الكريات البيضاء تكمل العمل."}[v]); })("ok");
  m.loop((t, d) => {
    G.forEach(g => { g.x += Math.cos(g.a) * g.v * d; g.y += (g.in ? Math.sin(g.a) * g.v * .5 : 52 + Math.sin(g.a + t) * 40) * d; g.a += (Math.random() - .5) * 2 * d * 3; if (g.x < 12) { g.x = 12; g.a = 0; } if (g.x > 788) { g.x = 788; g.a = 3.1; }
      if (st === "cut" && !g.in) g.x += (400 - g.x) * d * .9;
      if (!g.in && g.y > Y - 16) { if (st === "cut" && Math.abs(g.x - 400) < 34) { if (g.y > Y + 60) { g.in = 1; inn++; if (inn === 5) m.say("❌ دخلت الجراثيم وبدأت تتكاثر. أنظّف الجرح وأضمّده!"); } } else { g.y = 16; blk++; if (st === "ok" && blk === 12) m.say("✅ لم تدخل أيّة جرثومة: سطح البشرة المتقرّن حاجز متين."); } }
      if (g.in) { g.y = Math.max(Y + 56, Math.min(300, g.y)); g.x = Math.max(180, Math.min(620, g.x)); } });
    m.$(".gm").innerHTML = G.map(g => `<g transform="translate(${g.x} ${g.y}) rotate(${Math.sin(t * 3 + g.i) * 20})">${E(0, 9, "🦠", 26)}</g>`).join("");
    m.$(".wc").innerHTML = st === "ok" ? "" : [0, 1, 2, 3].map(i => `<circle cx="${(i * 200 + t * 40) % 860 - 30}" cy="${318 + Math.sin(i + t) * 6}" r="13" fill="#fff" stroke="#8a83a3" stroke-width="3"/>`).join("");
    m.bars([["صدّها الجلد", blk, 60, "#2ec4a6"], ["دخلت الجسم", inn, 14, "#e34f4f"]]);
  });
}
