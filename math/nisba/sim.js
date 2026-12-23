/* 1) بطّاريّة المئة : النسبة والجزء. 2) متجر التخفيضات : 6 حرفاء */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), f = v => String(Math.round(v * 100) / 100).replace(".", ","), R = a => a[Math.floor(Math.random() * a.length)];
  box.innerHTML = `<h2>البطّاريّة والمئة مربّع</h2><div class="stage"><svg viewBox="0 0 800 320" role="img" aria-label="شبكة من مئة مربّع وبطّاريّة تمتلئ بنفس النسبة"><rect width="800" height="320" fill="#f1ebff"/><g id="gr"></g>
      <rect x="600" y="22" width="50" height="16" rx="5" fill="#2b2350"/><rect x="545" y="36" width="160" height="262" rx="24" fill="#fff" stroke="#2b2350" stroke-width="8"/><rect id="lv" x="555" y="46" width="140" height="242" rx="16" style="transition:y .4s,height .4s,fill .4s"/><text id="lt" x="625" y="182" text-anchor="middle" font-size="44" font-weight="800" fill="#2b2350"></text><g id="pt" font-weight="800" fill="#2b2350" font-size="26" text-anchor="middle"></g></svg>
      <div class="ctrl"><label>النسبة: <input type="range" id="p" min="0" max="100" value="25" step="1"></label><label>الكلّ: <select id="n"><option>40</option><option selected>200</option><option>350</option><option>600</option><option>1000</option></select></label></div>
      <div class="pick">${[10, 25, 50, 75, 100].map(v => `<button type="button" data-p="${v}">${v} %</button>`).join("")}</div><div class="say" id="s" aria-live="polite"></div></div>
    <h2>متجر التخفيضات</h2><div class="stage"><svg viewBox="0 0 800 300" role="img" aria-label="واجهة متجر فيها سلعة وبطاقة تخفيض"><rect width="800" height="300" fill="#dff1ff"/><rect y="262" width="800" height="38" fill="#c98a55"/><rect x="60" y="62" width="680" height="200" fill="#fff7e8" stroke="#a8734a" stroke-width="8"/>${Array.from({length: 10}, (_, i) => `<path d="M${45 + i * 71} 26H${116 + i * 71}V72A35 28 0 0 1 ${45 + i * 71} 72Z" fill="${i % 2 ? "#fff" : "#ff6b6b"}" stroke="#d9d2e3" stroke-width="2"/>`).join("")}<rect x="300" y="222" width="200" height="40" rx="8" fill="#7c5cff"/><g id="it"></g><g transform="translate(610 112)"><g id="tg"></g></g><g id="cu" style="transition:transform .9s"></g></svg>
      <p class="feedback" id="q"></p><div class="ctrl"><label>يدفع: <input type="number" id="a" inputmode="decimal" step="any" min="0"></label> د <button class="btn small mint" id="ok">✔ أتحقّق</button><button class="btn small alt" id="hp">💡 مساعدة</button><button class="btn small" id="nx">🛍️ حريف جديد</button></div><div class="say" id="z" aria-live="polite"></div></div>`;

  function draw() {
    const p = +$("#p").value, n = +$("#n").value, c = p < 20 ? "#e34f4f" : p < 50 ? "#ff9f1c" : "#2ec4a6";
    // تتلوّن المربّعات صفًّا بعد صفّ
    $("#gr").innerHTML = Array.from({length: 100}, (_, i) => `<rect x="${70 + i % 10 * 27}" y="${25 + Math.floor(i / 10) * 27}" width="25" height="25" rx="5" fill="${i < p ? c : "#fff"}" stroke="#8d84b0" stroke-width="1.5"/>`).join("");
    const h = 242 * p / 100; $("#lv").setAttribute("height", h); $("#lv").setAttribute("y", 288 - h); $("#lv").setAttribute("fill", c); $("#lt").textContent = p + " %";
    $("#pt").innerHTML = `<text x="440" y="120">${f(n * p / 100)}</text><path d="M385 138H495" stroke="#2b2350" stroke-width="4"/><text x="440" y="172">${n}</text>`;
    $("#s").innerHTML = `${p} مربّعًا من 100. الجزء: ${n} × ${p} ÷ 100 = ${f(n * p / 100)}`;
    box.querySelectorAll("[data-p]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.p === p));
  }
  $("#p").oninput = $("#n").onchange = draw; box.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { $("#p").value = b.dataset.p; draw(); });

  const G = [["⚽", "كرة", [20, 30, 40]], ["🎒", "محفظة", [60, 80, 90]], ["👟", "حذاء", [70, 90, 120]], ["📚", "مجموعة كتب", [30, 50, 60]], ["🚲", "درّاجة", [200, 300, 360]], ["🧥", "معطف", [100, 140, 150]]];
  let k = 0, won = 0, P, D, done, miss;
  function next() {
    if (k === 6) { k = 0; won = 0; }
    const g = G[k++]; P = R(g[2]); D = R([10, 20, 25, 30, 50]); done = false; miss = 0;
    $("#it").innerHTML = `<g class="dropin"><text x="400" y="216" font-size="112" text-anchor="middle">${g[0]}</text></g><text x="400" y="250" font-size="24" font-weight="800" fill="#fff" text-anchor="middle">${P} د</text>`;
    $("#tg").innerHTML = `<g class="sway"><path d="M-62-30H40L66 0L40 30H-62Z" fill="#ffc93c" stroke="#b98a00" stroke-width="4"/><circle cx="46" r="6" fill="#fff" stroke="#b98a00" stroke-width="3"/><text x="-14" y="11" font-size="32" font-weight="800" text-anchor="middle" fill="#c8322d">-${D}%</text></g>`;
    $("#cu").style.transform = "translate(0,0)"; $("#cu").innerHTML = `<text x="180" y="256" font-size="84" text-anchor="middle">${["🧒", "👧", "👦", "👩", "👨", "🧕"][k - 1]}</text>`;
    $("#q").textContent = `الحريف ${k} من 6: ${g[1]} بـ ${P} د، والتخفيض ${D} %. كم يدفع؟`; $("#a").value = ""; $("#ok").disabled = false; $("#z").textContent = "أحسب التخفيض أوّلًا، ثمّ أطرحه من الثمن.";
  }
  $("#ok").onclick = () => {
    if (done) return; const v = $("#a").value; if (v === "") return $("#z").textContent = "أكتب الثمن أوّلًا.";
    const cut = P * D / 100, r = P - cut;
    if (Math.abs(+v - r) < .001) { done = true; if (!miss) won++; $("#ok").disabled = true; $("#cu").style.transform = "translate(-300px,0)"; $("#z").textContent = `🎉 أحسنت! التخفيض: ${P} × ${D} ÷ 100 = ${f(cut)} د، والثمن: ${P} − ${f(cut)} = ${f(r)} د.${k === 6 ? ` النتيجة: ${won} من 6 من المحاولة الأولى.` : ""}`; }
    else { miss = 1; $("#z").textContent = Math.abs(+v - cut) < .001 ? "❌ هذا هو التخفيض فقط. أطرحه من الثمن." : "❌ ليس هذا الثمن. أحسب التخفيض ثمّ أطرحه."; }
  };
  $("#hp").onclick = () => $("#z").textContent = `10 % من ${P} هي ${P} ÷ 10 = ${f(P / 10)}. أستعملها لأجد ${D} %.`;
  $("#nx").onclick = next; $("#a").onkeydown = e => { if (e.key === "Enter") $("#ok").click(); };
  draw(); next();
}
