/* 1) سكّين الشوكولاطة : أقصّ كلّ جزء فيتغيّر الكسر ولا تتغيّر الكمّيّة. 2) سباق الكسور. 3) مسابقة */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), {T, I, R, F, opts} = GEO, g = (a, b) => b ? g(b, a % b) : a, lcm = (a, b) => a * b / g(a, b), se = (id, a, v) => `<select id="${id}">${a.map(x => `<option value="${x}"${x === v ? " selected" : ""}>${x}</option>`).join("")}</select>`;
  box.innerHTML = `<h2>لوح الشوكولاطة</h2><div class="stage"><svg viewBox="0 0 800 300" id="g" role="img" aria-label="لوح شوكولاطة مقسّم"></svg><div class="ctrl"><label>الكسر: ${se("fr", ["1/2", "2/3", "3/4", "3/5", "5/6"], "2/3")}</label><label>أقصّ كلّ جزء إلى: <input type="range" id="k" min="1" max="6" value="1"> <b id="kv"></b></label></div><div class="say" id="s" aria-live="polite"></div></div>
    <h2>من في المقدّمة؟</h2><div class="stage"><svg viewBox="0 0 800 270" id="h" role="img" aria-label="حلزون وسلحفاة على مسارين"></svg><div class="ctrl"><label>السلحفاة: ${se("n1", [1, 2, 3, 4, 5, 6, 7], 3)} من ${se("d1", [2, 3, 4, 5, 6, 8, 10], 4)}</label><label>الحلزون: ${se("n2", [1, 2, 3, 4, 5, 6, 7], 5)} من ${se("d2", [2, 3, 4, 5, 6, 8, 10], 6)}</label></div><div class="ctrl"><button class="btn small mint" id="go">🏁 ينطلقان</button><button class="btn small alt" id="un">📏 أوحّد المقامين</button></div><div class="say" id="u" aria-live="polite"></div></div><div id="z"></div>`;
  const choc = () => {
    const [n, d] = $("#fr").value.split("/").map(Number), k = +$("#k").value, W = 720 / d, H = 200 / k; $("#kv").textContent = k;
    $("#g").innerHTML = `<rect width="800" height="300" fill="#fff3df"/><rect x="28" y="38" width="744" height="224" rx="14" fill="#e6c08f"/>${Array.from({length: d * k}, (_, i) => { const c = Math.floor(i / k), r = i % k, on = c < n; return `<rect class="${k > 1 ? "pop" : ""}" style="animation-delay:${i * .012}s" x="${40 + c * W + 2}" y="${50 + r * H + 2}" width="${W - 4}" height="${H - 4}" rx="6" fill="${on ? "#7b4a2b" : "#fff8ec"}" stroke="${I}" stroke-width="2.5"/>${on ? `<rect x="${40 + c * W + 12}" y="${50 + r * H + 7}" width="${W - 24}" height="4" rx="2" fill="#a87350"/>` : ""}`; }).join("")}`;
    $("#s").innerHTML = F(k === 1 ? `الجزء البنّي هو {${n}/${d}} اللوح. ماذا يحدث إذا قصصت كلّ جزء؟` : `{${n}/${d}} = {${n * k}/${d * k}}: ضربت البسط والمقام في ${k}. الكمّيّة لم تتغيّر!`);
  };
  $("#fr").onchange = $("#k").oninput = choc; choc();
  let raf = 0, uni = false; const val = () => ["#n1", "#d1", "#n2", "#d2"].map(i => +$(i).value);
  const race = t => {
    const [a, b, c, d] = val(), m = lcm(b, d), M = Math.max(1, a / b, c / d), w = 640 / M, x = 60, lane = (n, q, y, e, col) => { const p = n / q * t, D = uni ? m : q; return `<rect x="${x}" y="${y}" width="${w * M}" height="56" rx="10" fill="#fff" stroke="${I}" stroke-width="3"/><rect x="${x}" y="${y}" width="${p * w}" height="56" rx="10" fill="${col}"/>${Array.from({length: Math.floor(M * D + 1e-9) + 1}, (_, i) => `<path d="M${x + i * w / D} ${y}v${i % D ? 16 : 56}" stroke="${I}" stroke-width="${i % D ? 2 : 4}"/>`).join("")}<text x="${x + p * w}" y="${y + 46}" font-size="42" text-anchor="middle">${e}</text>`; };
    $("#h").innerHTML = `<rect width="800" height="270" fill="#e4f7e8"/>${lane(a, b, 40, "🐢", "#a8e6c4")}${lane(c, d, 150, "🐌", "#ffd0c2")}${T(x + w, 246, "1", "#1f5fc4", 24)}${T(x, 246, "0", "#1f5fc4", 24)}`;
  };
  const verdict = () => { const [a, b, c, d] = val(), m = lcm(b, d), A = a * m / b, C = c * m / d; return `المقام المشترك ${m}: {${a}/${b}} = {${A}/${m}} و{${c}/${d}} = {${C}/${m}}. ${A === C ? "متساويان!" : A > C ? "السلحفاة في المقدّمة." : "الحلزون في المقدّمة."}`; };
  const reset = () => { cancelAnimationFrame(raf); uni = false; race(0); $("#u").textContent = "أتوقّع: من يقطع مسافة أكبر؟"; };
  ["#n1", "#d1", "#n2", "#d2"].forEach(i => $(i).onchange = reset); $("#un").onclick = () => { cancelAnimationFrame(raf); uni = true; race(1); $("#u").innerHTML = F(verdict()); };
  $("#go").onclick = () => { cancelAnimationFrame(raf); const t0 = performance.now(), run = t => { const k = Math.min(1, Math.max(0, (t - t0) / 1800)); race(k); if (k < 1) raf = requestAnimationFrame(run); else $("#u").innerHTML = F("✅ " + verdict()); }; raf = requestAnimationFrame(run); }; reset();
  GEO.quiz($("#z"), "مسابقة الكسور", i => {
    const [n, d] = R([[2, 3], [3, 4], [3, 5], [5, 6], [2, 7]]), k = R([2, 3, 4, 5]);
    if (i === 0 || i === 3) return i ? {q: `{${n * k}/${d * k}} يساوي كسرًا مقامه ${d}. ما بسطه؟`, a: n, how: `${d * k} ÷ ${d} = ${k}، ثمّ ${n * k} ÷ ${k} = ${n}`, tip: "على كم قسمت المقام؟"} : {q: `{${n}/${d}} يساوي كسرًا مقامه ${d * k}. ما بسطه؟`, a: n * k, how: `${d * k} ÷ ${d} = ${k}، ثمّ ${n} × ${k} = ${n * k}`, tip: "في كم ضربت المقام؟"};
    if (i === 1 || i === 4) return {q: `أختزل {${n * k}/${d * k}}`, ...opts([`{${n}/${d}}`, `{${n + 1}/${d + 1}}`, `{${n}/${d + 1}}`]), how: `أقسم الحدّين على ${k}: {${n}/${d}}`, tip: "أبحث عن عدد يقسم البسط والمقام معًا."};
    const [a, b, c, e] = R(i === 2 ? [[2, 3, 3, 4], [1, 2, 3, 5], [5, 6, 7, 9]] : [[3, 8, 1, 3], [7, 10, 3, 5], [4, 5, 2, 3]]), m = lcm(b, e), A = a * m / b, C = c * m / e; return {q: `أيّهما أكبر: {${a}/${b}} أم {${c}/${e}}؟`, opts: [`{${a}/${b}}`, `{${c}/${e}}`], a: A > C ? 0 : 1, how: `{${A}/${m}} و{${C}/${m}}: الأكبر هو {${A > C ? a : c}/${A > C ? b : e}}`, tip: `أوحّد المقامين: ${m} مضاعف مشترك.`};
  });
}
