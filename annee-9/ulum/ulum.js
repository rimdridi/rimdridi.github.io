/* علوم الحياة والأرض، السنة التاسعة : محرّك مشترك (شرح الدرس ثمّ إصلاح التمارين).
   درس = ملفّ <id>.js يستدعي UL.page({id, cours: UL.R`…`, ex: UL.R`…`}). الدروس في plan.js.
   إنشاء الصفحات : node tools/ulum9.js   المراجعة : node tools/ulum9-check.js [id ...]
   cours : «# عنوان الجزء» ثمّ النصّ.  ex : «# = مجموعة» و«# رقم | الصفحة | العنوان» ثمّ الإصلاح.
   النصّ : فقرات بينها سطر فارغ (كلّ سطر يبقى سطرا)، «- » قائمة، «1) » خطوات مرقّمة، **غليظ**، $صيغة$، «| أ | ب |» جدول،
   «> » أتذكّر، «! » أنتبه، «? » طريقة، «* » مثال من الحياة. رسم : <figure>…</figure> أو UL.fig.
   لا يُنقل نصّ الكتاب ولا صوره : رقم التمرين وصفحته فقط، والرسوم أصليّة. */
window.UL = (() => {
  const R = String.raw, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const K = t => katex.renderToString(t.replace(/(\d),(?=\d)/g, "$1{,}"), {throwOnError: true, strict: "ignore"});
  const il = s => s.replace(/\$([^$]+)\$/g, (_, t) => `<span class="m" dir="ltr">${K(t)}</span>`).replace(/\*\*([\s\S]+?)\*\*/g, "<b>$1</b>");
  const BX = {">": ["ret", "💡 أتذكّر"], "!": ["att", "⚠️ أنتبه"], "?": ["meth", "🧭 طريقة"], "*": ["mis", "🌍 مثال من الحياة"]};
  function bloc(L) {
    const o = []; let k = "", b = [];
    const end = () => {
      if (k === "p") o.push(`<p>${b.map(il).join("<br>")}</p>`);
      if (k === "ul" || k === "ol") o.push(`<${k}>${b.map(x => `<li>${il(x)}</li>`).join("")}</${k}>`);
      if (k === "tb") o.push(`<div class="tw"><table class="tbl">${b.map((r, i) => `<tr>${r.map(c => i ? `<td>${il(c)}</td>` : `<th>${il(c)}</th>`).join("")}</tr>`).join("")}</table></div>`);
      b = []; k = "";
    };
    const add = (t, x) => { if (k !== t) end(); k = t; b.push(x); };
    for (const x of L) {
      if (/^\u0001\d+\u0001$/.test(x)) { end(); o.push(x); }
      else if (/^- /.test(x)) add("ul", x.slice(2));
      else if (/^\d+\) /.test(x)) add("ol", x.replace(/^\d+\) /, ""));
      else if (/^\|.*\|$/.test(x)) add("tb", x.slice(1, -1).split("|").map(s => s.trim()));
      else add("p", x);
    }
    end(); return o.join("");
  }
  function md(src) {
    const G = []; src = src.replace(/<figure[\s\S]*?<\/figure>/g, h => `\n\n\u0001${G.push(h) - 1}\u0001\n\n`);
    return src.trim().split(/\n\s*\n/).map(b => {
      const L = b.trim().split("\n").map(x => x.trim()), m = L[0][1] === " " && BX[L[0][0]];
      return m ? `<div class="bx ${m[0]}"><b class="et">${m[1]}</b>${bloc(L.map(x => x.replace(/^[>!?*] ?(?!\*)/, "")))}</div>` : bloc(L);
    }).join("").replace(/\u0001(\d+)\u0001/g, (_, i) => G[i]);
  }
  const cut = src => src.trim().split(/^# /m).filter(x => x.trim()).map(x => { const i = x.indexOf("\n"); return i < 0 ? [x.trim(), ""] : [x.slice(0, i).trim(), x.slice(i + 1)]; });

  /* ---------- رسوم (الاتّجاه من اليسار إلى اليمين : text-anchor=start يعني اليسار) ----------
     fig(عرض, علوّ, محتوى SVG, "تعليق")   سهم على خطّ : marker-end="url(#fl)" (يأخذ لون الخطّ)
     t(x, y, "نصّ", {c: لون, a: "start|middle|end", s: حجم, b: 0 غير غليظ})   lb(x, y, "بيان", X, Y, a) : بيان يصل بخطّ إلى النقطة X,Y */
  const fig = (w, h, s, cap = "") => `<figure${w > 500 ? ' class="lg"' : ""}><div class="fs"><svg viewBox="0 0 ${w} ${h}" style="max-width:${w}px;--w:${w}px" role="img" aria-label="${cap.replace(/["*]/g, "")}">${s}</svg></div>${cap ? `<figcaption>${il(cap)}</figcaption>` : ""}</figure>`;
  const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" direction="rtl" text-anchor="${{start: "end", end: "start"}[o.a] || "middle"}" font-size="${o.s || 15}" fill="${o.c || "#2b2350"}"${o.b === 0 ? "" : ' font-weight="700"'}>${s}</text>`;
  const lb = (x, y, s, X, Y, a = "middle", o = {}) => { const w = a === "start" ? -5 : a === "end" ? 5 : 0, d = w ? -5 : Y > y ? 5 : -16; return `<path d="M${x + w} ${y + d}L${X} ${Y}" stroke="#5d557e" stroke-width="1.4" fill="none"/><circle cx="${X}" cy="${Y}" r="2.8" fill="#2b2350"/>` + t(x, y, s, {...o, a}); };
  const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><marker id="fl" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L8 4L0 8z" fill="context-stroke"/></marker></defs></svg>`;

  const base = `<a href="../">السنة التاسعة</a>`, tous = () => PLAN.flatMap(m => m.d.map((x, i) => ({id: x[0], t: x[1], s: x[2], p: x[3], n: i + 1, m})));
  const col = c => document.documentElement.style.setProperty("--th", c);

  function page(o) {
    const all = tous(), i = all.findIndex(x => x.id === o.id), c = all[i], ok = all.filter(x => UL.prets.includes(x.id)), j = ok.findIndex(x => x.id === o.id);
    let n = 0;
    const cours = cut(o.cours || ""), ex = cut(o.ex || "").map(([h, s]) => {
      if (h[0] === "=") return `<h3 class="gp">${h.slice(1).trim()}</h3>${s.trim() ? md(s) : ""}`;
      const [num, p, ti] = h.split(" | "), nm = /^\d/.test(num) ? "تمرين " + num : num; n++;
      return `<details class="ex" id="ex-${num.replace(/\s+/g, "-")}-p${p.match(/\d+/)}"><summary><b>${nm}</b><em>ص ${p}</em>${il(ti)}</summary><div class="sol"><div class="h" data-say="${nm}"></div>${md(s)}</div></details>`;
    });
    const link = (x, f) => x ? `<a href="${x.id}.html">${f(x.t)}</a>` : "<span></span>";
    col(c.m.c);
    document.body.innerHTML = defs + UI.header(`${base} › <a href="index.html">علوم الحياة والأرض</a> › <span>${c.t}</span>`) + `
      <div class="l-hero"><span class="kicker">${c.m.e} ${c.m.t}</span><h1>${c.t}</h1><p>${c.s}</p><span class="by">مع الأستاذة ${UI.S.teacher.name}</span></div>
      <main class="page ul9"><h2 class="pt">${c.t} : علوم الحياة والأرض، السنة التاسعة</h2>
      <div class="actions">${cours.length ? `<a class="btn small blue" href="#c1">📖 الشرح</a>` : ""}${n ? `<a class="btn small" href="#ex">✍️ إصلاح التمارين</a>` : ""}<button class="btn small mint" type="button" id="pr">🖨️ أطبع</button></div>
      ${cours.length > 2 ? `<nav class="som" aria-label="أجزاء الدرس"><ol>${cours.map(([h], k) => `<li><a href="#c${k + 1}">${il(h)}</a></li>`).join("")}</ol></nav>` : ""}
      ${cours.map(([h, s], k) => `<section class="part" id="c${k + 1}"><h2><span class="n" aria-hidden="true">${k + 1}</span><span>${il(h)}</span></h2><div class="box">${md(s)}</div></section>`).join("")}
      ${n ? `<section class="part" id="ex"><h2><span class="n" aria-hidden="true">✍️</span>إصلاح التمارين</h2><p class="tip">أقرأ نصّ التمرين في الكتاب، أحاول وحدي، ثمّ أفتح الإصلاح وأقارن. <button class="btn small blue" type="button" id="all">أفتح الكلّ</button></p>${ex.join("")}</section>` : ""}
      <nav class="nav9">${link(ok[j - 1], x => "→ " + x)}${link(ok[j + 1], x => x + " ←")}</nav></main>` + UI.footer();
    const D = $$(".ex"), B = $("#all"), open = v => { D.forEach(d => d.open = v); if (B) B.textContent = v ? "أغلق الكلّ" : "أفتح الكلّ"; };
    if (B) B.onclick = () => open(B.textContent === "أفتح الكلّ"); $("#pr").onclick = () => print(); addEventListener("beforeprint", () => open(true));
    const go = () => { const e = location.hash.slice(1) && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (e) { if (e.matches("details")) e.open = true; e.scrollIntoView(); } }; go(); addEventListener("hashchange", go);
    window.ISTIMAA?.([...$$(".part[id^=c]").map(s => ({head: $("h2", s), els: [$(".box", s)]})), ...D.map(d => ({head: $(".h", d), els: [...$(".sol", d).children].slice(1)}))], {before: $(".part")});
  }

  function index() {
    const ok = UL.prets;
    document.body.innerHTML = UI.header(`${base} › <span>علوم الحياة والأرض</span>`) + `<div class="l-hero"><span class="kicker">🔬 السنة التاسعة أساسي</span><h1>علوم الحياة والأرض</h1><p>أفهم الدرس خطوة بخطوة، ثمّ أصلح تمارين الكتاب</p><span class="by">مع الأستاذة ${UI.S.teacher.name}</span></div>
      <main class="page ul9">${PLAN.map((m, k) => `<section style="--th:${m.c}"><h2><span class="n">${k + 1}</span>${m.t}</h2><div class="chs">${m.d.map((x, i) => { const h = `<i>${i + 1}</i><span><b>${x[1]}</b><small>${ok.includes(x[0]) ? x[2] : "قريبًا"}</small></span>`; return ok.includes(x[0]) ? `<a href="${x[0]}.html">${h}</a>` : `<div>${h}</div>`; }).join("")}</div></section>`).join("")}</main>` + UI.footer();
  }
  let PLAN = []; return {R, md, fig, t, lb, page, index, prets: [], plan: p => { PLAN = p; }, tous};
})();
