/* حول طاولة المجلس الوزاري: أجمع الوزارات المعنيّة، ثمّ أوزّع الميزانيّة */
{
  const box = document.getElementById("sim");
  box.innerHTML = `<h2>حول طاولة المجلس الوزاري</h2><div id="g1"></div><h2>أوفّق بين الطلبات</h2><div id="g2"></div>`;
  const T = (x, y, s, e, c = "", d = 0) => `<text class="${c}" style="animation-delay:${d}s" x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const M = [["🏫", "التربية", "#3a86ff"], ["🏥", "الصحّة", "#2ec4a6"], ["🌾", "الفلاحة", "#7fae2e"], ["🚌", "النقل", "#ff9f1c"], ["🛣️", "التجهيز", "#8a6d4b"], ["🛒", "التجارة", "#d9689a"], ["🏖️", "السياحة", "#19a7ce"], ["⚽", "الشباب والرياضة", "#e34f4f"]];
  const J = [
    ["🎒 العودة المدرسيّة بعد شهر: أقسام جاهزة، وحافلات للتلاميذ، وكرّاسات بسعر مناسب.", [0, 3, 5], ["تجهّز الأقسام", "توفّر الحافلات", "تراقب أسعار الأدوات"]],
    ["❄️ موجة برد قطعت طرق القرى الجبليّة: مرضى يحتاجون الدواء، وطرقات مغلقة، ومواشٍ بلا علف.", [1, 2, 4], ["ترسل الأطبّاء والدواء", "توفّر العلف", "تفتح الطرقات"]],
    ["🏟️ تستعدّ مدينة ساحليّة لألعاب الشباب: ملاعب، وتنقّل الفرق، ونزل للضيوف.", [3, 6, 7], ["تنقل الفرق", "تهيّئ النزل للضيوف", "تجهّز الملاعب"]],
    ["🍊 أنتجنا برتقالًا كثيرًا: نجنيه، وننقله، ونبيعه في كلّ الأسواق بأسعار معقولة.", [2, 3, 5], ["تساعد الفلّاحين على الجني", "تنقل الصناديق", "تنظّم البيع والأسعار"]],
    ["🥗 نريد مطاعم مدرسيّة صحّيّة: وجبات متوازنة، وخضر طازجة، وقاعات أكل.", [0, 1, 2], ["تفتح قاعات الأكل", "تراقب سلامة الوجبات", "توفّر الخضر الطازجة"]],
    ["🏃 نريد مدرسة رياضيّة في قرية بعيدة: نبني المقرّ، ونعلّم الدروس، وندرّب الأبطال الصغار.", [0, 4, 7], ["توفّر المعلّمين والدروس", "تبني المقرّ والطريق إليه", "توفّر المدرّبين والتجهيزات الرياضيّة"]]
  ];
  const g = document.getElementById("g1"), $ = s => g.querySelector(s);
  g.innerHTML = `<div class="stage"><p class="feedback" id="pg"></p><div class="say" id="q"></div><div id="sc"></div><div class="pick">${M.map((m, i) => `<button type="button" data-i="${i}" aria-pressed="false">${m[0]} ${m[1]}</button>`).join("")}</div><div class="ctrl"><button class="btn mint" id="go">🤝 أبدأ التنسيق</button></div><p class="feedback" id="fb" aria-live="polite"></p><div class="ctrl" id="nx"></div></div>`;
  const POS = [[690, 108], [742, 200], [640, 282], [260, 282], [158, 200], [210, 108], [350, 60], [550, 60]];
  let k = 0, on = new Set(), won = 0, clean = true;
  const draw = win => {
    const need = J[k][1];
    $("#sc").innerHTML = `<svg viewBox="0 0 900 340" role="img" aria-label="طاولة بيضويّة يجلس حولها الوزراء ورئيس الحكومة في الوسط"><rect width="900" height="340" fill="#f3efff"/><rect width="900" height="26" fill="#d8ccf7"/><ellipse cx="450" cy="186" rx="236" ry="96" fill="#b98a5a"/><ellipse cx="450" cy="178" rx="236" ry="96" fill="#d9ab78"/>
      ${win ? need.map((m, j) => `<path class="riv" d="M450 178L${POS[m]}" stroke="${M[m][2]}" stroke-width="7"/><circle r="9" fill="#ffd23f"><animateMotion path="M450 178L${POS[m]}" dur="1.1s" begin="${j * .3}s" repeatCount="indefinite"/></circle>`).join("") : ""}
      ${POS.map(([x, y], m) => on.has(m) ? `<g class="${win ? "" : "pop"}"><circle cx="${x}" cy="${y}" r="38" fill="#fff" stroke="${M[m][2]}" stroke-width="6"/>${T(x, y + 13, 38, M[m][0])}<rect x="${x - 62}" y="${y + 32}" width="124" height="24" rx="12" fill="${M[m][2]}"/><text x="${x}" y="${y + 50}" font-size="16" font-weight="800" fill="#fff" text-anchor="middle">${M[m][1]}</text></g>` : `<circle cx="${x}" cy="${y}" r="30" fill="#fff" stroke="#c9c2dd" stroke-width="4" stroke-dasharray="8 7"/>`).join("")}
      <circle cx="450" cy="178" r="46" fill="#2b2350"/>${T(450, 194, 46, "🧑‍💼", win ? "sway" : "")}<text x="450" y="244" font-size="18" font-weight="800" fill="#2b2350" text-anchor="middle">رئيس الحكومة</text></svg>`;
  };
  const load = () => { on.clear(); clean = true; $("#pg").textContent = `الملفّ ${k + 1} من ${J.length} · ملفّات ناجحة من أوّل مرّة: ${won}`; $("#q").innerHTML = J[k][0] + `<br><small>أختار 3 وزارات معنيّة.</small>`; $("#fb").innerHTML = $("#nx").innerHTML = ""; $("#go").disabled = false; g.querySelectorAll(".pick button").forEach(b => { b.setAttribute("aria-pressed", "false"); b.disabled = false; }); draw(); };
  g.querySelectorAll(".pick button").forEach(b => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); b.setAttribute("aria-pressed", on.has(i)); $("#fb").innerHTML = ""; draw(); });
  $("#go").onclick = () => {
    const need = J[k][1], extra = [...on].filter(m => !need.includes(m)), miss = need.filter(m => !on.has(m)).length;
    if (extra.length || miss) { clean = false; $("#fb").innerHTML = `<span class="ko">❌ ${extra.length ? `وزارة ${M[extra[0]][1]} ليست من الوزارات الثلاث المطلوبة هنا.` : `تنقص ${miss === 1 ? "وزارة" : miss === 2 ? "وزارتان" : "3 وزارات"}. أعيد قراءة الملفّ.`}</span>`; return; }
    won += clean; draw(true); $("#go").disabled = true; g.querySelectorAll(".pick button").forEach(b => b.disabled = true);
    const last = k === J.length - 1;
    $("#fb").innerHTML = `<span class="ok">${last ? `🏆 اكتملت كلّ الملفّات! ${won} من ${J.length} من أوّل مرّة.` : "✅ تنسيق ناجح!"}</span><br>${need.map((m, j) => `${M[m][0]} ${M[m][1]} ${J[k][2][j]}`).join(" · ")}`;
    $("#nx").innerHTML = `<button class="btn mint">${last ? "أعيد من البداية" : "الملفّ التالي"}</button>`; $("#nx button").onclick = () => { if (last) { k = 0; won = 0; } else k++; load(); };
  };
  load();

  // الميزانيّة: مجموع الطلبات أكبر من المتوفّر، ولكلّ وزارة حاجة دنيا
  const D = [["🏫", "التربية", 45, 38, "#3a86ff"], ["🏥", "الصحّة", 40, 34, "#2ec4a6"], ["🌾", "الفلاحة", 30, 22, "#7fae2e"]], b = document.getElementById("g2"), q = s => b.querySelector(s);
  b.innerHTML = `<div class="stage"><div class="say">المتوفّر 100 مليون دينار، والوزارات تطلب 115. أحرّك المبالغ حتّى يصبح المجموع 100 بالضبط، دون أن تنزل وزارة تحت حاجتها الدنيا.</div>${D.map((d, i) => `<div class="ctrl"><b style="min-width:120px">${d[0]} ${d[1]}</b><input type="range" min="10" max="60" value="${d[2]}" data-i="${i}" aria-label="ميزانيّة ${d[1]}"><b class="v" style="min-width:44px"></b><span>الحاجة الدنيا ${d[3]}</span></div>`).join("")}
    <div style="display:flex;background:#f1eff8;border-radius:12px;height:38px;overflow:hidden;margin-top:12px">${D.map(d => `<i class="seg" style="background:${d[4]};transition:width .2s"></i>`).join("")}</div><p class="feedback" id="t"></p><div class="ctrl"><button class="btn mint" id="ok">أعرض الاتّفاق</button></div><p class="feedback" id="r" aria-live="polite"></p></div>`;
  const val = () => [...b.querySelectorAll("input")].map(x => +x.value);
  const up = () => { const v = val(), s = v.reduce((a, c) => a + c); b.querySelectorAll(".v").forEach((e, i) => { e.textContent = v[i]; }); b.querySelectorAll(".seg").forEach((e, i) => { e.style.width = v[i] / Math.max(100, s) * 100 + "%"; }); q("#t").innerHTML = `المجموع: <span class="${s === 100 ? "ok" : "ko"}">${s}</span> من 100`; q("#r").textContent = ""; };
  b.querySelectorAll("input").forEach(x => x.oninput = up);
  q("#ok").onclick = () => { const v = val(), s = v.reduce((a, c) => a + c), low = D.find((d, i) => v[i] < d[3]); q("#r").innerHTML = low ? `<span class="ko">⚠️ وزارة ${low[1]} لا تستطيع العمل بأقلّ من ${low[3]}.</span>` : s > 100 ? `<span class="ko">❌ تجاوزنا المتوفّر بـ ${s - 100}.</span>` : s < 100 ? `<span class="ko">⚠️ بقي ${100 - s} دون توزيع.</span>` : `<span class="ok">🎉 اتّفق الوزراء! التوفيق بين الحاجيات من مهامّ رئيس الحكومة.</span>`; };
  up();
}
