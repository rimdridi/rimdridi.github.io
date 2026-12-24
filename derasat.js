/* derasat.js : محرّك دروس المواد الاجتماعيّة. كلّ شيء يُبنى من content.js (window.LESSON) :
   steps [{e: "رمز", d: "تاريخ أو ترقيم", t: "عنوان", x: "شرح", bg: "sea|city|palace|land|office|school|desert|factory|lab|garden|body|clinic"}]  (6 محطّات)
   sort {t: "عنوان", bins: [2 أو 3 أصناف], items: [[نصّ, صنف] × 6]}، short: عنوان قصير للأوراق، fig: رسم للورقة، words: [[كلمة, معنى]], memo: [سطران]
   DR.sim() المحاكي، DR.sheet1() ورقة التلخيص، DR.sheet2() ورقة التمارين. */
window.DR = (() => {
  const I = "#2b2350", esc = t => String(t).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
  const mix = (a, seed = 7) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { seed = (seed * 9301 + 49297) % 233280; const j = Math.floor(seed / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rnd = a => mix(a, Math.floor(Math.random() * 9e4) + 1);
  const anim = (a, v, d) => `<animateTransform attributeName="transform" type="${a}" values="${v}" dur="${d}s" repeatCount="indefinite"/>`;
  const cloud = (x, y, s, d) => `<g><ellipse cx="${x}" cy="${y}" rx="${46 * s}" ry="${17 * s}" fill="#fff" opacity=".85"/><ellipse cx="${x + 20 * s}" cy="${y - 12 * s}" rx="${26 * s}" ry="${17 * s}" fill="#fff" opacity=".85"/>${anim("translate", "0 0;46 0;0 0", d)}</g>`;
  const house = (x, y, w, h, c = "#fff") => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}" stroke="#c9c2d8" stroke-width="2"/><path d="M${x + w / 2 - 8} ${y}v-20a8 8 0 0 1 16 0v20Z" fill="#3a86c8"/>`;
  const flag = (x, y) => `<path d="M${x} ${y}v-86" stroke="#6b5a44" stroke-width="5"/><g transform="translate(${x + 2} ${y - 84})"><path d="M0 0Q16-7 32 0T64 0V40Q48 47 32 40T0 40Z" fill="#e70013"><animate attributeName="d" dur="1.8s" repeatCount="indefinite" values="M0 0Q16-7 32 0T64 0V40Q48 47 32 40T0 40Z;M0 0Q16 7 32 0T64 0V40Q48 33 32 40T0 40Z;M0 0Q16-7 32 0T64 0V40Q48 47 32 40T0 40Z"/></path><circle cx="32" cy="20" r="11" fill="#fff"/><circle cx="33" cy="20" r="7.5" fill="#e70013"/><circle cx="35.5" cy="20" r="6" fill="#fff"/><path d="M32 20l7-2-4 5.500v-7l4 5.500z" fill="#e70013"/></g>`;
  const ground = (c, y = 236) => `<path d="M0 ${y}Q225 ${y - 34} 450 ${y - 6}T900 ${y - 12}V320H0Z" fill="${c}"/>`;
  const BG = {
    lab: () => `<rect y="228" width="900" height="92" fill="#c9a27a"/><rect y="222" width="900" height="12" fill="#a8794c"/><g stroke="#52607a" stroke-width="4" fill="#fff" fill-opacity=".7"><path d="M120 222v-70l-26-50h84l-26 50v70Z"/><rect x="220" y="120" width="34" height="102" rx="16"/><path d="M720 222l-50 0 34-66v-46h32v46l34 66Z"/></g><path d="M104 222l14-34h36l14 34Z" fill="#7c5cff" opacity=".6"/><rect x="224" y="170" width="26" height="50" rx="12" fill="#2ec4a6"/><path d="M676 220l24-46h40l24 46Z" fill="#ff9f1c" opacity=".7"/>${[0, 1, 2].map(i => `<circle cx="${712 + i * 9}" cy="190" r="4" fill="#fff"><animate attributeName="cy" values="210;120" dur="2.4s" begin="${i * .8}s" repeatCount="indefinite"/></circle>`).join("")}`,
    garden: () => ground("#a9d77f") + [60, 150, 240, 640, 730, 830].map((x, i) => `<path d="M${x} 262v-54" stroke="#3f8f4f" stroke-width="6"/>${[0, 72, 144, 216, 288].map(a => `<ellipse transform="translate(${x} 200) rotate(${a})" cy="-13" rx="9" ry="13" fill="${["#ff8cc0", "#ff9f1c", "#fff"][i % 3]}"/>`).join("")}<circle cx="${x}" cy="200" r="8" fill="#ffd23f"/>`).join("") + `<g><text x="290" y="120" font-size="34">🐝</text>${anim("translate", "0 0;60 30;0 0", 6)}</g>`,
    body: () => `<rect width="900" height="320" fill="#ffe3dc"/>${[70, 160, 250].map((y, i) => `<path d="M0 ${y}Q225 ${y - 40} 450 ${y}T900 ${y}" fill="none" stroke="#e98a86" stroke-width="44" opacity=".55"/>${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${k * 170 - 40}" cy="${y}" r="13" fill="#d6322d" opacity=".8"><animate attributeName="cx" values="${k * 170 - 60};${k * 170 + 110}" dur="${3 + i}s" repeatCount="indefinite"/></circle>`).join("")}`).join("")}`,
    clinic: () => ground("#cfe9dd") + `<rect x="80" y="110" width="240" height="140" fill="#fff" stroke="#8a83a3" stroke-width="4"/><path d="M184 128h32v24h24v32h-24v24h-32v-24h-24v-32h24Z" fill="#e34f4f"/><rect x="660" y="150" width="180" height="100" fill="#fff" stroke="#8a83a3" stroke-width="4"/>${[0, 1, 2].map(i => `<rect x="${680 + i * 52}" y="172" width="34" height="34" fill="#bfe3ff" stroke="#8a83a3" stroke-width="3"/>`).join("")}`,
    sea: () => `<rect y="190" width="900" height="130" fill="#4aa3df"/>${[0, 1, 2].map(i => `<path d="M-90 ${206 + i * 34}${"q22-14 45 0t45 0".repeat(13)}" fill="none" stroke="#fff" stroke-width="4" opacity=".6">${anim("translate", "0 0;90 0;0 0", 5 + i)}</path>`).join("")}<g><path d="M96 196h110l-20 32h-72Z" fill="#8a5a2b"/><path d="M148 196v-88M150 112q52 30 0 72Z" stroke="#5b3a1a" stroke-width="5" fill="#fff"/>${anim("translate", "0 0;14 5;0 0", 4)}</g><g><path d="M700 214h90l-16 26h-58Z" fill="#6d4522"/><path d="M742 214v-70M744 148q42 24 0 56Z" stroke="#5b3a1a" stroke-width="4" fill="#ffe9c4"/>${anim("translate", "0 0;-16 4;0 0", 5)}</g>`,
    city: () => ground("#d9c08a") + house(40, 250, 90, 70) + house(120, 250, 70, 104) + house(188, 250, 84, 60) + house(640, 250, 84, 76) + house(716, 250, 70, 56) + `<rect x="790" y="104" width="46" height="146" fill="#f1dcae" stroke="#a8834a" stroke-width="3"/><path d="M786 104h54l-10-20h-34ZM813 84v-24" fill="#14735f" stroke="#14735f" stroke-width="4"/><path d="M700 174a26 26 0 0 1 52 0Z" fill="#14735f"/>`,
    palace: () => `<rect y="226" width="900" height="94" fill="#e6cfa0"/><rect x="60" y="120" width="780" height="112" fill="#fff6e4" stroke="#c9a86a" stroke-width="3"/>${[...Array(9)].map((_, i) => i > 2 && i < 6 ? "" : `<path d="M${84 + i * 84} 232v-50a26 26 0 0 1 52 0v50Z" fill="#cfe4f7" stroke="#14735f" stroke-width="5"/>`).join("")}<path d="M60 120h780l-16-22H76Z" fill="#14735f"/>`,
    land: () => ground("#a9d77f") + [70, 170, 720, 820].map((x, i) => `<path d="M${x} 244v-34" stroke="#7a5230" stroke-width="9"/><circle cx="${x}" cy="${190 - i % 2 * 8}" r="32" fill="#5e9e54"/>`).join("") + `<g stroke="#8abf62" stroke-width="5">${[0, 1, 2, 3].map(i => `<path d="M${260 + i * 100} 320l20-60" opacity=".7"/>`).join("")}</g>`,
    desert: () => ground("#f0cf8a", 226) + `<path d="M0 270Q260 200 520 268T900 250V320H0Z" fill="#e6bd6c"/>` + [110, 790].map(x => `<path d="M${x} 252q-6-50 4-92" stroke="#8a5a2b" stroke-width="10" fill="none"/>${[-60, -20, 20, 60, 100].map(a => `<path transform="rotate(${a} ${x + 4} 158)" d="M${x + 4} 158q30-24 54 6q-30-12-54-6Z" fill="#3f8f4f"/>`).join("")}`).join(""),
    office: () => ground("#b9d9a0") + `<rect x="90" y="96" width="210" height="150" fill="#fff" stroke="#8a83a3" stroke-width="4"/>${[0, 1, 2].map(i => `<rect x="${112 + i * 62}" y="118" width="40" height="40" fill="#bfe3ff" stroke="#8a83a3" stroke-width="3"/>`).join("")}<path d="M174 246v-56h42v56Z" fill="#3a86c8"/>` + flag(700, 244) + `<rect x="730" y="150" width="120" height="96" fill="#ffe9c4" stroke="#8a83a3" stroke-width="4"/>`,
    school: () => ground("#b9d9a0") + `<rect x="80" y="126" width="240" height="120" fill="#fff" stroke="#8a83a3" stroke-width="4"/><path d="M70 126h260l-30-36H100Z" fill="#e2725b"/>${[0, 1, 2].map(i => `<rect x="${104 + i * 72}" y="150" width="46" height="42" fill="#bfe3ff" stroke="#8a83a3" stroke-width="3"/>`).join("")}` + flag(720, 244),
    factory: () => ground("#cfd3dc") + `<path d="M70 246V150l70 34v-34l70 34v-34l70 34v62Z" fill="#d98b6a" stroke="#7a4a36" stroke-width="4"/><rect x="250" y="90" width="30" height="94" fill="#a8604a"/>${[0, 1, 2].map(i => `<circle cx="265" cy="80" r="${12 + i * 5}" fill="#8a8f9c" opacity=".5"><animate attributeName="cy" values="82;10" dur="4s" begin="${i * 1.3}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0" dur="4s" begin="${i * 1.3}s" repeatCount="indefinite"/></circle>`).join("")}<rect x="690" y="170" width="140" height="76" fill="#9cb7d8" stroke="#52607a" stroke-width="4"/><g transform="translate(760 208)"><circle r="22" fill="none" stroke="#52607a" stroke-width="9" stroke-dasharray="9 6">${anim("rotate", "0;360", 6)}</circle></g>`
  };
  const scene = s => `<rect width="900" height="320" fill="#cbeaff"/><circle cx="820" cy="52" r="28" fill="#ffd23f"/>${cloud(200, 46, 1, 14)}${cloud(560, 60, .8, 11)}${(BG[s.bg] || BG.city)()}<g class="pop"><circle cx="450" cy="168" r="76" fill="#fff" stroke="#7c5cff" stroke-width="8"/><text x="450" y="198" font-size="84" text-anchor="middle">${s.e}</text></g>${s.d ? `<g class="pop"><rect x="${450 - Math.max(70, s.d.length * 7.500)}" y="256" width="${Math.max(140, s.d.length * 15)}" height="44" rx="14" fill="${I}"/><text x="450" y="286" font-size="24" font-weight="800" text-anchor="middle" fill="#fff" direction="rtl">${esc(s.d)}</text></g>` : ""}`;

  const sim = (o = {}) => {
    const L = window.LESSON, S = L.steps, box = document.getElementById(o.id || "sim"), $ = s => box.querySelector(s), n = S.length;
    box.insertAdjacentHTML("beforeend", `<h2>${esc(L.simT || "أسافر في الزمن")}</h2><div class="stage"><svg viewBox="0 0 900 320" id="drg" role="img" aria-label="مشهد المحطّة"></svg>
      <svg viewBox="0 0 900 76" id="drl" style="direction:ltr" role="img" aria-label="محطّات الدرس مرتّبة من اليمين إلى اليسار"></svg>
      <div class="ctrl"><button class="btn small blue" id="drp">السابق</button><button class="btn small" id="dra">▶ أشاهد</button><button class="btn small blue" id="drn">التالي</button></div><div class="say" id="drs" aria-live="polite"></div></div>
      <h2>${esc(L.sort.t)}</h2><div class="stage"><div id="drc" style="min-height:92px;display:grid;place-items:center"></div><div class="ctrl" id="drb"></div><div id="drt" style="display:grid;grid-template-columns:repeat(${L.sort.bins.length},1fr);gap:8px;margin:10px 0"></div><div class="say" id="drm" aria-live="polite"></div></div>
      <h2>من يجيب أسرع؟</h2><div class="stage"><p class="feedback" id="drq"></p><div class="ctrl" id="dro"></div><div class="say" id="drf" aria-live="polite"></div></div>`);
    let i = 0, t = 0; const X = k => document.documentElement.dir === "ltr" ? 50 + k * 800 / (n - 1) : 850 - k * 800 / (n - 1);
    const show = k => {
      i = Math.max(0, Math.min(n - 1, k)); const s = S[i]; $("#drg").innerHTML = scene(s);
      $("#drl").innerHTML = `<path d="M850 38H50" stroke="#d8d2ea" stroke-width="10" stroke-linecap="round"/><path d="M${X(0)} 38H${X(i)}" stroke="#2ec4a6" stroke-width="10" stroke-linecap="round"/>${S.map((q, j) => `<g data-j="${j}" style="cursor:pointer"><circle cx="${X(j)}" cy="38" r="${j === i ? 27 : 21}" fill="${j === i ? "#ffc93c" : j < i ? "#2ec4a6" : "#fff"}" stroke="${I}" stroke-width="4"/><text x="${X(j)}" y="46" font-size="22" font-weight="800" text-anchor="middle" fill="${I}">${j + 1}</text></g>`).join("")}`;
      $("#drl").querySelectorAll("g").forEach(g => g.onclick = () => { stop(); show(+g.dataset.j); });
      $("#drs").innerHTML = `<div style="font-size:22px">${s.e} ${UI.eq(esc(s.t))}</div><div style="font-weight:500">${UI.eq(esc(s.x))}</div>`;
      $("#drp").disabled = !i; $("#drn").disabled = i === n - 1;
    };
    const stop = () => { clearInterval(t); t = 0; $("#dra").textContent = "▶ أشاهد"; };
    $("#drp").onclick = () => { stop(); show(i - 1); }; $("#drn").onclick = () => { stop(); show(i + 1); };
    $("#dra").onclick = () => { if (t) return stop(); if (i === n - 1) show(0); $("#dra").textContent = "⏸ توقّف"; t = setInterval(() => { show(i + 1); if (i === n - 1) stop(); }, 4500); }; show(0);

    // تصنيف البطاقات : تُحسب المحاولة الأولى
    const B = L.sort.bins, col = ["#ffe0d9", "#dcebff", "#d9f5e6"]; let q, good, miss;
    $("#drb").innerHTML = B.map((b, k) => `<button type="button" class="btn small ${["", "blue", "mint"][k]}" data-b="${k}">${esc(b)}</button>`).join("");
    const card = () => { $("#drc").innerHTML = q.length ? `<div class="pop" style="background:#fff;border:4px solid ${I};border-radius:18px;padding:16px 24px;font-size:20px;font-weight:800;box-shadow:0 6px 0 #d8d2ea;text-align:center">${UI.eq(esc(q[0][0]))}</div>` : `<button type="button" class="btn small alt" id="drx">🔄 من جديد</button>`; $("#drb").querySelectorAll("button").forEach(b => b.disabled = !q.length); if (!q.length) $("#drx").onclick = start; };
    const start = () => { q = rnd(L.sort.items); good = 0; miss = false; $("#drt").innerHTML = B.map((b, k) => `<div style="background:${col[k]};border-radius:14px;padding:8px;min-height:64px"><b>${esc(b)}</b></div>`).join(""); $("#drm").textContent = "أقرأ البطاقة وأختار صنفها."; card(); };
    $("#drb").onclick = e => { const b = e.target.closest("button"); if (!b || !q.length) return; const [w, a] = q[0];
      if (B[+b.dataset.b] !== a) { miss = true; $("#drm").textContent = "❌ ليس هنا. أفكّر وأحاول من جديد."; return; }
      if (!miss) good++; miss = false; $("#drt").children[+b.dataset.b].insertAdjacentHTML("beforeend", `<div class="pop" style="font-size:15px">✔ ${UI.eq(esc(w))}</div>`); q.shift();
      $("#drm").textContent = q.length ? `✅ أحسنت: ${w} ← ${a}` : `🏆 صنّفت كلّ البطاقات! ${good} من ${L.sort.items.length} من المحاولة الأولى.`; card(); };
    start();

    // أسئلة سريعة من بطاقات التذكير
    const K = L.recap.cards; let z = [], ok = 0;
    const ask = () => { if (!z.length) { z = rnd(K.map((_, k) => k)); ok = 0; } const k = z[0]; let first = true; $("#drq").innerHTML = `${K.length - z.length + 1} من ${K.length}: ${UI.eq(esc(K[k][0]))}`;
      $("#dro").innerHTML = rnd([k, ...rnd(K.map((_, j) => j).filter(j => j !== k)).slice(0, 2)]).map(j => `<button type="button" class="btn small alt" data-o="${j}">${UI.eq(esc(K[j][1]))}</button>`).join("");
      $("#dro").querySelectorAll("button").forEach(b => b.onclick = () => { if (+b.dataset.o !== k) { first = false; b.disabled = true; $("#drf").textContent = "❌ ليس هذا الجواب. أحاول مرّة أخرى."; return; } if (first) ok++; z.shift(); $("#drf").textContent = z.length ? `✅ ${K[k][1]}` : `🏆 انتهت الأسئلة: ${ok} من ${K.length} من المحاولة الأولى.`; $("#dro").innerHTML = `<button type="button" class="btn small blue" id="drz">${z.length ? "السؤال التالي" : "🔄 من جديد"}</button>`; $("#drz").onclick = () => { $("#drf").textContent = "أختار الجواب الصحيح."; ask(); }; }); };
    ask(); $("#drf").textContent = "أختار الجواب الصحيح.";
  };

  const fx = t => esc(t).replace(/\{(\w+)\/(\w+)\}/g, (_, a, b) => WQ.fr(a, b));
  const meta = () => { const L = SITE.lessons.find(l => l.id === document.body.dataset.lesson); return {subject: SITE.subjects[L.subject].name, level: `السنة ${L.also?.includes(5) ? "الخامسة والسادسة" : {5: "الخامسة", 6: "السادسة"}[L.level]} ابتدائي`}; };
  const sheet1 = () => {
    const L = window.LESSON, {b} = WQ, dated = L.steps.some(s => s.d);
    const st = b(L.stepsT || (dated ? "أهمّ المحطّات" : "المراحل"), `<table>${L.steps.map((s, i) => `<tr><td style="width:${dated ? 32 : 10}%"><b>${dated ? fx(s.d) : i + 1}</b></td><td style="text-align:start">${s.e} ${fx(s.t)}</td></tr>`).join("")}</table>`, "", "v");
    const pt = b("الخلاصة", `<ul style="list-style:'🔸 '">${L.recap.points.map(p => `<li>${fx(p)}</li>`).join("")}</ul>`);
    const wd = L.words ? b("كلمات أتعلّمها", `<table>${L.words.map(w => `<tr><th style="width:30%">${fx(w[0])}</th><td style="text-align:start">${fx(w[1])}</td></tr>`).join("")}</table>`) : "";
    WARAQA({...meta(), title: L.short, back: ["./", "الدرس"], body: pt + (L.fig ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;flex:1 1 auto">${st}${b(L.figT || "ألاحظ", L.fig)}</div>` : st) + wd, memo: L.memo});
  };
  const sheet2 = () => {
    const L = window.LESSON, {b, d} = WQ, one = (q, a) => `<p style="margin-bottom:0">${fx(q)}</p>${d(fx(a), "l")}`;
    const V = {
      match: x => (x.opts ? "" : `<p class="bank" style="border-radius:16px;font-size:14px">${mix([...new Set(x.items.map(i => i[1]))], 11).map(fx).join(" ◆ ")}</p>`) + `<table>${x.opts ? `<tr><th></th><th>${x.opts.map(fx).join(" / ")}</th></tr>` : ""}${x.items.map(i => `<tr><td style="text-align:start">${fx(i[0])}</td><td style="width:42%">${d(fx(i[1]))}</td></tr>`).join("")}</table>`,
      order: x => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 14px">${mix(x.items, 5).map(t => `<span>${d(x.items.indexOf(t) + 1, "m")} ${fx(t)}</span>`).join("")}</div>`,
      fill: x => x.items.map(i => `<p>${fx(i[0])} ${d(fx(i[1]))} ${fx(i[2])}</p>`).join(""),
      tf: x => `<table>${x.items.map(i => `<tr><td style="text-align:start">${fx(i[0])}</td><td style="width:22%">${d(i[1] ? "صحيح" : "خطأ")}</td></tr>`).join("")}</table>`,
      num: x => x.items.map(i => `<p>${fx(i[0])}: ${d(String(i[1]).replace(".", ",") + " " + fx(i[2]))}</p>`).join(""),
      open: x => x.items.map(i => one(...i)).join("")
    };
    WARAQA({...meta(), title: "أتدرّب: " + L.short, name: true, answers: true, back: ["worksheet.html", "التمارين"], body: L.exercises.filter(x => V[x.type]).map((x, i) => b(`${i + 1}. ${fx(x.title)}`, V[x.type](x))).join(""), memo: L.memo?.slice(0, 1)});
  };
  return {scene, sim, sheet1, sheet2, mix, BG};
})();
