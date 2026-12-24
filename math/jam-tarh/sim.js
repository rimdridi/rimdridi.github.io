/* 1) آلة الوضع العمودي : عمودًا عمودًا. 2) ميزان السوق : أكمل الكتلة الناقصة. 3) مسابقة */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), {T, I, R, f, F, RED, BLUE, amudi, amudiSteps} = GEO, r2 = v => Math.round(v * 1000) / 1000;
  box.innerHTML = `<h2>آلة الوضع العمودي</h2><div class="stage"><div id="g" style="min-height:230px"></div><div class="ctrl"><button class="btn small alt" id="nw">🎲 عمليّة جديدة</button><button class="btn small mint" id="au">▶️ أشاهد</button><button class="btn small blue" id="nx">العمود التالي</button></div><div class="say" id="s" aria-live="polite"></div></div>
    <h2>ميزان السوق</h2><div class="stage"><svg viewBox="0 0 800 380" id="h" role="img" aria-label="ميزان ذو كفّتين"></svg><p class="feedback" id="q"></p><div class="ctrl" id="w"></div><div class="ctrl"><button class="btn small" id="cl">أفرغ الكفّة</button><button class="btn small alt" id="n2">بضاعة جديدة</button></div><div class="say" id="u" aria-live="polite"></div></div><div id="z"></div>`;
  const EX = [["+", "17,5", "16,75"], ["−", "40", "12,65"], ["+", "8,96", "24,7"], ["−", "63,2", "8,45"], ["+", "105,38", "49,8"], ["−", "7,1", "2,834"], ["+", "0,675", "9,5"], ["−", "120,5", "76,28"]];
  let e = 0, k = 0, st, timer = 0;
  const stop = () => { clearInterval(timer); timer = 0; $("#au").textContent = "▶️ أشاهد"; };
  const show = () => { const [o, a, b] = EX[e]; $("#g").innerHTML = amudi(o, a, b, {show: k, hl: k ? k - 1 : -1, max: 420}); $("#nx").disabled = k === st.length; const v = [a, b].map(x => +x.replace(",", ".")), res = r2(o === "+" ? v[0] + v[1] : v[0] - v[1]); $("#s").innerHTML = F(k ? st[k - 1] + (k === st.length ? `. ✅ الناتج: ${a} ${o} ${b} = ${f(res)}` : "") : `الفاصلة تحت الفاصلة، والأصفار الرماديّة تكمل المنازل. التقدير: ${Math.round(v[0])} ${o} ${Math.round(v[1])} = ${o === "+" ? Math.round(v[0]) + Math.round(v[1]) : Math.round(v[0]) - Math.round(v[1])}`); };
  const load = () => { stop(); k = 0; st = amudiSteps(...EX[e]); show(); };
  $("#nw").onclick = () => { e = (e + 1) % EX.length; load(); }; $("#nx").onclick = () => { stop(); if (k < st.length) { k++; show(); } };
  $("#au").onclick = () => { if (timer) return stop(); k = 0; show(); $("#au").textContent = "⏸️ أوقف"; timer = setInterval(() => { k++; show(); if (k === st.length) stop(); }, 1900); }; load();

  const WS = [5, 2, 1, .5, .25, .1, .05], GO = [["🍉", 7.35], ["🎃", 4.8], ["🐟", 3.65], ["🍇", 2.9], ["🧀", 6.15], ["🥔", 8.45]];
  let g = 0, on = [], tilt = -14, raf = 0;
  $("#w").innerHTML = WS.map((x, i) => `<button class="btn small blue" data-w="${i}">${f(x)} كغ</button>`).join("");
  const sum = () => r2(on.reduce((s, x) => s + x, 0)), scene = () => {
    const a = tilt * Math.PI / 180, L = [400 - 230 * Math.cos(a), 110 - 230 * Math.sin(a)], Q = [400 + 230 * Math.cos(a), 110 + 230 * Math.sin(a)], pan = ([x, y], c) => `<path d="M${x} ${y}L${x - 80} ${y + 120}M${x} ${y}L${x + 80} ${y + 120}" stroke="${I}" stroke-width="3"/><path d="M${x - 95} ${y + 120}H${x + 95}Q${x} ${y + 160} ${x - 95} ${y + 120}Z" fill="#ffc93c" stroke="${I}" stroke-width="4"/>${c}`;
    $("#h").innerHTML = `<rect width="800" height="380" fill="#e6f6ff"/><rect y="330" width="800" height="50" fill="#d8b98a"/><path d="M400 100V330M330 334H470" stroke="${I}" stroke-width="14" stroke-linecap="round"/><path d="M${L.join(" ")}L${Q.join(" ")}" stroke="#7c5cff" stroke-width="12" stroke-linecap="round"/><circle cx="400" cy="110" r="14" fill="${RED}"/>${pan(Q, `<text x="${Q[0]}" y="${Q[1] + 112}" font-size="76" text-anchor="middle">${GO[g][0]}</text>`)}${pan(L, on.map((x, i) => { const s = 22 + x * 4, c = i % 5, w = Math.floor(i / 5); return `<rect x="${L[0] - 84 + c * 34}" y="${L[1] + 118 - s - w * 40}" width="32" height="${s}" rx="5" fill="#8a94b5" stroke="${I}" stroke-width="2"/>`; }).join(""))}${T(400, 60, sum() === GO[g][1] ? "توازن!" : `${f(sum())} كغ`, BLUE, 30)}`; };
  const go = () => { cancelAnimationFrame(raf); const d = GO[g][1] - sum(), to = Math.max(-16, Math.min(16, d === 0 ? 0 : Math.sign(d) * (4 + Math.abs(d) * 2.5))), from = tilt, t0 = performance.now(), run = n => { const p = Math.min(1, Math.max(0, (n - t0) / 600)); tilt = from + (to - from) * p * (2 - p); scene(); if (p < 1) raf = requestAnimationFrame(run); }; raf = requestAnimationFrame(run); };
  const tell = () => { const M = GO[g][1], s = sum(), d = r2(M - s); $("#u").innerHTML = F(!on.length ? "أضغط على الصنجات لأضعها في الكفّة." : d === 0 ? `✅ ${on.map(f).join(" + ")}${on.length > 1 ? ` = ${f(M)}` : ""}. الميزان متوازن!` : d > 0 ? `وضعت ${f(s)} كغ. الناقص: ${f(M)} − ${f(s)} = ${f(d)} كغ` : `تجاوزت الكتلة: ${f(s)} − ${f(M)} = ${f(-d)} كغ زائدة.`); };
  const fresh = () => { on = []; $("#q").innerHTML = F(`كتلة ${GO[g][0]} هي ${f(GO[g][1])} كغ. أحقّق التوازن بأقلّ عدد من الصنجات.`); go(); tell(); };
  box.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { if (on.length < 10) { on.push(WS[b.dataset.w]); go(); tell(); } }); $("#cl").onclick = fresh; $("#n2").onclick = () => { g = (g + 1) % GO.length; fresh(); }; fresh();
  GEO.quiz($("#z"), "مسابقة الأعداد العشريّة", i => {
    const a = R([12.5, 24.75, 8.4, 36.05]), b = R([3.75, 6.2, 1.85, 7.9]), S = r2(a + b), D = r2(a - b);
    if (i === 0) return {q: `${f(a)} + ${f(b)} = ؟`, a: S, how: `${f(a)} + ${f(b)} = ${f(S)}`, tip: "الفاصلة تحت الفاصلة، ثمّ أكمل بالأصفار."};
    if (i === 1) return {q: `${f(a)} − ${f(b)} = ؟`, a: D, how: `${f(a)} − ${f(b)} = ${f(D)}`, tip: "أكمل بالأصفار، ولا أنسى الاستلاف."};
    if (i === 2) return {q: `أيّ عدد أضيفه إلى ${f(b)} لأجد ${f(S)}؟`, a, how: `${f(S)} − ${f(b)} = ${f(a)}`, tip: "أطرح الحدّ المعلوم من المجموع."};
    if (i === 3) { const [x, y, t] = R([[39.8, 20.15, 60], [71.9, 21.95, 50], [15.05, 14.98, 30]]), m = t === 50; return {q: `دون حساب: ما أقرب عدد إلى ${f(x)} ${m ? "−" : "+"} ${f(y)}؟`, ...GEO.opts([String(t), String(t * 10), String(t / 10)]), how: `أقدّر: ${Math.round(x)} ${m ? "−" : "+"} ${Math.round(y)} = ${t}`, tip: "أعوّض كلّ عدد بأقرب عدد صحيح."}; }
    if (i === 4) return {q: `شريط طوله 50 م قُطع منه ${f(a)} م. كم بقي؟`, a: r2(50 - a), u: "م", how: `50 − ${f(a)} = ${f(r2(50 - a))}`, tip: "أكتب 50,00."};
    return {q: `أنقص عددًا بـ ${f(b)} فأجد ${f(a)}. ما هذا العدد؟`, a: S, how: `${f(a)} + ${f(b)} = ${f(S)}`, tip: "الباقي زائد المطروح."};
  });
}
