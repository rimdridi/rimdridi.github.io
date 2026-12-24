/* غرفة الأشعّة : أستكشف العظام ثمّ أبحث عنها */
{
  const {T, b} = LAB, B = LESSON.B, col = {"طويل": "#ffb454", "قصير": "#7ee0b5", "مسطّح": "#9dbdff"};
  let mode = "see", sel = "", want = null, ok = 0, left = [], types = false;
  const m = LAB({t: "غرفة الأشعّة", h: 490, label: "هيكل عظمي على شاشة أشعّة، أضغط على العظام", bg: "#0d1b33",
    svg: `<rect x="230" y="8" width="340" height="474" rx="20" fill="#12294d" stroke="#3a86c8" stroke-width="4"/><g class="sk" transform="translate(300 20)" style="cursor:pointer">${LESSON.bones(() => "#e8f0ff")}</g><g class="scan"><rect x="234" y="-14" width="332" height="28" fill="#5ad1ff" opacity=".22"/><path d="M234 0H566" stroke="#8be3ff" stroke-width="3"/></g><g class="card"></g><g class="leg"></g>`,
    ctrl: b("see", "🔍 أستكشف", "blue") + " " + b("types", "🎨 ألوان الأنواع", "mint") + " " + b("find", "🎯 أبحث عن العظم"), say: "أضغط على أيّ عظم لأعرف اسمه."});
  const info = x => x ? `<rect x="590" y="150" width="196" height="150" rx="16" fill="#fff"/>${T(688, 192, x[1], x[1].length > 13 ? 18 : 23)}${T(688, 230, x[2], 19, "#3a86c8")}${T(688, 268, "عظم " + x[3], 20, "#b85c00")}` : "";
  const paint = () => m.all(".sk [data-b]").forEach(g => { const x = B.find(q => q[0] === g.dataset.b), c = g.dataset.b === sel ? "#ffd23f" : types ? col[x[3]] : "#e8f0ff"; g.setAttribute("fill", c); g.setAttribute("stroke", c); });
  const next = () => { if (!left.length) { m.say(`🏆 انتهت اللعبة: ${ok} من 6 من المحاولة الأولى.`); mode = "see"; want = null; return; } want = {x: left.shift(), first: true}; m.say(`🎯 أين ${want.x[1]}؟ أضغط عليه.`); };
  const hit = id => {
    const x = B.find(q => q[0] === id);
    if (mode === "find" && want) { if (x === want.x) { if (want.first) ok++; sel = id; m.$(".card").innerHTML = info(x); paint(); const n = want; want = null; m.say(`✅ أحسنت! ${n.x[1]}: عظم ${n.x[3]} في ${n.x[2]}.`); setTimeout(() => mode === "find" && next(), 1800); } else { want.first = false; m.say(`❌ هذا ${x[1]}. أبحث عن ${want.x[1]}.`); } return; }
    sel = id; paint(); m.$(".card").innerHTML = info(x); m.say(`${x[1]}: عظم ${x[3]} في ${x[2]}.`);
  };
  m.all(".sk [data-b]").forEach(g => { g.insertAdjacentHTML("afterbegin", ""); g.addEventListener("click", () => hit(g.dataset.b)); });
  m.pick("[data-v]", v => { mode = v === "find" ? "find" : "see"; types = v === "types"; sel = ""; want = null; m.$(".card").innerHTML = ""; m.$(".leg").innerHTML = types ? Object.entries(col).map(([k, c], i) => `<rect x="150" y="${170 + i * 50}" width="30" height="30" rx="8" fill="${c}"/>${T(100, 193 + i * 50, k, 21, "#fff")}`).join("") : ""; paint();
    if (mode === "find") { ok = 0; left = DR.mix(B, Date.now() % 9973).slice(0, 6); next(); } else m.say(types ? "ثلاثة ألوان لثلاثة أنواع من العظام." : "أضغط على أيّ عظم لأعرف اسمه."); });
  m.loop(t => m.at(".scan", {transform: `translate(0 ${245 + Math.sin(t * .9) * 215})`}));
}
