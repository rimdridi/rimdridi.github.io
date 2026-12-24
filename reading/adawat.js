/* reading/adawat.js : أدوات مشتركة لدروس القراءة (يحمّلها المولّد قبل content.js في كلّ درس من reading/).
   النصّ المدرسي محميّ بحقوق التأليف : نذكر عنوانه وصاحبه وصفحته فقط، ولا ننقله. نصّ التطبيق LESSON.nass من تأليفنا.
   nass : {title, short: العنوان بلا شكل للورقة, parts: [[القسم, النصّ المشكول] × 3], qa: [[سؤال, جواب] × 6]}،  words : [[كلمة, معنى] × 6]
   QR.card بطاقة النصّ · QR.words جدول المعجم · QR.qa أسئلة بأجوبة مخفيّة · QR.text النصّ · QR.arc رسم الأقسام الثلاثة · QR.star و QR.chain رسم العلاقات والمراحل · QR.kitab(من, إلى) فتح كتاب التلميذ من جهازه وتسجيل قراءته · QR.sawt(عنصر) الاستماع إلى نصّ الدرس
   QR.reader() القراءة بالمؤشّر وقيس السرعة · QR.ride() لعبة الكلمات · QR.sheet3() ورقة النصّ المشكول A4 */
window.QR = (() => {
  const HERE = document.currentScript.src.replace(/[^/]*$/, "");
  const COL = ["#dcebff", "#ffe9d6", "#d9f5e6"], INK = "#2b2350", nass = () => window.LESSON.nass;
  document.head.insertAdjacentHTML("beforeend", `<style>
    .qcard{display:grid;grid-template-columns:auto 1fr;gap:4px 18px;margin:0}.qcard dt{font-weight:800;color:#b32d66}.qcard dd{margin:0}
    .qa{border:2px solid #e3dcf3;border-radius:16px;padding:10px 16px;margin:10px 0;background:#fff}.qa summary{cursor:pointer;font-weight:700}.qa p{margin:8px 0 0;color:#13705d;font-weight:700}
    .nass p{border-radius:18px;padding:14px 20px;margin:10px 0;font-size:23px;line-height:2.15}.nass b.k3{display:block;font-size:16px;line-height:1.5;color:#5d557e}
    .nass .w{border-radius:8px;padding:0 2px;transition:background .15s}.nass .w.on{background:#ffc93c;box-shadow:0 0 0 3px #ffc93c}.nass .w.past{color:#1f6f5c}
    #sim [data-v][aria-pressed=true]{outline:4px solid #ffc93c;outline-offset:2px}
    .voc{font-size:21px;line-height:1.9}.voc td:nth-child(3){text-align:start}.vocw{overflow-x:auto}
    @media (max-width:640px){.voc,.voc tbody,.voc tr,.voc td{display:block;border:0!important;text-align:start!important}.voc tr:first-child{display:none}.voc tr{border-bottom:3px solid #d7ecfa!important;padding:8px 0}.voc td{padding:2px 12px!important}.nass p{font-size:21px;padding:12px 14px}}
    #qrb{transition:transform 1.2s ease-in-out}#qrb .wh{transform-box:fill-box;transform-origin:center}#qrb.go .wh{animation:qrw .5s linear infinite}#qrb .in{transform-box:fill-box;transform-origin:50% 100%}#qrb.shake .in{animation:qrs .7s}
    @keyframes qrw{to{transform:rotate(-360deg)}}@keyframes qrs{20%,60%{transform:rotate(9deg)}40%,80%{transform:rotate(-9deg)}}
  </style>`);
  const card = rows => `<dl class="qcard">${rows.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}</dl>`;
  const words = rows => `<div class="vocw"><table class="tbl voc"><tr><th>الكلمة</th><th>الجذر</th><th>المعنى</th><th>في جملة</th></tr>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</table></div>`;
  const qa = rows => rows.map(r => `<details class="qa"><summary>${r[0]}</summary><p>${r[1]}</p></details>`).join("");
  const text = (n, wrap = t => t, label = true) => `<div class="nass">${n.parts.map((p, i) => `<p style="background:${COL[i]}">${label ? `<b class="k3">${p[0]}</b>` : ""}${wrap(p[1])}</p>`).join("")}</div>`;
  const arc = labels => `<svg viewBox="0 0 420 250" role="img" aria-label="${labels.map(l => l[0]).join("، ")}" style="direction:ltr;width:100%;height:auto"><path d="M405 200H300Q250 40 210 40T120 200H15" fill="none" stroke="#7c5cff" stroke-width="8" stroke-linecap="round"/>${[[352, 200, 0], [210, 40, 1], [67, 200, 2]].map(([x, y, i]) => `<circle cx="${x}" cy="${y}" r="24" fill="${["#3a86ff", "#ff9f1c", "#2ec4a6"][i]}" stroke="${INK}" stroke-width="3"/><text x="${x}" y="${y + 9}" font-size="25" font-weight="800" text-anchor="middle" fill="#fff">${i + 1}</text>`).join("")}<g font-weight="800" fill="${INK}" text-anchor="middle" direction="rtl"><g font-size="18"><text x="352" y="164">${labels[0][0]}</text><text x="210" y="158">${labels[1][0]}</text><text x="67" y="164">${labels[2][0]}</text></g><g font-size="15" font-weight="500"><text x="352" y="244">${labels[0][1]}</text><text x="210" y="182">${labels[1][1]}</text><text x="67" y="244">${labels[2][1]}</text></g></g></svg>`;

  // star(المركز, [[العنوان, التفصيل] × 3]) : علاقات حول مركز واحد · chain([[العنوان, التفصيل] × 3 أو 4]) : مراحل متتابعة من أعلى إلى أسفل
  const FC = ["#3a86ff", "#ff9f1c", "#2ec4a6", "#d6457f"], fsvg = (h, labels, body) => `<svg viewBox="0 0 420 ${h}" role="img" aria-label="${labels.map(l => l[0]).join("، ")}" style="direction:ltr;width:100%;height:auto">${body}</svg>`;
  const ftxt = (x, y, l) => `<g fill="${INK}" text-anchor="middle" direction="rtl"><text x="${x}" y="${y}" font-size="19" font-weight="800">${l[0]}</text><text x="${x}" y="${y + 22}" font-size="15">${l[1]}</text></g>`;
  const star = (mid, labels) => fsvg(290, labels, `${[[210, 45], [85, 238], [335, 238]].map(([x, y], i) => `<path d="M210 145L${x} ${y}" stroke="${FC[i]}" stroke-width="7"/><rect x="${x - 82}" y="${y - 34}" width="164" height="68" rx="18" fill="#fff" stroke="${FC[i]}" stroke-width="4"/>${ftxt(x, y - 5, labels[i])}`).join("")}<circle cx="210" cy="145" r="46" fill="#7c5cff"/><text x="210" y="152" font-size="20" font-weight="800" fill="#fff" text-anchor="middle" direction="rtl">${mid}</text>`);
  const chain = labels => fsvg(labels.length * 84 - 14, labels, labels.map((l, i) => `${i ? `<path d="M210 ${i * 84 - 16}v12m-9-7l9 9l9-9" stroke="${INK}" stroke-width="4" fill="none"/>` : ""}<rect x="30" y="${i * 84 + 3}" width="360" height="62" rx="18" fill="#fff" stroke="${FC[i]}" stroke-width="4"/><circle cx="360" cy="${i * 84 + 34}" r="19" fill="${FC[i]}"/><text x="360" y="${i * 84 + 41}" font-size="20" font-weight="800" fill="#fff" text-anchor="middle">${i + 1}</text>${ftxt(190, i * 84 + 29, l)}`).join(""));

  // القراءة بالمؤشّر : كلمة بعد كلمة بالسرعة المختارة، ثمّ أقيس سرعتي وحدي
  const reader = () => {
    const box = document.getElementById("sim"), n = nass(), $ = s => box.querySelector(s);
    box.insertAdjacentHTML("beforeend", `<h2>أقرأ مع المؤشّر</h2><div class="stage"><h3 style="text-align:center">${n.title}</h3>${text(n, t => t.split(" ").map(w => `<span class="w">${w}</span>`).join(" "))}
      <div class="ctrl" role="group" aria-label="سرعة القراءة">${[[45, "🐢 بطيئة"], [70, "🚶 متوسّطة"], [100, "🚴 سريعة"]].map(([v, t]) => `<button type="button" class="btn small alt" data-v="${v}" aria-pressed="${v === 70}">${t}</button>`).join("")}</div>
      <div class="ctrl"><button type="button" class="btn small" id="qrp">▶ أبدأ</button><button type="button" class="btn small blue" id="qrt">⏱️ أقرأ وحدي وأقيس سرعتي</button></div><div class="say" id="qrs">أختار السرعة ثمّ أقرأ بصوت مسموع مع الكلمة الملوّنة.</div></div>`);
    const W = [...box.querySelectorAll(".w")], P = $("#qrp"), T = $("#qrt"), say = t => $("#qrs").textContent = t; let i = 0, v = 70, h = 0, t0 = 0;
    const paint = () => W.forEach((w, k) => { w.classList.toggle("on", !!h && k === i); w.classList.toggle("past", k < i); });
    const halt = () => { clearTimeout(h); h = 0; P.textContent = i ? "▶ أواصل" : "▶ أبدأ"; };
    const tick = () => {
      if (i >= W.length) { i = 0; halt(); paint(); return say(`🏆 أتممت النصّ مع المؤشّر: ${W.length} كلمة. أجرّب الآن وحدي.`); }
      h = setTimeout(() => { i++; tick(); }, 60000 / v * (/[.!؟:»]$/.test(W[i].textContent) ? 1.8 : /[،,]$/.test(W[i].textContent) ? 1.4 : 1)); paint();
    };
    const stopT = () => { t0 = 0; T.textContent = "⏱️ أقرأ وحدي وأقيس سرعتي"; };
    P.onclick = () => { stopT(); if (h) { halt(); return say("توقّفت. أضغط على «أواصل» عندما أكون جاهزًا."); } P.textContent = "⏸ توقّف"; say("أقرأ بصوت مسموع، وأحترم علامات الوقف."); tick(); };
    T.onclick = () => {
      if (!t0) { i = 0; halt(); paint(); t0 = Date.now(); T.textContent = "⏹ أتممت القراءة"; return say("أقرأ النصّ كاملًا، ثمّ أضغط على «أتممت القراءة»."); }
      const s = (Date.now() - t0) / 1000, m = Math.round(W.length / s * 60); stopT();
      say(m > 260 ? "انتهيت بسرعة كبيرة! هل قرأت النصّ كاملًا؟ أعيد المحاولة." : `✅ قرأت ${W.length} كلمة في ${Math.round(s)} ثانية، أي نحو ${m} كلمة في الدقيقة. الأهمّ أن أفهم وأحترم الوقف.`);
    };
    box.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { v = +b.dataset.v; box.querySelectorAll("[data-v]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
  };

  // لعبة الكلمات : كلّ معنى صحيح يدفع الدرّاجة إلى الأمام
  // o = {e: "🦊", bg: خلفيّة من DR.BG, t: عنوان} : مسافر آخر مكان الدرّاجة
  const ride = o => {
    const box = document.getElementById("sim"), K = window.LESSON.words, N = K.length, $ = s => box.querySelector(s), rnd = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const wheel = x => `<g class="wh"><circle cx="${x}" cy="0" r="25" fill="#fff" fill-opacity=".5" stroke="${INK}" stroke-width="6"/><path d="M${x - 24} 0h48M${x} -24v48M${x - 17} -17l34 34M${x + 17} -17l-34 34" stroke="#8a83a3" stroke-width="2"/></g>`;
    const tree = (x, c) => `<path d="M${x} 214v-42" stroke="#7a5230" stroke-width="9"/><circle cx="${x}" cy="150" r="32" fill="${c}"/>`;
    const house = (x, c) => `<rect x="${x}" y="122" width="90" height="92" fill="${c}" stroke="#c9c2d8" stroke-width="3"/><path d="M${x + 33} 214v-34a12 12 0 0 1 24 0v34Z" fill="#3a86c8"/><rect x="${x + 12}" y="138" width="20" height="20" fill="#bfe3ff"/><rect x="${x + 58}" y="138" width="20" height="20" fill="#bfe3ff"/>`;
    box.insertAdjacentHTML("beforeend", `<h2>${o?.t || "أقود الدرّاجة بالكلمات"}</h2><div class="stage"><svg viewBox="0 0 900 300" role="img" aria-label="طفل يقود درّاجة صفراء نحو خطّ الوصول"><g id="qrsc"><rect width="900" height="300" fill="#cbeaff"/><circle cx="90" cy="50" r="28" fill="#ffd23f"/><g fill="#fff" opacity=".85"><ellipse cx="330" cy="50" rx="50" ry="17"/><ellipse cx="350" cy="38" rx="28" ry="17"/><ellipse cx="660" cy="66" rx="42" ry="14"/></g>
      <rect y="206" width="900" height="94" fill="#a9d77f"/>${house(200, "#fff6e4")}${house(520, "#fff")}${tree(150, "#5e9e54")}${tree(400, "#6fae5c")}${tree(700, "#5e9e54")}${tree(840, "#6fae5c")}<rect y="226" width="900" height="56" fill="#8a8f9c"/><path d="M0 254H900" stroke="#fff" stroke-width="4" stroke-dasharray="28 22"/></g>
      <path d="M52 262v-120" stroke="${INK}" stroke-width="5"/><g transform="translate(52 142)">${[0, 1, 2, 3].map(a => [0, 1, 2].map(b => `<rect x="${a * 14}" y="${b * 14}" width="14" height="14" fill="${(a + b) % 2 ? "#fff" : INK}"/>`).join("")).join("")}</g>
      <g id="qrb" style="transform:translate(800px,238px)"><g class="in">${wheel(-42)}${wheel(42)}<path d="M42 0L18-42H-26L4 0Z M18-42L4 0H42M-42 0L-24-56M-24-56h-14M22-52L18-42M12-54h20" fill="none" stroke="#ffc400" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M20-56L-6-30L4 2" fill="none" stroke="#d6322d" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="M20-58L2-98" stroke="#3f5f8f" stroke-width="22" stroke-linecap="round"/><path d="M2-94L-32-60" stroke="#e2a77c" stroke-width="9" stroke-linecap="round"/><circle cx="-4" cy="-124" r="18" fill="#e8b48c"/><path d="M-22-128q4-22 24-20q18 2 14 24q-6-14-38-4Z" fill="${INK}"/><circle cx="-13" cy="-123" r="2.500" fill="${INK}"/><path d="M-16-114q5 4 10 0" stroke="${INK}" stroke-width="2" fill="none"/></g></g></svg>
      <p class="feedback" id="qrq"></p><div class="ctrl" id="qro"></div><div class="say" id="qrm">كلّ معنى صحيح يدفع الدرّاجة نحو خطّ الوصول.</div></div>`);
    if (o) { // مسافر آخر في مشهد آخر
      $("#qrsc").innerHTML = `<rect width="900" height="300" fill="#cbeaff"/><circle cx="820" cy="46" r="26" fill="#ffd23f"/><g transform="translate(0 -20)">${(DR.BG[o.bg] || DR.BG.land)()}</g>`;
      $("#qrb .in").innerHTML = `<text y="24" font-size="92" text-anchor="middle">${o.e}</text>`; $("#qrsc").parentNode.setAttribute("aria-label", "مسافر يتقدّم نحو خطّ الوصول"); $("#qrm").textContent = "كلّ معنى صحيح خطوة نحو خطّ الوصول.";
    }
    let q, ok, first, tm; const B = $("#qrb"), at = d => B.style.transform = `translate(${800 - d * 660 / N}px,238px)`;
    const move = c => { clearTimeout(tm); B.classList.remove("go", "shake"); void B.getBoundingClientRect(); B.classList.add(c); tm = setTimeout(() => B.classList.remove(c), 1200); };
    const ask = () => { const k = q[0]; first = true; $("#qrq").textContent = `ما معنى «${K[k][0]}»؟`;
      $("#qro").innerHTML = rnd([k, ...rnd(K.map((_, j) => j).filter(j => j !== k)).slice(0, 2)]).map(j => `<button type="button" class="btn small alt" data-j="${j}">${K[j][1]}</button>`).join(""); };
    const start = () => { q = rnd(K.map((_, i) => i)); ok = 0; at(0); ask(); };
    $("#qro").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.new) { $("#qrm").textContent = "نبدأ من جديد!"; return start(); }
      const k = q[0]; if (+b.dataset.j !== k) { first = false; b.disabled = true; move("shake"); $("#qrm").textContent = o ? "❌ ليس هذا المعنى. أتذكّر وأحاول مرّة أخرى." : "❌ مالت الدرّاجة! أحافظ على توازني وأحاول مرّة أخرى."; return; }
      if (first) ok++; q.shift(); move("go"); at(N - q.length);
      if (q.length) { $("#qrm").textContent = `✅ ${K[k][0]}: ${K[k][1]}`; ask(); } else { $("#qrm").textContent = `🏆 وصلت! ${ok} من ${N} من المحاولة الأولى.`; $("#qrq").textContent = o ? "أحسنت!" : "أحسنت القيادة!"; $("#qro").innerHTML = '<button type="button" class="btn small blue" data-new="1">🔄 من جديد</button>'; } };
    start();
  };

  // ورقة A4 : نصّ التطبيق المشكول وأسئلته
  const sheet3 = () => {
    const L = window.LESSON, n = L.nass, {b, d} = WQ, l = SITE.lessons.find(x => x.id === document.body.dataset.lesson);
    WARAQA({subject: SITE.subjects[l.subject].name, level: `السنة ${{5: "الخامسة", 6: "السادسة"}[l.level]} ابتدائي`, title: n.short, name: true, answers: true, back: ["worksheet.html", "التمارين"],
      body: b("أقرأ النصّ قراءة معبّرة", `<div style="font-size:${Math.round(Math.max(20, Math.min(26, 31 - n.parts.map(p => p[1]).join("").replace(/[\u064B-\u0652]/g, "").length / 45)))}px;line-height:2">${n.parts.map(p => `<p style="text-indent:18px">${p[1]}</p>`).join("")}</div>`) + b("أجيب عن الأسئلة", n.qa.map(([q, a], i) => `<p style="margin-bottom:0">${i + 1}. ${q}</p>${d(a, "l")}`).join(""), "", "v")});
  };
  // kitab(من, إلى) : زرّ يفتح نسخة المستعمل من الكتاب من جهازه على صفحة النصّ (kitab.js)، ولا يُنشر منه شيء
  const load = f => { if (!document.querySelector(`script[data-${f}]`)) { const s = document.createElement("script"); s.src = `${HERE}${f}.js`; s.setAttribute(`data-${f}`, 1); document.head.append(s); } };
  // sawt(عنصر) : زرّ الاستماع فوق نصّ الدرس إذا كان له تسجيل (nass.sawt و sawt.mp3)
  const sawt = el => { if (!nass().sawt) return; el.dataset.sawt = 1; load("sawt"); dispatchEvent(new Event("sawt")); };
  const kitab = (from, to) => {
    load("kitab"); load("sawt");
    return `<div class="qkt" data-from="${from}" data-to="${to}"></div><div class="qsj" data-id="${document.body?.dataset.lesson || location.pathname.split("/").at(-2)}"></div>`;
  };
  return {card, words, qa, text, arc, star, chain, reader, ride, sheet3, kitab, sawt};
})();
