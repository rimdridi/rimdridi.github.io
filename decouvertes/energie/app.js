/* مدينة الطاقة: لعبة مبسّطة. الوحدات والأسعار رمزيّة وليست أرقامًا حقيقيّة */
{
  // nom, icône, coût, max, explication
  const T = {sol: ["ألواح شمسيّة", "☀️", 1, 6, "تحوّل ضوء الشمس إلى كهرباء. لا تنتج شيئًا في الليل."], win: ["توربين رياح", "🌬️", 2, 4, "تدير الرياح الشفرات فيدور المولّد. لا كهرباء دون رياح."], dam: ["سدّ مائي", "💧", 4, 1, "ينزل الماء بقوّة فيدير توربينًا. إنتاجه منتظم، ويحتاج إلى مياه."], gas: ["محطّة غاز", "🔥", 3, 2, "يحترق الغاز فيسخّن الماء ويدير بخاره التوربين. تعمل دائمًا لكنّها تطلق ثاني أكسيد الكربون."], bat: ["بطّاريّة", "🔋", 2, 2, "تخزّن الفائض من الكهرباء لنستعمله لاحقًا."], led: ["مصابيح مقتصدة", "💡", 1, 1, "نفس الضوء بكهرباء أقلّ: أنظف طاقة هي التي لا نهدرها."]};
  const BUDGET = 14, KEY = Object.keys(T);
  DECO({
    html: `<h2>أضيء المدينة يومًا كاملًا</h2><div class="stage"><svg viewBox="0 0 900 430" id="g" role="img" aria-label="مدينة ومصادر الطاقة"></svg>
      <div class="ctrl"><label>الساعة <input type="range" id="h" min="0" max="23" value="12" aria-label="الساعة"> <b id="hv"></b></label><label>الطقس <select id="m"><option value="0">مشمس ورياحه خفيفة</option><option value="1">غائم ورياحه قويّة</option></select></label></div>
      <div class="nums" id="shop"></div><p class="feedback" id="bud" aria-live="polite"></p>
      <div class="nums"><div><b id="pr"></b>الإنتاج الآن</div><div><b id="de"></b>حاجة المدينة</div><div><b id="st"></b>المخزون في البطّاريّة</div></div>
      <div class="ctrl"><button class="btn mint" id="go">▶ أجرّب 24 ساعة</button><button class="btn small alt" id="rs">أبدأ من جديد</button></div><div class="say" id="s" aria-live="polite">لديّ ${BUDGET} قطعة 🪙. أختار مصادر الطاقة، ثمّ أجرّب يومًا كاملًا. التحدّي: مدينة مضاءة دائمًا دون غاز!</div></div>
      <h2>الطاقة تتحوّل</h2><div class="stage"><div class="pick" id="ap"></div><div id="cv"></div></div>`,
    facts: ["الطاقة لا تختفي: تتحوّل من شكل إلى آخر.", "الشمس والرياح والماء طاقات متجدّدة، أمّا الغاز والنفط والفحم فتنفد.", "طواحين الهواء استعملها الإنسان منذ قرون لطحن الحبوب.", "تعتمد تونس اليوم أساسًا على الغاز الطبيعي لإنتاج الكهرباء، ولها توربينات رياح في الهوّاريّة ومنطقة بنزرت."],
    quiz: [["أيّ مصدر طاقته متجدّدة؟", ["النفط", "الرياح", "الفحم"], 1, "الرياح لا تنفد مهما استعملناها."], ["ماذا يحوّل المصباح الكهربائي؟", ["الكهرباء إلى ضوء وحرارة", "الضوء إلى ماء", "الرياح إلى صوت"], 0, "المصباح المقتصد يضيّع حرارة أقلّ."], ["متى لا تنتج الألواح الشمسيّة؟", ["عند الظهر", "في الليل", "في الصيف"], 1, "لذلك نحتاج إلى التخزين أو إلى مصادر أخرى."], ["كيف أقتصد في الطاقة؟", ["أترك النور مضاءً", "أفتح الثلّاجة طويلًا", "أطفئ النور عند الخروج"], 2, "حركة بسيطة، وأثرها كبير إذا فعلها الجميع."]]
  });
  const $ = id => document.getElementById(id), n = Object.fromEntries(KEY.map(k => [k, 0])); let stock = 0, timer = null, out = false;
  const spent = () => KEY.reduce((a, k) => a + n[k] * T[k][2], 0);
  const sunAt = h => Math.max(0, Math.sin((h - 6) / 12 * Math.PI)), need = h => Math.round(((h >= 18 || h < 1) ? 60 : h < 6 ? 25 : 45) * (n.led ? .75 : 1));
  const prod = h => { const c = +$("m").value; return {sol: n.sol * 30 * sunAt(h) * (c ? .35 : 1), win: n.win * (c ? 20 : 8), dam: n.dam * 20, gas: n.gas * 40}; };
  const sum = p => Math.round(p.sol + p.win + p.dam + p.gas), cap = () => n.bat * 150;
  const spin = CALM ? "" : `<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="DURs" repeatCount="indefinite"/>`;
  const draw = () => {
    const h = +$("h").value, c = +$("m").value, sun = sunAt(h), p = prod(h), night = sun < .05, a = (h - 6) / 12 * Math.PI, sky = night ? "#171a45" : sun < .5 ? "#f7c08a" : c ? "#b9c7d6" : "#bfe8ff";
    const lit = timer ? !out : sum(p) + stock >= need(h);
    let o = `<rect width="900" height="430" fill="${sky}"/>` + (night ? Array.from({length: 40}, (_, i) => `<circle cx="${i * 97 % 900}" cy="${i * 53 % 200}" r="1.6" fill="#fff"/>`).join("") + '<circle cx="760" cy="70" r="28" fill="#f6f1cf"/>' : `<circle cx="${450 - 380 * Math.cos(a)}" cy="${270 - 220 * Math.sin(a)}" r="34" fill="#ffc93c"/>`) + (c ? [150, 420, 690].map(x => `<g fill="#fff" opacity=".9"><ellipse cx="${x}" cy="70" rx="70" ry="24"/><ellipse cx="${x + 20}" cy="52" rx="36" ry="24"/></g>`).join("") : "");
    o += `<path d="M0 300Q200 240 430 290T900 270V430H0Z" fill="${night ? "#28543b" : "#7ed957"}"/>`;
    // ville
    [[600, 110], [650, 150], [705, 90], [755, 130], [810, 100]].forEach(([x, H], i) => { o += `<rect x="${x}" y="${330 - H}" width="44" height="${H}" fill="${["#ff8a80", "#8c9eff", "#ffd180", "#80cbc4", "#ce93d8"][i]}" stroke="#2b2350" stroke-width="3"/>`; for (let y = 340 - H; y < 315; y += 24) [8, 26].forEach(d => o += `<rect x="${x + d}" y="${y}" width="10" height="13" fill="${lit ? "#fff59d" : "#37344f"}"/>`); });
    o += `<path d="M590 330H870" stroke="#2b2350" stroke-width="5"/>`;
    for (let i = 0; i < n.sol; i++) { const x = 30 + i % 3 * 70, y = 345 + (i / 3 | 0) * 40; o += `<path d="M${x} ${y + 26}L${x + 14} ${y}H${x + 62}L${x + 48} ${y + 26}Z" fill="#22409a" stroke="#dfe8ff" stroke-width="2"/><path d="M${x + 30} ${y}L${x + 16} ${y + 26}M${x + 46} ${y}L${x + 32} ${y + 26}M${x + 7} ${y + 13}H${x + 55}" stroke="#9db8ff" stroke-width="1.5"/>`; }
    for (let i = 0; i < n.win; i++) { const x = 270 + i * 62; o += `<path d="M${x} 330L${x - 3} 200H${x + 3}Z" fill="#fff" stroke="#8a90a8" stroke-width="2"/><g transform="translate(${x} 200)"><g>${[0, 120, 240].map(r => `<path d="M0 0Q9 -20 0 -52Q-7 -20 0 0" fill="#fff" stroke="#8a90a8" stroke-width="2" transform="rotate(${r})"/>`).join("")}${spin.replace("DUR", c ? 1.5 : 5)}</g></g>`; }
    if (n.dam) o += `<path d="M30 255H140V320H30Z" fill="#4aa8e8"/><path d="M140 245H162L178 325H140Z" fill="#b5b5c3" stroke="#6d6d80" stroke-width="3"/><path d="M174 300Q215 305 225 335" stroke="#4aa8e8" stroke-width="9" fill="none"/>`;
    for (let i = 0; i < n.gas; i++) { const x = 290 + i * 100; o += `<rect x="${x}" y="365" width="80" height="45" fill="#9a8f9f" stroke="#2b2350" stroke-width="3"/><rect x="${x + 50}" y="325" width="18" height="42" fill="#c96a5a" stroke="#2b2350" stroke-width="3"/><g fill="#6b6675" opacity=".6"><circle cx="${x + 60}" cy="312" r="11"/><circle cx="${x + 74}" cy="296" r="14"/></g>`; }
    for (let i = 0; i < n.bat; i++) { const x = 520 + i * 60, k = cap() ? stock / cap() : 0; o += `<rect x="${x + 14}" y="352" width="16" height="7" fill="#2b2350"/><rect x="${x}" y="358" width="44" height="58" rx="6" fill="#fff" stroke="#2b2350" stroke-width="4"/><rect x="${x + 5}" y="${411 - 48 * k}" width="34" height="${48 * k}" fill="#2ec4a6"/>`; }
    $("g").innerHTML = o; $("hv").textContent = h + ":00"; $("pr").textContent = sum(p) + " ⚡"; $("de").textContent = need(h) + " ⚡"; $("st").textContent = Math.round(stock) + " ⚡";
  };
  const shop = () => {
    $("shop").innerHTML = KEY.map(k => `<div title="${T[k][4]}"><span style="font-size:34px">${T[k][1]}</span><br><strong>${T[k][0]}</strong><br>${"🪙".repeat(T[k][2])}<br><span class="ch"><button data-k="${k}" data-v="-1" aria-label="أنقص ${T[k][0]}"${n[k] && !timer ? "" : " disabled"}>−</button><b style="font-size:20px;align-self:center">${n[k]}</b><button data-k="${k}" data-v="1" aria-label="أضيف ${T[k][0]}"${n[k] < T[k][3] && spent() + T[k][2] <= BUDGET && !timer ? "" : " disabled"}>+</button></span></div>`).join("");
    $("bud").textContent = `بقي لي ${BUDGET - spent()} من ${BUDGET} 🪙`;
  };
  $("shop").onclick = e => { const b = e.target.closest("[data-k]"); if (!b || b.disabled) return; n[b.dataset.k] += +b.dataset.v; stock = 0; $("s").textContent = T[b.dataset.k][1] + " " + T[b.dataset.k][4]; shop(); draw(); };
  const lock = v => ["h", "m", "go", "rs"].forEach(i => $(i).disabled = v);
  // bilan : la batterie démarre avec ce qu'elle aurait gardé de la veille (journée d'échauffement)
  const hour = h => { const d = sum(prod(h)) - need(h); if (d < 0 && stock + d < 0) { stock = 0; return false; } stock = Math.min(cap(), stock + d); return true; };
  $("go").onclick = () => {
    stock = 0; for (let i = 6; i < 30; i++) hour(i % 24);
    let i = 0, ok = 0; const dark = [];
    timer = setInterval(() => {
      if (i === 24) { clearInterval(timer); timer = null; lock(false); shop(); draw(); const list = dark.length ? ` انقطعت الكهرباء في الساعات: ${dark.map(x => x % 24).join("، ")}.` : ""; $("s").textContent = ok === 24 ? (n.gas ? "👏 المدينة مضاءة 24 ساعة، لكنّ محطّة الغاز أطلقت ثاني أكسيد الكربون. هل أنجح دونها؟" : "🏆 رائع! 24 ساعة من الضوء بطاقة متجدّدة فقط. هل أنجح أيضًا في الطقس الآخر؟") : `أُضيئت المدينة ${ok} من 24 ساعة.${list} ${dark.some(x => x % 24 >= 18 || x % 24 < 6) ? "أفكّر في الليل: من ينتج أو يخزّن؟" : "أحتاج إلى إنتاج أكبر في النهار."}`; return; }
      const h = (6 + i) % 24; $("h").value = h; out = !hour(h); out ? dark.push(6 + i) : ok++; draw(); i++;
    }, 260); lock(true); shop();
  };
  $("rs").onclick = () => { KEY.forEach(k => n[k] = 0); stock = 0; shop(); draw(); $("s").textContent = "مدينة جديدة! أختار مصادر الطاقة."; };
  $("h").oninput = $("m").onchange = () => { stock = 0; draw(); }; shop(); draw();
  const A = [["📻", "الراديو", "كهربائيّة", "صوتيّة"], ["🚲", "الدرّاجة", "عضليّة", "حركيّة"], ["🔦", "المصباح اليدوي", "كيميائيّة في البطّاريّة", "ضوئيّة"], ["♨️", "السخّان الشمسي", "ضوئيّة من الشمس", "حراريّة"], ["🚗", "السيّارة", "كيميائيّة في البنزين", "حركيّة"], ["🌀", "المروحة", "كهربائيّة", "حركيّة"]];
  const conv = i => { const a = A[i]; $("ap").querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", i === j)); $("cv").innerHTML = `<div class="ctrl" style="font-weight:800;font-size:21px"><span class="k">طاقة ${a[2]}</span> ⬅ <span style="font-size:70px">${a[0]}</span> ⬅ <span class="k">طاقة ${a[3]}</span></div><p class="feedback">يحوّل ${a[1]} الطاقة، ويضيع جزء منها دائمًا في شكل حرارة.</p>`.replace("يحوّل الدرّاجة", "تحوّل الدرّاجة").replace("يحوّل السيّارة", "تحوّل السيّارة").replace("يحوّل المروحة", "تحوّل المروحة").replace(a[3] === "حراريّة" ? "ويضيع جزء منها دائمًا في شكل حرارة" : "\0", "ويسخّن بها الماء"); };
  $("ap").innerHTML = A.map((a, i) => `<button data-i="${i}">${a[0]} ${a[1]}</button>`).join(""); $("ap").onclick = e => { const b = e.target.closest("button"); if (b) conv(+b.dataset.i); }; conv(0);
}
