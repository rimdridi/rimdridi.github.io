/* 1) مصنع الكتابات : 4 أرقام ومئة مربّع. 2) مسابقة */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), {f, R, I} = ASH, T = (x, y, s, c = I, z = 22) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${c}" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
  const N = ["الآحاد", "الأعشار", "من مئة", "من ألف"], C = ["#3a86ff", "#ff6b6b", "#ff9f1c", "#7c5cff"], D = [3, 4, 7, 0];
  box.innerHTML = `<h2>مصنع الكتابات</h2><div class="stage"><svg viewBox="0 0 800 330" id="g" role="img" aria-label="عدد عشري وشبكة من مئة مربّع"></svg><div class="ctrl">${N.map((n, i) => `<label>${n}: <input type="range" min="0" max="9" value="${D[i]}" data-i="${i}"></label>`).join("")}</div><div class="say" id="s" aria-live="polite"></div><div id="eqs" style="display:grid;gap:8px;justify-items:center;font-size:21px;font-weight:800"></div></div><div id="z"></div>`;
  const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
  const draw = () => {
    const [a, b, c, d] = D, n = a * 1000 + b * 100 + c * 10 + d, p = b * 10 + c, dec = d ? 3 : c ? 2 : b ? 1 : 0, den = 10 ** dec;
    $("#g").innerHTML = `<rect width="800" height="330" fill="#eef4ff"/>${D.map((v, i) => { const x = 40 + i * 104 + (i ? 26 : 0); return `<g><rect x="${x}" y="66" width="90" height="118" rx="16" fill="#fff" stroke="${C[i]}" stroke-width="6"/>${T(x + 45, 150, v, C[i], 72)}${T(x + 45, 220, N[i], I, 19)}</g>`; }).join("")}${T(147, 178, ",", "#d6322d", 70)}
      <g transform="translate(530 40)">${Array.from({length: 100}, (_, i) => { const col = Math.floor(i / 10), r = i % 10; return `<rect x="${col * 22}" y="${r * 22}" width="22" height="22" fill="${i < b * 10 ? "#ff8a8a" : i < p ? "#ffc266" : "#fff"}" stroke="${I}" stroke-width="1.5"/>`; }).join("")}<rect width="220" height="220" fill="none" stroke="${I}" stroke-width="4"/></g>${T(640, 296, `الجزء الملوّن: 0,${b}${c}`, I, 21)}`;
    $("#s").textContent = `${a} آحاد و${b} أعشار و${c} أجزاء من مئة و${d} أجزاء من ألف: العدد ${f(n / 1000)}`;
    const parts = [a, ...(b ? [F(b, 10)] : []), ...(c ? [F(c, 100)] : []), ...(d ? [F(d, 1000)] : [])], sum = [a, ...(b ? ["0," + b] : []), ...(c ? ["0,0" + c] : []), ...(d ? ["0,00" + d] : [])];
    $("#eqs").innerHTML = [`${f(n / 1000)} = ${sum.join(" + ")}`, `${f(n / 1000)} = ${parts.join(" + ")}`, ...(dec ? [`${f(n / 1000)} = ${F(n / 10 ** (3 - dec), den)}`] : [])].map(t => `<bdi dir="ltr" style="background:#fff3cf;border-radius:14px;padding:6px 16px">${t}</bdi>`).join("");
  };
  box.querySelectorAll("[data-i]").forEach(e => e.oninput = () => { D[+e.dataset.i] = Math.round(+e.value); draw(); }); draw();
  const L = t => `<bdi dir="ltr">${t}</bdi>`;
  ASH.quiz($("#z"), "أكتب العدد العشري", i => {
    const a = R([1, 2, 4, 6, 8]), b = R([2, 3, 5, 7]), c = R([1, 4, 6, 9]);
    return [{q: L(`${a} + ${F(b, 10)} + ${F(c, 100)}`) + " = ؟", a: (a * 100 + b * 10 + c) / 100, how: `${b} أعشار و${c} أجزاء من مئة: العدد ${a},${b}${c}`},
      {q: L(`${a} + ${F(c, 100)}`) + " = ؟", a: (a * 100 + c) / 100, how: `رقم الأعشار 0: العدد ${a},0${c}`, tip: "أين أعشار هذا العدد؟"},
      {q: L(F(a * 100 + b * 10 + c, 100)) + " = ؟", a: (a * 100 + b * 10 + c) / 100, how: `${a * 100 + b * 10 + c} ÷ 100 = ${a},${b}${c}`, tip: "رقمان بعد الفاصلة."},
      {q: L(F(b * 10 + c, 10)) + " = ؟", a: (b * 10 + c) / 10, how: `${b * 10 + c} ÷ 10 = ${b},${c}`, tip: "رقم واحد بعد الفاصلة."},
      {q: `${a} م و${c} صم، كم مترًا؟`, u: "م", a: (a * 100 + c) / 100, how: `${c} صم = 0,0${c} م، فالطول ${a},0${c} م`, tip: `${c} صم أقلّ من 10 صم.`},
      {q: L(`${a} + ${F(b, 10)} + ${F(c, 1000)}`) + " = ؟", a: (a * 1000 + b * 100 + c) / 1000, how: `رقم الأجزاء من مئة 0: العدد ${a},${b}0${c}`, tip: "3 أرقام بعد الفاصلة."}][i];
  });
}
