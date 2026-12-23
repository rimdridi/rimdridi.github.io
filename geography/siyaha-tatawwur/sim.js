/* 1) آلة الزمن: السيّاح والنزل من 1962 إلى 2025. 2) وزير السياحة: ستّة قرارات وثلاثة مؤشّرات (لعبة مبسّطة). */
{
  const {stage} = JX;
  const Y = [["1962", 1, 1, "74 نزلًا فقط وحوالي 53 ألف سائح. الشاطئ هادئ.", "53 ألفًا"], ["2003", 10, 5, "790 نزلًا وأكثر من 5 ملايين سائح.", "5,1 مليون"], ["2019", 18, 6, "رقم قياسي قبل الوباء: 9,4 مليون.", "9,4 مليون"], ["2020", 4, 6, "وباء كورونا: النزل موجودة، لكنّ الطائرات متوقّفة.", "2 مليون"], ["2025", 22, 6, "عودة قويّة: أكثر من 11 مليون زائر، أكثرهم من الجزائر وليبيا.", "11,3 مليون"]];
  const el = stage("آلة الزمن", `<div class="pick">${Y.map((y, i) => `<button type="button" data-i="${i}">${y[0]}</button>`).join("")}</div><svg viewBox="0 0 800 380" role="img" aria-label="ساحل تكثر فيه النزل والسيّاح مع مرور السنوات"><rect width="800" height="380" fill="#cfeeff"/><circle cx="90" cy="70" r="38" fill="#ffd23f"/><g data-p></g><rect y="190" width="800" height="70" fill="#8ccf87"/><g data-h></g><rect y="250" width="800" height="70" fill="#ffe0a0"/><rect y="316" width="800" height="64" fill="#2f9fd8"/><path d="M-60 322q15 -14 30 0t30 0${"t30 0".repeat(30)}" fill="none" stroke="#fff" stroke-width="5"><animateTransform attributeName="transform" type="translate" values="0 0;60 0" dur="2.6s" repeatCount="indefinite"/></path><g data-t></g></svg><div class="nums"><div>السنة<b data-y></b></div><div>عدد السيّاح<b data-n></b></div></div><div class="say" aria-live="polite"></div>`);
  const q = s => el.querySelector(s), WHO = ["👨‍👩‍👧", "🧕", "⛱️", "👩‍🦰", "📸", "👵", "🧒"];
  const show = i => {
    const y = Y[i], still = y[0] === "2020"; el.querySelectorAll("[data-i]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === i));
    q("[data-p]").innerHTML = still ? '<text class="pop" x="400" y="110" font-size="70" text-anchor="middle">😷</text>' : Array.from({length: Math.min(4, 1 + i)}, (_, k) => `<g transform="translate(0 ${60 + k * 36})"><text font-size="${50 - k * 5}">✈️<animateTransform attributeName="transform" type="translate" values="-90 0;840 -20" dur="${7 + k * 2}s" begin="-${k * 2.3}s" repeatCount="indefinite"/></text></g>`).join("");
    q("[data-h]").innerHTML = Array.from({length: y[2]}, (_, k) => { const x = 40 + k * 125, h = 70 + k % 3 * 26; return `<g class="rise" style="animation-delay:${k * .12}s"><rect x="${x}" y="${252 - h}" width="96" height="${h}" rx="7" fill="${["#fff", "#ffe5d4", "#e3f4ff"][k % 3]}" stroke="#2b2350" stroke-width="4"/>${Array.from({length: (h / 26 | 0) * 3}, (_, w) => `<rect x="${x + 11 + w % 3 * 27}" y="${262 - h + (w / 3 | 0) * 25}" width="18" height="14" rx="3" fill="${still ? "#b9c2d6" : "#ffd23f"}"/>`).join("")}</g>`; }).join("");
    q("[data-t]").innerHTML = Array.from({length: y[1]}, (_, k) => `<g transform="translate(${46 + k % 11 * 70 + (k / 11 | 0) * 30} ${284 + (k / 11 | 0) * 28})"><g class="dropin" style="animation-delay:${k * .04}s"><text font-size="36" text-anchor="middle">${WHO[k % 7]}</text></g></g>`).join("");
    q("[data-y]").textContent = y[0]; q("[data-n]").textContent = y[4]; q(".say").textContent = y[3];
  };
  el.querySelectorAll("[data-i]").forEach(b => b.onclick = () => show(+b.dataset.i)); show(0);
  // [العنوان, الأيقونة, [[الاقتراح, اقتصاد, شغل, بيئة, تفسير] × 3]]
  const D = [
    ["مستثمر يريد بناء نزل كبير. أين؟", "🏨", [["فوق كثبان الشاطئ", 12, 10, -22, "شغل كثير، لكنّ الشاطئ يفقد رماله."], ["بعيدًا قليلًا عن الشاطئ", 10, 10, -3, "حلّ متوازن يحمي الكثبان."], ["لا نبني شيئًا", -8, -8, 4, "الطبيعة محميّة، لكن لا شغل جديد."]]],
    ["النزل تستهلك ماءً كثيرًا.", "💧", [["نعيد استعمال الماء المعالج", 3, 4, 14, "نسقي الحدائق بماء معالج."], ["نترك الأمر كما هو", 2, 0, -16, "الماء قليل في بلادنا."], ["نغلق المسابح كلّها", -12, -8, 8, "نقتصد في الماء، لكنّ السيّاح يغضبون."]]],
    ["الشتاء هادئ والعمّال بلا شغل.", "🍂", [["ننتظر الصيف", -8, -10, 2, "يبقى العمّال بلا دخل."], ["مهرجان في الصحراء", 10, 10, -2, "تنشط دوز وتوزر في الشتاء."], ["رحلات إلى الآثار والغابات", 9, 9, 2, "تستفيد الجهات الداخليّة."]]],
    ["الشاطئ مليء بالقوارير.", "🗑️", [["نضع حاويات للفرز ونوظّف أعوانًا", 3, 7, 14, "شاطئ نظيف وشغل جديد."], ["نحرق الفضلات على الشاطئ", 0, 0, -18, "الدخان يلوّث الهواء."], ["حملة نظافة مع التلاميذ", 2, 2, 11, "كلّنا مسؤولون."]]],
    ["قرية في الشمال الغربي تريد سيّاحًا.", "🌲", [["إقامات ريفيّة صغيرة", 8, 9, 5, "العائلات تستقبل الزوّار وتبيع منتجاتها."], ["طريق وسط الغابة بقطع الأشجار", 7, 5, -18, "نفقد ما جاء السائح ليراه!"], ["لا نساعدها", -4, -6, 0, "تبقى الجهة محرومة."]]],
    ["جاءت أزمة وتراجع عدد السيّاح.", "😷", [["نطرد العمّال", 2, -20, 0, "عائلات كثيرة تتضرّر."], ["نشجّع السياحة الداخليّة", 9, 9, 0, "التونسيّون يكتشفون بلادهم."], ["نساعد العمّال ونكوّنهم", -2, 12, 2, "نستعدّ لعودة السيّاح."]]]];
  const W = stage("أنا وزير السياحة", `<div data-g></div><p class="feedback" data-n style="margin:8px 0 0"></p><p data-q style="font-size:22px;font-weight:800;text-align:center;margin:6px 0"></p><div class="pick" data-c></div><div class="say" aria-live="polite">أمامي ستّة قرارات. أحافظ على المؤشّرات الثلاثة فوق 60.</div><div class="ctrl"><button type="button" class="btn mint" data-x hidden></button></div>`);
  const w = s => W.querySelector(s); let k = 0, V = [50, 50, 60];
  const G = [["💶 الاقتصاد", "#ffb703"], ["👩‍🍳 الشغل", "#3a86ff"], ["🌱 البيئة", "#2ec4a6"]], gauges = () => JX.bars(w("[data-g]"), G.map((g, i) => [g[0], V[i], V[i] < 40 ? "#e34f4f" : g[1], String(V[i])]), 100);
  const ask = () => {
    const d = D[k]; w("[data-x]").hidden = true; w("[data-n]").textContent = `القرار ${k + 1} من 6`; w("[data-q]").innerHTML = `<span class="pop" style="font-size:54px;display:block;line-height:1.2">${d[1]}</span>${d[0]}`;
    w("[data-c]").innerHTML = d[2].map(o => `<button type="button">${o[0]}</button>`).join("");
    [...w("[data-c]").children].forEach((b, i) => b.onclick = () => {
      const o = d[2][i]; V = V.map((v, j) => Math.max(0, Math.min(100, v + o[j + 1]))); gauges(); [...w("[data-c]").children].forEach(x => { x.disabled = true; x.setAttribute("aria-pressed", x === b); });
      const last = k === 5, min = Math.min(...V); w(".say").textContent = o[4] + (last ? min >= 60 ? " 🏆 سياحة مستدامة: الاقتصاد والشغل والبيئة بخير!" : ` انتهت المهمّة: مؤشّر ${G[V.indexOf(min)][0]} ضعيف. أحاول قرارات أخرى.` : "");
      w("[data-x]").hidden = false; w("[data-x]").textContent = last ? "🔄 أعيد المهمّة" : "القرار التالي ⬅️";
    });
  };
  w("[data-x]").onclick = () => { if (++k === 6) { k = 0; V = [50, 50, 60]; gauges(); w(".say").textContent = "مهمّة جديدة: أحافظ على المؤشّرات الثلاثة فوق 60."; } ask(); };
  gauges(); ask();
}
