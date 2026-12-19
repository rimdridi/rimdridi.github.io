/* Moteur commun des leçons : lit window.LESSON et construit
   الدرس · ورقة العمل · المحاكاة · التصحيح  (même structure pour toutes les matières) */
(function () {
  const L = window.LESSON;
  const app = document.getElementById("app");
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const COLORS = ["var(--blue)", "var(--mint)", "var(--violet)", "var(--orange)", "var(--pink)", "var(--coral)"];
  const stars = (ok, n) => { const r = n ? ok / n : 0; return r >= .9 ? "⭐⭐⭐" : r >= .6 ? "⭐⭐" : r > 0 ? "⭐" : "💪"; };
  const cheer = r => r >= .9 ? "ممتاز! أنت بطل 🏆" : r >= .6 ? "أحسنت! واصل هكذا 👏" : "حاول مرة أخرى، أنت قادر 💪";

  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const set = ["⭐", "🎉", "🇹🇳", "✨", "🎈"];
    for (let i = 0; i < 28; i++) {
      const s = document.createElement("span");
      s.className = "confetti"; s.textContent = set[i % set.length];
      s.style.left = Math.random() * 100 + "vw"; s.style.animationDuration = 2 + Math.random() * 2 + "s";
      s.style.animationDelay = Math.random() * .6 + "s";
      document.body.appendChild(s); setTimeout(() => s.remove(), 5000);
    }
  }

  /* ---------- exercices : normalisation ---------- */
  const EX = L.exercises.map(e => {
    if (e.type === "tf") return { ...e, rows: e.items.map(([t, v]) => ({ t, opts: ["✔ صحيح", "✘ خطأ"], a: v ? 0 : 1 })) };
    if (e.type === "sort") return { ...e, rows: e.items.map(([t, a]) => ({ t, opts: e.cols, a })) };
    if (e.type === "mcq") return { ...e, stack: true, rows: e.items.map(it => ({ t: it.q, opts: it.o, a: it.a })) };
    if (e.type === "order") {
      const n = e.items.length, nums = e.items.map((_, i) => String(i + 1));
      return { ...e, num: true, rows: shuffle(e.items.map((t, i) => ({ t, opts: nums, a: i }))) };
    }
    return e;
  });

  /* ---------- rendu ---------- */
  const T = {
    cours: "📖 الدرس", sheet: "✏️ ورقة العمل", sim: "🎮 المحاكاة", corr: "✅ التصحيح"
  };
  let html = `
  <div class="l-hero">
    <div class="cloud c1"></div><div class="cloud c2"></div>
    <div class="wrap">
      <nav class="crumbs" aria-label="مسار"><a href="../../?lang=ar">🏠 الصفحة الرئيسية</a><a href="../">🏛️ دروس التاريخ</a></nav>
      <span class="ribbon">${L.subject} · الدرس ${L.num}</span>
      <h1><span class="l-ico" aria-hidden="true">${L.icon}</span>${L.title}</h1>
      <p class="l-sub">${L.level}</p>
      <p class="l-teacher">الأستاذة ريم الدريدي</p>
    </div>
  </div>
  <nav class="l-tabs" aria-label="أجزاء الدرس">
    <a href="#cours">${T.cours}</a><a href="#worksheet">${T.sheet}</a><a href="#sim">${T.sim}</a><a href="#correction">${T.corr}</a>
  </nav>

  <section class="part" id="cours"><div class="wrap">
    <h2 class="part-title"><span class="n" style="background:var(--coral)">1</span> الدرس</h2>
    <div class="intro"><span class="who" aria-hidden="true">👩‍🏫</span><p style="margin:0">${L.intro}</p></div>
    <div class="dates" aria-label="تواريخ مهمّة">${L.dates.map(d => `<div class="date"><b>${d.y}</b><p>${d.t}</p></div>`).join("")}</div>
    <div class="cards-l">${L.cards.map((c, i) => {
      const tag = c.numbered ? "ol" : "ul";
      return `<div class="box${c.wide ? " wide" : ""}" style="--c:${c.color || COLORS[i % COLORS.length]}"><h3><span aria-hidden="true">${c.ico}</span> ${c.h}</h3><${tag}>${c.items.map(x => `<li>${x}</li>`).join("")}</${tag}></div>`;
    }).join("")}</div>
    <div class="summary"><h3>📌 خلاصة الدرس</h3><p>${L.summary}</p></div>
    <div class="words"><h3>📚 قاموسي الصغير <small style="font-size:17px;color:var(--soft)">(أنقر على البطاقة)</small></h3>
      <div class="word-grid">${L.words.map(w => `<button class="word" type="button" aria-label="${w.w}"><span class="in"><span class="f"><span>${w.w}<small>ما معناها؟ 🤔</small></span></span><span class="b">${w.d}</span></span></button>`).join("")}</div>
    </div>
  </div></section>

  <section class="part" id="worksheet"><div class="wrap">
    <h2 class="part-title"><span class="n" style="background:var(--blue)">2</span> ورقة العمل</h2>
    <div class="sheet">
      <div class="sheet-head">
        <h3>ورقة عمل: ${L.title}</h3>
        <p>إعداد الأستاذة ريم الدريدي — ${L.level}</p>
        <div class="id"><span>الاسم واللقب: ........................</span><span>القسم: ........</span><span>التاريخ: ........</span></div>
      </div>
      ${EX.map((e, i) => `<div class="ex" data-i="${i}"><h4><span class="tag">التمرين ${i + 1}</span> ${e.q}</h4>${renderEx(e, i)}</div>`).join("")}
      <div class="sheet-btns">
        <button class="btn green" id="check" type="button">✅ صحّح لي</button>
        <button class="btn ghost" id="reset" type="button">🔄 أعيد من جديد</button>
        <button class="btn alt" id="print" type="button">🖨️ أطبع ورقة العمل</button>
      </div>
      <div class="result" id="result" aria-live="polite"></div>
    </div>
  </div></section>

  <section class="part" id="sim"><div class="wrap">
    <h2 class="part-title"><span class="n" style="background:var(--violet)">3</span> المحاكاة: ألعب وأتعلّم</h2>
    <div class="games" role="group" aria-label="الألعاب">
      <button class="game-btn" data-g="timeline" style="background:var(--orange)" aria-pressed="true">🕰️ الخطّ الزمني</button>
      <button class="game-btn" data-g="match" style="background:var(--mint)" aria-pressed="false">🔗 أربط بسهم</button>
      <button class="game-btn" data-g="quiz" style="background:var(--violet)" aria-pressed="false">🎯 تحدّي الأسئلة</button>
    </div>
    <div class="stage" id="stage"></div>
  </div></section>

  <section class="part" id="correction"><div class="wrap">
    <h2 class="part-title"><span class="n" style="background:var(--mint)">4</span> التصحيح</h2>
    <div class="corr">
      <div class="corr-gate" id="gate"><p>حاول أن تنجز ورقة العمل بمفردك أوّلًا، ثمّ قارن أجوبتك بالتصحيح 😉</p>
        <button class="btn green" id="showCorr" type="button">👀 أظهر التصحيح</button></div>
      <div class="corr-body" id="corrBody" hidden>${EX.map((e, i) => `<div class="ex"><h4><span class="tag">التمرين ${i + 1}</span> ${e.q}</h4>${renderCorr(e)}</div>`).join("")}</div>
    </div>
    <div class="pager">
      ${L.prev ? `<a class="btn ghost" href="${L.prev.url}">→ ${L.prev.title}</a>` : "<span></span>"}
      ${L.next ? `<a class="btn" href="${L.next.url}">${L.next.title} ←</a>` : `<a class="btn" href="../">🏛️ كل دروس التاريخ</a>`}
    </div>
  </div></section>`;
  app.innerHTML = html;

  function renderEx(e, i) {
    if (e.rows) return `<ul class="rows">${e.rows.map((r, k) => `<li class="row${e.stack ? " stack" : ""}" data-a="${r.a}"><span class="t">${r.t}</span><span class="opts" role="group">${r.opts.map((o, v) => `<button type="button" class="opt${e.num ? " num" : ""}" data-v="${v}" aria-pressed="false">${o}</button>`).join("")}</span></li>`).join("")}</ul>`;
    if (e.type === "fill") {
      const answers = [...e.text.matchAll(/\[\[(.+?)\]\]/g)].map(m => m[1]);
      const bank = shuffle(answers.concat(e.extra || []));
      const sel = a => `<select aria-label="فراغ" data-a="${a}"><option value="">..........</option>${bank.map(b => `<option>${b}</option>`).join("")}</select>`;
      return `<div class="bank" aria-label="الكلمات">${bank.map(b => `<span>${b}</span>`).join("")}</div><p class="fill">${e.text.replace(/\[\[(.+?)\]\]/g, (_, a) => sel(a))}</p>`;
    }
    if (e.type === "open") return `<div class="open"><textarea aria-label="جوابي" placeholder="أكتب جوابي هنا..."></textarea></div>`;
    return "";
  }

  function renderCorr(e) {
    if (e.type === "tf") return `<ul>${e.items.map(([t, v]) => `<li>${t} <span class="ans${v ? "" : " no"}">${v ? "✔ صحيح" : "✘ خطأ"}</span></li>`).join("")}</ul>`;
    if (e.type === "sort") return `<div class="sortgrid">${e.cols.map((c, ci) => `<div><b>${c}</b><ul>${e.items.filter(x => x[1] === ci).map(x => `<li>${x[0]}</li>`).join("")}</ul></div>`).join("")}</div>`;
    if (e.type === "mcq") return `<ul>${e.items.map(it => `<li>${it.q} ← <span class="ans">${it.o[it.a]}</span></li>`).join("")}</ul>`;
    if (e.type === "order") return `<ol>${e.items.map(t => `<li>${t}</li>`).join("")}</ol>`;
    if (e.type === "fill") return `<p class="fill">${e.text.replace(/\[\[(.+?)\]\]/g, '<span class="ans">$1</span>')}</p>`;
    if (e.type === "open") return `<p class="model">✍️ ${e.a}</p>`;
    return "";
  }

  /* ---------- interactions : cours ---------- */
  app.querySelectorAll(".word").forEach(w => w.addEventListener("click", () => w.classList.toggle("flip")));

  /* ---------- interactions : feuille ---------- */
  app.querySelectorAll(".row .opts").forEach(g => g.addEventListener("click", ev => {
    const b = ev.target.closest(".opt"); if (!b) return;
    g.querySelectorAll(".opt").forEach(o => o.setAttribute("aria-pressed", o === b ? "true" : "false"));
    b.closest(".row").classList.remove("ok", "bad", "miss");
  }));
  app.querySelectorAll(".fill select").forEach(s => s.addEventListener("change", () => s.classList.remove("ok", "bad", "miss")));

  document.getElementById("check").addEventListener("click", () => {
    let ok = 0, n = 0;
    app.querySelectorAll("#worksheet .row").forEach(r => {
      n++; const p = r.querySelector('[aria-pressed="true"]');
      r.classList.remove("ok", "bad", "miss");
      if (!p) r.classList.add("miss");
      else if (p.dataset.v === r.dataset.a) { r.classList.add("ok"); ok++; }
      else r.classList.add("bad");
    });
    app.querySelectorAll("#worksheet .fill select").forEach(s => {
      n++; s.classList.remove("ok", "bad", "miss");
      if (!s.value) s.classList.add("miss");
      else if (s.value === s.dataset.a) { s.classList.add("ok"); ok++; }
      else s.classList.add("bad");
    });
    const r = ok / n;
    document.getElementById("result").innerHTML = `<span class="st">${stars(ok, n)}</span><br>${ok} / ${n} — ${cheer(r)}<br><small style="font-size:17px;color:var(--soft)">الأخضر صحيح ✔ · الأحمر خطأ ✘ · البرتقالي لم تُجب عنه بعد</small>`;
    if (r >= .9) confetti();
  });
  document.getElementById("reset").addEventListener("click", () => {
    app.querySelectorAll("#worksheet .opt").forEach(o => o.setAttribute("aria-pressed", "false"));
    app.querySelectorAll("#worksheet .row, #worksheet select").forEach(x => x.classList.remove("ok", "bad", "miss"));
    app.querySelectorAll("#worksheet select").forEach(s => s.value = "");
    app.querySelectorAll("#worksheet textarea").forEach(t => t.value = "");
    document.getElementById("result").textContent = "";
  });
  document.getElementById("print").addEventListener("click", () => window.print());
  document.getElementById("showCorr").addEventListener("click", () => {
    document.getElementById("corrBody").hidden = false; document.getElementById("gate").hidden = true;
  });

  /* ---------- المحاكاة ---------- */
  const stage = document.getElementById("stage");
  const GAMES = { timeline, match, quiz };
  app.querySelectorAll(".game-btn").forEach(b => b.addEventListener("click", () => {
    app.querySelectorAll(".game-btn").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
    GAMES[b.dataset.g]();
  }));

  function timeline() {
    const evs = L.timeline; let next = 0, errors = 0;
    stage.innerHTML = `<p class="help">🕰️ أنقر على الأحداث حسب ترتيب وقوعها: من الأقدم إلى الأحدث. كلّ حدث صحيح يأخذ مكانه على الخطّ الزمني!</p>
      <div class="track">${evs.map((e, i) => `<div class="slot${i === 0 ? " next" : ""}" data-i="${i}"><span class="y">${i === 0 ? "؟" : "..."}</span><div class="e"></div></div>`).join("")}</div>
      <p class="hint" id="hint" aria-live="polite"></p>
      <div class="pool">${shuffle(evs.map((e, i) => ({ ...e, i }))).map(e => `<button type="button" class="ev" data-i="${e.i}"><span class="em" aria-hidden="true">${e.e}</span>${e.t}</button>`).join("")}</div>`;
    const hint = stage.querySelector("#hint");
    stage.querySelector(".pool").addEventListener("click", ev => {
      const b = ev.target.closest(".ev"); if (!b) return;
      if (+b.dataset.i === next) {
        const s = stage.querySelectorAll(".slot")[next];
        s.classList.remove("next"); s.classList.add("done");
        s.querySelector(".y").textContent = evs[next].y;
        s.querySelector(".e").innerHTML = `<span><span style="font-size:26px">${evs[next].e}</span><br>${evs[next].t}</span>`;
        b.remove(); next++;
        hint.className = "hint good"; hint.textContent = "👏 صحيح! " + (evs[next - 1].why || "");
        if (next < evs.length) { const n = stage.querySelectorAll(".slot")[next]; n.classList.add("next"); n.querySelector(".y").textContent = "؟"; }
        else {
          hint.innerHTML = `🎉 رائع! رتّبت كلّ الأحداث. ${errors === 0 ? "بدون أيّ خطأ ⭐⭐⭐" : `عدد المحاولات الخاطئة: ${errors}`} <br><button class="btn green" type="button" id="again">🔄 ألعب مرة أخرى</button>`;
          stage.querySelector("#again").addEventListener("click", timeline); confetti();
        }
      } else {
        errors++; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
        hint.className = "hint no"; hint.textContent = "🤔 ليس بعد! هذا الحدث وقع لاحقًا أو قبل ذلك... فكّر جيّدًا.";
      }
    });
  }

  function match() {
    const pairs = L.match; let sel = null, done = 0, errors = 0;
    const colors = ["#3a86ff", "#2ec4a6", "#7c5cff", "#ff9f1c", "#ff70a6", "#ff6b6b", "#00a6c0"];
    stage.innerHTML = `<p class="help">🔗 أنقر على كلمة من اليمين ثمّ على ما يناسبها في اليسار.</p>
      <div class="match"><div class="col">${shuffle(pairs.map((p, i) => ({ t: p[0], i }))).map(p => `<button type="button" class="mi l" data-i="${p.i}">${p.t}</button>`).join("")}</div>
      <div class="col">${shuffle(pairs.map((p, i) => ({ t: p[1], i }))).map(p => `<button type="button" class="mi r" data-i="${p.i}">${p.t}</button>`).join("")}</div></div>
      <p class="hint" id="hint" aria-live="polite"></p>`;
    const hint = stage.querySelector("#hint");
    stage.querySelector(".match").addEventListener("click", ev => {
      const b = ev.target.closest(".mi"); if (!b || b.classList.contains("paired")) return;
      if (!sel || sel.classList.contains(b.classList.contains("l") ? "l" : "r")) {
        if (sel) sel.classList.remove("sel");
        sel = b; b.classList.add("sel"); return;
      }
      if (sel.dataset.i === b.dataset.i) {
        const c = colors[done % colors.length];
        [sel, b].forEach(x => { x.classList.remove("sel"); x.classList.add("paired"); x.style.background = c; });
        done++; sel = null; hint.className = "hint good"; hint.textContent = "✔ أحسنت!";
        if (done === pairs.length) { hint.innerHTML = `🎉 أكملت الربط! ${errors === 0 ? "⭐⭐⭐" : `(أخطاء: ${errors})`}<br><button class="btn green" type="button" id="again">🔄 ألعب مرة أخرى</button>`; stage.querySelector("#again").addEventListener("click", match); confetti(); }
      } else {
        errors++; const s = sel; [s, b].forEach(x => x.classList.add("wrong"));
        setTimeout(() => [s, b].forEach(x => x.classList.remove("wrong", "sel")), 600);
        sel = null; hint.className = "hint no"; hint.textContent = "✘ حاول مرة أخرى";
      }
    });
  }

  function quiz() {
    const qs = shuffle(L.quiz); let k = 0, ok = 0;
    const show = () => {
      if (k === qs.length) {
        stage.innerHTML = `<div class="quiz end"><span class="st">${stars(ok, qs.length)}</span>${ok} / ${qs.length}<br>${cheer(ok / qs.length)}<br><br><button class="btn green" type="button" id="again">🔄 أعيد التحدّي</button></div>`;
        stage.querySelector("#again").addEventListener("click", quiz); if (ok / qs.length >= .9) confetti(); return;
      }
      const q = qs[k]; const opts = shuffle(q.o.map((t, i) => ({ t, i })));
      stage.innerHTML = `<div class="quiz"><div class="bar"><i style="width:${k / qs.length * 100}%"></i></div>
        <p class="help">السؤال ${k + 1} من ${qs.length} · ⭐ ${ok}</p><p class="q">${q.q}</p>
        <div class="qopts">${opts.map(o => `<button type="button" class="qo" data-i="${o.i}">${o.t}</button>`).join("")}</div>
        <p class="why" aria-live="polite"></p></div>`;
      stage.querySelector(".qopts").addEventListener("click", ev => {
        const b = ev.target.closest(".qo"); if (!b || b.disabled) return;
        const good = +b.dataset.i === q.a; if (good) ok++;
        stage.querySelectorAll(".qo").forEach(x => { x.disabled = true; if (+x.dataset.i === q.a) x.classList.add("ok"); });
        if (!good) b.classList.add("bad");
        const why = stage.querySelector(".why");
        why.innerHTML = `${good ? "👏 جواب صحيح!" : "😕 الجواب الصحيح ملوّن بالأخضر."} ${q.why || ""}<br><button class="btn" type="button" id="nx" style="margin-top:10px">${k + 1 < qs.length ? "السؤال الموالي ←" : "النتيجة 🏁"}</button>`;
        stage.querySelector("#nx").addEventListener("click", () => { k++; show(); });
      });
    };
    show();
  }
  timeline();

  /* onglet actif selon la section visible */
  const tabs = app.querySelectorAll(".l-tabs a");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) tabs.forEach(t => t.classList.toggle("on", t.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  app.querySelectorAll(".part").forEach(p => io.observe(p));
})();
