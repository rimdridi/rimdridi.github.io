/* مخبر الكسور: أقارن، أجمع وأطرح بالأشرطة */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s);
  const fr = (n, d) => `<span class="fr"><i>${n}</i><i>${d}</i></span>`, opt = (a, b, v) => Array.from({length: b - a + 1}, (_, i) => `<option${a + i === v ? " selected" : ""}>${a + i}</option>`).join("");
  const bar = (n, d, c, y, max = 2) => { const w = 800 / max / d; return Array.from({length: d * max}, (_, i) => `<rect x="${20 + i * w}" y="${y}" width="${w}" height="54" fill="${i < n ? c : "#fff"}" stroke="#2b2350" stroke-width="2"/>`).join("") + `<path d="M${20 + 800 / max} ${y - 8}v70" stroke="#2b2350" stroke-width="6"/>`; };
  // pizzas : les parts prises gardent leur garniture
  const pizza = (n, d, c, x, y, r) => { const p = a => `${x + r * Math.sin(a)} ${y - r * Math.cos(a)}`, w = 2 * Math.PI / d; return `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="#f2f4fa" stroke="#c4cbdd" stroke-width="3"/>` + Array.from({length: d}, (_, i) => { const m = (i + .5) * w, on = i < n; return `<g${on ? ` class="pop" style="animation-delay:${i * .06}s"` : ""}><path d="M${x} ${y}L${p(i * w)}A${r} ${r} 0 0 1 ${p((i + 1) * w)}Z" fill="${on ? "#ffd166" : "#fff"}" stroke="${on ? "#c77d2e" : "#c4cbdd"}" stroke-width="3"/>${on ? `<circle cx="${x + r * .66 * Math.sin(m)}" cy="${y - r * .66 * Math.cos(m)}" r="${r * .13}" fill="${c}"/><circle cx="${x + r * .36 * Math.sin(m)}" cy="${y - r * .36 * Math.cos(m)}" r="${r * .07}" fill="#2f9e44"/>` : ""}</g>`; }).join(""); };
  const pies = (n, d, c, y, k) => Array.from({length: k}, (_, i) => pizza(Math.max(0, Math.min(d, n - i * d)), d, c, k === 1 ? 420 : 840 / k * (i + .5), y, Math.min(72, 380 / k))).join("");
  let mode = "pizza";
  box.innerHTML = `<h2>مخبر الكسور</h2><div class="stage"><div class="pick"><button data-m="pizza" aria-pressed="true">🍕 بيتزا</button><button data-m="bar" aria-pressed="false">▭ أشرطة</button></div><svg viewBox="0 0 840 180" id="g" role="img" aria-label="شريطان يمثّلان الكسرين، والخطّ الغليظ يمثّل الوحدة"></svg>
    <div class="ctrl"><label>الكسر الأحمر: البسط <select id="n1">${opt(1, 12, 3)}</select></label><label>المقام <select id="d1">${opt(2, 12, 8)}</select></label></div>
    <div class="ctrl"><label>الكسر الأزرق: البسط <select id="n2">${opt(1, 12, 2)}</select></label><label>المقام <select id="d2">${opt(2, 12, 8)}</select></label></div>
    <div class="say" id="s" aria-live="polite"></div></div>
    <h2>تحدّي المقارنة</h2><div class="stage"><p class="feedback" id="q"></p><div class="ctrl"><button class="btn small" data-v="-1">أصغر من</button><button class="btn small mint" data-v="0">يساوي</button><button class="btn small blue" data-v="1">أكبر من</button></div><p class="feedback" id="r" aria-live="polite"></p></div>`;
  const kind = (n, d) => n % d === 0 ? `يساوي العدد الصحيح ${n / d}` : n < d ? "كسر فعلي" : "كسر غير فعلي";
  const draw = () => {
    const [n, d, m, e] = ["n1", "d1", "n2", "d2"].map(i => +$("#" + i).value), max = Math.max(1, Math.ceil(n / d), Math.ceil(m / e));
    if (mode === "pizza") { $("#g").setAttribute("viewBox", "0 0 840 340"); $("#g").innerHTML = pies(n, d, "#e34f4f", 85, Math.max(1, Math.ceil(n / d))) + pies(m, e, "#3a86ff", 255, Math.max(1, Math.ceil(m / e))); } else { $("#g").setAttribute("viewBox", "0 0 840 180"); $("#g").innerHTML = bar(n, d, "#ff6b6b", 12, max) + bar(m, e, "#3a86ff", 108, max); }
    const c = Math.sign(n * e - m * d); let t = `${fr(n, d)} ${kind(n, d)}، و${fr(m, e)} ${kind(m, e)}.<br>${fr(n, d)} ${c < 0 ? "أصغر من" : c > 0 ? "أكبر من" : "يساوي"} ${fr(m, e)}`;
    t += d === e ? `<br>الجمع: ${fr(n, d)} + ${fr(m, e)} = ${fr(n + m, d)}${c >= 0 ? ` &nbsp; الطرح: ${fr(n, d)} − ${fr(m, e)} = ${fr(n - m, d)}` : ""}` : "<br>للجمع والطرح أختار نفس المقام للكسرين.";
    $("#s").innerHTML = t;
  };
  box.querySelectorAll(".ctrl select").forEach(s => s.onchange = draw);
  box.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { mode = b.dataset.m; box.querySelectorAll("[data-m]").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
  let A, ok = 0, k = 0; const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const ask = () => { const t = R(0, 2), d = R(3, 12), n = R(1, 11); A = t === 0 ? [n, d, R(1, 11), d] : t === 1 ? [n, d, n, R(3, 12)] : [d, d, 1, 1]; $("#q").innerHTML = `${fr(A[0], A[1])} &nbsp; ... &nbsp; ${fr(A[2], A[3])}`; };
  box.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { const c = Math.sign(A[0] * A[3] - A[2] * A[1]), g = +b.dataset.v === c; ok += g; k++; $("#r").innerHTML = `<span class="${g ? "ok" : "ko"}">${g ? "✅ أحسنت!" : "❌ لا."}</span> ${fr(A[0], A[1])} ${["أصغر من", "يساوي", "أكبر من"][c + 1]} ${fr(A[2], A[3])} · النتيجة ${ok} من ${k}`; ask(); });
  draw(); ask();
}
