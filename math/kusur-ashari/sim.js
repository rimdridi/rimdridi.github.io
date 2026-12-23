/* 1) الفاصلة المتحرّكة. 2) آلة التحويل إلى كسر عشري (6 كسور). 3) مسابقة */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), {f, R, I} = ASH, T = (x, y, s, c = I, z = 22) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${c}" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
  const F = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`, L = t => `<bdi dir="ltr">${t}</bdi>`;
  box.innerHTML = `<h2>الفاصلة المتحرّكة</h2><div class="stage"><svg viewBox="0 0 800 250" id="g" role="img" aria-label="أرقام البسط والفاصلة تتحرّك"></svg><div class="ctrl"><label>البسط: <input type="number" id="n" min="1" max="9999" step="1" value="347" inputmode="numeric" style="width:120px"></label></div><div class="pick">${[10, 100, 1000].map(d => `<button type="button" data-d="${d}">المقام ${d}</button>`).join("")}</div><div class="say" id="s" aria-live="polite"></div></div>
    <h2>آلة الكسور العشريّة</h2><div class="stage"><div class="pick" id="fs"></div><svg viewBox="0 0 800 270" id="m" role="img" aria-label="قرص مقسّم وشبكة من مئة مربّع"></svg><p class="feedback" id="q"></p><div class="pick" id="ks">${[2, 4, 5, 10, 25].map(k => `<button type="button" data-k="${k}">× ${k}</button>`).join("")}</div><div class="say" id="s2" aria-live="polite"></div></div><div id="z"></div>`;
  let d = 100;
  const comma = () => {
    const n = Math.min(9999, Math.max(1, Math.floor(+$("#n").value) || 1)), k = String(d).length - 1, t = String(n).padStart(4, "0"), need = Math.max(String(n).length, k + 1), W = 92, x0 = 400 - need * W / 2, dg = t.slice(-need).padStart(need, "0");
    box.querySelectorAll("[data-d]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.d === d));
    $("#g").innerHTML = `<rect width="800" height="250" fill="#fff3df"/>${[...dg].map((c, i) => { const added = i < need - String(n).length, dec = i >= need - k; return `<g><rect x="${x0 + i * W + 6}" y="50" width="${W - 16}" height="104" rx="14" fill="${added ? "#f1ecf8" : "#fff"}" stroke="${dec ? "#ff6b6b" : "#3a86ff"}" stroke-width="5"/>${T(x0 + (i + .5) * W - 2, 124, c, added ? "#8a83a3" : I, 60)}</g>`; }).join("")}<g id="cm" style="transition:transform .8s cubic-bezier(.5,0,.3,1);transform:translateX(${x0 + (need - k) * W - 2}px)"><circle cy="172" r="15" fill="#d6322d"/><path d="M8 176Q6 196 -10 204" stroke="#d6322d" stroke-width="9" fill="none" stroke-linecap="round"/></g>${T(400, 234, `${["رقم واحد", "رقمان", "ثلاثة أرقام"][k - 1]} بعد الفاصلة`, "#8a3b00", 22)}`;
    $("#s").innerHTML = `${L(`${F(n, d)} = ${f(n / d) === dg.slice(0, need - k) + "," + dg.slice(need - k) ? f(n / d) : dg.slice(0, need - k) + "," + dg.slice(need - k) + (Number.isInteger(n / d) || f(n / d) ? " = " + f(n / d) : "")}`)} : المقام ${d} فيه ${["صفر واحد", "صفران", "ثلاثة أصفار"][k - 1]}.`;
  };
  $("#n").oninput = comma; box.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { d = +b.dataset.d; comma(); }); comma();
  const FR = [[1, 2, 5], [3, 4, 25], [2, 5, 2], [7, 10, 10], [9, 20, 5], [6, 25, 4]]; let g = 0, ok = false;
  $("#fs").innerHTML = FR.map((x, i) => `<button type="button" data-f="${i}">${F(x[0], x[1])}</button>`).join("");
  const mach = () => {
    const [a, b, k] = FR[g], p = i => `${190 + 100 * Math.sin(2 * Math.PI * i / b)} ${135 - 100 * Math.cos(2 * Math.PI * i / b)}`, c = Math.round(a / b * 100);
    box.querySelectorAll("[data-f]").forEach((e, i) => e.setAttribute("aria-pressed", i === g));
    $("#m").innerHTML = `<rect width="800" height="270" fill="#f1ebff"/>${Array.from({length: b}, (_, i) => `<path d="M190 135L${p(i)}A100 100 0 0 1 ${p(i + 1)}Z" fill="${i < a ? "#ffb347" : "#fff"}" stroke="${I}" stroke-width="3"/>`).join("")}${T(400, 148, ok ? "=" : "؟", "#d6322d", 60)}<g transform="translate(500 25)">${Array.from({length: 100}, (_, i) => `<rect x="${Math.floor(i / 10) * 22}" y="${i % 10 * 22}" width="22" height="22" fill="${ok && i < c ? "#ffb347" : "#fff"}" stroke="${I}" stroke-width="1.5" style="transition:fill .4s ${i * 8}ms"/>`).join("")}</g>`;
    $("#q").innerHTML = ok ? L(`${F(a, b)} = ${F(a * k, b * k)} = ${f(a / b)}`) : `في أيّ عدد أضرب ${b} لأجد 10 أو 100؟`;
  };
  box.querySelectorAll("[data-f]").forEach(e => e.onclick = () => { g = +e.dataset.f; ok = false; mach(); $("#s2").textContent = "أختار العدد الذي أضرب فيه البسط والمقام."; });
  box.querySelectorAll("[data-k]").forEach(e => e.onclick = () => { const [a, b] = FR[g], k = +e.dataset.k, r = b * k; if (r === 10 || r === 100) { ok = true; const keep = FR[g][2]; FR[g][2] = k; mach(); FR[g][2] = keep; $("#s2").textContent = `🎉 ${a} × ${k} = ${a * k} و${b} × ${k} = ${r}. الجزء الملوّن بقي نفسه.`; } else $("#s2").textContent = `❌ ${b} × ${k} = ${r}. أبحث عن 10 أو 100.`; });
  mach(); $("#s2").textContent = "أختار العدد الذي أضرب فيه البسط والمقام.";
  ASH.quiz($("#z"), "أكتب العدد العشري", i => { const a = R([3, 7, 9, 13, 21]), S = [[a, 10], [a, 100], [a * 10 + 4, 100], [R([1, 2, 3, 4]), 5], [R([1, 3]), 4], [R([3, 7, 9, 11]), 20]][i], [n, q] = S, k = q <= 5 ? (q === 5 ? 2 : 25) : q === 20 ? 5 : 1; return {q: `${L(F(n, q))} = ؟`, a: n / q, how: k > 1 ? `${n} × ${k} = ${n * k} و${q} × ${k} = ${q * k}، إذن العدد ${f(n / q)}` : `${n} ÷ ${q} = ${f(n / q)}`, tip: k > 1 ? `أضرب البسط والمقام لأجد مقامًا ${q * k}.` : "عدد أصفار المقام هو عدد الأرقام بعد الفاصلة."}; });
}
