/* رياضيات السنة التاسعة : محرّك مشترك لكلّ الأبواب (6 مراحل).
   الباب = ملفّ <رقم>.js يستدعي D9.dars({id, sous, astaid, quizA, afham, uhawil, antabih, mulakhas, quiz, munadhara}).
   النصّ : فقرات، «- » قائمة، **غليظ**، $صيغة$، $$صيغة وسط السطر$$، «| أ | ب |» جدول،
   «> » أتذكّر، «! » أنتبه، «? » الطريقة. السطر الذي يبدأ بـ < يُنقل كما هو (رسم).
   التمارين : «# = مجموعة» أو «# رقم | الصفحة | العنوان»، ثمّ التلميح، ثمّ سطر «---»، ثمّ الإصلاح.
   كلّ الحساب بين $ $ (من اليسار إلى اليمين، كما في كتاب التاسعة). لا يُنقل نصّ التمرين من الكتاب.
   كمّ مجموعة : @A∪B@ . */
window.D9 = (() => {
  const R = String.raw, T = UI.S.teacher, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const K = (t, d) => katex.renderToString(t.replace(/(\d),(\d)/g, "$1{,}$2"), {displayMode: !!d, throwOnError: true, strict: "ignore"});
  const kam = x => `<bdi dir="rtl" style="white-space:nowrap">كمّ<span class="m" dir="ltr">${K("(" + x.replace("∪", "\\cup ").replace("∩", "\\cap ") + ")")}</span></bdi>`;
  // رقم ثمّ نقطتان ثمّ رقم يُقرأ كأنّه نسبة : نضع سهمًا مكانهما
  const il = s => s.replace(/\$ ?: (?=\$)/g, "$ ← ").replace(/ {3,}/g, " &emsp;").replace(/\$([^$]+)\$/g, (_, t) => `<span class="m${(t.match(/[+\-=]|\\times/g) || []).length < 4 && t.length < 36 ? " nw" : ""}" dir="ltr">${K(t.replace(/\(([^()]*)\)/g, "{($1)}"))}</span>`).replace(/@([^@\s]+)@/g, (_, t) => kam(t)).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const BX = {">": ["r", "💡 أتذكّر"], "!": ["w", "⚠️ أنتبه"], "?": ["t", "🧭 الطريقة"]};
  function bloc(L) {
    const o = []; let ul = [], tb = [], p = [];
    const end = () => {
      if (p.length) o.push(`<p>${p.map(il).join("<br>")}</p>`);
      if (ul.length) o.push(`<ul>${ul.map(x => `<li>${il(x)}</li>`).join("")}</ul>`);
      if (tb.length) o.push(`<div class="tw"><table class="tbl">${tb.map((r, i) => `<tr>${r.map(c => i ? `<td>${il(c)}</td>` : `<th>${il(c)}</th>`).join("")}</tr>`).join("")}</table></div>`);
      p = []; ul = []; tb = [];
    };
    for (const x of L) {
      if (x[0] === "<") { end(); o.push(x); }
      else if (/^\$\$.+\$\$$/.test(x)) { end(); o.push(`<div class="mm" dir="ltr">${K(x.slice(2, -2), 1)}</div>`); }
      else if (/^- /.test(x)) { if (p.length || tb.length) end(); ul.push(x.slice(2)); }
      else if (/^\|.*\|$/.test(x)) { if (p.length || ul.length) end(); tb.push(x.slice(1, -1).split("|").map(s => s.trim())); }
      else { if (ul.length || tb.length) end(); p.push(x); }
    }
    end(); return o.join("");
  }
  const md = src => src.trim().split(/\n\s*\n/).map(b => {
    const L = b.trim().split("\n").map(x => x.trim()), m = L[0][1] === " " && BX[L[0][0]];
    return m ? `<div class="bx ${m[0]}"><b>${m[1]}</b>${bloc(L.map(x => x.replace(/^[>!?] /, "")))}</div>` : bloc(L);
  }).join("");
  const cut = src => src.trim().split(/^# /m).filter(x => x.trim()).map(x => { const i = x.indexOf("\n"); return i < 0 ? [x.trim(), ""] : [x.slice(0, i).trim(), x.slice(i + 1)]; });

  /* ---------- رسوم وتجارب مشتركة ---------- */
  // شجرة اختيار : tree([["A","B"],["1","2","3"]], {l: "تعليق", heads: [...]})
  function tree(lv, o = {}) {
    const n = lv.reduce((a, x) => a * x.length, 1), h = o.h || 27, H = Math.max(n * h, 90), w = 104, top = o.heads ? 26 : 6, col = ["#c94848", "#7c5cff", "#2467d1", "#13705d"], s = [], t = [];
    const go = (d, y0, y1, px, py, path) => {
      if (d === lv.length) { t.push(`<text x="${px + 24}" y="${py + 5}" font-size="15" fill="#2b2350">${path.join(o.sep ?? " ")}</text>`); return; }
      const k = lv[d].length, x = 16 + (d + 1) * w, st = (y1 - y0) / k;
      lv[d].forEach((v, i) => { const y = y0 + st * (i + .5); s.push(`<path d="M${px} ${py}L${x} ${y}" stroke="${col[d]}" stroke-width="2"/>`); t.push(`<circle cx="${x}" cy="${y}" r="12" fill="${col[d]}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${v}</text>`); go(d + 1, y0 + st * i, y0 + st * (i + 1), x, y, [...path, v]); });
    };
    go(0, top, top + H, 14, top + H / 2, []);
    const W = 16 + lv.length * w + 40 + lv.length * 17;
    return `<figure><svg viewBox="0 0 ${W} ${top + H + 4}" width="${W}" role="img" aria-label="شجرة اختيار فيها ${n} أغصان">${(o.heads || []).map((x, i) => `<text x="${16 + (i + 1) * w}" y="15" text-anchor="middle" font-size="14" font-weight="700" fill="${col[i]}">${x}</text>`).join("")}${s.join("")}<circle cx="14" cy="${top + H / 2}" r="5" fill="#2b2350"/>${t.join("")}</svg>${o.l ? `<figcaption>${il(o.l)}</figcaption>` : ""}</figure>`;
  }
  const labs = {}; let nl = 0;
  const lab = (title, body, init) => { const id = "lab" + ++nl; labs[id] = init; return `<div class="lab" id="${id}"><b>${title}</b>${body}</div>`; };
  const press = (e, b) => $$("button", b.parentElement).forEach(x => x.setAttribute("aria-pressed", x === b));

  /* ---------- أسئلة سريعة : [السؤال, [الاختيارات], رقم الصحيح, التعليل] ---------- */
  const quiz = (id, q) => `<div data-quiz="${id}">${q.map(([t, a, k, w], i) => `<div class="qz" data-k="${k}"><p>${i + 1}. ${il(t)}</p><div class="c">${a.map((x, j) => `<button type="button" data-j="${j}">${il(x)}</button>`).join("")}</div><p class="y" hidden aria-live="polite">${il(w)}</p></div>`).join("")}<p class="res" aria-live="polite"></p></div>`;
  function runQuiz(box) {
    const all = $$(".qz", box); let ok = 0, done = 0;
    all.forEach(z => z.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b || z.dataset.d) return; z.dataset.d = 1; done++;
      const good = b.dataset.j === z.dataset.k; ok += good; b.className = good ? "g" : "b";
      $$("button", z).forEach(x => { x.disabled = true; if (x.dataset.j === z.dataset.k) x.className = "g"; });
      const y = $(".y", z); y.hidden = false; y.insertAdjacentHTML("afterbegin", good ? "<b>✓ صحيح.</b> " : "<b>✗ ليس بعد.</b> ");
      if (done === all.length) $(".res", box).textContent = `النتيجة: ${ok} من ${all.length}`;
    }));
  }

  const STEPS = [["أستعدّ", "🎒", "#c94848"], ["أفهم", "💡", "#6a48f0"], ["أحاول", "✏️", "#b85f00"], ["أنتبه", "⚠️", "#c93c3c"], ["ألخّص", "📄", "#13705d"], ["أستعدّ للمناظرة", "🏁", "#2467d1"]];
  const exos = src => cut(src).map(([t, s]) => {
    if (t[0] === "=") return `<h3 class="gp">${t.slice(1).trim()}</h3>${s.trim() ? md(s) : ""}`;
    const [n, p, ti] = t.split(" | "), [h, c] = s.split(/^---$/m);
    return `<details class="ex"><summary>${/^\d/.test(n) ? "تمرين " + n : n}<em>ص ${p}</em>${il(ti)}</summary><div><details class="h"><summary>💡 تلميح</summary>${md(h)}</details><details class="s"><summary>✅ الإصلاح مع التعليل</summary>${md(c)}</details></div></details>`;
  }).join("");
  const base = `<a href="../">السنة التاسعة</a>`;
  const flat = () => PLAN9.flatMap(g => g[1]);

  function dars(o) {
    const all = flat(), i = all.findIndex(c => c[0] === o.id), c = all[i], prev = all[i - 1], next = all[i + 1];
    const link = (x, f) => x ? (x[3] ? `<a href="${x[0]}.html">${f(x[1])}</a>` : `<span>${f(x[1])} (قريبًا)</span>`) : "<span></span>";
    const body = [
      md(o.astaid) + quiz("a", o.quizA),
      cut(o.afham).map(([t, s], k) => `<div class="box"><h3>${k + 1}. ${il(t)}</h3>${md(s)}</div>`).join(""),
      exos(o.uhawil),
      `<div class="err">${o.antabih.map(([t, x, v]) => `<div class="box"><h3>${il(t)}</h3><p><span class="x">✗ الخطأ:</span> ${il(x)}</p><p><span class="v">✓ الصواب:</span> ${il(v)}</p></div>`).join("")}</div>`,
      `<div class="actions"><button class="btn small mint" type="button" id="pr">🖨️ أطبع الورقة</button></div><div class="a4"><header><h3>${c[1]}</h3><p>رياضيات السنة التاسعة<br><b>${UI.by}</b></p></header>${o.mulakhas.map(z => Array.isArray(z[0]) ? `<div class="g">${z.map(zone).join("")}</div>` : zone(z)).join("")}<footer>${UI.by} · ${T.school}</footer></div><h3 class="gp">9 أسئلة سريعة</h3>` + quiz("q", o.quiz),
      o.munadhara.map(([t, s, h, r]) => `<div class="box"><h3>${il(t)}</h3>${md(s)}</div><div class="ex"><div style="padding-top:12px"><details class="h"><summary>💡 تلميح</summary>${md(h)}</details><details class="s"><summary>✅ الإصلاح مع التعليل</summary>${md(r)}</details></div></div>`).join("")];
    document.body.innerHTML = UI.header(`${base} › <a href="index.html">الرياضيات</a> › <span>${c[1]}</span>`) + `
      <div class="l-hero"><span class="kicker">📐 الباب ${i + 1} · الكتاب ص ${c[2]}</span><h1>${c[1]}</h1><p>${o.sous}</p></div>
      <nav class="mar" aria-label="مراحل الدرس"><div>${STEPS.map(([t, e], k) => `<a href="#s${k + 1}">${e} ${t}</a>`).join("")}</div></nav>
      <main class="page">${STEPS.map(([t, , col], k) => `<section id="s${k + 1}" style="--c:${col}"><h2><span class="n">${k + 1}</span> ${t}</h2><p class="in0">${o.intro[k]}</p>${body[k]}</section>`).join("")}
      <nav class="nav9">${link(prev, t => "→ " + t)}${link(next, t => t + " ←")}</nav></main>` + UI.footer();
    for (const id in labs) labs[id]($("#" + id));
    $$("[data-quiz]").forEach(runQuiz);
    $("#pr").onclick = () => print();
    const a4 = $(".a4"), fit = () => a4.style.zoom = Math.min(1, a4.parentElement.clientWidth / 796); fit(); addEventListener("resize", fit);
    const L = $$(".mar a"), secs = $$("main>section"), mar = $(".mar");
    const on = () => { let k = 0; secs.forEach((s, j) => { if (s.getBoundingClientRect().top < 160) k = j; }); if (L[k].className) return; L.forEach((a, j) => a.className = j === k ? "on" : ""); const a = L[k].getBoundingClientRect(), m = mar.getBoundingClientRect(); mar.scrollBy({left: a.left + a.width / 2 - m.left - m.width / 2}); };
    addEventListener("scroll", on, {passive: true}); on();
    if (location.hash) $(location.hash)?.scrollIntoView();
  }
  const zone = ([t, s, col]) => `<div class="z" style="--c:${col}"><h4>${il(t)}</h4>${md(s)}</div>`;

  function index() {
    document.body.innerHTML = UI.header(`${base} › <span>الرياضيات</span>`) + `<div class="l-hero"><span class="kicker">📐 السنة التاسعة أساسي</span><h1>الرياضيات</h1><p>كلّ باب في ستّ مراحل: ${STEPS.map(s => s[0]).join("، ")}</p></div>
      <main class="page">${PLAN9.map(([g, l]) => `<h2>${g}</h2><div class="chs">${l.map(c => { const h = `<i>${+c[0]}</i><span><b>${c[1]}</b><small>الكتاب ص ${c[2]}${c[3] ? "" : " · قريبًا"}</small></span>`; return c[3] ? `<a href="${c[0]}.html">${h}</a>` : `<div>${h}</div>`; }).join("")}</div>`).join("")}</main>` + UI.footer();
  }
  return {R, dars, index, tree, lab, press, md, il, K, $, $$};
})();
