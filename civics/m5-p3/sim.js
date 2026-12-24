(() => {
  const el = IJ.stage("💧 مختبر القطرات", `<svg viewBox="0 0 420 260" style="max-width:420px;display:block;margin:auto" role="img" aria-label="حنفيّة تقطر في إناء"></svg><label style="display:block;font-weight:800">كم قطرة في الدقيقة؟ <span data-v></span><input type="range" min="10" max="120" step="10" value="40" data-s style="width:100%;height:36px;accent-color:#3b82f6"></label><label style="display:block;font-weight:800">كم حنفيّة؟ <span data-w></span><input type="range" min="1" max="10" value="3" data-h style="width:100%;height:36px;accent-color:#3b82f6"></label><div class="say" aria-live="polite" data-f></div>`), $ = k => el.querySelector(`[data-${k}]`), svg = el.querySelector("svg"); let y = 90;
  svg.innerHTML = `<rect width="420" height="260" fill="#eef8ff" rx="16"/><path d="M60 40H210V60H232V84H200V70H60Z" fill="#8d8aa0"/><rect x="120" y="22" width="44" height="18" rx="6" fill="#d6322d"/><path d="M160 170H272L258 246H174Z" fill="#fff" stroke="#2b2350" stroke-width="4"/><path d="M166 200H266L257 244H175Z" fill="#7cc6ff"/><path d="M216 0C224 12 226 16 226 21A10 10 0 0 1 206 21C206 16 208 12 216 0Z" fill="#3b82f6" data-d transform="translate(0 90)"/>`;
  const drop = svg.querySelector("[data-d]");
  const run = () => { const s = +$("s").value, h = +$("h").value, l = Math.round(s * 1440 / 20 / 100) / 10 * h; $("v").textContent = s; $("w").textContent = h; const m = Math.round(l * 30); $("f").textContent = `يضيع حوالي ${Math.round(l)} لترًا في اليوم، و${m} لترًا في الشهر. هذا يكفي لملء ${Math.floor(m / 1.5)} قارورة كبيرة! (كلّ 20 قطرة تساوي 1 ملل تقريبًا)`; };
  setInterval(() => { if (!el.isConnected || document.hidden) return; y += 3 + $("s").value / 12; if (y > 180) y = 84; drop.setAttribute("transform", `translate(0 ${y})`); }, 40);
  $("s").oninput = $("h").oninput = run; run();
})();
IJ.liba("حرّاس الماء والضوء", [
  ["🚰", "school", "حنفيّة لا تنغلق في الساحة.", ["أتركها", "أعلم الإدارة وأضع دلوًا تحتها", "أكسرها"], 1, "نسقي بالماء المجموع!"],
  ["☀️", "school", "الشمس تدخل والمصابيح مشتعلة.", ["نطفئها", "نغلق الستائر", "نشعل المزيد"], 0, "ضوء مجّاني."],
  ["🖥️", "lab", "انتهت حصّة الإعلاميّة.", ["نترك الحواسيب", "نطفئ الشاشات فقط", "نطفئ كلّ الأجهزة"], 2, "لا كهرباء ضائعة."],
  ["🌻", "garden", "الثانية بعد الظهر في جوان. هل نسقي؟", ["نعم، كثيرًا", "ننتظر المساء", "لا نسقي أبدًا"], 1, "تبخّر أقلّ."],
  ["📊", "office", "الأرقام لم تتغيّر بعد شهر.", ["نبحث عن السبب ونحسّن الخطّة", "نخفي النتائج", "نيأس"], 0, "التقييم يعلّمنا."],
  ["🌧️", "garden", "مطر غزير اليوم.", ["نجمع الماء في برميل مغطّى", "نسقي الحديقة", "نفتح الحنفيّات"], 0, "ماء للسقي لاحقًا."]
], "مدرستك تشكرك!");
