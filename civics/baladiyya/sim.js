/* رئيس بلديّة ليوم: مدينة تتحسّن مع كلّ تدخّل، ثمّ ميزانيّة أوزّعها */
{
  const box = document.getElementById("sim");
  box.innerHTML = `<h2>رئيس بلديّة ليوم</h2><div id="g1"></div><h2>أوزّع الميزانيّة</h2><div id="g2"></div>`;
  const T = (x, y, s, e, c = "", d = 0) => `<text class="${c}" style="animation-delay:${d}s" x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const house = (x, w, h, c, lit) => `<rect x="${x}" y="${250 - h}" width="${w}" height="${h}" fill="${c}"/>${Array.from({length: Math.floor(h / 45) * 2}, (_, i) => `<rect x="${x + 14 + i % 2 * (w / 2 - 4)}" y="${262 - h + (i / 2 | 0) * 42}" width="${w / 2 - 24}" height="24" rx="4" fill="${lit ? "#ffe28a" : "#dcefff"}"/>`).join("")}`;
  LIBA(document.getElementById("g1"), {
    label: "مدينة صغيرة فيها مبنى البلديّة وشارع وساحة",
    opts: ["🧹 النظافة", "🛠️ الأشغال والإنارة", "🌳 المساحات الخضراء", "📄 الحالة المدنيّة", "👮 التراتيب البلديّة"],
    items: [
      {q: "تكدّست الفضلات قرب السوق، والروائح تزعج المارّة. أيّ مصلحة أكلّف؟", a: 0, ok: "وصلت شاحنة النظافة ورُفعت الفضلات.", no: "أحتاج شاحنة وعملة يرفعون الفضلات."},
      {q: "انطفأ عمود الإنارة، والأطفال يخافون العودة ليلًا. أيّ مصلحة أكلّف؟", a: 1, ok: "أصلح الفنّيّون المصباح وعاد النور.", no: "أحتاج فنّيّين في الكهرباء والأشغال."},
      {q: "حفرة كبيرة في الطريق تعطّل السيّارات. أيّ مصلحة أكلّف؟", a: 1, ok: "رُدمت الحفرة وصار الطريق سليمًا.", no: "أحتاج عملة أشغال وآلات."},
      {q: "الساحة جرداء بلا ظلّ، والسكّان يريدون أشجارًا. أيّ مصلحة أكلّف؟", a: 2, ok: "غُرست الأشجار وامتلأت الساحة بالزهور.", no: "أحتاج بستانيّين."},
      {q: "وُلدت طفلة، ويريد أبوها مضمون ولادة. إلى أيّ مصلحة أوجّهه؟", a: 3, ok: "تسلّم الأب المضمون. مرحبًا بالمواطنة الجديدة!", no: "أفكّر في المصلحة التي تسجّل الولادات والزواج."},
      {q: "وضع أحدهم فواضل البناء على الرصيف فتعطّل المترجّلون. أيّ مصلحة أكلّف؟", a: 4, ok: "عاين عون التراتيب المخالفة، ورُفعت الفواضل ودُفعت خطيّة.", no: "هذه مخالفة للقواعد: من يسهر على تطبيقها؟"}
    ],
    scene: (i, d, ph) => {
      const has = n => d.has(n), now = n => i === n && ph !== "end", night = now(1), pin = [[140, 190], [312, 120], [470, 262], [785, 178], [600, 250], [228, 205]][i];
      return `<rect width="900" height="340" fill="${night ? "#2f3466" : "#c9ecff"}"/>${night ? T(820, 60, 44, "🌙") : `<g class="cloudy" fill="#fff" opacity=".9"><ellipse cx="60" cy="50" rx="55" ry="17"/><ellipse cx="85" cy="38" rx="28" ry="16"/></g>${T(840, 62, 48, "☀️", "spin")}`}
      ${house(20, 90, 130, "#ffc9a3", night)}${house(345, 100, 160, "#f7b6cf", night)}<rect x="500" y="130" width="190" height="120" fill="#fff"/><path d="M490 130L595 84L700 130Z" fill="#7c5cff"/><path d="M595 86V40" stroke="#6b5a44" stroke-width="5"/><g class="sway"><rect x="597" y="40" width="46" height="28" fill="#e70013"/><circle cx="620" cy="54" r="8" fill="#fff"/></g><text x="595" y="158" font-size="22" font-weight="800" text-anchor="middle" fill="#2b2350">البلديّة</text><rect x="575" y="195" width="40" height="55" rx="18" fill="#7c5cff"/><rect x="518" y="180" width="36" height="30" rx="6" fill="#bfe8ff"/><rect x="636" y="180" width="36" height="30" rx="6" fill="#bfe8ff"/>
      <rect y="250" width="900" height="20" fill="#d9d3e6"/><rect y="270" width="900" height="70" fill="#6d6a80"/><path d="M0 306H900" stroke="#fff" stroke-width="5" stroke-dasharray="34 26"/>
      <rect x="712" y="244" width="180" height="14" rx="7" fill="${has(3) ? "#7fcf74" : "#d8b98a"}"/>${has(3) ? [735, 780, 825, 868].map((x, j) => T(x, 246, 62, "🌳", now(3) ? "pop" : "sway", j * .25)).join("") + T(757, 264, 24, "🌷") + T(803, 264, 24, "🌼") : T(790, 244, 34, "🪨")}
      ${has(0) ? T(140, 250, 40, "🗑️") + (now(0) ? `<text y="300" font-size="70">🚛<animate attributeName="x" from="900" to="-120" dur="3.4s" fill="freeze"/></text>` : "") : T(125, 250, 44, "🗑️") + T(160, 252, 36, "🛍️") + T(182, 252, 28, "🍌") + T(150, 205, 24, "🪰", "sway")}
      <path d="M312 250V130" stroke="#4a4668" stroke-width="7"/>${has(1) ? `<circle class="pop" cx="312" cy="128" r="${night ? 62 : 24}" fill="#ffe28a" opacity=".55"/>` : ""}<circle cx="312" cy="128" r="14" fill="${has(1) ? "#ffd23f" : "#8a86a0"}"/>
      ${has(2) ? (now(2) ? T(470, 312, 54, "👷", "pop") : "") : `<ellipse cx="470" cy="304" rx="46" ry="15" fill="#2d2a3d"/>${T(540, 316, 38, "🚧")}`}
      ${has(5) ? (now(5) ? T(228, 252, 54, "👮", "pop") : "") : T(228, 254, 46, "🧱")}
      ${now(4) ? T(560, 252, 56, "👨") + (has(4) ? T(640, 226, 50, "👶", "pop") + T(600, 196, 34, "📄", "dropin") : "") : ""}
      ${ph === "ask" ? T(pin[0], pin[1] - 30, 40, "❗", "sway") : ph === "ok" ? T(pin[0] + 50, pin[1] - 40, 40, "✨", "pop") : [150, 420, 700].map((x, j) => T(x, 110, 50, "🎈", "sway", -j)).join("")}`;
    },
    end: "صارت مدينتي نظيفة ومضيئة وخضراء. لكلّ مصلحة بلديّة دورها، وللمواطن أيضًا دوره في المحافظة عليها."
  });

  // الميزانيّة: 100 ألف دينار، نفقتان ضروريّتان
  const P = [["🧹", "رفع الفضلات", 40, 1], ["💡", "التنوير العمومي", 20, 1], ["🧱", "تبليط الأرصفة", 25], ["🌳", "حديقة الحيّ", 15], ["⚽", "ملعب صغير", 35], ["🎭", "مهرجان الصيف", 20]], g = document.getElementById("g2"), on = new Set();
  g.innerHTML = `<div class="stage"><div class="say">عندي 100 ألف دينار. أختار المشاريع: لا أتجاوز المبلغ، ولا أنسى النفقات الضروريّة لكلّ يوم.</div><div class="flips">${P.map((p, i) => `<button type="button" class="flip" data-i="${i}" aria-pressed="false" style="min-height:120px"><span style="font-size:40px;display:block">${p[0]}</span>${p[1]}<br><b>${p[2]} ألف دينار</b></button>`).join("")}</div>
    <div style="background:#f1eff8;border-radius:12px;height:34px;margin:18px 0 6px;overflow:hidden"><i id="bar" style="display:block;height:100%;width:0;background:#2ec4a6;transition:width .4s,background .4s"></i></div><p class="feedback" id="tot"></p><div class="ctrl"><button class="btn mint" id="vote">🗳️ أعرض الميزانيّة على المجلس</button></div><p class="feedback" id="res" aria-live="polite"></p></div>`;
  const q = s => g.querySelector(s), sum = () => [...on].reduce((a, i) => a + P[i][2], 0);
  const up = () => { const s = sum(); q("#bar").style.width = Math.min(100, s) + "%"; q("#bar").style.background = s > 100 ? "#d64545" : "#2ec4a6"; q("#tot").textContent = `المجموع: ${s} من 100 ألف دينار`; q("#res").textContent = ""; };
  g.querySelectorAll(".flip").forEach(b => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); const v = on.has(i); b.setAttribute("aria-pressed", v); b.style.background = v ? "#e8fff9" : ""; b.style.borderStyle = v ? "solid" : ""; up(); });
  q("#vote").onclick = () => {
    const s = sum(), miss = P.filter((p, i) => p[3] && !on.has(i)).map(p => p[1]);
    q("#res").innerHTML = s > 100 ? `<span class="ko">❌ تجاوزتُ الميزانيّة بـ ${s - 100} ألف دينار. أتخلّى عن مشروع أو أؤجّله.</span>` : miss.length ? `<span class="ko">⚠️ نسيتُ نفقة ضروريّة: ${miss.join(" و")}.</span>` : on.size < 3 ? `<span class="ko">⚠️ بقي ${100 - s} ألف دينار. يمكن أن أنجز مشروعًا آخر للسكّان.</span>` : `<span class="ok">🎉 صادق المجلس على الميزانيّة! ${s === 100 ? "ميزانيّة متوازنة تمامًا." : `بقي ${100 - s} ألف دينار للطوارئ.`}</span>`;
  };
  up();
}
