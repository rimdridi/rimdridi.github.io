/* 1) صومعة الحبوب: كم ننتج وكم نورّد؟ 2) خريطة المنتجات. 3) قارب الصيد المسؤول. */
{
  const {stage, place} = JX, Y = {1999: [1812, "🌦️", "سنة متوسّطة"], 2002: [513, "☀️", "سنة جفاف"], 2003: [2904, "🌧️", "سنة ممطرة"], 2025: [2000, "🌦️", "سنة طيّبة"]};
  const el = stage("صومعة الحبوب", `<div class="pick">${Object.keys(Y).map(y => `<button type="button" data-y="${y}">${y}</button>`).join("")}</div>
    <svg viewBox="0 0 800 380" role="img" aria-label="صومعة تمتلئ بأكياس الإنتاج التونسي ثمّ بأكياس الحبوب المورّدة"><rect width="800" height="380" fill="#e6f5ff"/><rect y="320" width="800" height="60" fill="#f0d27a"/><g data-sky></g><g class="riv0">${Array.from({length: 9}, (_, i) => `<text class="sway" style="animation-delay:-${i * .4}s" x="${26 + i * 27}" y="332" font-size="40" text-anchor="middle">🌾</text>`).join("")}</g>
      <path d="M470 70L590 20L710 70V330H470Z" fill="#fff" stroke="#2b2350" stroke-width="6" stroke-linejoin="round"/><g data-s></g><path d="M470 82H710" stroke="#d64545" stroke-width="4" stroke-dasharray="10 7"/><text x="462" y="88" font-size="18" font-weight="800" fill="#d64545" text-anchor="end">حاجة البلاد: 30 كيسًا</text><g data-t></g></svg>
    <div data-b></div><div class="say" aria-live="polite">أختار سنة، ثمّ ألاحظ الصومعة. الكيس الواحد يمثّل 100 ألف طنّ.</div>`);
  const q = s => el.querySelector(s); let tm;
  el.querySelectorAll("[data-y]").forEach(b => b.onclick = () => {
    clearInterval(tm); const y = b.dataset.y, [v, ic, tx] = Y[y], own = Math.round(v / 100), need = 30; let n = 0;
    el.querySelectorAll("[data-y]").forEach(x => x.setAttribute("aria-pressed", x === b)); q("[data-s]").innerHTML = ""; q("[data-b]").innerHTML = "";
    q("[data-sky]").innerHTML = `<text class="pop" x="120" y="110" font-size="90" text-anchor="middle">${ic}</text><text x="120" y="160" font-size="24" font-weight="800" text-anchor="middle" fill="#2b2350">${tx}</text>`;
    q("[data-t]").innerHTML = `<text x="350" y="350" font-size="70" text-anchor="middle">🚜<animateTransform attributeName="transform" type="translate" values="-60 0;50 0;-60 0" dur="2s" repeatCount="indefinite"/></text>`;
    q(".say").textContent = "نجمع المحصول التونسي...";
    tm = setInterval(() => {
      if (n === own) q("[data-t]").innerHTML = own < need ? `<text x="350" y="350" font-size="76" text-anchor="middle">🚢<animateTransform attributeName="transform" type="translate" values="-90 0;40 0;-90 0" dur="2.4s" repeatCount="indefinite"/></text>` : "";
      if (n >= need) { clearInterval(tm); JX.bars(q("[data-b]"), [["🌾 إنتاج تونس", v, "#e0a800", TN.fmt(v) + " ألف طنّ"], ["🚢 توريد", Math.max(0, 3000 - v), "#3a86ff", TN.fmt(Math.max(0, 3000 - v)) + " ألف طنّ"]], 3000); q(".say").textContent = `سنة ${y}: أنتجت تونس حوالي ${own} كيسًا. لو احتاجت 30 كيسًا مثل اليوم لاستوردت ${need - own}. ${v < 1000 ? "الجفاف يجعل التوريد ضروريًّا جدًّا!" : v > 2500 ? "المطر الكافي يقرّبنا من الاكتفاء." : "نحتاج إلى مردود أعلى."}`; return; }
      const c = n % 6, r = n / 6 | 0; q("[data-s]").insertAdjacentHTML("beforeend", `<g class="dropin"><rect x="${480 + c * 37}" y="${280 - r * 46}" width="33" height="42" rx="9" fill="${n < own ? "#f3c53c" : "#8fc1ff"}" stroke="#2b2350" stroke-width="2.5"/><text x="${496.5 + c * 37}" y="${308 - r * 46}" font-size="18" text-anchor="middle">${n < own ? "🌾" : "🚢"}</text></g>`); n++;
    }, 130);
  });
  q('[data-y="2025"]').click();
  place("من أين جاء هذا المنتوج؟", [
    ["خبز من قمح السهول الممطرة", ["beja", "jendouba", "bizerte", "kef", "siliana"], "الحبوب تتركّز في الشمال.", "🌾"],
    ["برتقال معطّر من الوطن القبلي", ["nabeul"], "نابل أوّل منطقة للقوارص.", "🍊"],
    ["دقلة نور من الواحات", ["tozeur", "kebili"], "توزر وقبلّي أهمّ مناطق دقلة نور.", "🌴"],
    ["زيت من غابة زيتون واسعة أمام جزر قرقنة", ["sfax"], "صفاقس من أشهر جهات الزيتون.", "🫒"],
    ["أسماك من أوّل ولاية في الإنتاج سنة 2022 (الساحل)", ["monastir"], "المنستير: 22,6% من الإنتاج سنة 2022، بفضل تربية الأسماك خاصّة.", "🐟"],
    ["طماطم وفلفل مرويّ من قلب الوسط الغربي", ["sidibouzid", "kairouan"], "الخضر المرويّة في سيدي بوزيد والقيروان.", "🍅"]]);
  const S = stage("القارب المسؤول", `<svg viewBox="0 0 800 330" role="img" aria-label="بحر فيه أسماك تتكاثر أو تنقص حسب طريقة الصيد"><rect width="800" height="330" fill="#cfeaff"/><rect y="90" width="800" height="240" fill="#3f8fd2"/><g><text x="400" y="104" font-size="74" text-anchor="middle">🚤<animateTransform attributeName="transform" type="translate" values="-220 0;220 0;-220 0" dur="12s" repeatCount="indefinite"/></text></g><g data-f></g></svg><div class="nums"><div>السنة<b data-y>1</b></div><div>أسماك البحر<b data-n>40</b></div><div>مجموع ما صدته<b data-c>0</b></div></div><div class="ctrl"><button type="button" class="btn small mint" data-k="8">🎣 صيد معتدل (8)</button><button type="button" class="btn small" data-k="22">🕸️ صيد مفرط (22)</button><button type="button" class="btn small blue" data-k="0">🛑 راحة بيولوجيّة</button></div><div class="say" aria-live="polite">أمامي 8 سنوات. كلّ سنة تتكاثر الأسماك الباقية. كيف أصيد كثيرًا دون أن أفرغ البحر؟</div>`);
  const s = x => S.querySelector(x); let yr = 1, fish = 40, got = 0;
  const sea = () => { s("[data-f]").innerHTML = Array.from({length: Math.min(fish, 60)}, (_, i) => `<g transform="translate(${(i * 131) % 740 + 30} ${130 + (i * 53) % 180})"><text font-size="${22 + i % 3 * 6}" text-anchor="middle">${["🐟", "🐠", "🐟"][i % 3]}<animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 26 : -26} ${i % 5 * 2};0 0" dur="${3 + i % 4}s" repeatCount="indefinite"/></text></g>`).join(""); s("[data-y]").textContent = Math.min(yr, 8); s("[data-n]").textContent = fish; s("[data-c]").textContent = got; };
  S.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
    if (yr > 8 || !fish) { yr = 1; fish = 40; got = 0; sea(); s(".say").textContent = "محاولة جديدة: 8 سنوات من الصيد."; return; }
    const c = Math.min(fish, +b.dataset.k); got += c; fish -= c; fish = Math.min(60, Math.round(fish * 1.3)); yr++; sea();
    s(".say").textContent = !fish || fish < 4 ? (fish = 0, sea(), `❌ أفرغت البحر! مجموع الصيد ${got} فقط. أضغط على زرّ لأعيد المحاولة.`) : yr > 8 ? (fish >= 30 ? `🎉 أحسنت! صدت ${got} سمكة وبقي البحر غنيًّا (${fish}).` : `انتهت السنوات: صدت ${got} سمكة، لكن لم يبق إلّا ${fish}. هل يكفي ذلك للأجيال القادمة؟`) : +b.dataset.k > 10 ? "صيد كبير، لكنّ عدد الأسماك تراجع." : c ? "صيد معتدل، والأسماك تعوّض ما أخذناه." : "ارتاح البحر وتكاثرت الأسماك.";
  });
  sea();
}
