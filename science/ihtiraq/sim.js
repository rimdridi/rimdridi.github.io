/* الشمعة داخل القارورة: الحجم والفتحات. نموذج مبسّط: مدّة الاشتعال متناسبة مع حجم الهواء عندما لا يتجدّد */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s);
  box.innerHTML = `<h2>هل ستنطفئ الشمعة؟</h2><div class="stage"><svg viewBox="0 0 800 380" role="img" aria-label="شمعة داخل قارورة"><path d="M150 350H650" stroke="#2b2350" stroke-width="6"/><g id="jar"></g><rect x="375" y="270" width="50" height="78" rx="5" fill="#f4e6c8" stroke="#cbb68a" stroke-width="3"/><path d="M400 270V256" stroke="#2b2350" stroke-width="4"/><g id="fl"><path d="M400 200C422 232 418 256 400 260C382 256 378 232 400 200Z" fill="#ffc93c"/><path d="M400 232C410 246 408 257 400 259C392 257 390 246 400 232Z" fill="#3a86ff"/></g><g id="sm" opacity="0"><path d="M400 250C380 225 420 205 400 175" stroke="#9a97a8" stroke-width="7" fill="none" stroke-linecap="round"/></g></svg>
    <div class="ctrl"><label>القارورة: <select id="c"><option value="open">مفتوحة الفوّهة</option><option value="shut">مغلقة تمامًا</option><option value="side">مغلقة الفوّهة ومفتوحة من جانبها</option></select></label><label>حجم الهواء: <select id="v"><option value="1">1 ل</option><option value="2" selected>2 ل</option><option value="4">4 ل</option></select></label></div>
    <div class="ctrl"><button class="btn small" id="go">🔥 أشعل الشمعة (افتراضيًّا)</button></div>
    <div id="gas"></div><div class="say" id="s" aria-live="polite">أفترض أوّلًا: هل ستواصل الشمعة اشتعالها؟ ثمّ أجرّب.</div></div>
    <p class="tip">⚠️ هذه تجربة افتراضيّة. لا أستعمل النار وحدي أبدًا: في القسم، المعلّم هو من ينجز التجربة. الأزمنة هنا مبسّطة.</p>
    <h2>أكتشف مناطق اللهب</h2><div class="stage"><svg viewBox="0 0 800 330" role="img" aria-label="لهب مكبّر"><g style="cursor:pointer"><path data-z="y" d="M400 15C510 145 500 270 400 300C300 270 290 145 400 15Z" fill="#ffd23f"/><path data-z="d" d="M400 170C452 220 446 280 400 292C354 280 348 220 400 170Z" fill="#8a4b2a"/><path data-z="b" d="M302 215C306 290 350 318 400 318C450 318 494 290 498 215C484 270 448 294 400 294C352 294 316 270 302 215Z" fill="#3a86ff"/></g></svg><div class="ctrl"><button class="btn small" data-z="y">الصفراء</button><button class="btn small blue" data-z="b">الزرقاء</button><button class="btn small alt" data-z="d">القاتمة</button></div><div class="say" id="z" aria-live="polite">أضغط على منطقة من اللهب.</div></div>`;
  let t0 = null, raf;
  const jar = () => { const c = $("#c").value, h = {1: 170, 2: 220, 4: 290}[$("#v").value], w = {1: 95, 2: 115, 4: 150}[$("#v").value], y = 350 - h, side = c === "side"; $("#jar").innerHTML = `<path d="M${400 - 40} ${y}V${y + 22}L${400 - w} ${y + 55}V350M${400 + 40} ${y}V${y + 22}L${400 + w} ${y + 55}V${side ? 285 : 350}${side ? `M${400 + w} 318V350` : ""}" fill="none" stroke="#5c7790" stroke-width="7" stroke-linejoin="round"/>${c === "open" ? "" : `<rect x="354" y="${y - 14}" width="92" height="18" rx="5" fill="#e34f4f"/>`}`; };
  const gas = o => $("#gas").innerHTML = [["الأكسجين", o, 21, "#3a86ff"], ["ثاني أكسيد الكربون", 21 - o, 21, "#5c677d"]].map(g => `<div style="display:grid;grid-template-columns:150px minmax(0,1fr);gap:10px;align-items:center;font-weight:800;margin:6px 0"><span>${g[0]}</span><span style="background:#f1eff8;border-radius:9px;height:24px"><i style="display:block;height:24px;border-radius:9px;width:${Math.max(1, g[1] / g[2] * 100)}%;background:${g[3]}"></i></span></div>`).join("");
  const reset = () => { cancelAnimationFrame(raf); jar(); gas(21); $("#fl").setAttribute("opacity", 0); $("#sm").setAttribute("opacity", 0); $("#go").disabled = false; };
  const run = () => {
    const c = $("#c").value, T = +$("#v").value * 3500 * (c === "side" ? 1.4 : 1); $("#go").disabled = true; $("#sm").setAttribute("opacity", 0); t0 = performance.now();
    const f = t => {
      const e = Math.max(0, t - t0), p = c === "open" ? 0 : Math.min(1, e / T), k = (1 - p * .7) * (1 + Math.sin(e / 70) * .04); gas(21 - p * 5);
      $("#fl").setAttribute("opacity", 1); $("#fl").setAttribute("transform", `translate(400 260) scale(${k}) translate(-400 -260)`);
      if (p >= 1) { $("#fl").setAttribute("opacity", 0); $("#sm").setAttribute("opacity", 1); $("#go").disabled = false; return $("#s").textContent = c === "side" ? "انطفأت الشمعة: الهواء الساخن المحمّل بثاني أكسيد الكربون بقي في الأعلى ولم يتجدّد الهواء حول اللهب." : `انطفأت الشمعة: نقص الأكسجين ولم يتجدّد. مع حجم هواء أكبر تشتعل مدّة أطول.`; }
      if (c === "open" && e > 6000) $("#s").textContent = "تواصل الشمعة اشتعالها: يدخل هواء جديد من الفوّهة فيتجدّد الأكسجين.";
      else if (e < 6000 || c !== "open") $("#s").textContent = `الشمعة تشتعل منذ ${Math.floor(e / 1000)} ث...`;
      raf = requestAnimationFrame(f);
    }; raf = requestAnimationFrame(f);
  };
  $("#go").onclick = run; $("#c").onchange = $("#v").onchange = () => { reset(); $("#s").textContent = "أفترض ثمّ أجرّب."; };
  const Z = {y: "المنطقة الصفراء: احتراق غير تامّ، ضوء أصفر مشعّ، وينتج هباب الفحم.", b: "المنطقة الزرقاء: احتراق تامّ لأنّ الأكسجين كافٍ، والحرارة مرتفعة جدًّا.", d: "المنطقة القاتمة: بخار شمع لم يحترق بعد، قرب الفتيل."};
  box.querySelectorAll("[data-z]").forEach(e => e.onclick = () => $("#z").textContent = Z[e.dataset.z]);
  reset();
}
