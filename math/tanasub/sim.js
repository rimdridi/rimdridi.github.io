/* 1) ميزان السوق : الكتلة والثمن والجدول والمستقيم معًا. 2) الجداءان المتقابلان : الرابع التناسبي في مواضعه الأربعة. 3) محقّق التناسب : 6 جداول */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), I = "#2b2350", f = v => String(Math.round(v * 100) / 100).replace(".", ",");
  const G = [["🍊", "برتقال", 3], ["🍎", "تفّاح", 4.5], ["🍌", "موز", 6], ["🍅", "طماطم", 1.5], ["🍇", "عنب", 5], ["🥔", "بطاطا", 2]];
  box.innerHTML = `<h2>ميزان السوق</h2><div class="stage"><div class="pick" id="g">${G.map((x, i) => `<button type="button" data-g="${i}">${x[0]} ${x[1]}</button>`).join("")}</div><svg viewBox="0 0 800 260" id="sc" role="img" aria-label="ميزان عليه الغلال وشاشة تبيّن الثمن"></svg><div class="ctrl"><label>الكتلة: <input type="range" id="m" min="0" max="6" step="1" value="2"> <b id="mv"></b></label></div><div id="gr"></div><div class="say" id="s" aria-live="polite"></div></div>
    <h2>الرابع التناسبي خطوة خطوة</h2><div class="stage"><div class="pick" id="p4">${["الأوّل (طرف)", "الثاني (وسط)", "الثالث (وسط)", "الرابع (طرف)"].map((x, i) => `<button type="button" data-p="${i}">${x}</button>`).join("")}</div><svg viewBox="0 0 800 330" id="cx" role="img" aria-label="جدول تناسب بعمودين وقطرين متقاطعين"></svg><div class="ctrl"><button class="btn small mint" id="nx4">▶ الخطوة التالية</button><button class="btn small" id="rn4">🎲 جدول جديد</button></div><div class="say" id="s4" aria-live="polite"></div></div>
    <h2>محقّق التناسب</h2><div class="stage"><svg viewBox="0 0 800 200" id="tb" role="img" aria-label="جدول من سطرين"></svg><p class="feedback" id="q"></p><div class="ctrl"><button class="btn small mint" data-c="1">⚖️ تناسب</button><button class="btn small" data-c="0">🚫 ليس تناسبًا</button></div><div class="say" id="z" aria-live="polite"></div></div>`;
  let g = 0;
  const draw = () => {
    const m = +$("#m").value, [e, n, k] = G[g]; $("#mv").textContent = m + " كغ"; box.querySelectorAll("[data-g]").forEach((b, i) => b.setAttribute("aria-pressed", i === g));
    $("#sc").innerHTML = `<rect width="800" height="260" fill="#fff3df"/><path d="M0 60${Array.from({length: 10}, (_, i) => `q40 34 80 0`).join("")}V0H0Z" fill="#ff8a8a"/><rect y="226" width="800" height="34" fill="#c98a55"/><path d="M180 196H470L500 226H150Z" fill="#8b95b5" stroke="${I}" stroke-width="4"/><rect x="150" y="${168 + m * 2}" width="350" height="16" rx="8" fill="#dfe5f2" stroke="${I}" stroke-width="4" style="transition:y .3s"/><path d="M325 ${184 + m * 2}V198" stroke="${I}" stroke-width="10"/>${Array.from({length: m * 2}, (_, i) => { const r = i < 7 ? 0 : 1, c = r ? i - 7 : i; return `<text class="dropin" x="${188 + c * 46 + r * 23}" y="${162 + m * 2 - r * 40}" font-size="42" text-anchor="middle">${e}</text>`; }).join("")}
      <g><rect x="560" y="84" width="200" height="142" rx="18" fill="${I}"/><rect x="576" y="100" width="168" height="48" rx="8" fill="#c9f7d8"/><text x="660" y="134" font-size="28" font-weight="800" fill="#14735f" text-anchor="middle">${m} كغ</text><rect x="576" y="160" width="168" height="54" rx="8" fill="#ffe08a"/><text x="660" y="198" font-size="32" font-weight="800" fill="#8a3b00" text-anchor="middle">${f(m * k)} د</text></g>`;
    $("#gr").innerHTML = TANASUB.graph(k, 6, m, "الكتلة (كغ)", "الثمن (د)", 460) + (m ? TANASUB.table("الكتلة (كغ)", Array.from({length: m}, (_, i) => i + 1), "الثمن (د)", Array.from({length: m}, (_, i) => f((i + 1) * k)), f(k)) : "");
    $("#s").textContent = m ? `الثمن: ${m} × ${f(k)} = ${f(m * k)} د. معامل التناسب ${f(k)} لا يتغيّر مهما كانت الكتلة.` : "لا شيء على الميزان: 0 كغ ثمنها 0 د. لذلك يمرّ المستقيم من الصفر.";
  };
  $("#m").oninput = draw; box.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { g = +b.dataset.g; draw(); });

  const R = a => a[Math.floor(Math.random() * a.length)];
  // الرابع التناسبي : p موضع المجهول في [a, b, c, d]، والقطر الكامل هو القطر الذي لا مجهول فيه
  const EX = [["العلب", 3, 8, 4], ["الأقلام", 4, 10, 2.5], ["القماش (م)", 2, 6, 7], ["الكتلة (كغ)", 5, 9, 3], ["التذاكر", 6, 8, 1.5], ["الدفاتر", 4, 7, 5]], XY = [[500, 82], [500, 232], [250, 82], [250, 232]], RED = "#d43c3c", BLU = "#2b6fd6";
  let p4 = 3, st = 0, ex = 0;
  const step4 = () => {
    const [h, a, c, k] = EX[ex], v = [a, a * k, c, c * k], ext = p4 === 0 || p4 === 3, [x, y] = ext ? [1, 2] : [0, 3], o = 3 - p4, P = v[x] * v[y], full = ext ? "الوسطين" : "الطرفين", other = ext ? "الطرفين" : "الوسطين";
    const line = (i, j, col, on) => `<path d="M${XY[i]}L${XY[j]}" stroke="${col}" stroke-width="${on ? 10 : 5}" opacity="${on ? 1 : .3}"${on ? ' pathLength="100" stroke-dasharray="100" class="cx4"' : ""}/>`;
    $("#cx").innerHTML = `<style>.cx4{animation:cx4 .8s both}@keyframes cx4{from{stroke-dashoffset:100}}@media(prefers-reduced-motion:reduce){.cx4{animation:none}}</style><rect width="800" height="330" fill="#eef4ff"/>${[[h, 82], ["الثمن (د)", 232]].map(([t, q]) => `<rect x="590" y="${q - 34}" width="180" height="68" rx="14" fill="#d9ccff" stroke="${I}" stroke-width="3"/><text x="680" y="${q + 9}" font-size="26" font-weight="800" text-anchor="middle" fill="${I}">${t}</text>`).join("")}${line(0, 3, RED, ext ? st >= 2 : st >= 1)}${line(1, 2, BLU, ext ? st >= 1 : st >= 2)}${v.map((n, i) => { const un = i === p4 && st < 3, [q, r] = XY[i]; return `<g><circle cx="${q}" cy="${r}" r="42" fill="${i === p4 ? st < 3 ? "#ffe08a" : "#c9f7d8" : "#fff"}" stroke="${i === 0 || i === 3 ? RED : BLU}" stroke-width="6"/><text x="${q}" y="${r + 11}" font-size="32" font-weight="800" text-anchor="middle" fill="${I}"${i === p4 && st === 3 ? ' class="pop"' : ""}>${un ? "؟" : f(n)}</text></g>`; }).join("")}<text x="110" y="82" font-size="22" font-weight="800" text-anchor="middle" fill="${BLU}">الوسطان</text><text x="110" y="240" font-size="22" font-weight="800" text-anchor="middle" fill="${RED}">الطرفان</text>`;
    box.querySelectorAll("[data-p]").forEach((b, i) => b.setAttribute("aria-pressed", i === p4)); $("#nx4").disabled = st === 3;
    $("#s4").innerHTML = UI.eq(["أبحث عن العدد المجهول «؟». أيّ قطر فيه عددان معلومان؟", `أحسب جداء ${full} لأنّهما معلومان: ${f(v[x])} × ${f(v[y])} = ${f(P)}.`, `جداء ${other} يساوي أيضًا ${f(P)}، إذن ${f(v[o])} × ؟ = ${f(P)}.`, `أقسم على العدد الثالث: ${f(P)} ÷ ${f(v[o])} = ${f(v[p4])}. وجدت الرابع التناسبي 🎉`][st]);
  };
  box.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { p4 = +b.dataset.p; st = 0; step4(); });
  $("#nx4").onclick = () => { st = Math.min(3, st + 1); step4(); }; $("#rn4").onclick = () => { ex = (ex + 1) % EX.length; st = 0; step4(); }; step4();

  // محقّق التناسب
  let i = 0, good = 0, miss, wait = false, T, K = [];
  const tbl = on => { $("#tb").innerHTML = `<rect width="800" height="200" fill="#eef4ff"/>${T.a.map((v, j) => `<g${on ? ' class="pop"' : ""}><rect x="${495 - j * 170}" y="24" width="150" height="54" rx="10" fill="#d9ccff" stroke="${I}" stroke-width="3"/><text x="${570 - j * 170}" y="61" font-size="30" font-weight="800" text-anchor="middle" fill="${I}">${v}</text><rect x="${495 - j * 170}" y="${on ? 122 : 84}" width="150" height="54" rx="10" fill="#fff" stroke="${I}" stroke-width="3"/><text x="${570 - j * 170}" y="${on ? 159 : 121}" font-size="30" font-weight="800" text-anchor="middle" fill="${I}">${T.b[j]}</text>${on ? `<text x="${570 - j * 170}" y="110" font-size="25" font-weight="800" text-anchor="middle" fill="${T.b[j] / v === T.k ? "#14735f" : "#c8322d"}">× ${f(T.b[j] / v)}</text>` : ""}</g>`).join("")}`; };
  const next = () => {
    if (!i) { good = 0; K = [1, 1, 1, 0, 0, 0].sort(() => Math.random() - .5); } miss = false; wait = false; const k = R([2, 3, 4, 5, 6, 8]), a = R([[1, 2, 5], [2, 4, 6], [2, 3, 10], [1, 3, 4], [2, 5, 10]]), b = a.map(v => v * k);
    // خطأ في عمود واحد، والخارج يبقى عددًا عشريًّا بسيطًا
    if (!K[i]) b[2] += R([1, -1]) * (a[2] === 6 ? 3 : a[2] === 4 ? 2 : a[2] === 10 ? 5 : 2); T = {a, b, k}; tbl(false); $("#q").textContent = `الجدول ${i + 1} من 6: هل السطران متناسبان؟`;
  };
  box.querySelectorAll("[data-c]").forEach(b => b.onclick = () => {
    if (wait) return; if (+b.dataset.c !== K[i]) { miss = true; return $("#z").textContent = "❌ أقسم كلّ عدد في السطر الثاني على ما فوقه، ثمّ أقارن."; }
    if (!miss) good++; wait = true; tbl(true); const end = i === 5; $("#z").textContent = `${end ? "🏆" : "✅"} ${K[i] ? `تناسب: المعامل دائمًا ${T.k}.` : "ليس تناسبًا: المعامل يتغيّر من عمود إلى آخر."} العمودان الأوّل والثالث: ${T.a[0]} × ${T.b[2]} = ${T.a[0] * T.b[2]} و${T.b[0]} × ${T.a[2]} = ${T.b[0] * T.a[2]}.${end ? ` النتيجة: ${good} من 6 من المحاولة الأولى.` : ""}`;
    setTimeout(() => { i = (i + 1) % 6; next(); }, end ? 6500 : 5000);
  });
  draw(); next(); $("#z").textContent = "أقسم كلّ عدد في السطر الثاني على العدد الذي فوقه.";
}
