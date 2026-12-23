/* نادي الروبوتيك: القطع، التركيب، التوصيل، البرنامج، ثمّ الروبوت في الحلبة */
{
  // pièce : nom, icône, rôle, explication de l'étape
  const P = [
    ["الهيكل السفلي", "🟦", "يحمل كلّ القطع", "أضع الصفيحة الشفّافة على الطاولة وأنزع ورقها الواقي."],
    ["4 محرّكات", "🟨", "تحوّل الكهرباء إلى حركة", "أثبّت محرّكين في كلّ جانب بالبراغي. الأسلاك تتّجه إلى الداخل."],
    ["4 عجلات", "🛞", "تتدحرج على الأرض", "أدفع كلّ عجلة برفق على محور محرّكها حتّى تثبت."],
    ["سائق المحرّكات L298N", "🟥", "يعطي المحرّكات القوّة التي لا يعطيها الأردوينو", "أثبّته في وسط الهيكل. يستقبل أوامر الأردوينو ويغذّي المحرّكات."],
    ["الأعمدة والصفيحة العليا", "🔩", "طابق ثانٍ للقطع", "أركّب الأعمدة المعدنيّة ثمّ أضع فوقها الصفيحة العليا."],
    ["علبة البطّاريّات", "🔋", "مصدر الطاقة", "أثبّت علبة 6 بطّاريّات AA (9 فولط) في الخلف، والقاطع على وضع إيقاف."],
    ["لوحة أردوينو أونو", "🧠", "عقل الروبوت: ينفّذ البرنامج", "أثبّت الأردوينو في الوسط، ومنفذ USB سهل الوصول."],
    ["السيرفو والمستشعر HC-SR04", "👀", "عيون الروبوت ورقبته", "أثبّت السيرفو في المقدّمة وفوقه المستشعر. يقيس المسافة بصوت لا نسمعه."],
    ["الأسلاك", "🔌", "تنقل الكهرباء والأوامر", "أوصل الأسلاك حسب الجدول في الأسفل، والقاطع دائمًا على وضع إيقاف."]
  ];
  const wheel = x => `<g class="whl"><circle cx="${x}" cy="318" r="62" fill="#23222c"/>${Array.from({length: 14}, (_, i) => `<rect x="${x - 6}" y="252" width="12" height="13" rx="2" fill="#3a3947" transform="rotate(${i * 360 / 14} ${x} 318)"/>`).join("")}<circle cx="${x}" cy="318" r="37" fill="#ffb703"/>${[0, 60, 120, 180, 240, 300].map(a => `<path d="M${x - 5} 313L${x} 284L${x + 5} 313Z" fill="#c77d00" transform="rotate(${a} ${x} 318)"/>`).join("")}<circle cx="${x}" cy="318" r="9" fill="#fff"/></g>`;
  const LAYER = [
    `<rect x="170" y="280" width="470" height="14" rx="7" fill="#a9d8f5" stroke="#4d8fb8" stroke-width="3"/>`,
    [250, 560].map(x => `<rect x="${x - 34}" y="294" width="68" height="38" rx="6" fill="#ffd23f" stroke="#b98a00" stroke-width="3"/><circle cx="${x}" cy="314" r="7" fill="#fff" stroke="#b98a00" stroke-width="2"/>`).join(""),
    wheel(250) + wheel(560),
    `<rect x="365" y="236" width="90" height="44" rx="4" fill="#d62839" stroke="#8a1522" stroke-width="3"/><rect x="386" y="212" width="48" height="30" fill="#33323f"/><path d="M394 212V242M404 212V242M414 212V242M424 212V242" stroke="#6d6c7d" stroke-width="3"/>`,
    [190, 330, 480, 620].map(x => `<rect x="${x - 4}" y="196" width="8" height="84" fill="#d9a441" stroke="#8f6716" stroke-width="1.5"/>`).join("") + `<rect x="170" y="184" width="470" height="14" rx="7" fill="#a9d8f5" stroke="#4d8fb8" stroke-width="3"/>`,
    `<rect x="190" y="128" width="130" height="56" rx="7" fill="#2b2a35" stroke="#111" stroke-width="3"/><text x="255" y="163" text-anchor="middle" font-size="19" font-weight="800" fill="#fff">6 × AA</text><rect x="196" y="116" width="26" height="12" rx="3" fill="#e34f4f"/>`,
    `<rect x="345" y="160" width="140" height="24" rx="4" fill="#0a7c86" stroke="#06525a" stroke-width="3"/><rect x="338" y="148" width="30" height="20" fill="#c9ced6"/><rect x="380" y="150" width="90" height="10" fill="#20202a"/><text x="418" y="178" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">ARDUINO UNO</text><circle class="led" cx="476" cy="168" r="4" fill="#7cff6b"/>`,
    `<rect x="556" y="140" width="52" height="44" rx="4" fill="#2458d3" stroke="#153a94" stroke-width="3"/><rect x="574" y="130" width="16" height="12" fill="#fff"/><g class="hd"><rect x="540" y="66" width="88" height="64" rx="12" fill="#22222d"/><circle cx="564" cy="98" r="19" fill="#cfd5de" stroke="#8d94a3" stroke-width="3"/><circle cx="604" cy="98" r="19" fill="#cfd5de" stroke="#8d94a3" stroke-width="3"/><circle cx="564" cy="98" r="9" fill="#3a3947"/><circle cx="604" cy="98" r="9" fill="#3a3947"/><circle cx="561" cy="95" r="3" fill="#fff"/><circle cx="601" cy="95" r="3" fill="#fff"/></g>`,
    `<g fill="none" stroke-width="5" stroke-linecap="round"><path d="M360 160Q300 210 385 240" stroke="#e34f4f"/><path d="M372 156Q316 214 395 240" stroke="#222"/><path d="M440 150Q500 90 548 110" stroke="#ff9f1c"/><path d="M455 150Q510 108 550 122" stroke="#7c5cff"/><path d="M466 184Q520 210 562 172" stroke="#2ec4a6"/><path d="M300 184Q340 205 372 236" stroke="#e34f4f"/><path d="M380 280Q320 300 284 305M440 280Q490 300 526 305" stroke="#3a86ff"/></g>`
  ];
  // composants du schéma : x, y, largeur, hauteur, couleur, nom
  const C = {ard: [300, 170, 200, 130, "#0a7c86", "أردوينو أونو"], drv: [30, 180, 160, 110, "#d62839", "L298N"], son: [590, 40, 180, 74, "#22222d", "المستشعر"], srv: [610, 190, 150, 70, "#2458d3", "السيرفو"], bat: [90, 390, 190, 60, "#2b2a35", "البطّاريّات والقاطع"], mot: [30, 30, 170, 70, "#c98f00", "المحرّكات"]};
  // fils : composants, couleur, tracé, départ, arrivée, note
  const F = [
    ["drv", "ard", "#ff9f1c", "M190 200H300", "ENA · IN1 · IN2", "5 · 2 · 4", "أوامر عجلات اليسار: السرعة والاتّجاه. أنزع غطاءي ENA وENB الصغيرين."],
    ["drv", "ard", "#7c5cff", "M190 225H300", "ENB · IN3 · IN4", "6 · 7 · 8", "أوامر عجلات اليمين."],
    ["drv", "mot", "#3a86ff", "M80 180V100", "OUT1 · OUT2", "محرّكا اليسار", "المحرّكان في نفس الجانب موصولان معًا على التوازي."],
    ["drv", "mot", "#00a6c7", "M150 180V100", "OUT3 · OUT4", "محرّكا اليمين", "إذا دارت عجلة بالعكس، أبدّل سلكيها."],
    ["son", "ard", "#2ec4a6", "M590 70H440V170", "TRIG · ECHO", "12 · 11", "يرسل TRIG الصوت ويستقبل ECHO الصدى."],
    ["son", "ard", "#e34f4f", "M590 92H470V170", "VCC · GND", "5V · GND", "تغذية المستشعر من الأردوينو."],
    ["srv", "ard", "#f4a300", "M610 215H500", "السلك البرتقالي", "9", "إشارة زاوية الرأس."],
    ["srv", "drv", "#b03060", "M650 260V350H60V290", "الأحمر · البنّي", "5V · GND في L298N", "نغذّي السيرفو من مخرج 5V في L298N (وغطاء 5V مركّب)، لأنّه يستهلك كثيرًا."],
    ["bat", "drv", "#d62839", "M130 390V290", "+ · −", "12V · GND", "السلك الموجب يمرّ بالقاطع أوّلًا."],
    ["bat", "ard", "#c1121f", "M260 390V330H340V300", "+ · −", "Vin · GND", "كلّ أسلاك GND تلتقي معًا: هذه أهمّ قاعدة!"]
  ];
  DECO({
    html: `<div class="box"><h3>🎯 مشروعي</h3><p style="margin:0">أركّب روبوتًا بأربع عجلات يرى الحواجز ويتجنّبها وحده. أبدأ هنا على الشاشة، ثمّ أنجزه بالقطع الحقيقيّة <b>مع كهل</b>. المشروع مناسب من 12 سنة.</p></div>
      <h2>1. أركّب الروبوت</h2><div class="stage"><svg class="bot" id="bot" viewBox="0 0 800 410" role="img" aria-label="الروبوت أثناء التركيب"></svg><div class="steps2" id="pr" aria-hidden="true"></div>
        <div class="say" id="as" aria-live="polite"></div><p class="feedback" id="aq"></p><div class="pick" id="ao"></div><div class="ctrl"><button class="btn small mint" id="run" hidden>⚡ أشغّل الروبوت</button><button class="btn small alt" id="re">أعيد التركيب</button></div></div>
      <h2>2. أوصل الأسلاك</h2><div class="stage"><svg viewBox="0 0 800 470" id="wr" role="img" aria-label="مخطّط توصيل الروبوت">${F.map((f, i) => `<path class="wire" data-i="${i}" d="${f[3]}" stroke="${f[2]}"/>`).join("")}${Object.entries(C).map(([k, c]) => `<g class="cmp" data-k="${k}"><rect x="${c[0]}" y="${c[1]}" width="${c[2]}" height="${c[3]}" rx="14" fill="${c[4]}" stroke="#fff" stroke-width="4"/><text x="${c[0] + c[2] / 2}" y="${c[1] + c[3] / 2 + 8}" text-anchor="middle" font-size="21" font-weight="800" fill="#fff">${c[5]}</text></g>`).join("")}</svg>
        <div class="pick" id="wp">${Object.entries(C).map(([k, c]) => `<button data-k="${k}">${c[5]}</button>`).join("")}</div><div id="wt" aria-live="polite"></div></div>
      <h2>3. أبرمج عقله</h2><div class="stage"><div class="ctrl"><label>السرعة <input type="range" id="sp" min="100" max="255" step="5" value="150"> <b id="spv"></b></label><label>مسافة الأمان <input type="range" id="sf" min="10" max="60" step="5" value="30"> <b id="sfv"></b></label><label>مدّة الدوران <input type="range" id="tn" min="200" max="900" step="50" value="500"> <b id="tnv"></b></label></div>
        <pre class="code" id="cd" tabindex="0" aria-label="برنامج الأردوينو"></pre><div class="ctrl"><button class="btn small" id="cp">📋 أنسخ البرنامج</button></div>
        <ol class="steps"><li>أفتح برنامج Arduino IDE على الحاسوب وألصق البرنامج.</li><li>القاطع على وضع إيقاف، ثمّ أوصل الأردوينو بسلك USB.</li><li>أختار اللوحة Arduino Uno والمنفذ، ثمّ أضغط على Upload.</li><li>أنزع سلك USB، أرفع العجلات عن الأرض، وأشغّل القاطع للتجربة الأولى.</li></ol></div>
      <h2>4. أجرّب في الحلبة</h2><div class="stage"><p class="feedback">أضغط على الحلبة لأضيف حاجزًا أو أحذفه. نفس إعداداتي في الأعلى تقود هذا الروبوت!</p><svg viewBox="0 0 800 480" id="ar" role="img" aria-label="حلبة الروبوت" style="border-radius:18px;cursor:crosshair"></svg>
        <div class="nums"><div><b id="ds"></b>يقيس الآن</div><div><b id="st"></b>ماذا يفعل؟</div><div><b id="en"></b>طاقة جمعها</div><div><b id="cr"></b>اصطدامات</div></div>
        <div class="ctrl"><button class="btn small mint" id="go"></button><button class="btn small blue" id="md" aria-pressed="false">🎮 أقوده بنفسي</button><button class="btn small alt" id="rs">حلبة جديدة</button></div>
        <div class="dpad" id="dp" hidden><span></span><button data-m="1,1" aria-label="إلى الأمام">⬆</button><span></span><button data-m="-1,1" aria-label="يسارًا">⬅</button><button data-m="-1,-1" aria-label="إلى الخلف">⬇</button><button data-m="1,-1" aria-label="يمينًا">➡</button></div>
        <p class="tip" id="mt"></p></div>
      <h2>قواعد السلامة</h2><div class="box c-orange"><ul><li>أعمل مع كهل، خاصّة عند استعمال البراغي أو اللحام.</li><li>أطفئ القاطع قبل لمس أيّ سلك، ولا أوصل + مع − مباشرة أبدًا.</li><li>أستعمل بطّاريّات AA. بطّاريّات الليثيوم 18650 يركّبها ويشحنها كهل فقط.</li><li>إذا سخنت قطعة أو شممت رائحة: أقطع الكهرباء فورًا وأنادي كهلًا.</li></ul></div>`,
    facts: ["كلمة «روبوت» جاءت من كلمة تشيكيّة تعني العمل الشاقّ، وظهرت في مسرحيّة سنة 1920.", "الخفّاش يستعمل نفس فكرة المستشعر: يرسل صوتًا ويسمع صداه.", "الجزري، مهندس مسلم من القرن الثاني عشر، صنع آلات تتحرّك وحدها.", "تسير على المرّيخ روبوتات بعجلات تتجنّب الحجارة، تمامًا مثل روبوتي."],
    quiz: [["ما دور لوحة الأردوينو؟", ["تنفّذ البرنامج", "تدير العجلات مباشرة", "تخزّن الطاقة"], 0, "هي عقل الروبوت، وL298N يعطي المحرّكات القوّة."], ["كيف يعرف الروبوت المسافة؟", ["بالضوء", "بزمن عودة الصدى", "بالحرارة"], 1, "كلّما تأخّر الصدى كان الحاجز أبعد."], ["عجلات اليسار إلى الأمام واليمين إلى الخلف: ماذا يفعل؟", ["يتقدّم", "يدور يسارًا", "يدور يمينًا"], 2, "يدور في مكانه نحو اليمين."], ["ماذا أفعل قبل لمس الأسلاك؟", ["أزيد السرعة", "أطفئ القاطع", "أبلّل يديّ"], 1, "السلامة أوّلًا!"], ["يصطدم الروبوت كثيرًا. ماذا أغيّر؟", ["أزيد مسافة الأمان", "أزيد السرعة", "أنزع المستشعر"], 0, "يتوقّف أبكر فيجد الوقت ليدور."]]
  });
  const $ = id => document.getElementById(id);
  // ---------- 1. montage
  let k = 0;
  const bot = (fresh = -1) => {
    $("bot").innerHTML = `<defs><linearGradient id="fl" x2="0" y2="1"><stop stop-color="#eef6ff"/><stop offset="1" stop-color="#d5e6fb"/></linearGradient></defs><rect width="800" height="410" rx="16" fill="url(#fl)"/><path d="M0 380H800" stroke="#8fa3c0" stroke-width="4"/><g class="road">${Array.from({length: 12}, (_, i) => `<rect x="${i * 80}" y="390" width="44" height="6" fill="#b3c2d8"/>`).join("")}</g>` + [0, 1, 3, 4, 5, 6, 7, 8, 2].filter(i => i < k).map(i => `<g class="${i === fresh ? "in" : ""}">${LAYER[i]}</g>`).join("") + `<g id="waves"></g>`;
    $("pr").innerHTML = P.map((_, i) => `<i class="${i < k ? "on" : ""}"></i>`).join("");
  };
  const step = () => {
    $("bot").classList.remove("on"); $("run").hidden = k < P.length;
    if (k === P.length) { $("aq").textContent = "🎉 اكتمل الروبوت! كلّ القطع في مكانها."; $("ao").innerHTML = ""; return; }
    const o = [k]; while (o.length < 3) { const x = Math.floor(Math.random() * P.length); if (!o.includes(x)) o.push(x); } o.sort(() => Math.random() - .5);
    $("aq").textContent = `الخطوة ${k + 1} من ${P.length}: القطعة التالية ${P[k][2]}. ما هي؟`; $("ao").innerHTML = o.map(i => `<button data-i="${i}">${P[i][1]} ${P[i][0]}</button>`).join("");
  };
  $("ao").onclick = e => { const b = e.target.closest("button"); if (!b) return; const i = +b.dataset.i; if (i !== k) { b.disabled = true; $("as").textContent = `❌ «${P[i][0]}»: ${P[i][2]}. ${i < k ? "ركّبناها من قبل." : "ليس دورها بعد."}`; return; } k++; $("as").innerHTML = `✅ <b>${P[i][0]}:</b> ${P[i][3]}`; bot(i); step(); };
  $("run").onclick = () => { $("bot").classList.add("on"); $("waves").innerHTML = [0, 1, 2].map(i => `<path class="wv" style="animation-delay:${i * .4}s" d="M${650 + i * 10} 74q18 24 0 48" fill="none" stroke="#3a86ff" stroke-width="5"/>`).join(""); $("as").textContent = "🤖 بيب بيب! أدير رأسي، أرسل الصوت وأنتظر الصدى. الآن أوصل أسلاكي وأبرمجني!"; };
  $("re").onclick = () => { k = 0; bot(); step(); $("as").textContent = "أختار القطع بالترتيب الصحيح لأبني الروبوت."; }; $("re").onclick();
  // ---------- 2. câblage
  const wire = q => {
    const on = F.map((f, i) => f[0] === q || f[1] === q ? i : -1).filter(i => i >= 0);
    document.querySelectorAll(".wire").forEach((w, i) => w.classList.toggle("on", on.includes(i))); $("wp").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === q));
    $("wt").innerHTML = `<table class="tbl"><tr><th>من</th><th>إلى</th><th>لماذا؟</th></tr>${on.map(i => { const f = F[i]; return `<tr><td><i style="display:inline-block;width:14px;height:14px;border-radius:4px;background:${f[2]}"></i> ${C[f[0]][5]}: <b dir="ltr" style="display:inline-block;white-space:nowrap">${f[4]}</b></td><td>${C[f[1]][5]}: <b dir="ltr" style="display:inline-block;white-space:nowrap">${f[5]}</b></td><td>${f[6]}</td></tr>`; }).join("")}</table>`;
  };
  document.querySelectorAll(".cmp").forEach(g => g.onclick = () => wire(g.dataset.k)); $("wp").onclick = e => { const b = e.target.closest("button"); if (b) wire(b.dataset.k); }; wire("ard");
  // ---------- 3. programme
  const cfg = () => ({speed: +$("sp").value, safe: +$("sf").value, turn: +$("tn").value});
  const code = () => { const c = cfg(); $("spv").textContent = c.speed; $("sfv").textContent = c.safe + " صم"; $("tnv").textContent = c.turn + " م.ث"; $("cd").innerHTML = UI.esc(robotCode(c)).replace(/\/\/.*/g, m => `<i>${m}</i>`); };
  ["sp", "sf", "tn"].forEach(i => $(i).oninput = code); code();
  $("cp").onclick = async () => { try { await navigator.clipboard.writeText(robotCode(cfg())); $("cp").textContent = "✔ نُسخ البرنامج"; } catch { getSelection().selectAllChildren($("cd")); $("cp").textContent = "البرنامج محدّد: Ctrl+C"; } };
  // ---------- 4. arène : 2 unités = 1 cm
  const W = 800, H = 480, R = 26, U = 2; let B, r, coin, crash, got, run = false, man = null, last = 0, plan, look, sense, shown;
  const reset = () => { B = [[260, 120], [520, 330], [620, 110], [170, 360]].map(b => [b[0] + Math.random() * 60 - 30, b[1] + Math.random() * 40 - 20]); r = {x: 400, y: 240, a: -.4}; crash = got = 0; plan = []; look = 0; sense = 0; shown = 200; newCoin(); draw("أستعدّ"); };
  const free = (x, y, m) => x > m && y > m && x < W - m && y < H - m && B.every(b => Math.hypot(Math.max(Math.abs(x - b[0]) - 28, 0), Math.max(Math.abs(y - b[1]) - 28, 0)) > m);
  const newCoin = () => { do coin = [60 + Math.random() * 680, 60 + Math.random() * 360]; while (!free(coin[0], coin[1], 30)); };
  const ray = a => { for (let d = 0; d < 800; d += 4) if (!free(r.x + Math.cos(a) * (R + d), r.y + Math.sin(a) * (R + d), 1)) return d / U; return 400; };
  const see = l => Math.min(ray(r.a + l - .18), ray(r.a + l), ray(r.a + l + .18));
  // plan : suite de [durée s, moteur gauche, moteur droit, tête, texte]
  const tick = t => {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (run) {
      const c = cfg(), v = c.speed * .9; let g = 0, d = 0, txt = "أتقدّم ⬆";
      if (man) { [g, d] = man; look = 0; shown = see(0); txt = g === d ? g > 0 ? "إلى الأمام" : g < 0 ? "إلى الخلف" : "أنتظر" : g > d ? "أدور يمينًا" : "أدور يسارًا"; }
      else if (plan.length) { const p = plan[0]; [g, d, look, txt] = p.slice(1); p[0] -= dt; shown = see(look); if (p[0] <= 0) { plan.shift(); if (!plan.length && p[5]) { const right = see(1.2), left = see(-1.2), s = right > left ? 1 : -1; plan = [[c.turn / 1000, s, -s, 0, s > 0 ? "أدور يمينًا ↻" : "أدور يسارًا ↺"]]; } } }
      else { g = d = 1; look = 0; sense -= dt; if (sense <= 0) { sense = .08; shown = see(0); if (shown <= c.safe) { g = d = 0; plan = [[.2, 0, 0, 0, "حاجز! أتوقّف ✋"], [.3, -1, -1, 0, "أرجع قليلًا ⬇"], [.45, 0, 0, 1.2, "أنظر يمينًا 👀"], [.45, 0, 0, -1.2, "أنظر يسارًا 👀", true]]; } } }
      r.a += (g - d) / 2 * v / 45 * dt; const m = (g + d) / 2 * v * dt, nx = r.x + Math.cos(r.a) * m, ny = r.y + Math.sin(r.a) * m;
      if (free(nx, ny, R)) { r.x = nx; r.y = ny; r.hit = false; } else if (m) { if (!r.hit) { crash++; $("mt").textContent = "💥 اصطدام! المستشعر يرى أمامه فقط، فقد يلمس الجانبُ حاجزًا. أزيد مسافة الأمان أو أنقص السرعة."; } r.hit = true; if (!man) plan = [[.45, -Math.sign(m), -Math.sign(m), 0, "أبتعد"], [.35, 0, 0, 1.2, "أنظر يمينًا 👀"], [.35, 0, 0, -1.2, "أنظر يسارًا 👀", true]]; }
      if (Math.hypot(r.x - coin[0], r.y - coin[1]) < R + 16) { got++; newCoin(); $("mt").textContent = got % 5 ? "⚡ جمعت طاقة!" : `🎉 ${got} طاقات! روبوتك بارع.`; }
      draw(txt, g, d);
    }
    requestAnimationFrame(tick);
  };
  const draw = (txt, g = 0, d = 0) => {
    const c = cfg(), D = Math.min(shown, 150) * U, a = look, near = shown <= c.safe;
    $("ar").innerHTML = `<rect width="${W}" height="${H}" fill="#e6f4ea"/><path d="${Array.from({length: 9}, (_, i) => `M${(i + 1) * 80} 0V${H}`).join("")}${Array.from({length: 5}, (_, i) => `M0 ${(i + 1) * 80}H${W}`).join("")}" stroke="#cfe5d6" stroke-width="2"/><rect x="4" y="4" width="${W - 8}" height="${H - 8}" fill="none" stroke="#7a5b3a" stroke-width="8"/>
      ${B.map(b => `<g><rect x="${b[0] - 28}" y="${b[1] - 28}" width="56" height="56" rx="7" fill="#c98b52" stroke="#7a4e24" stroke-width="4"/><path d="M${b[0] - 28} ${b[1]}H${b[0] + 28}M${b[0]} ${b[1] - 28}V${b[1] + 28}" stroke="#e8c39a" stroke-width="5"/></g>`).join("")}
      <text x="${coin[0]}" y="${coin[1] + 13}" font-size="38" text-anchor="middle">⚡</text>
      <g transform="translate(${r.x} ${r.y}) rotate(${r.a * 180 / Math.PI})"><path d="M${R} 0L${R + D * Math.cos(a - .18)} ${D * Math.sin(a - .18)}A${D} ${D} 0 0 1 ${R + D * Math.cos(a + .18)} ${D * Math.sin(a + .18)}Z" fill="${near ? "#ff5a5f" : "#3a86ff"}" opacity=".28"/>
      <g fill="#23222c"><rect x="-22" y="-31" width="20" height="11" rx="3"/><rect x="6" y="-31" width="20" height="11" rx="3"/><rect x="-22" y="20" width="20" height="11" rx="3"/><rect x="6" y="20" width="20" height="11" rx="3"/></g><rect x="-26" y="-20" width="54" height="40" rx="9" fill="#a9d8f5" stroke="#2b6f99" stroke-width="3"/><rect x="-22" y="-13" width="16" height="26" fill="#2b2a35"/><rect x="-3" y="-11" width="17" height="22" fill="#0a7c86"/><g transform="translate(22 0) rotate(${a * 180 / Math.PI})"><rect x="-4" y="-13" width="9" height="26" rx="3" fill="#22222d"/><circle cx="5" cy="-6" r="4" fill="#fff"/><circle cx="5" cy="6" r="4" fill="#fff"/></g>
      ${g ? `<path d="M${g > 0 ? 0 : 6} -38h${g * 18}" stroke="#ff7b00" stroke-width="5" stroke-linecap="round"/>` : ""}${d ? `<path d="M${d > 0 ? 0 : 6} 38h${d * 18}" stroke="#ff7b00" stroke-width="5" stroke-linecap="round"/>` : ""}</g>`;
    $("ds").textContent = Math.round(shown) + " صم"; $("st").textContent = txt; $("en").textContent = "⚡ " + got; $("cr").textContent = "💥 " + crash;
  };
  const btn = () => $("go").textContent = run ? "⏸ توقّف" : "▶ أطلق الروبوت"; $("go").onclick = () => { run = !run; btn(); }; $("rs").onclick = reset;
  $("ar").onclick = e => { const q = $("ar").getBoundingClientRect(), x = (e.clientX - q.left) / q.width * W, y = (e.clientY - q.top) / q.height * H, i = B.findIndex(b => Math.abs(b[0] - x) < 34 && Math.abs(b[1] - y) < 34); if (i >= 0) B.splice(i, 1); else if (B.length < 10 && Math.hypot(x - r.x, y - r.y) > 75 && x > 40 && y > 40 && x < W - 40 && y < H - 40) { B.push([x, y]); if (!free(coin[0], coin[1], 20)) newCoin(); } if (!run) draw("أستعدّ"); };
  const tipA = "أسهم البرتقال تبيّن اتّجاه عجلات كلّ جانب. عندما تدور العجلات في اتّجاهين متعاكسين، يدور الروبوت في مكانه.";
  $("md").onclick = () => { man = man ? null : [0, 0]; plan = []; $("dp").hidden = !man; $("md").setAttribute("aria-pressed", !!man); $("md").textContent = man ? "🤖 يقود نفسه" : "🎮 أقوده بنفسي"; run = true; btn(); $("mt").textContent = tipA; };
  $("dp").querySelectorAll("button").forEach(b => { b.onpointerdown = () => { man = b.dataset.m.split(",").map(Number); }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => { if (man) man = [0, 0]; }; });
  const KEYS = {ArrowUp: [1, 1], ArrowDown: [-1, -1], ArrowLeft: [-1, 1], ArrowRight: [1, -1]};
  addEventListener("keydown", e => { if (man && KEYS[e.key]) { e.preventDefault(); man = KEYS[e.key]; } }); addEventListener("keyup", e => { if (man && KEYS[e.key]) man = [0, 0]; });
  $("mt").textContent = tipA; btn(); reset(); requestAnimationFrame(t => { last = t; tick(t); });
}
