/* الشهيق والزفير + مكوّنات 100 لتر من الهواء + ماء الجير */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s);
  box.innerHTML = `<h2>أتنفّس مع المحاكي</h2><div class="stage"><svg viewBox="0 0 800 420" role="img" aria-label="حركة الرئتين والحجاب الحاجز أثناء التنفّس">
     <path id="ch" fill="#ffeedd" stroke="#e2b48c" stroke-width="5"/><ellipse cx="400" cy="-12" rx="70" ry="46" fill="#ffd9b8" stroke="#e2b48c" stroke-width="4"/><path d="M400 20V120M400 120L345 165M400 120L455 165" stroke="#e79ab0" stroke-width="20" fill="none" stroke-linecap="round"/>
     <g id="lu"><path d="M385 140C310 110 265 210 270 300C300 325 365 310 385 285Z" fill="#f79ab3" stroke="#d9607f" stroke-width="5"/><path d="M415 140C490 110 535 210 530 300C500 325 435 310 415 285Z" fill="#f79ab3" stroke="#d9607f" stroke-width="5"/></g>
     <path id="di" fill="none" stroke="#b5323a" stroke-width="13" stroke-linecap="round"/><g id="air"></g>
     <g font-size="21" font-weight="800" fill="#2b2350"><text x="640" y="60">القصبة الهوائيّة</text><text x="640" y="220">الرئتان</text><text x="640" y="360">الحجاب الحاجز</text></g><path d="M630 55H420M630 215H525M630 355H530" stroke="#2b2350" stroke-width="2"/></svg>
    <div class="ctrl"><button class="btn small blue" id="in">شهيق</button><button class="btn small" id="ou">زفير</button><button class="btn small mint" id="au">▶ تنفّس متواصل</button></div><div class="say" id="s" aria-live="polite"></div></div>
    <h2>داخل الحويصلة الرئويّة</h2><div class="stage"><svg viewBox="0 0 800 330" id="alv" role="img" aria-label="كريات حمراء تمرّ تحت الحويصلة وتتبادل الغازات"></svg><div class="ctrl"><button class="btn small blue" data-g="o">أتتبّع الأكسجين</button><button class="btn small" data-g="c">أتتبّع ثاني أكسيد الكربون</button><button class="btn small mint" data-g="">أرى الاثنين</button></div><div class="say" id="gs" aria-live="polite">تصل الكريات داكنة من اليسار، وتخرج حمراء قانية من اليمين. ماذا حدث؟</div></div>
    <h2>ماذا يوجد في 100 لتر من الهواء؟</h2><div class="stage"><div id="cmp"></div><p class="tip">الأكسجين ينقص والنتروجين لا يتغيّر وثاني أكسيد الكربون يزيد.</p></div>
    <h2>تجربة ماء الجير</h2><div class="stage"><svg viewBox="0 0 800 210" role="img" aria-label="كأس ماء الجير"><path d="M320 40V180Q320 195 335 195H465Q480 195 480 180V40" fill="none" stroke="#5c7790" stroke-width="6"/><path id="wa" d="M324 90H476V180Q476 191 465 191H335Q324 191 324 180Z" fill="#cdeeff" style="transition:fill 1.5s"/><path d="M520 10L420 170" stroke="#ff9f1c" stroke-width="9" stroke-linecap="round"/></svg>
    <div class="ctrl"><button class="btn small blue" id="w1">أمرّر هواء الشهيق</button><button class="btn small" id="w2">أنفخ هواء الزفير</button></div><div class="say" id="ws" aria-live="polite">ماء الجير صافٍ. ماذا سيحدث؟</div></div>`;
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches; let p = 0, to = 0, auto = false, last = 0;
  const draw = () => {
    const w = 150 + p * 34, dy = 325 + p * 38; $("#ch").setAttribute("d", `M${400 - w} 400C${400 - w - 25} 260 ${400 - w + 5} 120 360 90H440C${400 + w - 5} 120 ${400 + w + 25} 260 ${400 + w} 400`);
    $("#lu").setAttribute("transform", `translate(400 140) scale(${1 + p * .17} ${1 + p * .15}) translate(-400 -140)`); $("#di").setAttribute("d", `M${400 - w + 8} 375Q400 ${2 * dy - 385 + p * 12} ${400 + w - 8} 375`);
    const mv = to !== p, q = to > p ? p : 1 - p; $("#air").innerHTML = mv ? [0, .33, .66].map(k => { const f = (q * 2 + k) % 1, y = to > p ? 5 + f * 110 : 115 - f * 110; return `<circle cx="400" cy="${y}" r="7" fill="${to > p ? "#3a86ff" : "#5c677d"}"/>`; }).join("") : "";
  };
  const say = () => $("#s").innerHTML = to ? "<b>الشهيق:</b> ينقبض الحجاب الحاجز وينخفض، يتّسع الصدر، ويدخل الهواء الغنيّ بالأكسجين إلى الرئتين." : "<b>الزفير:</b> يرتخي الحجاب الحاجز ويرتفع، يضيق الصدر، ويخرج الهواء الغنيّ بثاني أكسيد الكربون وبخار الماء.";
  const loop = t => { const dt = Math.min(50, t - last); last = t; if (!still) { ph = (ph + dt * .07) % 900; alv(); } if (p !== to) { p = to > p ? Math.min(1, p + dt / 2200) : Math.max(0, p - dt / 2200); draw(); if (p === to && auto) { to = 1 - to; say(); } } requestAnimationFrame(loop); };
  const set = v => { auto = false; $("#au").textContent = "▶ تنفّس متواصل"; to = v; say(); };
  $("#in").onclick = () => set(1); $("#ou").onclick = () => set(0);
  $("#au").onclick = () => { auto = !auto; $("#au").textContent = auto ? "⏸ توقّف" : "▶ تنفّس متواصل"; if (auto && p === to) { to = p ? 0 : 1; say(); } };
  const G = [["النتروجين", 79, 79, "#b9b4d6"], ["الأكسجين", 21, 16, "#3a86ff"], ["ثاني أكسيد الكربون", .03, 4, "#5c677d"]];
  $("#cmp").innerHTML = ["هواء الشهيق", "هواء الزفير"].map((t, k) => `<p style="margin:10px 0 4px"><b>${t}</b></p><div style="display:flex;height:54px;border-radius:14px;overflow:hidden;border:3px solid #2b2350">${G.map(g => `<span title="${g[0]}" style="flex:${g[k + 1]} 0 0;background:${g[3]}"></span>`).join("")}</div>`).join("") + `<table class="tbl" style="margin-top:14px"><tr><th>الغاز</th><th>الشهيق</th><th>الزفير</th></tr>${G.map(g => `<tr><td><i style="display:inline-block;width:16px;height:16px;border-radius:5px;background:${g[3]}"></i> ${g[0]}</td><td>${String(g[1]).replace(".", ",")} ل</td><td>${g[2]} ل</td></tr>`).join("")}</table>`;
  $("#w1").onclick = () => { $("#wa").setAttribute("fill", "#cdeeff"); $("#ws").textContent = "بقي ماء الجير صافيًا: كمّية ثاني أكسيد الكربون في هواء الشهيق ضئيلة جدًّا."; };
  $("#w2").onclick = () => { $("#wa").setAttribute("fill", "#f3f1e6"); $("#ws").textContent = "تعكّر ماء الجير: هواء الزفير غنيّ بثاني أكسيد الكربون."; };
  // échanges gazeux : x de la cellule de 0 à 800, échange au milieu
  let ph = 0, gz = "";
  const alv = () => {
    let o = `<rect width="800" height="330" fill="#fff5f7"/><path d="M340 0V40Q230 60 240 140T400 215T560 140T460 40V0" fill="#ffe3ec" stroke="#ef8aa8" stroke-width="7"/><path d="M0 268H800" stroke="#f3b9c0" stroke-width="74"/><path d="M0 231H800M0 305H800" stroke="#d9606f" stroke-width="5"/><text x="400" y="80" font-size="24" font-weight="800" fill="#9c3355" text-anchor="middle">هواء الحويصلة</text>`;
    for (let i = 0; i < 6; i++) { const x = (i * 150 + ph) % 900 - 50, k = Math.max(0, Math.min(1, (x - 280) / 240)), mix = (a, b) => Math.round(a + (b - a) * k); o += `<ellipse cx="${x}" cy="268" rx="34" ry="23" fill="rgb(${mix(122, 240)},${mix(31, 50)},${mix(74, 62)})"/><ellipse cx="${x}" cy="268" rx="15" ry="8" fill="#000" opacity=".15"/>`;
      if (x > 260 && x < 540) { if (gz !== "c") [0, .3].forEach(z => { const q = Math.max(0, Math.min(1, k * 1.6 - z)); o += `<circle cx="${x + z * 50 - 6}" cy="${130 + q * 130}" r="9" fill="#3a86ff" stroke="#fff" stroke-width="2"/>`; }); if (gz !== "o") [0, .3].forEach(z => { const q = Math.max(0, Math.min(1, k * 1.6 - z)); o += `<circle cx="${x - z * 50 + 8}" cy="${262 - q * 130}" r="9" fill="#5c677d" stroke="#fff" stroke-width="2"/>`; }); } }
    $("#alv").innerHTML = o;
  };
  box.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { gz = b.dataset.g; $("#gs").textContent = gz === "o" ? "🔵 يمرّ الأكسجين من هواء الحويصلة إلى الدم، فتصبح الكريات حمراء قانية." : gz === "c" ? "⚫ يمرّ ثاني أكسيد الكربون من الدم إلى الحويصلة، ثمّ نطرحه بالزفير." : "🎉 هذا هو التبادل الغازي: الأكسجين يدخل الدم وثاني أكسيد الكربون يخرج منه."; }); alv();
  draw(); $("#s").textContent = "أضغط على «شهيق» وألاحظ الصدر والحجاب الحاجز."; requestAnimationFrame(t => { last = t; loop(t); });
}
