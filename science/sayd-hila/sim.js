/* ثلاث حيل : الشبكة، الحفرة، الطعم */
{
  const {T, E, b} = LAB; let v = "web", t0 = 0, st = 0, u = 0, n = {web: 0, pit: 0, sea: 0};
  const S = {web: ["أصبر حتّى تهتزّ الشبكة…", "🕷️ أسرع إلى الحشرة!", "العنكبوت شلّ الذبابة بسائله ثمّ امتصّ ما بداخلها.", "الشبكة هادئة. أنتظر حتّى تعلق حشرة."], pit: ["الدعموص مختبئ في قاع الحفرة. النملة تقترب من الحافّة…", "⛏️ أرمي الرمل!", "رمى الدعموص الرمل فانزلقت النملة، ثمّ امتصّ ما بداخلها.", "النملة ما زالت بعيدة عن الحافّة. أنتظر."], sea: ["عفريت البحر يحرّك طعمه. السمكة الصغيرة تتردّد…", "🎣 أفتح الفم!", "ابتلع عفريت البحر السمكة كاملة في لحظة.", "السمكة بعيدة. أنتظر حتّى تقترب من الطعم."]};
  const m = LAB({t: "ثلاث حيل للصيد", h: 380, label: "حيوان ينصب فخًّا وفريسة تقترب", bg: "#eef3ff", svg: `<g class="g"></g>`, ctrl: `${b("web", "🕸️ العنكبوت", "blue")} ${b("pit", "🏜️ الدعموص", "blue")} ${b("sea", "🌊 عفريت البحر", "blue")} <button type="button" class="btn small mint ac"></button>`, say: ""});
  m.pick("[data-v]", x => { v = x; st = u = t0 = 0; m.$(".ac").textContent = S[v][1]; m.say(S[v][0]); })("web");
  const ready = () => v === "web" ? u > 1.4 : v === "pit" ? u > .86 && u < 1.25 : u > .8 && u < 1.2;
  m.on(".ac", () => { if (st) return; if (!ready()) return m.say("⏳ " + S[v][3]); st = 1; t0 = 0; n[v]++; m.say("✅ " + S[v][2]); });
  m.loop((t, d) => {
    if (!st) { u += d * (v === "web" ? .4 : .22); if (v !== "web" && u > 2) { u = 0; m.say("أفلتت الفريسة هذه المرّة. أستعدّ من جديد!"); } } else { t0 += d; if (t0 > 3.6) { st = u = t0 = 0; m.say(S[v][0]); } }
    let s = ""; const k = Math.min(1, t0 / .8);
    if (v === "web") {
      const hit = u > 1, sh = hit && !st ? Math.sin(t * 34) * 3.500 : 0, fx = 760 - Math.min(1, u) * 270, fy = 90 + Math.min(1, u) * 60 + (hit ? 0 : Math.sin(t * 6) * 20), sx = 400 + (st ? (fx - 400) * k : 0), sy = 200 + (st ? (fy - 200) * k : 0);
      s = `<rect width="800" height="380" fill="#dff0d8"/><path d="M190 0Q230 200 170 380M640 0Q590 190 650 380" stroke="#7a5230" stroke-width="20" fill="none"/><g transform="translate(${400 + sh} ${200 + sh})"><g transform="scale(1.62)">${LESSON.web()}</g></g>${E(fx + sh, fy + 14, "🪰", 44)}${st && t0 > .8 ? `<circle cx="${fx}" cy="${fy}" r="${26}" fill="#fff" opacity="${Math.min(.85, (t0 - .8))}"/><path d="M${fx - 24} ${fy - 8}q24 14 48 0M${fx - 25} ${fy + 4}q25 14 50 0M${fx - 20} ${fy + 14}q20 12 40 0" stroke="#aab" stroke-width="3" fill="none"/>` : ""}${E(sx + (st ? -34 * k : 0), sy + 20, "🕷️", 62)}${hit && !st ? T(400, 44, "الشبكة تهتزّ!", 26, "#d62839") : ""}`;
    } else if (v === "pit") {
      const e = Math.min(1, u), ax = st ? 520 - k * 110 : u <= 1.25 ? 740 - e * 220 : 520 + (u - 1.25) * 320, ay = st ? 168 + k * 126 : 168 - Math.abs(Math.sin(t * 9)) * 3;
      s = `<rect width="800" height="380" fill="#ffeec6"/><path d="M0 178H250L400 330L550 178H800V380H0Z" fill="#e3b768"/><path d="M250 178L400 330L550 178Q400 206 250 178Z" fill="#c9974a"/>${st && t0 < 1.4 ? [...Array(16)].map((_, i) => `<circle cx="${400 + (i % 8 - 1) * 20 * k + i * 4}" cy="${310 - Math.sin(Math.min(1, t0) * 3.1) * (60 + i * 7)}" r="4" fill="#a87a35"/>`).join("") : ""}${t0 < 2.6 ? E(ax, ay + 8, "🐜", 42) : ""}<ellipse cx="400" cy="332" rx="34" ry="20" fill="#6b5138"/><path d="M386 318Q${370 + (st ? 14 : 0)} 292 392 286M414 318Q${430 - (st ? 14 : 0)} 292 408 286" stroke="#3a2a1a" stroke-width="7" fill="none" stroke-linecap="round"/>${T(400, 372, "الدعموص", 18, "#fff")}${!st && ready() ? T(400, 60, "الآن! النملة على الحافّة", 26, "#d62839") : ""}`;
    } else {
      const e = Math.min(1, u), fx = st ? 316 + k * 110 : u < 1.2 ? 40 + e * 270 : 310 - (u - 1.2) * 330, fy = 170 + Math.sin(t * 3) * 12 + (st ? k * 60 : 0);
      s = `<rect width="800" height="380" fill="#1d5f8a"/><path d="M0 0H800V120Q400 170 0 110Z" fill="#3f8fbd" opacity=".5"/><path d="M0 330Q240 300 470 336T800 320V380H0Z" fill="#b59a6a"/>${[90, 690, 750].map((x, i) => `<path d="M${x} 350Q${x + Math.sin(t + i) * 18} 290 ${x} 230" stroke="#3a8a5a" stroke-width="11" fill="none"/>`).join("")}${[0, 1, 2, 3].map(i => `<circle cx="${560 + i * 40}" cy="${360 - (t * 40 + i * 90) % 360}" r="${4 + i}" fill="#fff" opacity=".5"/>`).join("")}${!st || k < .9 ? `<g transform="translate(${fx} ${fy}) scale(-1 1)">${E(0, 14, "🐟", 46)}</g>` : ""}<g transform="translate(520 270) scale(1.25)">${LESSON.angler(st ? (k < .95 ? 1 : 0) : .15, Math.sin(t * 5) * 9)}</g>${!st && ready() ? T(400, 46, "الآن! السمكة قرب الطعم", 26, "#ffe14d") : ""}`;
    }
    m.$(".g").innerHTML = s + `<rect x="16" y="14" width="150" height="40" rx="12" fill="#fff" opacity=".93"/>${T(91, 41, `الصيد: ${n[v]}`, 20)}`;
  });
}
