/* ijtima.js : أدوات مشتركة لدروس المواد الاجتماعيّة، السنة الخامسة (history/t5-*, geography/j5-*, civics/m5-*).
   يحمّلها المولّد آليًّا قبل content.js، مع kharaet5.js عند الحاجة.
   للدرس (ترجع HTML أو SVG) :
     IJ.T(رؤوس, صفوف)  IJ.U([نقاط])  IJ.G([[رمز, عنوان, نصّ], …]) بطاقات
     IJ.zaman([[تاريخ, "حدث"], …], {bands: [[من, إلى, "نصّ", لون], …]})  خطّ زمني من اليمين إلى اليسار. التاريخ: عدد (سالب = ق.م) أو نصّ. bands بأرقام الترتيب
     IJ.nasab([اسم, [أبناء…]])  شجرة
     IJ.mashhad({sky, back, mid, front, items: [[رمز, x, y, حجم, اسم, شرح], …]}, {plans: true})  مشهد طبيعي بثلاثة مناظر
     IJ.tasmim("shatranji" | "ishai" | "tuli" | "atiq")  أنواع تصميم المدن
   للمحاكي (sim.js، قبل DR.sim) :
     IJ.liba(عنوان, [[رمز, خلفيّة DR, سؤال, [اختيارات], رقم الصحيح, شرح, تنبيه?], …], خاتمة)
     IJ.where(عنوان, خريطة KH, خيارات, [[سؤال, طول, عرض, شرح, رمز], …])
     IJ.tartib(عنوان, [[تاريخ, حدث, رمز], …])  أضع الأحداث على الخطّ الزمني
     IJ.zamanSim(عنوان, [[تاريخ, رمز, خلفيّة, عنوان, نصّ], …])  منزلقة زمنيّة
     IJ.explore(عنوان, مشهد)  أكتشف عناصر المشهد ثمّ أجدها
     IJ.azwaj(عنوان, [[أ, ب], …])  لعبة الذاكرة */
