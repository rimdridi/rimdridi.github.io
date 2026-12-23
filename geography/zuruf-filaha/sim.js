/* 1) ضيعتي: الجهة والزراعة والمطر والريّ والتعصير (نموذج مبسّط). 2) فرز الظروف. 3) الأماكن على الخريطة. */
{
  const {stage, place} = JX;
  const Z = {n: ["الشمال (باجة)", 550, "#7cc25b"], c: ["الوسط (سيدي بوزيد)", 270, "#d9c36a"], s: ["الجنوب (قبلّي)", 100, "#f2c879"]};
  const K = {qamh: ["القمح", "🌾", 420], zaytun: ["الزيتون", "🫒", 240], tamatim: ["الطماطم", "🍅", 600], nakhil: ["نخيل التمر", "🌴", 1000]};
  const el = stage("ضيعتي", `<div class="ctrl"><label>📍 <select data-z aria-label="الجهة">${Object.entries(Z).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join("")}</select></label><label>🌱 <select data-k aria-label="الزراعة">${Object.entries(K).map(([k, v]) => `<option value="${k}">${v[1]} ${v[0]}</option>`).join("")}</select></label></div>
    <div class="pick" role="group" aria-label="مطر السنة"><button type="button" data-r="0.5">☀️ سنة جفاف</button><button type="button" data-r="1" aria-pressed="true">🌦️ سنة عاديّة</button><button type="button" data-r="1.4">🌧️ سنة ممطرة</button></div>
    <div class="pick" role="group" aria-label="وسائل التعصير"><button type="button" data-o="i" aria-pressed="false">💧 ريّ قطرة قطرة</button><button type="button" data-o="b" aria-pressed="false">🌰 بذور ممتازة</button><button type="button" data-o="t" aria-pressed="false">🚜 جرّار</button></div>
    <svg viewBox="0 0 800 330" role="img" aria-label="حقل تنمو فيه النباتات حسب الماء والوسائل"><rect width="800" height="330" fill="#cfeaff" data-sky/><g data-w></g><rect y="200" width="800" height="130" data-soil/><g data-f></g></svg>
    <div class="ctrl"><button type="button" class="btn mint" data-go>🌱 أبدأ الموسم</button></div><div data-b></div><div class="say" aria-live="polite">أختار الجهة والزراعة، ثمّ أبدأ الموسم.</div><p class="tip">الأرقام هنا مبسّطة لنفهم الفكرة، وليست قيسًا حقيقيًّا.</p>`);
  const q = s => el.querySelector(s), O = {i: 0, b: 0, t: 0}; let rain = 1, tm;
  const scene = (grow, run) => {
    const z = Z[q("[data-z]").value], k = K[q("[data-k]").value], mm = z[1] * rain, dry = grow < .45;
    q("[data-sky]").setAttribute("fill", rain < 1 ? "#ffeec2" : rain > 1 ? "#b9cfe6" : "#cfeaff"); q("[data-soil]").setAttribute("fill", z[2]);
    q("[data-w]").innerHTML = `<g${rain < 1 ? ' class="spin" style="animation-duration:14s"' : ""}><text x="90" y="80" font-size="70" text-anchor="middle">${rain > 1 ? "🌧️" : rain < 1 ? "☀️" : "🌤️"}</text></g><text class="cloudy" y="70" font-size="60">☁️</text>` + (run ? Array.from({length: Math.round(mm / 16)}, (_, i) => `<path d="M${(i * 83) % 790 + 5} 0v16" stroke="#3a86ff" stroke-width="4" stroke-linecap="round"><animate attributeName="opacity" values="1;0" dur=".9s" begin="${(i % 9) / 10}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 60;-20 200" dur=".9s" begin="${(i % 9) / 10}s" repeatCount="indefinite"/></path>`).join("") : "");
    q("[data-f]").innerHTML = (O.i ? `<g stroke="#2563c9" stroke-width="6">${[0, 1].map(r => `<path d="M0 ${252 + r * 56}H800"/>`).join("")}</g>` + Array.from({length: 18}, (_, i) => `<circle cx="${40 + (i % 9) * 90}" cy="${262 + (i / 9 | 0) * 56}" r="5" fill="#3a86ff"><animate attributeName="opacity" values="1;.1;1" dur="1.2s" begin="${i % 5 * .2}s" repeatCount="indefinite"/></circle>`).join("") : "") + Array.from({length: 18}, (_, i) => `<g transform="translate(${40 + (i % 9) * 90} ${250 + (i / 9 | 0) * 56})"><g style="transform:scale(${Math.max(.18, grow)});transition:transform 2s;filter:${run && dry ? "grayscale(.8) sepia(.6)" : "none"}"><text class="${run ? "sway" : ""}" font-size="62" text-anchor="middle">${k[1]}</text></g></g>`).join("") + (O.t ? `<text y="318" font-size="56">🚜<animate attributeName="x" values="-60;820" dur="7s" repeatCount="indefinite"/></text>` : "");
  };
  const calc = () => {
    const zk = q("[data-z]").value, kk = q("[data-k]").value, mm = Z[zk][1] * rain, need = K[kk][2], water = mm + (O.i ? kk === "nakhil" ? 1000 : 380 : 0), w = Math.min(1, water / need);
    let y = w * w * .7 + (O.b ? .16 : 0) * w + (O.t ? .14 : 0) * w; const cold = kk === "nakhil" && zk !== "s"; if (cold) y = Math.min(y, .2);
    return {y, w, cold, mm};
  };
  const idle = () => { clearTimeout(tm); scene(.25, false); };
  el.querySelectorAll("select").forEach(s => s.onchange = idle);
  el.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { rain = +b.dataset.r; el.querySelectorAll("[data-r]").forEach(x => x.setAttribute("aria-pressed", x === b)); idle(); });
  el.querySelectorAll("[data-o]").forEach(b => b.onclick = () => { const k = b.dataset.o; O[k] = 1 - O[k]; b.setAttribute("aria-pressed", !!O[k]); idle(); });
  q("[data-go]").onclick = () => {
    const r = calc(), p = Math.round(r.y * 100); scene(.2, true); requestAnimationFrame(() => setTimeout(() => el.querySelectorAll("[data-f] g g").forEach(g => { g.style.transform = `scale(${Math.max(.25, .3 + r.y * .8)})`; }), 60));
    JX.bars(q("[data-b]"), [["💧 الماء", Math.round(r.w * 100), "#3a86ff", Math.round(r.w * 100) + "%"], ["🧺 المحصول", p, "#1f8f79", p + "%"]], 100); q(".say").textContent = "الموسم بدأ...";
    clearTimeout(tm); tm = setTimeout(() => { q(".say").textContent = r.cold ? "❌ نخيل التمر يحتاج حرارة صحراويّة لتنضج ثماره. مكانه في واحات الجنوب." : r.w < .75 ? "❌ الماء غير كافٍ: عطشت النباتات. هل أسقي أم أختار زراعة تناسب مناخ الجهة؟" : p >= 90 ? "🎉 محصول ممتاز: ماء كافٍ ووسائل عصريّة!" : p >= 65 ? "✅ محصول جيّد. البذور الممتازة والجرّار يرفعان الإنتاج أكثر." : "محصول متوسّط. ينقص شيء من الماء أو من الوسائل العصريّة."; }, 2300);
  };
  idle();
  place("أضع كلّ مناخ في مكانه", [
    ["ولاية من الشمال الرطب، مشهورة بسهول القمح والسدود", ["beja", "jendouba", "bizerte"], "الشمال: أكثر من 400 مم من الأمطار.", "🌧️"],
    ["ولاية من الوسط شبه الجافّ، مشهورة بالخضر المرويّة", ["sidibouzid", "kairouan"], "الوسط: من 200 إلى 400 مم، والريّ ضروري للخضر.", "🥕"],
    ["ولاية جافّة فيها واحات نخيل", ["tozeur", "kebili"], "الجنوب: أقلّ من 200 مم، والنخيل يُسقى من الآبار.", "🌴"]]);
}
