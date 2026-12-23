/* أحمّل الشاحنة بالضبط دون تجاوز الحمولة القصوى */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), f = v => String(Math.round(v * 1000) / 1000).replace(".", ",");
  const L = [["🥔", "كيس 50 كغ", 50, "#d9a45b"], ["🧱", "رزمة 1 ق", 100, "#e0705a"], ["🍊", "صندوق كبير 5 ق", 500, "#ff9f1c"], ["🌾", "حاوية 1 ط", 1000, "#e6c34a"]], MAX = 8000, M = [3500, 2750, 6200, 5400, 1800, 7950, 4050];
  box.innerHTML = `<h2>أحمّل الشاحنة</h2><div class="stage"><p class="feedback" id="m"></p>
    <svg viewBox="0 0 800 270" role="img" aria-label="شاحنة وحمولتها"><rect x="40" y="60" width="520" height="140" rx="8" fill="#f4f7fc" stroke="#2b2350" stroke-width="5"/><g id="ld"></g><path d="M575 90H680L735 150V210H575Z" fill="#3a86ff" stroke="#2b2350" stroke-width="5" stroke-linejoin="round"/><path d="M640 105H674L712 150H640Z" fill="#dff0ff"/><rect x="30" y="200" width="710" height="16" fill="#2b2350"/><g fill="#2b2350"><circle cx="130" cy="225" r="34"/><circle cx="215" cy="225" r="34"/><circle cx="655" cy="225" r="34"/></g><g fill="#fff"><circle cx="130" cy="225" r="13"/><circle cx="215" cy="225" r="13"/><circle cx="655" cy="225" r="13"/></g></svg>
    <div class="ctrl">${L.map((l, i) => `<button class="btn small blue" data-i="${i}">${l[0]} ${l[1]}</button>`).join("")}</div><div class="ctrl"><button class="btn small" id="un">↩ أنزل آخر حمولة</button><button class="btn small mint" id="ok">✔ حمّلت المطلوب</button></div>
    <table class="tbl"><tr><th>بالطنّ</th><th>بالقنطار</th><th>بالكيلوغرام</th></tr><tr><td id="t" style="text-align:center"></td><td id="q"></td><td id="k"></td></tr></table><div class="say" id="s" aria-live="polite"></div></div>`;
  let S = [], g = -1, win = 0; const sum = () => S.reduce((a, i) => a + L[i][2], 0);
  const goalTxt = () => { const v = M[g]; return g % 3 === 0 ? `${f(v / 100)} ق` : g % 3 === 1 ? `${v} كغ` : `${Math.floor(v / 1000)} ط و${f(v % 1000 / 100)} ق`; };
  const draw = () => { const w = sum(); $("#t").textContent = f(w / 1000); $("#q").textContent = f(w / 100); $("#k").textContent = w; let x = 46; $("#ld").innerHTML = S.map(i => { const d = L[i][2] / MAX * 508, r = `<rect x="${x}" y="68" width="${d}" height="126" fill="${L[i][3]}" stroke="#2b2350"/>` + (d > 28 ? `<text x="${x + d / 2}" y="140" font-size="26" text-anchor="middle">${L[i][0]}</text>` : ""); x += d; return r; }).join(""); $("#un").disabled = !S.length; };
  const next = () => { g = (g + 1) % M.length; S = []; $("#m").textContent = `المهمّة: أحمّل ${goalTxt()} بالضبط (أقصى حمولة 8 ط)`; draw(); };
  box.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { if (sum() + L[b.dataset.i][2] > MAX) return $("#s").textContent = "⚠️ ستتجاوز الشاحنة حمولتها القصوى: 8 ط!"; S.push(+b.dataset.i); $("#s").textContent = ""; draw(); });
  $("#un").onclick = () => { S.pop(); draw(); };
  $("#ok").onclick = () => { const d = M[g] - sum(); if (!d) { win++; const t = goalTxt(), n = S.length; next(); $("#s").textContent = `🎉 أحسنت! ${t} = ${M[(g + M.length - 1) % M.length]} كغ في ${n} حمولات. المهمّات الناجحة: ${win}`; } else $("#s").textContent = d > 0 ? `ينقص ${d} كغ، أي ${f(d / 100)} ق.` : `تجاوزت المطلوب بـ ${-d} كغ.`; };
  next(); $("#s").textContent = "أحوّل المطلوب إلى كغ أوّلًا، ثمّ أختار الحمولات.";
}
