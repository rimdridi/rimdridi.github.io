/* adawat.js : أدوات القصص. القارئ QS.reader()، نسخة الطباعة QS.print()، الفهرس QS.index(). */
window.QS = (() => {
  const HC = ["#d8324a", "#1f6fe0", "#0f8a70"], $ = q => document.querySelector(q), T = SITE.teacher;
  const by = `إعداد ${T.title} ${T.name}`, bare = t => t.replace(/[\u064b-\u0652\u0670]/g, "");
  const shuf = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const forms = h => h === "أ" ? "أإآ" : h;
  // كلمات للألعاب : ثلاث لكلّ حرف
  const W = Object.fromEntries(`أ أَرْنَبٌ🐰 أَسَدٌ🦁 أَنَانَاسٌ🍍|ب بَطَّةٌ🦆 بَيْتٌ🏠 بَطِّيخٌ🍉|ت تُفَّاحَةٌ🍎 تِمْسَاحٌ🐊 تَاجٌ👑|ث ثَعْلَبٌ🦊 ثَلْجٌ❄️ ثُومٌ🧄|ج جَمَلٌ🐪 جَزَرٌ🥕 جَبَلٌ⛰️|ح حِصَانٌ🐴 حُوتٌ🐳 حَلَزُونٌ🐌|خ خَرُوفٌ🐑 خُبْزٌ🍞 خَاتَمٌ💍|د دُبٌّ🐻 دِيكٌ🐓 دَرَّاجَةٌ🚲|ذ ذِئْبٌ🐺 ذُرَةٌ🌽 ذُبَابَةٌ🪰|ر رِسَالَةٌ💌 رَجُلٌ👨 رُوبُوتٌ🤖|ز زَرَافَةٌ🦒 زَهْرَةٌ🌸 زَيْتُونٌ🫒|س سَمَكَةٌ🐟 سَيَّارَةٌ🚗 سُلَحْفَاةٌ🐢|ش شَمْسٌ☀️ شَجَرَةٌ🌳 شَمْعَةٌ🕯️|ص صَارُوخٌ🚀 صُوصٌ🐥 صَابُونٌ🧼|ض ضِفْدَعٌ🐸 ضِرْسٌ🦷 ضَبَابٌ🌫️|ط طَائِرَةٌ✈️ طَبْلٌ🥁 طَمَاطِمُ🍅|ظ ظَرْفٌ✉️ ظَبْيٌ🦌 ظَلَامٌ🌑|ع عُصْفُورٌ🐦 عِنَبٌ🍇 عَسَلٌ🍯|غ غَيْمَةٌ☁️ غَابَةٌ🌲 غَوَّاصٌ🤿|ف فِيلٌ🐘 فَرَاشَةٌ🦋 فَرَاوِلَةٌ🍓|ق قِطَّةٌ🐱 قَمَرٌ🌙 قَلَمٌ✏️|ك كِتَابٌ📖 كَلْبٌ🐶 كُرَةٌ⚽|ل لَيْمُونٌ🍋 لَحْمٌ🥩 لِسَانٌ👅|م مِظَلَّةٌ☂️ مَوْزٌ🍌 مِفْتَاحٌ🔑|ن نَحْلَةٌ🐝 نَجْمَةٌ⭐ نَارٌ🔥|ه هَاتِفٌ📱 هَدِيَّةٌ🎁 هِلَالٌ🌒|و وَرْدَةٌ🌹 وَرَقَةٌ🍃 وَجْهٌ🙂|ي يَدٌ✋ يَخْتٌ⛵ يَمَامَةٌ🕊️`
    .split("|").map(r => { const [h, ...w] = r.split(" "); return [h, w.map(x => x.match(/^([\u0621-\u0652]+)(.+)$/).slice(1))]; }));
  // تلوين الحرف داخل الكلمة مع حركته
  const mark = (t, hs) => t.replace(/([\u0621-\u064a])([\u064b-\u0652\u0670]*)/g, (m, c) => { const i = hs.findIndex(h => forms(h).includes(c)); return i < 0 ? m : `<span class="h" style="--hc:${HC[i]}">${m}</span>`; });
  const art = (s, i, o = {}) => RS.scene(s.p[i][0], {letter: s.g === 1 ? s.h[0] : "", letters: s.h, alt: bare(s.p[i][1]), ...o});
  const cover = s => ({ra: 1, "nun-ya": 0, "ra-zay": 5})[s.id] ?? 6; // مشهد الغلاف
  const url = s => `qissa.html?q=${s.id}`;
  const KEY = "rim-qisas", done = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = id => { try { localStorage.setItem(KEY, JSON.stringify([...new Set([...done(), id])])); } catch {} };
  const pick = () => { const q = new URLSearchParams(location.search).get("q"); return HK.find(s => s.id === q) || HK[0]; };
  const shape = h => "أدذرزو".includes(h) ? [[h, "منفصل"], ["ـ" + h, "في الآخر"]] : [[h, "منفصل"], [h + "ـ", "في الأوّل"], ["ـ" + h + "ـ", "في الوسط"], ["ـ" + h, "في الآخر"]];

  /* ---------- الفهرس ---------- */
  function index() {
    const d = done(), one = HK.filter(s => s.g === 1), two = HK.filter(s => s.g === 2);
    const card = s => `<a class="bk" href="${url(s)}"><span class="th" data-s="${s.id}"></span><span class="lt" aria-hidden="true">${s.h.map((h, i) => `<span style="color:${HC[i]}">${h}</span>`).join("")}</span>${d.includes(s.id) ? '<span class="dn">⭐ قرأتُها</span>' : ""}<span class="tx"><b>${s.title}</b><small>${s.value}</small></span></a>`;
    document.body.innerHTML = UI.header("<span>حكايات ريم مع الحروف</span>") + `
      <div class="q-hero"><div class="wrap"><div><h1>حكايات ريم مع الحروف</h1>
        <p>ريم طفلة فضوليّة. في كلّ قصّة تلتقي صديقًا جديدًا وتتعلّم معه حرفًا. أقرأ القصّة، ثمّ ألعب وأكتب الحرف.</p>
        <p class="by">${by}</p><p><a class="btn" href="#huruf">قصص الحروف</a> <a class="btn alt" href="#mutashabiha">الحروف المتشابهة</a></p></div>
        <div class="pic live">${RS.scene("garden; tree 700 420 1.4; rim.laugh.up 400 455 1.45; H:أ.happy 130 450 1.05; H:ب.laugh 265 450 .85; H:ت.happy 545 450 .9; batta.happy 670 460 .9", {letter: "ر", letters: ["أ", "ب", "ت"], alt: "ريم مع أصدقائها الحروف"})}</div></div></div>
      <main><section class="q-sec" id="huruf"><div class="wrap"><h2>قصص الحروف</h2><p class="sub">${one.length} قصّة، لكلّ حرف قصّة. أختار حرفي:</p>
        <nav class="alpha" aria-label="الحروف">${one.map(s => `<a href="${url(s)}" aria-label="${s.title}">${s.h[0]}</a>`).join("")}</nav><div class="shelf">${one.map(card).join("")}</div></div></section>
      <section class="q-sec" id="mutashabiha" style="background:#fff8e8"><div class="wrap"><h2>قصص الحروف المتشابهة</h2><p class="sub">${two.length} قصّة تساعدني على التفريق بين الحروف.</p>
        <h3>تتشابه في الشكل</h3><div class="shelf">${two.slice(0, 10).map(card).join("")}</div><h3>تتقارب في النطق</h3><div class="shelf">${two.slice(10).map(card).join("")}</div></div></section></main>` + UI.footer();
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const s = HK.find(s => s.id === e.target.dataset.s); e.target.innerHTML = art(s, 0); }), {rootMargin: "400px"});
    document.querySelectorAll(".th").forEach(e => io.observe(e));
    if (location.hash) $(location.hash)?.scrollIntoView();
  }

  /* ---------- القارئ ---------- */
  function reader() {
    const s = pick(), n = s.p.length, k = HK.indexOf(s), next = HK[k + 1]; let i = 0;
    document.title = `${s.title} – ${T.title} ${T.name}`;
    document.body.innerHTML = UI.header(`<a href="./">حكايات ريم مع الحروف</a> › <span>${s.title}</span>`) + `<main class="rd" id="rd">
      <div class="rd-top"><h1>${s.title}</h1><button class="qb" id="fs" type="button">⛶ ملء الشاشة</button><a class="qb" href="tibaa.html?q=${s.id}">🖨️ نسخة للطباعة</a></div>
      <div id="bk"></div><div class="nav"><button class="p" id="pv" type="button">السابق</button><div class="pips" aria-hidden="true">${"<i></i>".repeat(n + 2)}</div><button id="nx" type="button">التالي</button></div></main>` + UI.footer();
    const bk = $("#bk");
    function show(j) {
      i = Math.max(0, Math.min(n + 1, j));
      document.querySelectorAll(".pips i").forEach((e, a) => e.classList.toggle("on", a <= i));
      $("#pv").disabled = i === 0; $("#nx").disabled = i === n + 1; $("#nx").textContent = i === 0 ? "أبدأ القراءة" : i === n ? "ألعب" : "التالي";
      if (i === 0) bk.innerHTML = `<article class="bookp cover"><div class="art live">${art(s, cover(s))}<div class="big" aria-hidden="true">${s.h.map((h, a) => `<i style="color:${HC[a]}">${h}</i>`).join("")}</div></div><div class="txt"><strong>${s.title}</strong><span>${s.value}</span><span>${by}</span></div></article>`;
      else if (i <= n) bk.innerHTML = `<article class="bookp"><div class="art live">${art(s, i - 1)}</div><div class="txt" aria-live="polite"><p style="margin:0">${mark(s.p[i - 1][1], s.h)}</p></div></article>`;
      else { bk.innerHTML = ""; save(s.id); games(bk, s, next); }
    }
    const go = d => { show(i + d); const t = $("#rd").getBoundingClientRect().top; if (t < -40 || i > n) $("#rd").scrollIntoView({behavior: "smooth"}); };
    $("#pv").onclick = () => go(-1); $("#nx").onclick = () => go(1);
    addEventListener("keydown", e => { if (e.target.closest("canvas")) return; if (e.key === "ArrowLeft") go(1); if (e.key === "ArrowRight") go(-1); });
    let x0 = null; bk.addEventListener("touchstart", e => { x0 = e.target.closest("canvas,.gm") ? null : e.touches[0].clientX; }, {passive: true});
    bk.addEventListener("touchend", e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 60) go(d > 0 ? 1 : -1); });
    const fs = $("#fs"); if (!document.fullscreenEnabled) fs.remove(); else fs.onclick = () => document.fullscreenElement ? document.exitFullscreen() : $("#rd").requestFullscreen();
    show(+(location.hash.slice(1) || 0) || 0);
  }

  /* ---------- الألعاب ---------- */
  const box = (el, h, hint) => { const d = document.createElement("section"); d.className = "gm"; d.innerHTML = `<h2>${h}</h2><p class="hint">${hint}</p><div class="in"></div><p class="fb feedback" role="status"></p>`; el.append(d); return [d.querySelector(".in"), t => { d.querySelector(".fb").textContent = t; }]; };
  function games(el, s, next) {
    s.g === 1 ? hunt(el, s) : missing(el, s); question(el, s); trace(el, s);
    el.insertAdjacentHTML("beforeend", `<div class="nxt"><button class="btn alt" type="button" id="again">أعيد القراءة</button>${next ? `<a class="btn" href="${url(next)}">القصّة التالية: ${next.title}</a>` : ""}<a class="btn alt" href="./">كلّ القصص</a></div>`);
    $("#again").onclick = () => { location.hash = ""; location.reload(); };
  }
  function hunt(el, s) {
    const h = s.h[0], has = w => [...forms(h)].some(c => bare(w).includes(c)), [b, fb] = box(el, "أصطاد الحرف", `أضغط على الكلمات الثلاث التي فيها حرف <b style="color:${HC[0]};font-size:1.4em">${h}</b>`);
    const good = W[h], bad = shuf(Object.values(W).flat().filter(([w]) => !has(w))).slice(0, 3); let n = 0;
    b.className = "cards"; b.innerHTML = shuf([...good, ...bad]).map(([w, e]) => `<button type="button" data-w="${w}"><em>${e}</em>${w}</button>`).join("");
    b.onclick = e => { const t = e.target.closest("button"); if (!t || t.disabled) return; const w = t.dataset.w, k = has(w); t.disabled = k; t.classList.add(k ? "good" : "bad");
      if (k) { t.innerHTML = t.querySelector("em").outerHTML + mark(w, [h]); n++; fb(n === 3 ? "🏆 أحسنت! وجدتُ الكلمات الثلاث" : `✅ نعم! بقي ${3 - n === 1 ? "كلمة واحدة" : "كلمتان"}`); }
      else { fb("لا، أنظر جيّدًا وأحاول من جديد"); setTimeout(() => t.classList.remove("bad"), 900); } };
  }
  function missing(el, s) {
    const [b, fb] = box(el, "أختار الحرف الناقص", "أنظر إلى الصورة، ثمّ أكمل الكلمة"), per = s.h.length === 3 ? 2 : 3, q = shuf(s.h.flatMap(h => shuf(W[h]).slice(0, per).map(w => [h, ...w]))); let k = 0;
    const draw = () => { const [h, w, e] = q[k], first = w.match(/^.[\u064b-\u0652]*/)[0], rest = w.slice(first.length);
      b.innerHTML = `<div class="wd"><em>${e}</em><span class="bl">؟</span>${"أدذرزو".includes(h) ? "" : "ـ"}${rest}</div><div class="opts">${s.h.map(x => `<button type="button" data-h="${x}">${x}</button>`).join("")}</div>`;
      b.querySelector(".opts").onclick = v => { const t = v.target.closest("button"); if (!t || b.dataset.w) return;
        if (t.dataset.h !== h) { t.classList.add("bad"); fb("لا، أحاول من جديد"); setTimeout(() => t.classList.remove("bad"), 800); return; }
        t.classList.add("good"); b.querySelector(".wd").innerHTML = `<em>${e}</em>${mark(w, s.h)}`; b.dataset.w = 1; k++;
        fb(k === q.length ? "🏆 أحسنت! أكملتُ كلّ الكلمات" : `✅ صحيح! ${k} من ${q.length}`); if (k < q.length) setTimeout(() => { delete b.dataset.w; draw(); }, 1300); }; };
    draw();
  }
  function question(el, s) {
    const [q, a, ...x] = s.q, [b, fb] = box(el, "أفهم القصّة", `<b style="font-size:1.35em;color:var(--ink)">${q}</b>`);
    b.className = "opts"; b.innerHTML = shuf([a, ...x]).map(t => `<button type="button">${t}</button>`).join("");
    b.onclick = e => { const t = e.target.closest("button"); if (!t) return; if (t.textContent === a) { t.classList.add("good"); fb("✅ أحسنت! فهمتُ القصّة"); b.onclick = null; } else { t.classList.add("bad"); fb("لا، أعود إلى القصّة وأبحث"); setTimeout(() => t.classList.remove("bad"), 900); } };
  }
  function trace(el, s) {
    const [b, fb] = box(el, "أكتب الحرف", "أمرّر إصبعي أو الفأرة فوق الحرف حتّى يتلوّن"); let h = s.h[0], mask, tot, hit, ok, last = null;
    b.innerHTML = `<ul class="forms"></ul><canvas class="trace" width="700" height="600" aria-label="مساحة كتابة الحرف"></canvas><div class="trow">${s.h.length > 1 ? s.h.map(x => `<button class="qb" type="button" data-h="${x}">${x}</button>`).join("") : ""}<button class="qb" type="button" data-c>أمسح</button></div>`;
    const c = b.querySelector("canvas"), g = c.getContext("2d", {willReadFrequently: true}), R = 27;
    async function start() {
      b.querySelectorAll("[data-h]").forEach(e => e.setAttribute("aria-pressed", e.dataset.h === h)); fb("");
      b.querySelector(".forms").innerHTML = shape(h).map(([f, n]) => `<li>${f}<small>${n}</small></li>`).join("");
      const font = "800 400px 'Baloo Bhaijaan 2',sans-serif"; try { await document.fonts.load(font, h); } catch {}
      g.clearRect(0, 0, 700, 600); g.font = font; g.direction = "rtl"; g.textAlign = "center"; const m = g.measureText(h), y = 300 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2, x = 350 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2;
      g.fillStyle = "#cdc6e6"; g.fillText(h, x, y);
      const d = g.getImageData(0, 0, 700, 600).data; mask = new Uint8Array(70 * 60); tot = 0; hit = 0; ok = false;
      for (let Y = 0; Y < 60; Y++) for (let X = 0; X < 70; X++) if (d[((Y * 10 + 5) * 700 + X * 10 + 5) * 4 + 3] > 120) { mask[Y * 70 + X] = 1; tot++; }
    }
    const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 700 / r.width, (e.clientY - r.top) * 600 / r.height]; };
    const ink = ([x, y]) => { g.strokeStyle = HC[s.h.indexOf(h)]; g.lineWidth = R * 2; g.lineCap = "round"; g.beginPath(); g.moveTo(...(last || [x, y])); g.lineTo(x, y); g.stroke();
      const [a, b0] = last || [x, y], k = Math.ceil(Math.hypot(x - a, y - b0) / 12) || 1;
      for (let t = 0; t <= k; t++) { const px = a + (x - a) * t / k, py = b0 + (y - b0) * t / k; for (let Y = Math.max(0, (py - R) / 10 | 0); Y <= Math.min(59, (py + R) / 10); Y++) for (let X = Math.max(0, (px - R) / 10 | 0); X <= Math.min(69, (px + R) / 10); X++) if (mask[Y * 70 + X] === 1 && Math.hypot(X * 10 + 5 - px, Y * 10 + 5 - py) <= R) { mask[Y * 70 + X] = 2; hit++; } }
      last = [x, y]; if (!ok && hit / tot > .86) { ok = true; fb("🏆 أحسنت! كتبتُ الحرف"); } };
    c.onpointerdown = e => { if (!mask) return; c.setPointerCapture(e.pointerId); last = null; ink(pos(e)); }; c.onpointermove = e => { if (last && e.buttons) ink(pos(e)); }; c.onpointerup = c.onpointercancel = () => { last = null; };
    b.querySelector(".trow").onclick = e => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.h) h = t.dataset.h; start(); };
    start();
  }

  /* ---------- نسخة الطباعة : غلاف، صفحتا القصّة، ورقة نشاط ---------- */
  function print() {
    const s = pick(), sig = `<p class="sig">${by} · ${T.school}</p>`, row = i => `<div class="r"><div class="pic">${art(s, i)}</div><p>${mark(s.p[i][1], s.h)}</p></div>`;
    document.title = `${s.title} (للطباعة) – ${T.title} ${T.name}`;
    const good = s.g === 1 ? W[s.h[0]] : s.h.flatMap(h => W[h].slice(0, s.h.length === 3 ? 2 : 3)), has = w => [...forms(s.h[0])].some(c => bare(w).includes(c));
    const words = s.g === 1 ? [...good, ...Object.values(W).flat().filter(([w]) => !has(w)).filter((_, i) => i % 9 === 4).slice(0, 3)] : good, mix = [0, 3, 1, 4, 5, 2].map(i => words[i]);
    const line = h => `<div class="ln"><b>${h}</b>${`<span>${h}</span>`.repeat(6)}</div>`;
    document.body.innerHTML = `<nav class="pr-bar"><button class="btn" type="button" onclick="print()">🖨️ أطبع القصّة</button><a class="btn alt" href="${url(s)}">أعود إلى القصّة</a></nav><main class="sc">
      <section class="a4 ghilaf"><h1>${s.title}</h1><div class="ls">${s.h.map((h, i) => `<span style="color:${HC[i]}">${h}</span>`).join("")}</div><div class="pic">${art(s, cover(s))}</div><p class="nm">حكايات ريم مع الحروف</p><p class="nm">الاسم واللقب: ........................................ القسم: ................</p>${sig}</section>
      ${[0, 4].map(a => `<section class="a4"><div class="row4">${[0, 1, 2, 3].map(i => row(a + i)).join("")}</div>${sig}</section>`).join("")}
      <section class="a4"><h2>${s.g === 1 ? `1. أحوّط الكلمات التي فيها حرف ${s.h[0]}` : `1. أقرأ وأحوّط أوّل حرف في كلّ كلمة: ${s.h.join("، ")}`}</h2><div class="wl">${mix.map(([w]) => `<span>${w}</span>`).join("")}</div>
        <h2>2. أكتب فوق الحروف</h2>${s.g === 1 ? line(s.h[0]) + line(s.h[0]) : s.h.map(line).join("")}<h2>3. أقرأ وأجيب: ${s.q[0]}</h2><p class="nm" style="margin:2mm 0">..........................................................................................</p>
        <h2>4. ألوّن الصورة</h2><div class="tal" style="width:${s.h.length === 3 ? 125 : 150}mm;margin:0 auto">${art(s, 0, {letter: ""})}</div>${sig}</section></main>`;
    window.ISM?.();
  }
  return {index, reader, print};
})();
