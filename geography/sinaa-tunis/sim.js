/* 1) خطّ الإنتاج: المادّة الأوّليّة المناسبة لكلّ معمل. 2) سباق الولايات الصناعيّة. 3) خريطة الحرف. */
{
  const {stage, two, place} = JX;
  const W = [["🥫", "معجون الطماطم", "🍅", "طماطم", "نابل", ["🍅 طماطم", "⛏️ فسفاط", "🧵 قماش"]], ["🧪", "الأسمدة", "⛏️", "فسفاط", "قابس", ["🐟 سردين", "⛏️ فسفاط", "🌾 قمح"]], ["👕", "الملابس", "🧵", "قماش", "المنستير", ["🛢️ نفط", "🍅 طماطم", "🧵 قماش"]], ["⛽", "البنزين", "🛢️", "نفط", "بنزرت", ["🛢️ نفط", "🌿 حلفاء", "🫒 زيتون"]], ["📄", "الورق", "🌿", "حلفاء", "القصرين", ["🧵 قماش", "🌿 حلفاء", "⛏️ فسفاط"]], ["🫙", "زيت الزيتون", "🫒", "زيتون", "صفاقس", ["🌾 قمح", "🛢️ نفط", "🫒 زيتون"]]];
  const el = stage("خطّ الإنتاج", `<p data-q style="font-size:22px;font-weight:800;text-align:center;margin:4px 0"></p><svg viewBox="0 0 800 330" role="img" aria-label="معمل تدخله مادّة أوّليّة ويخرج منه منتوج"><rect width="800" height="330" fill="#dff1ff"/><rect y="280" width="800" height="50" fill="#b9d99a"/><g data-s></g><path d="M290 250V120L350 80V120L410 80V120L470 80V120H510V250Z" fill="#ef8354" stroke="#2b2350" stroke-width="6" stroke-linejoin="round"/><rect x="480" y="40" width="30" height="80" fill="#8d99ae" stroke="#2b2350" stroke-width="5"/>${[320, 385, 450].map(x => `<rect x="${x}" y="150" width="34" height="34" rx="5" fill="#fff6c9" stroke="#2b2350" stroke-width="4"/>`).join("")}<text x="400" y="232" font-size="24" font-weight="800" fill="#fff" text-anchor="middle" data-t></text><rect x="0" y="250" width="800" height="26" fill="#4a4e69"/><path d="M0 263H800" stroke="#fff" stroke-width="4" stroke-dasharray="22 22" data-belt/>${Array.from({length: 11}, (_, i) => `<circle cx="${i * 80}" cy="282" r="12" fill="#9a9fb8" stroke="#2b2350" stroke-width="3"/>`).join("")}<g data-i></g></svg><div class="pick" data-c></div><div class="say" aria-live="polite">أختار المادّة الأوّليّة المناسبة للمعمل.</div>`);
  const q = s => el.querySelector(s); let k = 0, good = 0, miss = 0, wait = 0;
  const ask = () => {
    const w = W[k]; q("[data-q]").textContent = `الطلبيّة ${k + 1} من 6: معمل ${w[1]} في ${w[4]} ${w[0]}`; q("[data-t]").textContent = w[1]; q("[data-i]").innerHTML = q("[data-s]").innerHTML = q("[data-belt]").innerHTML = "";
    q("[data-c]").innerHTML = w[5].map(o => `<button type="button">${o}</button>`).join("");
    q("[data-c]").querySelectorAll("button").forEach(b => b.onclick = () => {
      if (wait) return; if (!b.textContent.includes(w[3])) { miss = 1; q(".say").textContent = `❌ توقّفت الآلات! لا نصنع ${w[1]} من هذه المادّة.`; return; }
      wait = 1; if (!miss) good++; miss = 0; b.setAttribute("aria-pressed", true); q(".say").textContent = "⚙️ المعمل يشتغل...";
      q("[data-belt]").innerHTML = '<animate attributeName="stroke-dashoffset" from="0" to="-44" dur=".6s" repeatCount="indefinite"/>';
      q("[data-s]").innerHTML = [0, 1, 2].map(i => `<circle cx="495" cy="30" fill="#c9ced8"><animate attributeName="r" values="8;30" dur="2.1s" begin="-${i * .7}s" repeatCount="indefinite"/><animate attributeName="cy" values="34;-30" dur="2.1s" begin="-${i * .7}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="2.1s" begin="-${i * .7}s" repeatCount="indefinite"/></circle>`).join("");
      const T = document.createElementNS("http://www.w3.org/2000/svg", "g"); q("[data-i]").append(T); const t0 = performance.now();
      const run = t => { const p = (t - t0) / 1000; T.innerHTML = Array.from({length: 4}, (_, i) => { const x = 20 + (p - i * .55) * 230; return x < 20 ? "" : x < 290 ? `<text x="${x}" y="246" font-size="52" text-anchor="middle">${w[2]}</text>` : x > 520 ? `<text x="${Math.min(x, 740 - i * 62)}" y="246" font-size="52" text-anchor="middle">${w[0]}</text>` : ""; }).join(""); if (p < 5 && T.isConnected) requestAnimationFrame(run); }; requestAnimationFrame(run);
      setTimeout(() => { q(".say").textContent = k === 5 ? `🏆 انتهت كلّ الطلبيّات: ${good} من 6 من المحاولة الأولى.` : `✅ من ${w[3]} صنعنا ${w[1]}. هكذا نرفع قيمة المادّة الأوّليّة.`; }, 4300);
      setTimeout(() => { wait = 0; if (++k === 6) k = good = 0; ask(); }, 7500);
    });
  };
  ask();
  const F = FIRMS, cr = v => v >= 400 ? "#c2410c" : v >= 150 ? "#fb9a4b" : "#fde3bd";
  const M = stage("أبني خريطة المعامل", two(TN.map({fill: () => "#f4f0e6", w: 320, over: '<g data-m></g>', extra: k => ` role="button" tabindex="0" aria-label="ولاية ${TN.name(k)}" style="cursor:pointer;transition:fill .5s"`, alt: "خريطة أضغط عليها لأكتشف عدد المعامل"}), `<div data-b></div><div class="nums"><div>ولايات اكتشفتُها<b data-n>0</b></div></div><div class="say" aria-live="polite">أضغط على 6 ولايات من الساحل والداخل، وأقارن عدد المعامل.</div>`)), m = s => M.querySelector(s), seen = [];
  M.querySelectorAll("[data-g]").forEach(p => { const go = () => {
    const g = p.dataset.g, v = F[g]; if (!v) { p.style.fill = "#dcdce4"; m(".say").textContent = `${TN.name(g)}: لا أملك رقمًا حديثًا لهذه الولاية. أختار غيرها.`; return; }
    p.style.fill = cr(v); if (!seen.includes(g)) { seen.push(g); m("[data-m]").insertAdjacentHTML("beforeend", TN.at(TN.G[g][1], TN.G[g][2], "🏭", 16 + v / 26, "dropin")); }
    m("[data-n]").textContent = seen.length; JX.bars(m("[data-b]"), seen.slice(-6).map(x => [TN.name(x), F[x], x === g ? "#c2410c" : "#fb9a4b"]), 568);
    m(".say").textContent = seen.length >= 6 ? "🎉 ألاحظ: الأعمدة الطويلة لولايات قريبة من البحر والعاصمة." : `${TN.name(g)}: ${v} مؤسّسة صناعيّة.`;
  }; p.onclick = go; p.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }; });
  place("حرف من بلادي", [
    ["مدينة الزربيّة المشهورة", ["kairouan"], "زربيّة القيروان تُنسج عقدة عقدة.", "🧶"],
    ["فخّار ملوّن في الوطن القبلي", ["nabeul"], "نابل عاصمة الفخّار الملوّن.", "🏺"],
    ["سوق الشوّاشيّة في المدينة العتيقة", ["tunis"], "تُصنع الشاشيّة في مدينة تونس.", "🎩"],
    ["حليّ المكنين في الساحل", ["monastir"], "المكنين في ولاية المنستير.", "💍"],
    ["مرقوم وذرف في الجنوب الشرقي", ["gabes"], "وذرف في ولاية قابس.", "🪡"],
    ["أغطية صوفيّة من مدينة الحوض المنجمي", ["gafsa"], "قفصة مشهورة بأغطيتها الصوفيّة.", "🧣"]]);
}
