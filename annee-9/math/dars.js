/* رياضيات السنة التاسعة : إصلاح تمارين الكتاب، التي بعد «أحوصل» فقط (طلب الأستاذة ريم).
   الباب = ملفّ <رقم>.js يستدعي D9.bab("<رقم>", R`…`)، وكلّ تمرين يبدأ بـ «# رقم | الصفحة | العنوان» (م1، م2… للمسائل).
   النصّ : فقرات، «- » قائمة، **غليظ**، $صيغة$، $$صيغة وسط السطر$$، «| أ | ب |» جدول. السطر <!--Fاسم--> يُعوَّض بالرسم F.اسم (المعطى الثالث لـ D9.bab).
   كلّ الحساب بين $ $ (من اليسار إلى اليمين، كما في كتاب التاسعة). لا يُنقل نصّ التمرين من الكتاب. كمّ مجموعة : @A∪B@ . */
window.D9 = (() => {
  const R = String.raw, T = UI.S.teacher, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const par = t => t.replace(/(?<!\\left)\(([^()]*)\)/g, "{($1)}"); // لا ينقطع السطر داخل القوسين
  const K = (t, d) => katex.renderToString(t.replace(/(\d),(?=\d|\\underline)/g, "$1{,}"), {displayMode: !!d, throwOnError: true, strict: "ignore"});
  const kam = x => `<bdi dir="rtl" style="white-space:nowrap">كمّ<span class="m" dir="ltr">${K("(" + x.replace("∪", "\\cup ").replace("∩", "\\cap ") + ")")}</span></bdi>`;
  // رقم ثمّ نقطتان ثمّ رقم يُقرأ كأنّه نسبة : نضع سهمًا مكانهما
  const il = s => s.replace(/\$ ?: (?=\$)/g, "$ ← ").replace(/ {3,}/g, " &emsp;").replace(/\$([^$]+)\$/g, (_, t) => `<span class="m${(t.match(/[+\-=]|\\times/g) || []).length < 4 && t.length < 36 ? " nw" : ""}" dir="ltr">${K(par(t))}</span>`).replace(/@([^@\s]+)@/g, (_, t) => kam(t)).replace(/\*\*([\s\S]+?)\*\*/g, "<b>$1</b>");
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
      else if (/^\$\$.+\$\$$/.test(x)) { end(); o.push(`<div class="mm" dir="ltr">${K("\\displaystyle " + par(x.slice(2, -2)))}</div>`); }
      else if (/^- /.test(x)) { if (p.length || tb.length) end(); ul.push(x.slice(2)); }
      else if (/^\|.*\|$/.test(x)) { if (p.length || ul.length) end(); tb.push(x.slice(1, -1).split("|").map(s => s.trim())); }
      else { if (ul.length || tb.length) end(); p.push(x); }
    }
    end(); return o.join("");
  }
  const md = src => src.trim().split(/\n\s*\n/).map(b => bloc(b.trim().split("\n").map(x => x.trim()))).join("");
  const cut = src => src.trim().split(/^# /m).filter(x => x.trim()).map(x => { const i = x.indexOf("\n"); return i < 0 ? [x.trim(), ""] : [x.slice(0, i).trim(), x.slice(i + 1)]; });

  /* ---------- رسوم مشتركة ---------- */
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
  // رسم هندسيّ : fig({b: [x0, y0, x1, y1], u: 26, ax: 1, P: {A: [2, 3, "ne"]}, f: "ABCD", s: "AB CD- EF!", l: "AC-", c: [["O", 4]], r: "ABC", t: [[x, y, "نصّ"]], k: "تعليق"})
  // P النقاط وجهة الاسم، f مضلّع ملوّن، s قطع، l مستقيمات، «-» متقطّع، «!» أحمر، c دوائر، a أقواس [x, y, الشعاع, من درجة, إلى درجة]، r زاوية قائمة رأسها الحرف الأوسط، ax شبكة ومحوران. اسم من حرفين : "A.B₁"
  function fig(o) {
    const [x0, y0, x1, y1] = o.b, u = o.u || 26, m = 16, W = (x1 - x0) * u + 2 * m, H = (y1 - y0) * u + 2 * m, INK = "#2b2350", s = [], n = v => +v.toFixed(1), X = x => n(m + (x - x0) * u), Y = y => n(m + (y1 - y) * u);
    const nm = t => t.includes(".") ? t.split(".") : [...t], at = k => { if (!o.P[k]) throw Error("نقطة ناقصة " + k); return o.P[k]; }, tok = t => { const e = /[-!]$/.test(t) ? t.slice(-1) : ""; return [nm(e ? t.slice(0, -1) : t).map(at), `stroke="${e === "!" ? "#c94848" : INK}" stroke-width="${e === "!" ? 3 : e ? 1.5 : 2}"${e === "-" ? ' stroke-dasharray="5 4"' : ""}`]; }, ls = t => (t || "").split(" ").filter(Boolean);
    if (o.ax) {
      for (let x = Math.ceil(x0); x <= x1; x++) s.push(`<path d="M${X(x)} ${Y(y0)}V${Y(y1)}" stroke="#d9dcea"/>`);
      for (let y = Math.ceil(y0); y <= y1; y++) s.push(`<path d="M${X(x0)} ${Y(y)}H${X(x1)}" stroke="#d9dcea"/>`);
      s.push(`<path d="M${X(x0)} ${Y(0)}H${X(x1)}M${X(0)} ${Y(y0)}V${Y(y1)}" stroke="#6b7194" stroke-width="1.5"/>`);
      if (o.ax !== 2) o.P = {O: [0, 0, "sw"], I: [1, 0, "s"], J: [0, 1, "w"], ...o.P};
    }
    ls(o.f).forEach(t => s.push(`<polygon points="${nm(t).map(at).map(p => X(p[0]) + "," + Y(p[1])).join(" ")}" fill="#2a78d61c" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`));
    (o.c || []).forEach(([k, r]) => s.push(`<circle cx="${X(at(k)[0])}" cy="${Y(at(k)[1])}" r="${n(r * u)}" fill="none" stroke="#2a78d6" stroke-width="2"/>`));
    (o.a || []).forEach(([x, y, q, d, e]) => { const p = k => X(x + q * Math.cos(k * Math.PI / 180)) + " " + Y(y + q * Math.sin(k * Math.PI / 180)); s.push(`<path d="M${p(d)}A${n(q * u)} ${n(q * u)} 0 ${e - d > 180 ? 1 : 0} 0 ${p(e)}" fill="none" stroke="#2a78d6" stroke-width="2"/>`); });
    ls(o.l).forEach(t => { const [[a, b], st] = tok(t), dx = b[0] - a[0], dy = b[1] - a[1]; let lo = -1e9, hi = 1e9; [[dx, a[0], x0, x1], [dy, a[1], y0, y1]].forEach(([d, p, q, w]) => { if (Math.abs(d) < 1e-9) return; const i = (q - p) / d, j = (w - p) / d; lo = Math.max(lo, Math.min(i, j)); hi = Math.min(hi, Math.max(i, j)); }); s.push(`<path d="M${X(a[0] + lo * dx)} ${Y(a[1] + lo * dy)}L${X(a[0] + hi * dx)} ${Y(a[1] + hi * dy)}" ${st}/>`); });
    ls(o.s).forEach(t => { const [q, st] = tok(t); s.push(`<path d="M${q.map(p => X(p[0]) + " " + Y(p[1])).join("L")}" fill="none" ${st}/>`); });
    ls(o.r).forEach(t => { const [a, b, c] = nm(t).map(at), e = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) * u / 10; return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; }, [i, j] = e(b, a), [k, l] = e(b, c); if (Math.abs(i * k + j * l) > 1e-6) throw Error("زاوية غير قائمة " + t); s.push(`<path d="M${X(b[0] + i)} ${Y(b[1] + j)}L${X(b[0] + i + k)} ${Y(b[1] + j + l)}L${X(b[0] + k)} ${Y(b[1] + l)}" fill="none" stroke="#c94848" stroke-width="1.5"/>`); });
    Object.entries(o.P).forEach(([k, [x, y, d = "n"]]) => { const h = d.includes("e") ? 11 : d.includes("w") ? -11 : 0, v = d.includes("n") ? -9 : d.includes("s") ? 19 : 5; s.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="3.5" fill="${INK}"/><text x="${X(x) + h}" y="${Y(y) + v}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}" stroke="#fff" stroke-width="3" paint-order="stroke">${k}</text>`); });
    (o.t || []).forEach(([x, y, t]) => s.push(`<text x="${X(x)}" y="${Y(y) + 5}" text-anchor="middle" font-size="13" fill="#a03030" stroke="#fff" stroke-width="3" paint-order="stroke">${t}</text>`));
    return `<figure><svg viewBox="0 0 ${n(W)} ${n(H)}" width="${n(W)}" style="direction:ltr;max-width:100%;height:auto" role="img" aria-label="رسم التمرين">${s.join("")}</svg>${o.k ? `<figcaption>${il(o.k)}</figcaption>` : ""}</figure>`;
  }
  // نقاط محسوبة : at(p, q, t) على (pq)، mid المنتصف، inter تقاطع (ab) و(cd)، foot المسقط العموديّ لـ p على (ab)، tri(AB, AC, BC) مثلّث بأطواله و[AB] أفقيّ
  const at2 = (p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
  const geo = {
    at: at2, mid: (p, q) => at2(p, q, .5),
    inter: (a, b, c, d) => { const u = [b[0] - a[0], b[1] - a[1]], v = [d[0] - c[0], d[1] - c[1]]; return at2(a, b, ((c[0] - a[0]) * v[1] - (c[1] - a[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0])); },
    foot: (p, a, b) => { const u = [b[0] - a[0], b[1] - a[1]]; return at2(a, b, ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2)); },
    tri: (c, b, a) => { const x = (c * c + b * b - a * a) / 2 / c; return [[0, 0], [c, 0], [x, Math.sqrt(b * b - x * x)]]; }
  };
  const base = `<a href="../">السنة التاسعة</a>`;
  const flat = () => PLAN9.flatMap(g => g[1]);

  function bab(id, src, F = {}) {
    src = src.replace(/<!--F(\w+)-->/g, (_, k) => { if (!F[k]) throw Error("رسم ناقص " + k); return F[k]; });
    const all = flat(), i = all.findIndex(c => c[0] === id), c = all[i];
    const link = (x, f) => x?.[3] ? `<a href="${x[0]}.html">${f(x[1])}</a>` : "<span></span>";
    const ex = cut(src).map(([t, s]) => { const [n, p, ti] = t.split(" | "); return `<details class="ex" id="t${n}"><summary>${n[0] === "م" ? "مسألة " + n.slice(1) : "تمرين " + n}<em>ص ${p}</em>${il(ti)}</summary><div>${md(s)}</div></details>`; });
    document.body.innerHTML = UI.header(`${base} › <a href="index.html">الرياضيات</a> › <span>${c[1]}</span>`) + `
      <div class="l-hero"><span class="kicker">📐 الباب ${i + 1}</span><h1>${c[1]}</h1><p>إصلاح تمارين الكتاب، ص ${c[3]}</p></div>
      <main class="page"><h2 class="pt">${c[1]} : إصلاح التمارين، ص ${c[3]}</h2><p class="tip">${c[4] ? `أراجع «أحوصل» في الكتاب ص ${c[4]}، ` : ""}أحاول التمرين وحدي، ثمّ أفتح الإصلاح.</p>
      <div class="actions"><button class="btn small blue" type="button" id="all">أفتح الكلّ</button><button class="btn small mint" type="button" id="pr">🖨️ أطبع الإصلاح</button></div>
      ${ex.join("")}<nav class="nav9">${link(all[i - 1], t => "→ " + t)}${link(all[i + 1], t => t + " ←")}</nav></main>` + UI.footer();
    const D = $$(".ex"), B = $("#all"), open = v => { D.forEach(d => d.open = v); B.textContent = v ? "أغلق الكلّ" : "أفتح الكلّ"; };
    B.onclick = () => open(B.textContent === "أفتح الكلّ"); $("#pr").onclick = () => print(); addEventListener("beforeprint", () => open(true));
    const h = location.hash.slice(1) && document.getElementById(location.hash.slice(1)); if (h) { h.open = true; h.scrollIntoView(); }
  }

  function index() {
    document.body.innerHTML = UI.header(`${base} › <span>الرياضيات</span>`) + `<div class="l-hero"><span class="kicker">📐 السنة التاسعة أساسي</span><h1>الرياضيات</h1><p>إصلاح تمارين الكتاب المدرسي، بابًا بابًا</p></div>
      <main class="page">${PLAN9.map(([g, l]) => `<h2>${g}</h2><div class="chs">${l.map(c => { const h = `<i>${+c[0]}</i><span><b>${c[1]}</b><small>${c[3] ? `إصلاح التمارين، ص ${c[3]}` : `الكتاب ص ${c[2]} · قريبًا`}</small></span>`; return c[3] ? `<a href="${c[0]}.html">${h}</a>` : `<div>${h}</div>`; }).join("")}</div>`).join("")}</main>` + UI.footer();
  }
  return {R, bab, index, tree, fig, geo};
})();