window.IJ = (() => {
  const I = "#2b2350", esc = t => String(t).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
  const rnd = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const yr = y => typeof y === "number" ? (y < 0 ? `${-y} ق.م` : String(y)) : y;
  const tx = (x, y, t, s = 17, c = I, a = "middle") => String(t).split("|").map((l, i) => `<text x="${x}" y="${y + i * s * 1.25}" font-size="${s}" font-weight="800" text-anchor="${a}" fill="${c}" direction="rtl">${esc(l).replace(/ﷺ/g, "<tspan>ﷺ</tspan>")}</text>`).join("");
  const svg = (w, h, label, g, max = w) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:10px auto;direction:ltr" role="img" aria-label="${esc(label)}">${g}</svg>`;

  const T = (h, r) => `<table class="tbl"><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr>${r.map(l => `<tr>${l.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
  const U = l => `<ul>${l.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const G = l => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:12px 0">${l.map(([e, t, x]) => `<div style="background:#fff;border:3px solid #e3def4;border-radius:18px;padding:12px;text-align:center"><div style="font-size:42px;line-height:1.2" aria-hidden="true">${e}</div><b>${t}</b>${x ? `<div>${x}</div>` : ""}</div>`).join("")}</div>`;

  function zaman(ev, o = {}) {
    const n = ev.length, W = o.w || 760, X = i => W - 60 - i * (W - 130) / Math.max(1, n - 1), s = o.s || 15;
    return svg(W, 210, "خطّ زمني: " + ev.map(e => yr(e[0]) + " " + e[1].replace(/\|/g, " ")).join("، "), `<path d="M${W - 14} 74H46V60L10 91L46 122V108H${W - 14}Z" fill="#f1ebff" stroke="${I}" stroke-width="3" stroke-linejoin="round"/>`
      + (o.bands || []).map(([a, b, t, c]) => `<rect x="${X(b)}" y="76" width="${X(a) - X(b)}" height="30" fill="${c || "#ffd98a"}"/>${tx((X(a) + X(b)) / 2, 97, t, s - 1)}`).join("")
      + ev.map((e, i) => { const low = i % 2, x = X(i); return `<path d="M${x} 66V76M${x} 106V${low ? 146 : 118}" stroke="#7c5cff" stroke-width="3"/><circle cx="${x}" cy="66" r="6" fill="#ff9f1c" stroke="${I}" stroke-width="2"/>${tx(x, 48, yr(e[0]), s + 1, "#b0361e")}${tx(x, low ? 164 : 134, e[1], s)}`; }).join(""), o.max || W);
  }
  function nasab(root, label = "شجرة") {
    const leaf = n => n[1]?.length ? n[1].reduce((t, k) => t + leaf(k), 0) : 1, dep = n => 1 + Math.max(0, ...(n[1] || []).map(dep)), L = leaf(root), D = dep(root), cw = 160, W = L * cw, H = D * 82;
    let g = ""; const put = (n, right, d) => { const w = leaf(n) * cw, x = right - w / 2, y = d * 82 + 26; let r = right; (n[1] || []).forEach(k => { const kw = leaf(k) * cw, kx = r - kw / 2; g += `<path d="M${x} ${y + 18}V${y + 40}H${kx}V${y + 64}" fill="none" stroke="#b9a8ff" stroke-width="4"/>`; put(k, r, d + 1); r -= kw; }); g += `<rect x="${x - 72}" y="${y - 20}" width="144" height="40" rx="12" fill="${n[2] || "#fff"}" stroke="#7c5cff" stroke-width="3"/>${tx(x, y + 6, n[0], 16)}`; };
    put(root, W, 0); return svg(W, H, label, g, Math.min(760, W * 1.1));
  }

  // مشهد : الخلفي (أعلى) والثاني (الوسط) والأمامي (أسفل)
  const BACK = {
    jbal: `<path d="M0 170L120 70L220 140L340 50L470 150L600 80L720 150L820 90L900 150V200H0Z" fill="#9db4c8"/><path d="M340 50l-30 30 22-4 14 14 18-14Z" fill="#fff"/>`,
    tilal: `<path d="M0 170Q150 90 300 150T620 130T900 150V200H0Z" fill="#a8c98e"/>`,
    bahr: `<rect y="130" width="900" height="70" fill="#4aa3df"/><path d="M0 150q30-12 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>`,
    kuthban: `<path d="M0 170Q180 80 380 160T760 140T900 160V200H0Z" fill="#eac983"/>`,
    abraj: `<path d="M0 170Q450 140 900 170V200H0Z" fill="#c9d6df"/>${[[40, 90], [110, 120], [190, 70], [300, 130], [390, 100], [480, 125], [570, 80], [660, 115], [760, 95], [830, 70]].map(([x, h], i) => `<rect x="${x}" y="${180 - h}" width="54" height="${h}" fill="${["#8fa6c4", "#b3a5cf", "#9cc0c9"][i % 3]}"/>${Array.from({length: Math.floor(h / 22) * 2}, (_, k) => `<rect x="${x + 9 + k % 2 * 22}" y="${188 - h + (k / 2 | 0) * 22}" width="13" height="11" fill="#eef6ff"/>`).join("")}`).join("")}`,
    ufuq: `<path d="M0 176H900V200H0Z" fill="#b9d59a"/>`
  };
  const rows = (c, y, h, k = 9) => `<rect y="${y}" width="900" height="${h}" fill="${c[0]}"/>${Array.from({length: k}, (_, i) => `<path d="M${450 + (i - k / 2 + .5) * 40} ${y}L${450 + (i - k / 2 + .5) * 170} ${y + h}" stroke="${c[1]}" stroke-width="5"/>`).join("")}`;
  const F = {qamh: ["#f2cf62", "#d9ac34"], akhdar: ["#a5d37a", "#7fb556"], turab: ["#d9b385", "#bf9360"], raml: ["#f0d59a", "#e2bf77"], isfalt: ["#8d8aa0", "#8d8aa0"], hajar: ["#dcd3c4", "#cbbfab"]};
  const drawM = (m, o = {}) => `<rect width="900" height="420" fill="${m.sky || "#cdeaff"}"/><circle cx="830" cy="46" r="26" fill="#ffd23f"/>${BACK[m.back] || BACK.ufuq}${rows(F[m.mid] || F.akhdar, 176, 94, m.midRows ?? 0)}${rows(F[m.front] || F.qamh, 266, 154, m.frontRows ?? 11)}${m.extra || ""}${m.items.map((t, i) => `<g data-i="${i}"${o.act ? ` role="button" tabindex="0" aria-label="${esc(t[4])}" style="cursor:pointer"` : ""}>${o.act ? `<circle cx="${t[1]}" cy="${t[2] - t[3] * .35}" r="${Math.max(30, t[3] * .62)}" fill="#fff" opacity="0" data-h/>` : ""}<text x="${t[1]}" y="${t[2]}" font-size="${t[3]}" text-anchor="middle">${t[0]}</text></g>`).join("")}${o.plans ? [["المنظر الخلفي", 128, "#3a6ea5"], ["المنظر الثاني", 224, "#3f7d3a"], ["المنظر الأمامي", 400, "#8a4b16"]].map(([t, y, c]) => `<rect x="8" y="${y - 24}" width="156" height="34" rx="10" fill="#fff" stroke="${c}" stroke-width="3"/>${tx(86, y, t, 18, c)}`).join("") + `<path d="M0 176H900M0 266H900" stroke="${I}" stroke-width="3" stroke-dasharray="12 10"/>` : ""}`;
  const mashhad = (m, o = {}) => `<svg viewBox="0 0 900 420" style="width:100%;max-width:${o.w || 720}px;height:auto;display:block;margin:10px auto;border-radius:18px;direction:ltr" role="img" aria-label="${esc(m.label || "رسم مشهد")}">${drawM(m, o)}</svg>`;

  // تصاميم المدن
  const PL = {
    shatranji: `<rect width="200" height="200" fill="#8d8aa0"/>${[0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => `<rect x="${8 + i * 48}" y="${8 + j * 48}" width="40" height="40" fill="${i === 1 && j === 1 ? "#7fc97a" : "#ffd9a8"}"/>`).join("")).join("")}`,
    ishai: `<rect width="200" height="200" fill="#e8f3dc"/><circle cx="100" cy="100" r="92" fill="#ffd9a8"/>${[0, 45, 90, 135].map(a => `<path transform="rotate(${a} 100 100)" d="M100 4V196" stroke="#8d8aa0" stroke-width="7"/>`).join("")}${[34, 63, 92].map(r => `<circle cx="100" cy="100" r="${r}" fill="none" stroke="#8d8aa0" stroke-width="6"/>`).join("")}<circle cx="100" cy="100" r="14" fill="#e34f4f"/>`,
    tuli: `<rect width="200" height="200" fill="#cfe7b6"/><path d="M-5 150Q90 130 205 50" stroke="#8d8aa0" stroke-width="13" fill="none"/>${[[10, 118], [44, 110], [78, 96], [112, 76], [144, 54], [24, 162], [60, 152], [96, 136], [130, 116], [164, 90]].map(([x, y]) => `<rect x="${x}" y="${y}" width="24" height="20" fill="#ffd9a8" stroke="#b07b45" stroke-width="2"/>`).join("")}`,
    atiq: `<rect width="200" height="200" fill="#e8f3dc"/><path d="M40 20Q110 0 165 35T185 140Q150 195 85 185T15 110T40 20Z" fill="#ffd9a8" stroke="#8a5a2b" stroke-width="7"/><path d="M45 40q30 30 45 45t-55 50M95 15q10 40 15 60t65 5M110 100q30 20 25 75M85 110q-20 30-5 65M150 50q-10 20-35 35M60 80l-35 10" stroke="#8d8aa0" stroke-width="4" fill="none"/><rect x="84" y="80" width="34" height="28" fill="#14735f"/><path d="M92 80a9 9 0 0 1 18 0" fill="#ffd23f"/>`
  };
  const PN = {shatranji: "تصميم شطرنجي", ishai: "تصميم إشعاعي دائري", tuli: "تصميم طولي", atiq: "تصميم المدينة العتيقة"};
  const tasmim = (k, w = 200) => `<svg viewBox="0 0 200 200" style="width:100%;max-width:${w}px;border-radius:14px;display:block;margin:0 auto" role="img" aria-label="${PN[k]}">${PL[k]}</svg>`;

  // ————— الألعاب —————
  const stage = (t, h) => { const r = document.getElementById("sim"); r.insertAdjacentHTML("beforeend", `<h2>${esc(t)}</h2><div class="stage">${h}</div>`); return r.lastElementChild; };
  const eq = t => window.UI ? UI.eq(esc(t)) : esc(t);

  function liba(title, items, end = "أنهيت كلّ الوضعيّات.") {
    const el = stage(title, `<p class="feedback" data-n></p><svg viewBox="0 0 900 320" role="img" aria-label="مشهد الوضعيّة" data-s></svg><p data-q style="font-size:21px;font-weight:800;text-align:center;margin:12px 0"></p><div class="ctrl" data-o></div><div class="say" aria-live="polite" data-f></div><div class="ctrl" data-x></div>`), $ = k => el.querySelector(`[data-${k}]`);
    let q, k, good, first;
    const ask = () => {
      const [e, bg, t, op, a, ok, no] = items[q[k]]; first = true; $("n").textContent = `الوضعيّة ${k + 1} من ${q.length}`; $("s").innerHTML = DR.scene({e, bg, d: ""}); $("q").innerHTML = eq(t); $("f").textContent = "أختار الجواب المناسب."; $("x").innerHTML = "";
      $("o").innerHTML = rnd(op.map((_, i) => i)).map(i => `<button type="button" class="btn small alt" data-i="${i}">${eq(op[i])}</button>`).join("");
      $("o").querySelectorAll("button").forEach(b => b.onclick = () => {
        if (+b.dataset.i !== a) { first = false; b.disabled = true; $("f").textContent = "❌ " + (no || "أفكّر من جديد."); return; }
        good += first; $("o").querySelectorAll("button").forEach(x => { x.disabled = true; }); b.style.outline = "4px solid #2ec4a6"; $("f").textContent = "✅ " + ok;
        const last = k === q.length - 1; $("x").innerHTML = `<button type="button" class="btn small blue">${last ? "أرى نتيجتي" : "الوضعيّة التالية"}</button>`; $("x").firstChild.onclick = () => { if (!last) { k++; return ask(); } $("o").innerHTML = ""; $("q").textContent = end; $("f").textContent = `🏆 ${good} من ${q.length} من المحاولة الأولى.`; $("x").innerHTML = `<button type="button" class="btn small alt">🔄 من جديد</button>`; $("x").firstChild.onclick = start; };
      });
    };
    const start = () => { q = rnd(items.map((_, i) => i)); k = good = 0; ask(); }; start();
  }

  function where(title, map, o, items) {
    const el = stage(title, `<p class="feedback" data-n></p><p data-q style="font-size:21px;font-weight:800;text-align:center;margin:8px 0"></p><div data-m></div><div class="say" aria-live="polite" data-f></div>`), $ = k => el.querySelector(`[data-${k}]`);
    const vw = o.view, z = vw ? (vw[2] - vw[0]) * KH.D[map].kx / 520 : KH.D[map].w / 620; let q, k, good, first, busy;
    $("m").innerHTML = KH.draw(map, o, o.w || 640, "خريطة تفاعليّة: أضغط على الموقع الصحيح"); const s = $("m").querySelector("svg"), NS = "http://www.w3.org/2000/svg", g = document.createElementNS(NS, "g"); s.append(g);
    const draw = (done = -1) => { g.innerHTML = items.map((t, i) => { const [x, y] = KH.XY(map, t[1], t[2]), won = done === i; return `<g data-i="${i}" role="button" tabindex="0" aria-label="موقع ${i + 1}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${(won ? 21 : 15) * z}" fill="${won ? "#2ec4a6" : "#fff"}" stroke="${I}" stroke-width="${3 * z}"/><text x="${x}" y="${y + (won ? 8 : 6) * z}" font-size="${(won ? 22 : 17) * z}" font-weight="800" text-anchor="middle" fill="${I}">${won ? t[4] || "✔" : i + 1}</text></g>`; }).join(""); g.querySelectorAll("[data-i]").forEach(b => { b.onclick = () => pick(+b.dataset.i); b.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(+b.dataset.i); } }; }); };
    const ask = () => { first = true; busy = false; $("n").textContent = `السؤال ${k + 1} من ${q.length}`; $("q").innerHTML = eq(items[q[k]][0]); $("f").textContent = "أضغط على الرقم المناسب في الخريطة."; draw(); };
    const pick = i => { if (busy) return; if (i !== q[k]) { first = false; $("f").textContent = "❌ ليس هنا. ألاحظ الخريطة وأحاول من جديد."; return; }
      busy = true; good += first; draw(i); const last = k === q.length - 1; $("f").textContent = `${last ? "🏆" : "✅"} ${items[i][3]}${last ? ` (${good} من ${q.length} من المحاولة الأولى)` : ""}`; setTimeout(() => { if (last) start(); else { k++; ask(); } }, last ? 6000 : 3500); };
    const start = () => { q = rnd(items.map((_, i) => i)); k = good = 0; ask(); }; start();
  }

  function tartib(title, ev) {
    const el = stage(title, `<div data-c style="min-height:84px;display:grid;place-items:center"></div><div data-l style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px"></div><div class="say" aria-live="polite" data-f></div>`), $ = k => el.querySelector(`[data-${k}]`); let q, good, first;
    const card = () => { $("c").innerHTML = q.length ? `<div class="pop" style="background:#fff;border:4px solid ${I};border-radius:18px;padding:12px 22px;font-size:20px;font-weight:800;text-align:center">${ev[q[0]][2] || "📌"} ${esc(ev[q[0]][1])}</div>` : `<button type="button" class="btn small alt">🔄 من جديد</button>`; if (!q.length) $("c").firstChild.onclick = start; };
    const start = () => { q = rnd(ev.map((_, i) => i)); good = 0; first = true; $("f").textContent = "أقرأ الحدث وأضغط على تاريخه في الخطّ الزمني."; $("l").innerHTML = ev.map((e, i) => `<button type="button" data-i="${i}" style="font:inherit;font-weight:800;background:#f1ebff;border:3px solid #7c5cff;border-radius:14px;padding:8px;min-height:92px;color:${I};cursor:pointer"><span style="display:block;color:#b0361e">${esc(yr(e[0]))}</span><span data-t style="font-size:15px">؟</span></button>`).join("");
      $("l").querySelectorAll("button").forEach(b => b.onclick = () => { if (!q.length) return; const i = q[0]; if (+b.dataset.i !== i) { first = false; $("f").textContent = "❌ ليس هذا التاريخ. أفكّر: ماذا وقع قبله؟ وماذا وقع بعده؟"; return; } good += first; first = true; q.shift(); b.style.background = "#d9f5e6"; b.style.borderColor = "#2ec4a6"; b.querySelector("[data-t]").textContent = `${ev[i][2] || ""} ${ev[i][1]}`; b.disabled = true; $("f").textContent = q.length ? `✅ ${yr(ev[i][0])}: ${ev[i][1]}` : `🏆 اكتمل الخطّ الزمني! ${good} من ${ev.length} من المحاولة الأولى.`; card(); }); card(); };
    start();
  }

  function zamanSim(title, st) {
    const el = stage(title, `<svg viewBox="0 0 900 320" role="img" aria-label="مشهد الفترة" data-s></svg><input type="range" min="0" max="${st.length - 1}" value="0" step="1" aria-label="أحرّك الزمن" style="width:100%;height:36px;direction:rtl;accent-color:#7c5cff" data-r><div style="display:flex;justify-content:space-between;font-weight:800"><span>${esc(yr(st[0][0]))}</span><span>${esc(yr(st.at(-1)[0]))}</span></div><div class="say" aria-live="polite" data-f></div>`), $ = k => el.querySelector(`[data-${k}]`);
    const show = () => { const [y, e, bg, t, x] = st[+$("r").value]; $("s").innerHTML = DR.scene({e, bg, d: yr(y)}); $("f").innerHTML = `<b>${esc(t)}</b><div style="font-weight:500">${esc(x)}</div>`; }; $("r").oninput = show; show();
  }

  function explore(title, m) {
    const el = stage(title, `<svg viewBox="0 0 900 420" aria-label="${esc(m.label || "مشهد")}: أضغط على العناصر" data-s>${drawM(m, {act: true})}</svg><div class="ctrl"><button type="button" class="btn small" data-a>🔍 أكتشف</button><button type="button" class="btn small blue" data-b>🎯 أجد العنصر</button></div><div class="say" aria-live="polite" data-f></div>`), $ = k => el.querySelector(`[data-${k}]`); let quiz = null, good, first;
    const halo = (i, c) => { const h = el.querySelector(`[data-i="${i}"] [data-h]`); h.setAttribute("fill", c); h.setAttribute("opacity", ".75"); setTimeout(() => h.setAttribute("opacity", "0"), 1200); };
    const next = p => { $("f").textContent = quiz.length ? `${p} أين أجد: ${m.items[quiz[0]][4]}؟` : `🏆 وجدت كلّ العناصر! ${good} من ${m.items.length} من المحاولة الأولى.`; if (!quiz.length) quiz = null; };
    const hit = i => { if (!quiz) { halo(i, "#fff3a0"); $("f").innerHTML = `<b>${m.items[i][0]} ${esc(m.items[i][4])}</b><div style="font-weight:500">${esc(m.items[i][5])}</div>`; return; } if (i !== quiz[0]) { first = false; halo(i, "#ff9a9a"); $("f").textContent = `❌ هذا: ${m.items[i][4]}. أبحث عن: ${m.items[quiz[0]][4]}.`; return; } good += first; first = true; halo(i, "#2ec4a6"); quiz.shift(); next("✅"); };
    el.querySelectorAll("[data-i]").forEach(g => { g.onclick = () => hit(+g.dataset.i); g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hit(+g.dataset.i); } }; });
    $("a").onclick = () => { quiz = null; $("f").textContent = "أضغط على كلّ عنصر في المشهد لأتعرّف عليه."; }; $("b").onclick = () => { quiz = rnd(m.items.map((_, i) => i)); good = 0; first = true; next("🎯"); }; $("a").onclick();
  }

  function azwaj(title, pairs) {
    const el = stage(title, `<div data-g style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px"></div><div class="say" aria-live="polite" data-f></div><div class="ctrl"><button type="button" class="btn small alt" data-r>🔄 من جديد</button></div>`), $ = k => el.querySelector(`[data-${k}]`); let open, left, n, lock;
    const start = () => { open = null; left = pairs.length; n = 0; lock = false; $("f").textContent = "أقلب بطاقتين: هل تتناسبان؟"; $("g").innerHTML = rnd(pairs.flatMap((p, i) => [[i, p[0]], [i, p[1]]])).map(([i, t]) => `<button type="button" data-i="${i}" data-t="${esc(t)}" style="font:inherit;font-weight:800;min-height:96px;border-radius:16px;border:3px solid #7c5cff;background:#7c5cff;color:#fff;cursor:pointer;padding:8px" aria-label="بطاقة مقلوبة">؟</button>`).join("");
      const flip = (b, on) => { b.textContent = on ? b.dataset.t : "؟"; b.style.background = on ? "#fff" : "#7c5cff"; b.style.color = on ? I : "#fff"; b.setAttribute("aria-label", on ? b.dataset.t : "بطاقة مقلوبة"); };
      $("g").querySelectorAll("button").forEach(b => b.onclick = () => { if (lock || b === open || b.dataset.ok) return; flip(b, true); if (!open) { open = b; return; } n++; const a = open; open = null; if (a.dataset.i === b.dataset.i) { [a, b].forEach(x => { x.dataset.ok = 1; x.style.borderColor = "#2ec4a6"; x.style.background = "#d9f5e6"; }); left--; $("f").textContent = left ? `✅ ${pairs[b.dataset.i].join(" ← ")}` : `🏆 وجدت كلّ الأزواج في ${n} محاولة.`; } else { lock = true; $("f").textContent = "❌ لا تتناسبان. أتذكّر مكانهما."; setTimeout(() => { flip(a, false); flip(b, false); lock = false; }, 1300); } }); };
    $("r").onclick = start; start();
  }
  return {T, U, G, tx, svg, zaman, nasab, mashhad, tasmim, PN, stage, liba, where, tartib, zamanSim, explore, azwaj, rnd, yr};
})();
