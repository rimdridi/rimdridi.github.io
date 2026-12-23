/* 1) أيّام أفريل 1938 : مشهد من خمس خطوات. 2) من أنا؟ (6 شخصيّات) */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), I = "#2b2350";
  const S = [
    {d: "8 أفريل 1938، صباحًا", a: [120, 330], c: [680, 330], sky: "#cfeaff", x: "يتجمّع المتظاهرون في الحلفاوين مع علي البلهوان، وفي رحبة الغنم مع المنجي سليم."},
    {d: "8 أفريل 1938", a: [335, 235], c: [465, 235], sky: "#cfeaff", x: "تلتقي المسيرتان أمام الإقامة العامّة. المطلب: برلمان تونسي وحكومة وطنيّة. كانت المسيرات سلميّة."},
    {d: "9 أفريل 1938", a: [345, 270], c: [455, 270], sky: "#9aa3bd", x: "استُدعي علي البلهوان إلى المحكمة، فتجمّع الناس أمامها. أطلقت القوّات الفرنسيّة النار، وسقط شهداء وجرحى."},
    {d: "12 أفريل 1938", a: [120, 330], c: [680, 330], sky: "#7f86a3", x: "حُلّ الحزب الحرّ الدستوري الجديد واعتُقل زعماؤه. تواصل النضال سرًّا."},
    {d: "اليوم: عيد الشهداء", a: [250, 300], c: [550, 300], sky: "#ffe7c2", x: "كلّ يوم 9 أفريل نقف وفاءً للشهداء. أشعل شمعة بالضغط على الزرّ."}
  ];
  const crowd = (id, col) => `<g id="${id}" style="transition:transform 1.6s ease-in-out">${Array.from({length: 11}, (_, i) => { const x = (i % 4 - 1.5) * 26 + (i > 7 ? 13 : 0), y = Math.floor(i / 4) * 24; return `<g transform="translate(${x} ${y})"><path d="M-10 32Q-10 8 0 8T10 32Z" fill="${["#f7f1e3", col, "#8a6f5a"][i % 3]}" stroke="${I}" stroke-width="2"/><circle r="8" fill="#e8b48f" stroke="${I}" stroke-width="2"/><path d="M-7 -5V-14H7V-5Z" fill="#b3202a"/></g>`; }).join("")}</g>`;
  const house = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#b9b2cc" stroke-width="3"/><rect x="${x + w / 2 - 10}" y="${y + h - 34}" width="20" height="34" rx="10" fill="#3a86ff"/>`;
  box.innerHTML = `<h2>أيّام أفريل 1938</h2><div class="stage"><svg viewBox="0 0 800 420" role="img" aria-label="رسم مبسّط لمدينة تونس ومسيرتين"><rect width="800" height="420" id="sky" style="transition:fill 1s"/><rect y="180" width="800" height="240" fill="#e9dcc0"/><path d="M90 420L350 180H450L710 420Z" fill="#d6c6a3"/>${house(20, 170, 90, 90)}${house(110, 190, 70, 70)}${house(620, 190, 70, 70)}${house(690, 170, 90, 90)}
      <g id="bd"></g><g font-size="19" font-weight="800" fill="${I}" text-anchor="middle" id="lb"><text x="90" y="160">الحلفاوين</text><text x="710" y="160">رحبة الغنم</text></g>${crowd("ca", "#7c5cff")}${crowd("cb", "#2ec4a6")}<g id="fx"></g><rect x="250" y="376" width="300" height="38" rx="12" fill="${I}"/><text id="dt" x="400" y="403" font-size="23" font-weight="800" fill="#fff" text-anchor="middle"></text></svg>
      <div class="ctrl"><button class="btn small blue" id="pv">السابق</button><button class="btn small mint" id="cn">🕯️ أشعل شمعة</button><button class="btn small blue" id="nx">التالي</button></div><div class="say" id="s" aria-live="polite"></div></div>
    <h2>من أنا؟</h2><div class="stage"><svg viewBox="0 0 800 210" id="wh" role="img" aria-label="ظلّ شخصيّة"></svg><p class="feedback" id="q"></p><div class="pick" id="op"></div><div class="say" id="z" aria-live="polite"></div></div>`;
  let i = 0, n = 0;
  const flag = (x, y) => `<path d="M${x} ${y}V${y - 60}" stroke="#6b5a44" stroke-width="5"/><rect x="${x + 2}" y="${y - 60}" width="54" height="36" fill="#e70013"/><circle cx="${x + 29}" cy="${y - 42}" r="11" fill="#fff"/><path d="M${x + 32} ${y - 49}a8 8 0 1 0 0 14a6.5 6.5 0 1 1 0 -14Z" fill="#e70013"/>`;
  const candles = () => { $("#fx").innerHTML = Array.from({length: n}, (_, k) => `<g class="pop"><g transform="translate(${225 + k % 11 * 35} ${212 - Math.floor(k / 11) * 46})"><rect x="-6" y="-4" width="12" height="28" rx="3" fill="#fff" stroke="#c8322d" stroke-width="2"/><path d="M0 -26Q9 -13 0 -5Q-9 -13 0 -26Z" fill="#ffb01f"/></g></g>`).join(""); };
  const show = k => {
    i = k; const s = S[i]; $("#sky").setAttribute("fill", s.sky); $("#ca").style.transform = `translate(${s.a[0]}px,${s.a[1]}px)`; $("#cb").style.transform = `translate(${s.c[0]}px,${s.c[1]}px)`; $("#dt").textContent = s.d; $("#s").textContent = s.x;
    const name = ["الإقامة العامّة", "الإقامة العامّة", "المحكمة", "الإقامة العامّة", ""][i];
    $("#bd").innerHTML = i === 4 ? "" : `<path d="M300 100L400 50L500 100Z" fill="#cfc6dd" stroke="${I}" stroke-width="3"/><rect x="310" y="100" width="180" height="90" fill="#f4f0fa" stroke="${I}" stroke-width="3"/>${[325, 365, 420, 460].map(x => `<rect x="${x}" y="108" width="14" height="82" fill="#cfc6dd"/>`).join("")}<text x="400" y="36" font-size="22" font-weight="800" fill="${I}" text-anchor="middle">${name}</text>`;
    $("#lb").style.opacity = i < 2 ? 1 : 0; $("#fx").innerHTML = "";
    if (i === 1) $("#fx").innerHTML = `<g class="pop"><path d="M290 236V200M510 236V200" stroke="#6b5a44" stroke-width="5"/><rect x="284" y="190" width="232" height="36" rx="6" fill="#fff" stroke="${I}" stroke-width="3"/><text x="400" y="217" font-size="24" font-weight="800" fill="#c8322d" text-anchor="middle">برلمان تونسي</text></g>`;
    if (i === 3) $("#fx").innerHTML = `<g class="pop"><rect x="330" y="215" width="140" height="110" rx="8" fill="#5d6485" stroke="${I}" stroke-width="4"/>${[355, 385, 415, 445].map(x => `<path d="M${x} 219V321" stroke="#d8dcec" stroke-width="7"/>`).join("")}</g>`;
    if (i === 4) { $("#bd").innerHTML = flag(385, 150); candles(); }
    $("#pv").disabled = i === 0; $("#nx").disabled = i === 4; $("#cn").disabled = i !== 4;
  };
  $("#pv").onclick = () => i > 0 && show(i - 1); $("#nx").onclick = () => i < 4 && show(i + 1);
  $("#cn").onclick = () => { if (i !== 4) return; if (n < 22) n++; candles(); $("#s").textContent = n < 22 ? `أشعلتُ ${n} من 22 شمعة. المجد للشهداء.` : "أشعلتُ 22 شمعة وفاءً لشهداء 9 أفريل 1938. المجد للشهداء."; };

  const W = WATAN.WHO; let k = 0, good = 0, miss = false, done = false;
  const mix = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
  const ask = () => {
    miss = done = false; if (!k) good = 0; const C = ["#7c5cff", "#2ec4a6", "#ff6b6b", "#3a86ff", "#ff9f1c", "#c7306b"][k];
    $("#wh").innerHTML = `<rect width="800" height="210" fill="#f1ebff"/><g class="pop"><circle cx="400" cy="105" r="92" fill="#fff" stroke="${C}" stroke-width="7"/><path d="M325 158Q330 120 400 118T475 158A92 92 0 0 1 325 158Z" fill="${C}"/><circle cx="400" cy="84" r="34" fill="${C}"/><path d="M372 62L378 32H422L428 62Z" fill="${I}"/><text x="400" y="99" font-size="42" font-weight="800" text-anchor="middle" fill="#fff" id="mk">؟</text></g>`;
    $("#q").textContent = `${k + 1} من 6: ${W[k][1]}. من أنا؟`;
    $("#op").innerHTML = mix([W[k][0], ...mix(W.filter((_, j) => j !== k)).slice(0, 2).map(v => v[0])]).map(v => `<button type="button">${v}</button>`).join("");
    $("#op").querySelectorAll("button").forEach(b => b.onclick = () => {
      if (done) return; if (b.textContent !== W[k][0]) { miss = true; b.disabled = true; return $("#z").textContent = `❌ ليس ${b.textContent}. أقرأ الوصف مرّة أخرى.`; }
      done = true; if (!miss) good++; b.setAttribute("aria-pressed", true); $("#mk").textContent = "✓"; const end = k === 5;
      $("#z").innerHTML = `${end ? "🏆" : "✅"} أنا ${W[k][0]}.${end ? ` النتيجة: ${good} من 6 من المحاولة الأولى.` : ""} <button class="btn small mint" id="ag">${end ? "🔄 ألعب من جديد" : "الشخصيّة التالية"}</button>`;
      $("#ag").onclick = () => { k = (k + 1) % 6; ask(); $("#z").textContent = "أقرأ الوصف وأختار الاسم."; };
    });
  };
  show(0); ask(); $("#z").textContent = "أقرأ الوصف وأختار الاسم.";
}
