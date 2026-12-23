/* تحليل الماء: أربعة سوائل، مصباح، أنبوبان. الهيدروجين ضعف الأكسجين */
{
  const {T, E, b, mix} = LAB, L = {dist: ["ماء مقطّر", 0], sugar: ["ماء وسكّر", 0], soda: ["ماء وبيكربونات", 1], salt: ["ماء وملح", 1]}; let k = "dist", on = 0, v = 0, told = 0;
  const m = LAB({t: "التيّار يحلّل الماء", h: 410, label: "وعاء وأنبوبان وعمود ومصباح", bg: "#eef6ff", svg: `<g class="g"></g>`,
    ctrl: b("dist", "💧 مقطّر", "blue") + b("sugar", "🍬 سكّر") + b("soda", "🥄 بيكربونات", "mint") + b("salt", "🧂 ملح", "") + `<button type="button" class="btn small sw">🔘 أغلق الدارة</button><button type="button" class="btn small alt rs">🔄 أفرغ الأنبوبين</button>`, say: "أختار السائل ثمّ أغلق الدارة. هل يضيء المصباح؟"});
  const talk = () => { told = 0; m.say(!on ? `${L[k][0]}: أغلق الدارة لأرى.` : k === "salt" ? "⚠️ يضيء، لكنّ الماء المالح يعطي أيضًا غاز الكلور السامّ! في القسم تستعمل المعلّمة البيكربونات." : L[k][1] ? "✅ محلول ناقل: المصباح مضيء، وفقاعات تصعد من القضيبين!" : `❌ ${L[k][0]} لا يضيء المصباح: لا نلاحظ مرور التيّار.`); };
  m.pick("[data-v]", x => { k = x; v = 0; talk(); })("dist"); m.on(".sw", () => { on = 1 - on; m.$(".sw").textContent = on ? "⭕ أفتح الدارة" : "🔘 أغلق الدارة"; talk(); }); m.on(".rs", () => { v = 0; talk(); });
  m.say("أختار السائل ثمّ أغلق الدارة. هل يضيء المصباح؟");
  const X1 = 300, X2 = 460;
  const tube = (x, h, c) => `<path d="M${x - 34} 268V62Q${x - 34} 30 ${x} 30T${x + 34} 62V268" fill="#a9e1f7" stroke="#2b2350" stroke-width="5"/>${h > .5 ? `<path d="M${x - 31} ${Math.min(36 + h, 262)}V62Q${x - 31} 33 ${x} 33T${x + 31} 62V${36 + h}Z" fill="${c}"/>` : ""}${[1, 2, 3, 4, 5, 6].map(i => `<path d="M${x + 34} ${36 + i * 30}h-13" stroke="#2b2350" stroke-width="3"/>`).join("")}`;
  m.loop((t, d) => {
    const f = on && L[k][1]; if (f) v = Math.min(90, v + d * 7); const br = f ? 1 : 0;
    if (f && v > 42 && !told && k === "soda") { told = 1; m.say("🎉 أقارن: حجم الهيدروجين ضعف حجم الأكسجين!"); }
    if (v >= 90 && told < 2 && k === "soda") { told = 2; m.say("🏆 امتلأ أنبوب الهيدروجين: 6 تدريجات مقابل 3 للأكسجين."); }
    const bb = (x, n, sp) => f ? [...Array(n)].map((_, i) => { const u = (t * sp + i * .7549) % 1; return `<circle cx="${x + ((i * .5698 % 1) - .5) * 44}" cy="${262 - u * 170}" r="${4 + i % 3}" fill="#fff" stroke="#2f8fe0" stroke-width="2" opacity="${1 - u * .5}"/>`; }).join("") : "";
    m.$(".g").innerHTML = `<path d="M190 170H570V312Q570 334 548 334H212Q190 334 190 312Z" fill="#d6f0fb" stroke="#2b2350" stroke-width="6"/>${tube(X1, v * 2, "#ffe0ec")}${tube(X2, v, "#e2f7dc")}${bb(X1, 14, .5)}${bb(X2, 7, .5)}`
      + `<path d="M${X1} 316V262M${X2} 316V262" stroke="#4a4368" stroke-width="14" stroke-linecap="round"/><path d="M${X1} 316V384H336M424 384H${X2}V316" fill="none" stroke="#2b2350" stroke-width="6"/><path d="M${X1} 384H110V250M110 160V" fill="none"/>`
      + `<rect x="336" y="360" width="88" height="46" rx="8" fill="#2f8fe0" stroke="#2b2350" stroke-width="4"/><text x="358" y="393" font-size="28" font-weight="800" text-anchor="middle" fill="#fff">−</text><text x="404" y="393" font-size="26" font-weight="800" text-anchor="middle" fill="#fff">+</text>`
      + `<path d="M${X2} 384H${on ? 700 : 560}M640 384H700" stroke="none"/><circle cx="${X2 + 100}" cy="384" r="0"/>`
      + `<g transform="translate(${X1 - 96} 384)"><path d="M96 0H40" stroke="none"/></g>`
      + `<g transform="translate(${X1} 352)"><circle r="${22 + br * 22}" fill="#ffd23f" opacity="${br * .5}"/><circle r="20" fill="${mix("#eef0f6", "#fff2a0", br)}" stroke="#2b2350" stroke-width="4"/><path d="M-10-10l20 20m0-20l-20 20" stroke="${br ? "#e4572e" : "#8a83a3"}" stroke-width="4"/></g>`
      + `<path d="M${X2} 336V370" stroke="#eef6ff" stroke-width="12"/><circle cx="${X2}" cy="338" r="7" fill="#2b2350"/><circle cx="${X2}" cy="372" r="7" fill="#2b2350"/><path d="M${X2} 372L${on ? X2 : X2 + 28} ${on ? 338 : 346}" stroke="#e4572e" stroke-width="9" stroke-linecap="round"/>`
      + T(100, 90, "هيدروجين", 26, v > 3 ? "#c2255c" : "#b7b0c9") + T(100, 124, v > 3 ? "حجمان" : "", 20) + T(670, 90, "أكسجين", 26, v > 3 ? "#237a35" : "#b7b0c9") + T(670, 124, v > 3 ? "حجم واحد" : "", 20) + T(100, 270, "المهبط −", 22) + T(670, 270, "المصعد +", 22) + T(670, 380, L[k][0], 22);
    m.bars([["الهيدروجين", v * 2, 180, "#ff7eb0", (v / 15).toFixed(1).replace(".", ",") + " تدريجة"], ["الأكسجين", v, 180, "#4caf50", (v / 30).toFixed(1).replace(".", ",") + " تدريجة"]]);
  });
}
