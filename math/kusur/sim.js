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
    <h2>الضفدع يحصر الكسر</h2><div class="stage"><svg viewBox="0 0 840 170" role="img" aria-label="ضفدع يقفز على مستقيم عدديّ من 0 إلى 5"><rect width="840" height="170" rx="18" fill="#dff5ff"/><rect y="112" width="840" height="58" fill="#8fd3f4"/><g id="nl"></g><g id="fg" style="transition:transform .28s cubic-bezier(.3,1.5,.6,1)"><text text-anchor="middle" font-size="40">🐸</text></g></svg><div class="ctrl"><label>البسط <select id="n3">${opt(1, 20, 7)}</select></label><label>المقام <select id="d3">${opt(2, 10, 3)}</select></label><button class="btn small mint" id="jump">🐸 أقفز!</button></div><div class="say" id="s3" aria-live="polite">أتوقّع أوّلًا: بين أيّ عددين صحيحين سيتوقّف الضفدع؟</div></div>
    <h2>تحدّي المقارنة</h2><div class="stage"><p class="feedback" id="q"></p><div class="ctrl"><button class="btn small" data-v="-1">أصغر من</button><button class="btn small mint" data-v="0">يساوي</button><button class="btn small blue" data-v="1">أكبر من</button></div><p class="feedback" id="r" aria-live="polite"></p></div>`;
  const kind = (n, d) => n % d === 0 ? `يساوي العدد الصحيح ${n / d}` : n < d ? "كسر فعلي" : "كسر غير فعلي";
  const draw = () => {
    const [n, d, m, e] = ["n1", "d1", "n2", "d2"].map(i => +$("#" + i).value), max = Math.max(1, Math.ceil(n / d), Math.ceil(m / e));
    if (mode === "pizza") { $("#g").setAttribute("viewBox", "0 0 840 340"); $("#g").innerHTML = pies(n, d, "#e34f4f", 85, Math.max(1, Math.ceil(n / d))) + pies(m, e, "#3a86ff", 255, Math.max(1, Math.ceil(m / e))); } else { $("#g").setAttribute("viewBox", "0 0 840 180"); $("#g").innerHTML = bar(n, d, "#ff6b6b", 12, max) + bar(m, e, "#3a86ff", 108, max); }
    const c = Math.sign(n * e - m * d); let t = `${fr(n, d)} ${kind(n, d)}، و${fr(m, e)} ${kind(m, e)}.<br>${fr(n, d)} ${c < 0 ? "أصغر من" : c > 0 ? "أكبر من" : "يساوي"} ${fr(m, e)}`;
    t += d === e ? `<br>الجمع: <bdi dir="rtl">${fr(n, d)} + ${fr(m, e)} = ${fr(n + m, d)}</bdi>${c >= 0 ? ` &nbsp; الطرح: <bdi dir="rtl">${fr(n, d)} − ${fr(m, e)} = ${fr(n - m, d)}</bdi>` : ""}` : "<br>للجمع والطرح أختار نفس المقام للكسرين.";
    $("#s").innerHTML = t;
  };
  box.querySelectorAll(".ctrl select").forEach(s => s.onchange = draw);
  box.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { mode = b.dataset.m; box.querySelectorAll("[data-m]").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
  let A, ok = 0, k = 0; const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const ask = () => { const t = R(0, 2), d = R(3, 12), n = R(1, 11); A = t === 0 ? [n, d, R(1, 11), d] : t === 1 ? [n, d, n, R(3, 12)] : [d, d, 1, 1]; $("#q").innerHTML = `${fr(A[0], A[1])} &nbsp; ... &nbsp; ${fr(A[2], A[3])}`; };
  box.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { const c = Math.sign(A[0] * A[3] - A[2] * A[1]), g = +b.dataset.v === c; ok += g; k++; $("#r").innerHTML = `<span class="${g ? "ok" : "ko"}">${g ? "✅ أحسنت!" : "❌ لا."}</span> ${fr(A[0], A[1])} ${["أصغر من", "يساوي", "أكبر من"][c + 1]} ${fr(A[2], A[3])} · النتيجة ${ok} من ${k}`; ask(); });
  // الضفدع : كلّ قفزة جزء من الوحدة
  let tm; const X = v => 40 + v * 152, frog = v => $("#fg").style.transform = `translate(${X(v)}px,104px)`;
  const road = () => { clearInterval(tm); const d = +$("#d3").value; $("#nl").innerHTML = `<path d="M20 112H820" stroke="#2b2350" stroke-width="5"/>` + Array.from({length: 5 * d + 1}, (_, i) => { const w = i % d === 0; return `<path d="M${X(i / d)} ${w ? 100 : 106}V${w ? 126 : 118}" stroke="#2b2350" stroke-width="${w ? 5 : 2}"/>${w ? `<text x="${X(i / d)}" y="154" text-anchor="middle" font-size="25" font-weight="800" fill="#2b2350">${i / d}</text>` : ""}`; }).join(""); frog(0); $("#jump").disabled = false; };
  $("#n3").onchange = $("#d3").onchange = () => { road(); $("#s3").textContent = "أتوقّع ثمّ أضغط على «أقفز!»."; };
  $("#jump").onclick = () => {
    const n = +$("#n3").value, d = +$("#d3").value, q = Math.floor(n / d), r = n % d; if (n / d > 5) return $("#s3").textContent = "الكسر أكبر من 5: يخرج الضفدع من البركة! أختار بسطًا أصغر أو مقامًا أكبر.";
    road(); $("#jump").disabled = true; let i = 0;
    tm = setInterval(() => { frog(++i / d); $("#s3").innerHTML = `القفزة ${i}: ${fr(i, d)}`; if (i < n) return; clearInterval(tm); $("#jump").disabled = false;
      $("#s3").innerHTML = r ? `✅ ${fr(n, d)} أكبر من ${q} وأصغر من ${q + 1}.<br><bdi dir="rtl">${fr(n, d)} = ${q ? q + " + " : ""}${fr(r, d)}</bdi>` : `✅ توقّف الضفدع على العدد الصحيح ${q}: <bdi dir="rtl">${fr(n, d)} = ${q}</bdi>`; }, 330);
  };
  road(); draw(); ask();
}
