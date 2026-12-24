/* khamisa.js : أدوات مشتركة لدروس كتاب رياضيات السنة الخامسة (إعداد الأستاذة ريم الدريدي)
   يُحمّل بعد handasa.js. صفحات كلّ درس تُنشأ بـ : node tools/lesson5.js <id>
   K5.lesson : يهيّئ LESSON            K5.col / K5.opSim : عمليّة بالوضع العمودي، ثابتة أو خطوة بخطوة (+ − × ÷)
   K5.lab    : لوحة محاكاة (رسم وأزرار)  K5.pv : جدول المنازل     K5.conv : جدول تحويل متحرّك
   K5.grid : شبكة بمحورين   K5.clock : ساعة   K5.prot : منقلة   K5.sheet(1|2|3) : أوراق A4 من content.js وmudhakkira.js */
window.K5 = (() => {
  const {I, RED, BLUE, GREEN, VIO, GREY, f, pt, T, fig, R} = GEO;
  document.head.append(Object.assign(document.createElement("style"), {textContent: ".k5l{direction:rtl!important}.pv{direction:ltr}.pv td{font-weight:800!important;font-size:1.15em;text-align:center!important}.pv th{font-size:.82em;padding:5px 2px!important}.pv td.hi{background:#fff0a8}.k5two{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;align-items:center}.a4 .tbl{font-size:.95em}.a4 .k{background:#fff3bf;border-radius:8px;padding:0 6px;font-weight:800}.a4 .tip{background:#e8fff9;border-radius:12px;padding:5px 12px;margin:5px 0}.a4 .k5two{gap:10px}.a4 .b svg{max-height:210px}.a4 .b>svg{max-height:260px}.a4 svg[aria-label^='عمليّة']{max-height:150px}.a4 .fr{font-size:.95em}@media(max-width:600px){.pv th{font-size:.66em}.pv td,.pv th{padding:6px 1px!important}.k5l{white-space:normal!important}}"}));

  // 17 564 406 : فراغ غير فاصل بين مجموعات الأرقام (خارج الرسوم)
  const nb = s => s.split(/(<svg[\s\S]*?<\/svg>)/).map(p => p.startsWith("<svg") ? p : p.replace(/(?<![\d,])\d{1,3}(?: \d{3})+(?!\d)/g, x => x.replace(/ /g, "\u00a0"))).join("");
  const deep = v => typeof v === "string" ? nb(v) : Array.isArray(v) ? v.map(deep) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x)])) : v;
  const lesson = o => ({sheets: [["ورقة الدرس الملوّنة", "fiche-1.html"], ["ورقة التمارين الملوّنة", "fiche-2.html"], ["ورقة إضافيّة: أتدرّب وأقيّم", "fiche-3.html"]], ...deep(o)});

  // نصّ (أو HTML) للأوراق : كتابة العمليّات والمقارنات من اليمين إلى الشمال كما في الكتاب المدرسي، ثمّ الكسور
  const N = "\\(?\\d+(?:[ \\u00a0]\\d{3})*(?:,\\d+)?(?: ?%|°)?\\)?", Q = "\\{\\w+\\/\\w+\\}", EQ = new RegExp(`(?:${Q}|${N}|\\.{3,}(?=\\s*[+−×÷=]\\s*\\d))(?:\\s*(?:[+−×÷=]|&lt;|&gt;)\\s*(?:${Q}|${N}|\\.{3,}|؟))+`, "g");
  // الحدّ الأوّل على اليمين والنتيجة على الشمال. الفراغ حول + و− ضروري، وإلّا بقي الرقمان من اليسار إلى اليمين
  const eq = t => `<bdi dir="rtl" class="eq k5l">${nb(String(t)).replace(/\s*(&lt;|&gt;|[+−×÷=])\s*/g, " $1 ").trim()}</bdi>`;
  const iso = s => s.replace(EQ, m => { const w = eq, o = m.split("(").length - m.split(")").length; return !o ? w(m) : o === -1 && m.endsWith(")") ? w(m.slice(0, -1)) + ")" : o === 1 && m[0] === "(" ? "(" + w(m.slice(1)) : m; }).replace(/\{(\w+)\/(\w+)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>');
  const html = h => nb(h).replace(/<svg[\s\S]*?<\/svg>|<bdi[\s\S]*?<\/bdi>|<[^>]*>|[^<]+/g, s => s[0] === "<" ? s : iso(s));
  const fx = t => iso(nb(String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")));

  /* ===== العمليّات بالوضع العمودي ===== */
  const dec = v => (String(v).split(".")[1] || "").length, int = (v, d) => Math.round(v * 10 ** d), str = (v, d) => { const s = String(v).padStart(d + 1, "0"); return d ? s.slice(0, -d) + "," + s.slice(-d) : s; };
  const RANK = ["الآحاد", "العشرات", "المئات", "الآلاف", "عشرات الآلاف", "مئات الآلاف", "الملايين", "عشرات الملايين", "مئات الملايين", "المليارات"], DR = ["الأعشار", "الأجزاء المائويّة", "الأجزاء الألفيّة"];
  function build(o, ...X) {
    let k = 0; const it = [], ln = [], ms = [], put = (c, r, ch, col = I, z = 30) => it.push({k, c, r, ch, col, z}), comma = (c, r) => it.push({k, c: c + .5, r, ch: ",", col: RED, z: 34}), line = (c1, c2, r) => ln.push({k, x1: c1, x2: c2, r});
    let W, H;
    if (o === "+" || o === "−") {
      const d = Math.max(...X.map(dec)), n = X.map(v => int(v, d)), res = o === "+" ? n.reduce((a, b) => a + b) : n[0] - n[1], S = [...n, res].map(v => String(v).padStart(d + 1, "0"));
      W = Math.max(...S.map(s => s.length)) + 1; const uc = W - 1 - d, last = n.length, name = c => c <= uc ? RANK[uc - c] : DR[c - uc - 1]; H = last + 2;
      n.forEach((_, i) => { const s = S[i], ex = d - dec(X[i]); [...s].forEach((ch, j) => put(W - s.length + j, i + 1, ch, j >= s.length - ex ? "#b0a8c8" : I)); if (d) comma(uc, i + 1); }); put(0, last, o, BLUE); line(0, W, last);
      ms.push(d ? "أضع الفاصلة تحت الفاصلة، والأعشار تحت الأعشار، وأكمل بالأصفار إن لزم." : "أضع الآحاد تحت الآحاد، والعشرات تحت العشرات، والمئات تحت المئات.");
      const at = (i, c) => { const j = c - (W - S[i].length); return j < 0 ? 0 : +S[i][j]; }; let cy = 0;
      for (let c = W - 1; c >= W - S[last].length; c--) {
        k++; const ds = n.map((_, i) => at(i, c)), on = n.map((_, i) => c >= W - S[i].length);
        if (o === "+") { const p = ds.filter((_, i) => on[i]), s = p.reduce((a, b) => a + b, 0) + cy, ex = [...p, ...(cy ? [cy] : [])].join(" + "); put(c, last + 1, String(s % 10), GREEN); const nc = Math.floor(s / 10), more = c > W - S[last].length; ms.push(`${name(c)}: ${/\+/.test(ex) ? `${ex} = ${s}` : ex}. أكتب ${s % 10}${nc && more ? ` وأحتفظ بـ ${nc}` : ""}.`); if (nc && more) put(c - 1, 0, String(nc), RED, 20); cy = nc; }
        else { const y = ds[1] + cy, b = ds[0] < y ? 1 : 0; put(c, 3, String(ds[0] + 10 * b - y), GREEN); if (b) { put(c - .36, .72, "1", RED, 18); put(c - 1.36, 1.72, "1", RED, 18); } ms.push(`${name(c)}: ${ds[0] + 10 * b} − ${y} = ${ds[0] + 10 * b - y}${b ? `. الرقم ${ds[0]} لا يكفي: أضيف إليه 10، وأضيف 1 إلى الرقم الموالي في الأسفل` : ""}.`); cy = b; }
      }
      const out = f(res / 10 ** d); if (d) { k++; comma(uc, last + 1); ms.push(`أُنزل الفاصلة في نفس المكان. الناتج: ${out}`); } else ms[k] += ` الناتج: ${out}`;
    } else if (o === "×") {
      const [A, B] = X, da = dec(A), db = dec(B), a = int(A, da), b = int(B, db), sa = String(a).padStart(da + 1, "0"), sb = String(b).padStart(db + 1, "0"), n = da + db, pr = [...String(b)].reverse().map((q, i) => [+q * 10 ** i, a * q * 10 ** i]).filter(p => p[0]), rs = String(a * b).padStart(n + 1, "0");
      W = Math.max(rs.length, sa.length, sb.length) + 1; const row = (s, r, c) => [...s].forEach((ch, j) => put(W - s.length + j, r, ch, c));
      row(sa, 0); row(sb, 1); if (da) comma(W - 1 - da, 0); if (db) comma(W - 1 - db, 1); put(0, 1, "×", BLUE); line(0, W, 1);
      ms.push(n ? "أضرب كأنّه لا توجد فاصلة، وأضع الفاصلة في الآخر." : "أضع العدد الأوّل ثمّ العدد الثاني تحته.");
      const one = pr.length === 1; pr.forEach((p, i) => { k++; row(one ? rs : String(p[1]), 2 + i, one ? GREEN : i % 2 ? VIO : BLUE); ms.push(`${f(a)} × ${f(p[0])} = ${f(p[1])}${p[0] > 9 && !one ? `. ينتهي السطر بـ ${String(p[0]).length === 2 ? "صفر" : "صفرين"}` : ""}.`); });
      let r = 2 + pr.length; if (!one) { put(0, r - 1, "+", BLUE); line(0, W, r - 1); k++; row(rs, r, GREEN); ms.push(`أجمع الجداءات الجزئيّة: ${f(a * b)}.`); r++; }
      if (n) { k++; comma(W - 1 - n, r - 1); ms.push(`في العاملين معًا ${n === 1 ? "رقم واحد" : n === 2 ? "رقمان" : `${n} أرقام`} بعد الفاصلة، وكذلك في الجداء: ${f(a * b / 10 ** n)}`); }
      H = r;
    } else {
      const [A, B, max = 0] = X, n = dec(B), b = int(B, n), da = Math.max(0, dec(A) - n), D0 = String(int(A, n + da)).padStart(da + 1, "0"), cp = D0.length - da; let D = D0, cur = 0, on = false, r = 0, qs = [], qc = -1, stop = false;
      const parts = []; let i = 0, rem = 0; // أوّلًا الحساب، لمعرفة عدد الأعمدة
      for (; i < D.length || (rem && i - cp < max); i++) { const g = i < D.length ? +D[i] : 0; cur = rem * 10 + g; const q = Math.floor(cur / b); if (!on && !q && i < cp - 1) { rem = cur; continue; } on = true; if (i === cp && qs.length) qc = qs.length - 1; parts.push({i, cur, q, first: !qs.length, add: i >= D.length}); qs.push(q); rem = cur - q * b; }
      const cols = Math.max(D.length, i), dv = cols + 1.35; if (n) ms.push(`القاسم عدد عشري: أضرب المقسوم والقاسم في ${10 ** n}. ${f(A)} ÷ ${f(B)} مثل ${f(int(A, n + da) / 10 ** da)} ÷ ${f(b)}.`); else ms.push(`أكتب المقسوم ${f(A)} ثمّ القاسم ${f(b)}.`);
      [...D].forEach((ch, j) => put(j + 1, 0, ch)); if (da) comma(cp, 0); [...String(b)].forEach((ch, j) => put(dv + .4 + j, 0, ch, BLUE)); line(dv, dv + .6 + Math.max(String(b).length, qs.length), 0);
      parts.forEach((p, j) => {
        k++; let t = ""; if (j) { put(p.i + 1, r, p.add ? "0" : D[p.i], p.add ? RED : I); t = p.add ? `أضيف صفرًا إلى الباقي${p.i === cp ? " وأضع الفاصلة في الخارج" : ""}: ${f(p.cur)}. ` : `أُنزل ${D[p.i]}${p.i === cp ? " (رقم الأعشار) وأضع الفاصلة في الخارج" : ""}: ${f(p.cur)}. `; } else t = `آخذ من اليسار ${f(p.cur)}. `;
        if (p.i === cp && j) comma(dv + .4 + j - 1, 1); put(dv + .4 + j, 1, String(p.q), GREEN);
        if (!p.q) { ms.push(`${t}${f(p.cur)} أصغر من ${f(b)}: أكتب 0 في الخارج.`); if (!j) r = 1, [...String(p.cur)].forEach((ch, x, a) => put(p.i + 1 - (a.length - 1 - x), 1, ch, VIO)); return; }
        const m = p.q * b, w = (s, rr, c) => [...String(s)].forEach((ch, x, a) => put(p.i + 1 - (a.length - 1 - x), rr, ch, c)); w(m, r + 1, RED); put(p.i + 1 - String(m).length, r + 1, "−", RED, 24); line(p.i + 1 - String(p.cur).length, p.i + 2, r + 1); w(p.cur - m, r + 2, VIO); r += 2;
        ms.push(`${t}${f(b)} × ${p.q} = ${f(m)}، ثمّ ${f(p.cur)} − ${f(m)} = ${f(p.cur - m)}.`);
      });
      const qv = qc < 0 ? +qs.join("") : +(qs.slice(0, qc + 1).join("") + "." + qs.slice(qc + 1).join("")), s2 = (i - cp > 0 ? 10 ** (i - cp) : 1); ms[k] += rem ? ` الخارج ${f(qv)} والباقي ${f(rem / s2)}` : ` الخارج ${f(qv)} والباقي 0`;
      W = Math.ceil(dv + .8 + Math.max(String(b).length, qs.length)); H = r + 1; ln.push({k: 0, v: dv, r2: Math.max(H, 2)});
    }
    return {it, ln, ms, W, H, w: W * 34 + 24, h: H * 46 + 22};
  }
  const drawOp = (s, k = 1e9) => { const g = (a, c) => a.map(e => e.ch ? `<text x="${12 + (e.c + .5) * 34}" y="${44 + e.r * 46}" font-size="${e.z}" font-weight="800" fill="${e.col}" text-anchor="middle">${e.ch}</text>` : e.v ? `<path d="M${12 + e.v * 34} 10V${e.r2 * 46 + 10}" stroke="${I}" stroke-width="3"/>` : `<path d="M${12 + e.x1 * 34} ${56 + e.r * 46}H${12 + e.x2 * 34}" stroke="${I}" stroke-width="3"/>`).join(""), all = [...s.ln, ...s.it]; return g(all.filter(e => e.k < k || k > 1e8 && e.k <= k)) + `<g class="trace">${g(all.filter(e => e.k === k))}</g>`; };
  const col = (...a) => { const s = build(...a); return fig(s.w, s.h, drawOp(s), "عمليّة بالوضع العمودي", Math.min(330, s.w)); };

  /* ===== لوحات المحاكاة ===== */
  const box = (tag = "div") => document.getElementById("sim").appendChild(document.createElement(tag));
  const lab = (title, h, ctrl, label = title, w = 800) => {
    const el = box(); el.innerHTML = `<h2>${title}</h2><div class="stage"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"></svg>${ctrl.map(c => `<div class="ctrl">${c}</div>`).join("")}<div class="say" aria-live="polite"></div></div>`;
    const $ = s => el.querySelector(s); return {el, $, all: s => [...el.querySelectorAll(s)], svg: g => $("svg").innerHTML = g, say: t => $(".say").innerHTML = fx(t)};
  };
  const btn = (c, t, k = "mint") => `<button type="button" class="btn small ${k} ${c}">${t}</button>`;
  const rng = (c, t, min, max, v, step = 1) => `<label>${t}: <input type="range" class="${c}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
  const sel = (c, t, o, v = 0) => `<label>${t}: <select class="${c}">${o.map((x, i) => `<option value="${i}"${i === v ? " selected" : ""}>${x}</option>`).join("")}</select></label>`;
  const anim = (ms, cb, end) => { let id, t0; const run = t => { t0 ??= t; const k = Math.min(1, (t - t0) / ms); cb(k); if (k < 1) id = requestAnimationFrame(run); else end?.(); }; id = requestAnimationFrame(run); return () => cancelAnimationFrame(id); };
  const ease = k => k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;

  // عمليّة خطوة بخطوة : list = [[اسم, () => [عمليّة, أ, ب]]..]
  const opSim = (title, list) => {
    const el = box(); let S, k = 0, L = 0, timer = 0;
    el.innerHTML = `<h2>${title}</h2><div class="stage"><div class="opt">${list.map((x, i) => `<button type="button" data-l="${i}">${x[0]}</button>`).join("")}</div><p class="feedback qq" style="font-size:clamp(19px,5vw,28px);margin:8px 0"></p><div style="min-height:300px;display:grid;place-items:center"><svg role="img" aria-label="عمليّة بالوضع العمودي" style="background:#fffdf6;border-radius:18px;direction:ltr"></svg></div><div class="ctrl">${btn("pv", "السابق", "alt")}${btn("pl", "▶️ أشاهد الحلّ")}${btn("nx", "الخطوة التالية", "blue")}${btn("nw", "🎲 عمليّة جديدة", "alt")}</div><div class="say" aria-live="polite"></div></div>`;
    const $ = s => el.querySelector(s), stop = () => { clearInterval(timer); timer = 0; $(".pl").textContent = "▶️ أشاهد الحلّ"; };
    const show = () => { const n = S.ms.length - 1; $("svg").innerHTML = drawOp(S, k); $(".say").innerHTML = fx(`${S.ms[k]}${k === n ? " ✅" : ""}`); $(".pv").disabled = !k; $(".nx").disabled = k === n; };
    const make = () => { stop(); const a = list[L][1](); S = build(...a); k = 0; const s = $("svg"), z = Math.min(1.5, 430 / S.h); s.setAttribute("viewBox", `0 0 ${S.w} ${S.h}`); s.style.width = `min(100%,${Math.round(S.w * Math.max(.9, z))}px)`; $(".qq").innerHTML = eq((a[0] === "÷" ? [a[1], a[2]] : a.slice(1)).map(f).join(` ${a[0]} `) + " = ؟"); el.querySelectorAll("[data-l]").forEach((b, j) => b.setAttribute("aria-pressed", j === L)); show(); };
    el.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { L = +b.dataset.l; make(); }); $(".nw").onclick = make; $(".pv").onclick = () => { stop(); k--; show(); }; $(".nx").onclick = () => { stop(); k++; show(); };
    $(".pl").onclick = () => { if (timer) return stop(); if (k === S.ms.length - 1) k = 0; show(); $(".pl").textContent = "⏸️ أوقف"; timer = setInterval(() => { k++; show(); if (k === S.ms.length - 1) stop(); }, 2300); }; make();
  };

  // جدول منازل : heads من اليسار إلى اليمين، rows أسطر أرقام (نصّ أو قائمة)
  const pv = (heads, rows, hi = -1) => `<table class="tbl pv"><tr>${heads.map(h => `<th>${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${[...r].map((x, i) => `<td${i === hi ? ' class="hi"' : ""}>${x === " " ? "" : x}</td>`).join("")}</tr>`).join("")}</table>`;

  // جدول تحويل متحرّك : وحدات من الأكبر إلى الأصغر، وper عدد الخانات لكلّ وحدة
  const conv = (title, {units, per, ex, whole = false}) => { // whole : بلا أعداد عشريّة، 4785 دسم² = 47 م² و85 دسم²
    const n = units.length, C = n * per, cw = 740 / C, hue = ["#ffe3a3", "#cfe3ff", "#c9f0dc", "#ffd0c2", "#e3d6ff", "#fff3bf", "#d6f0ff"];
    const L = lab(title, 270, [sel("i", "من", units, ex[0][1]) + sel("j", "إلى", units, ex[0][2]), btn("go", "🔁 أحوّل") + btn("rd", "🎲 مثال آخر", "blue")], "جدول تحويل"); let v = ex[0][0], stop = () => {}, m = 0;
    const last = i => (i + 1) * per - 1, res = (i, j) => +(v * (10 ** per) ** (j - i)).toPrecision(12);
    const cells = () => { const i = +L.$(".i").value, d = dec(v), s = String(int(v, d)).padStart(d + 1, "0"); return [...s].map((ch, x) => [last(i) + d - (s.length - 1 - x), ch]); };
    const draw = (from, to, t) => {
      const c = cells(), lo = Math.min(...c.map(x => x[0])), hi = Math.max(...c.map(x => x[0])), full = {}; c.forEach(([p, ch]) => full[p] = [ch, I]);
      const pos = from + (to - from) * t, mv = to > from ? 1 : -1; for (let p = hi + 1; p <= last(to); p++) if (last(from) + (last(to) - last(from)) * t >= p) full[p] = ["0", RED]; for (let p = lo - 1; p >= last(to); p--) if (last(from) + (last(to) - last(from)) * t <= p) full[p] = ["0", RED];
      const mark = 30 + (last(from) + (last(to) - last(from)) * t + 1) * cw, need = Math.max(hi, ...Object.keys(full).map(Number)) * 1 > last(from) + (last(to) - last(from)) * t + .01;
      L.svg(`<rect width="800" height="270" fill="#f4fbff"/>${units.map((u, i) => `<rect x="${30 + i * per * cw}" y="30" width="${per * cw}" height="56" fill="${hue[i % 7]}" stroke="${I}" stroke-width="3"/>${T(30 + (i + .5) * per * cw, 66, u, i === to && t === 1 ? RED : I, 24)}`).join("")}${Array.from({length: C}, (_, p) => `<rect x="${30 + p * cw}" y="86" width="${cw}" height="96" fill="#fff" stroke="${(p + 1) % per ? "#c8c2dc" : I}" stroke-width="2"/>${full[p] ? T(30 + (p + .5) * cw, 150, full[p][0], full[p][1], Math.min(46, cw * .8)) : ""}`).join("")}<rect x="30" y="86" width="740" height="96" fill="none" stroke="${I}" stroke-width="3"/><path d="M${mark} 188l-16 30h32z" fill="${RED}"/>${T(Math.min(700, Math.max(100, mark)), 250, whole ? "خانة الآحاد" : "موضع الفاصلة", RED, 22)}${need && !whole ? `<circle cx="${mark}" cy="158" r="8" fill="${RED}"/>` : ""}`);
    };
    const mixed = (i, j) => { const x = res(i, j), q = Math.floor(x), k = (10 ** per) ** (i - j); return !whole || x === q ? `= ${f(x)} ${units[j]}` : q ? `= ${f(q)} ${units[j]} و${f(v - q * k)} ${units[i]}` : `أقلّ من 1 ${units[j]}`; };
    const ready = () => { stop(); const i = +L.$(".i").value; draw(i, i, 0); L.say(`أكتب ${f(v)} ${units[i]} في الجدول: رقم الآحاد في خانة ${units[i]}. أتوقّع القيس بـ ${units[+L.$(".j").value]}.`); };
    const fit = () => { const c = cells().map(x => x[0]); return Math.min(...c) >= 0 && Math.max(...c) < C; };
    const chg = () => { if (!fit()) { const i = +L.$(".i").value; v = R([2, 5, 7]); L.$(".i").value = i; } ready(); }; L.$(".i").onchange = L.$(".j").onchange = chg;
    L.$(".rd").onclick = () => { m = (m + 1) % ex.length; v = ex[m][0]; L.$(".i").value = ex[m][1]; L.$(".j").value = ex[m][2]; ready(); };
    L.$(".go").onclick = () => { stop(); const i = +L.$(".i").value, j = +L.$(".j").value; stop = anim(1600, k => draw(i, j, ease(k)), () => L.say(`${whole && res(i, j) % 1 ? "" : "✅ "}${f(v)} ${units[i]} ${mixed(i, j)}. ${i === j ? "نفس الوحدة." : j > i ? `أضرب في ${f((10 ** per) ** (j - i))}: الوحدة أصغر، إذن العدد أكبر.` : `أقسم على ${f((10 ** per) ** (i - j))}: الوحدة أكبر، إذن العدد أصغر.`}`)); }; ready();
  };

  // شبكة بمحورين : (5ي ، 2أ) يمين 5 وأمام 2
  const grid = (n = 6, c = 30) => {
    const m = 40, s = 2 * n * c, W = s + 2 * m, X = x => m + (x + n) * c, Y = y => m + (n - y) * c, P = (x, y, t, col = RED, dx = 14, dy = -8) => `<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${col}"/>${t ? T(X(x) + dx, Y(y) + dy, t, col, 22) : ""}`;
    const g = `<rect x="${m}" y="${m}" width="${s}" height="${s}" fill="#fff"/><path d="${Array.from({length: 2 * n + 1}, (_, i) => `M${m + i * c} ${m}v${s}M${m} ${m + i * c}h${s}`).join("")}" stroke="#bcd8f0" stroke-width="1.5"/><path d="M${m} ${Y(0)}h${s}M${X(0)} ${m}v${s}" stroke="${I}" stroke-width="3.5"/>${Array.from({length: n}, (_, i) => i + 1).filter(i => n < 7 || i % 2 === 0 || c > 24).map(i => T(X(i), Y(0) + 18, String(i), GREY, 14) + T(X(-i), Y(0) + 18, String(i), GREY, 14) + T(X(0) - 12, Y(i) + 5, String(i), GREY, 14) + T(X(0) - 12, Y(-i) + 5, String(i), GREY, 14)).join("")}${T(X(0), 26, "أمام", BLUE, 20)}${T(X(0), W - 10, "وراء", BLUE, 20)}${T(W - 21, Y(0) - 8, "يمين", BLUE, 18)}${T(21, Y(0) - 8, "شمال", BLUE, 18)}`;
    return {W, X, Y, P, g, poly: (ps, fill = "#ffd166", o = .75) => `<path d="M${ps.map(p => `${X(p[0])} ${Y(p[1])}`).join("L")}Z" fill="${fill}" fill-opacity="${o}" stroke="${I}" stroke-width="3" stroke-linejoin="round"/>`};
  };
  const co = (x, y) => `(${x ? Math.abs(x) + (x > 0 ? "ي" : "ش") : 0} ، ${y ? Math.abs(y) + (y > 0 ? "أ" : "و") : 0})`;

  const clock = (x, y, r, sec, ss = true) => { const h = (d, l, w, c) => { const p = pt(x, y, r * l, 90 - d); return `<path d="M${x} ${y}L${p.join(" ")}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; }; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#ff6b6b" stroke-width="${r * .08}"/>${Array.from({length: 60}, (_, i) => { const a = pt(x, y, r * .92, 90 - i * 6), b = pt(x, y, r * (i % 5 ? .88 : .82), 90 - i * 6); return `<path d="M${a.join(" ")}L${b.join(" ")}" stroke="${I}" stroke-width="${i % 5 ? 1.5 : 4}"/>`; }).join("")}${Array.from({length: 12}, (_, i) => { const p = pt(x, y, r * .69, 60 - i * 30); return T(p[0], p[1] + r * .06, String(i + 1), I, r * .17); }).join("")}${h(sec / 120, .44, r * .075, VIO)}${h(sec / 10 % 360, .64, r * .045, BLUE)}${ss ? h(sec % 60 * 6, .8, r * .02, RED) : ""}<circle cx="${x}" cy="${y}" r="${r * .06}" fill="${I}"/>`; };
  const hms = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), c = s % 60, a = []; if (h) a.push(`${h} س`); if (m) a.push(`${m} دق`); if (c || !a.length) a.push(`${c} ث`); return a.join(" و"); };

  const prot = (x, y, r, o = .85) => `<g opacity="${o}"><path d="M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}Z" fill="#dff3ff" stroke="${BLUE}" stroke-width="3"/><path d="M${x - r * .5} ${y}A${r * .5} ${r * .5} 0 0 1 ${x + r * .5} ${y}Z" fill="#fff" stroke="${BLUE}" stroke-width="2"/>${Array.from({length: 37}, (_, i) => { const a = pt(x, y, r, i * 5), b = pt(x, y, r * (i % 2 ? .95 : .9), i * 5); return `<path d="M${a.join(" ")}L${b.join(" ")}" stroke="${BLUE}" stroke-width="${i % 2 ? 1.5 : 2.5}"/>`; }).join("")}${Array.from({length: 19}, (_, i) => { const p = pt(x, y, r * .8, i * 10); return T(p[0], p[1] + 5, String(i * 10), i % 9 ? I : RED, r * .066); }).join("")}</g>`;

  // قراءة عدد بالأحرف : 7 200 015 ← سبعة ملايين ومائتا ألف وخمسة عشر
  const U = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستّة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر"], TN = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستّون", "سبعون", "ثمانون", "تسعون"], HN = ["", "مائة", "مائتان", "ثلاثمائة", "أربعمائة", "خمسمائة", "ستّمائة", "سبعمائة", "ثمانمائة", "تسعمائة"];
  const w3 = n => { const h = Math.floor(n / 100), r = n % 100, a = []; if (h) a.push(HN[h]); if (r) a.push(r < 13 ? U[r] : r < 20 ? `${U[r - 10]} عشر` : (r % 10 ? `${U[r % 10]} و` : "") + TN[Math.floor(r / 10)]); return a.join(" و"); };
  const words = n => { if (!n) return "صفر"; const a = [], g = (v, one, two, many, tan) => { if (!v) return; const r = v % 100; a.push(v === 1 ? one : v === 2 ? two : v === 200 ? `مائتا ${one}` : `${w3(v)} ${r >= 3 && r <= 10 ? many : r > 10 ? tan : one}`); }; g(Math.floor(n / 1e9), "مليار", "ملياران", "مليارات", "مليارًا"); g(Math.floor(n / 1e6) % 1000, "مليون", "مليونان", "ملايين", "مليونًا"); g(Math.floor(n / 1000) % 1000, "ألف", "ألفان", "آلاف", "ألفًا"); if (n % 1000) a.push(w3(n % 1000)); return a.join(" و"); };

  /* ===== أوراق A4 ===== */
  const sheet = n => {
    const C = window.LESSON, M = SITE.lessons.find(l => l.id === document.body.dataset.lesson), {b, d} = WQ, base = {subject: SITE.subjects.math.name, level: "السنة الخامسة ابتدائي"}, mix = (a, s = 11) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, short = C.short || M.title, WARAQA = o => { window.WARAQA(o); const h = document.querySelector(".top h1"), k = o.title.length; if (k > 24) h.style.fontSize = k > 38 ? "18px" : k > 31 ? "21px" : "24px"; dispatchEvent(new Event("load")); }, tt = t => { const j = t.length > 48 ? t.indexOf(": ") : -1; return j < 0 ? [t, ""] : [t.slice(0, j), `<p><b>${fx(t.slice(j + 2))}</b></p>`]; };
    const rows = a => a.map(([q, r], i) => `<p style="margin-bottom:0"><b>${i + 1})</b> ${fx(q)}</p>${d(fx(r), "l")}`).join("");
    if (n === 1) return WARAQA({...base, title: short, back: ["./", "الدرس"], body: C.cours.map(([t, h], i) => b(fx(t), html(h), "", i % 2 ? "v" : "")).join(""), memo: C.recap.points.slice(0, 3).map(fx)});
    if (n === 3) { const F = window.FICHE; document.head.insertAdjacentHTML("beforeend", "<style>.d.l{min-height:50px!important}.nm{white-space:nowrap}</style>"); return WARAQA({...base, title: "أقيّم: " + short, name: true, answers: true, back: ["worksheet.html", "التمارين"], body: b("أتدرّب", rows(F.practice)) + b("أحلّ مسألتين", rows(F.integ.slice(0, 2)), "", "v") + b("أقيّم مكتسباتي", rows(F.assess)), memo: null}); }
    const V = {
      match: x => `<p class="bank" style="border-radius:16px;font-size:14px">${(x.opts || mix([...new Set(x.items.map(i => i[1]))])).map(fx).join(" ◆ ")}</p><table>${x.items.map(i => `<tr><td style="text-align:start">${fx(i[0])}</td><td style="width:38%">${d(fx(i[1]))}</td></tr>`).join("")}</table>`,
      order: x => `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px 14px">${mix(x.items, 5).map(t => `<span>${d(x.items.indexOf(t) + 1, "m")} ${fx(t)}</span>`).join("")}</div>`,
      fill: x => `<p class="bank">${mix(x.items.map(i => i[1])).map(fx).join(" ◆ ")}</p>` + x.items.map(i => `<p>${fx(i[0])} ${d(fx(i[1]))} ${fx(i[2])}</p>`).join(""),
      tf: x => `<table>${x.items.map(i => `<tr><td style="text-align:start">${fx(i[0])}</td><td style="width:22%">${d(i[1] ? "صحيح" : "خطأ")}</td></tr>`).join("")}</table>`,
      mcq: x => x.items.map(i => `<p>${fx(i.q)}: ${i.opts.map((o, j) => `<span class="rg${j === i.a ? " y" : ""}">${fx(o)}</span>`).join(" / ")}</p>`).join(""),
      num: x => `<div style="display:grid;grid-template-columns:${x.items.every(i => i[0].length < 26) ? "1fr 1fr" : "1fr"};gap:2px 18px">${x.items.map(i => `<p>${fx(i[0])}${/[=:؟]$/.test(i[0].trim()) ? "" : ":"} ${d(fx(f(i[1])))} ${fx(i[2])}</p>`).join("")}</div>`,
      open: x => rows(x.items)
    };
    WARAQA({...base, title: "أتدرّب: " + short, name: true, answers: true, back: ["worksheet.html", "التمارين"], body: C.exercises.map((x, i) => b(`${i + 1}. ${fx(tt(x.title)[0])}`, tt(x.title)[1] + (x.fig || "") + V[x.type](x))).join(""), memo: null});
  };
  /* ===== العمليّات على أعداد تقيس الزمن (بالثواني) : الساعات على اليمين ثمّ الدقائق ثمّ الثواني ===== */
  const tcol = (o, A, B) => {
    const sp = x => [Math.floor(x / 3600), Math.floor(x % 3600 / 60), x % 60], a = sp(A), b = o === "×" ? null : sp(B), U = ["س", "دق", "ث"], NM = ["الساعات", "الدقائق", "الثواني"], ms = [], it = [], res = o === "+" ? A + B : o === "−" ? A - B : A * B, z = sp(res), raw = o === "×" ? a.map(x => x * B) : a.map((x, i) => o === "+" ? x + b[i] : x - b[i]);
    const on = [0, 1, 2].filter(i => a[i] || (b && b[i]) || z[i] || raw[i]), lo = Math.min(...on), hi = Math.max(...on), J = [0, 1, 2].filter(i => i >= lo && i <= hi), w = 60 + J.length * 116, X = i => w - 58 - (i - lo) * 116, two = (v, i) => i > lo && v < 10 ? "0" + v : String(v); let k = 0, y = 2, last = 2;
    const put = (i, r, t, c, s = 34) => it.push({k, x: X(i), y: 44 + r * 50, t, c, s}), row = (v, r, c = I) => J.forEach(i => put(i, r, two(v[i], i), c)), cut = (i, r) => it.push({k, cut: 1, x: X(i), y: 44 + r * 50}), line = r => it.push({k, line: 1, y: 60 + r * 50});
    J.forEach(i => put(i, 0, U[i], BLUE, 26)); row(a, 1); it.push({k, x: 24, y: 44 + 100, t: o, c: BLUE, s: 34});
    if (o === "×") it.push({k, x: X(lo) / 2 + X(hi) / 2, y: 144, t: String(B), c: I, s: 34}); else if (b) row(b, 2); line(2); ms.push(o === "×" ? `أضرب كلّ وحدة في ${B}.` : "أضع الثواني تحت الثواني، والدقائق تحت الدقائق، والساعات تحت الساعات.");
    if (o === "−") { // التصحيحات الحمراء تُكتب فوق المطروح منه، سطر لكلّ تصحيح
      const c = [...a], lv = [0, 0, 0], fx2 = (i, v) => { cut(i, 1 - lv[i]); lv[i]++; put(i, 1 - lv[i], two(v, i), RED, 28); };
      for (const i of [...J].reverse()) {
        if (c[i] < b[i]) { let q = i - 1; while (!c[q]) q--; for (; q < i; q++) { k++; const u = c[q], v = c[q + 1]; fx2(q, --c[q]); fx2(q + 1, c[q + 1] += 60); ms.push(`${q + 1 === i ? `${NM[i]}: ${v} لا تكفي لأطرح ${b[i]}. ` : ""}آخذ 1 ${U[q]}، أي 60 ${U[q + 1]}: يبقى ${u - 1} ${U[q]}، ويصبح عندي ${v} + 60 = ${v + 60} ${U[q + 1]}.`); } }
        k++; put(i, 3, two(c[i] - b[i], i), GREEN); ms.push(`${NM[i]}: ${c[i]} − ${b[i]} = ${c[i] - b[i]}`);
      }
      const n = Math.max(...lv); last = 3 + n; it.forEach(e => { if (e.y > 50) e.y += n * 50; else if (e.t && !U.includes(e.t) || e.cut) e.y += n * 50; });
    } else {
      const c = [...raw]; last = 3; for (const i of [...J].reverse()) { k++; put(i, 3, two(raw[i], i), VIO); ms.push(o === "×" ? `${NM[i]}: ${a[i]} × ${B} = ${raw[i]}` : `${NM[i]}: ${a[i]} + ${b[i]} = ${raw[i]}`); }
      for (const i of [...J].reverse()) if (i && c[i] >= 60) { const q = Math.floor(c[i] / 60), v = c[i], m = c[i - 1]; k++; last++; cut(i, last - 1); c[i] = v % 60; c[i - 1] += q; if (i - 1 >= lo) { cut(i - 1, last - 1); } J.forEach(j => put(j, last, two(c[j], j), j === i || j === i - 1 ? RED : "#b0a8c8")); ms.push(`${v} ${U[i]} أكبر من 60: ${v} ${U[i]} = ${q} ${U[i - 1]}${v % 60 ? ` و${v % 60} ${U[i]}` : ""}. أضيف ${q} إلى ${NM[i - 1]}: ${m} + ${q} = ${m + q}.`); }
    }
    ms[k] = ms[k].replace(/\.?$/, ".") + ` الناتج: ${hms(res)}`; const h = 62 + last * 50;
    return {ms, w, h, res, svg: (n = 1e9) => it.filter(e => e.k <= n ).map(e => e.line ? `<path d="M8 ${e.y}H${w - 8}" stroke="${I}" stroke-width="3"/>` : e.cut ? `<path d="M${e.x - 24} ${e.y - 2}L${e.x + 24} ${e.y - 20}" stroke="${RED}" stroke-width="3"/>` : `<text x="${e.x}" y="${e.y}" font-size="${e.s}" font-weight="800" fill="${e.c}" text-anchor="middle">${e.t}</text>`).join("")};
  };
  const tfig = (...a) => { const s = tcol(...a); return fig(s.w, s.h, s.svg(), "عمليّة على أعداد تقيس الزمن", Math.min(300, s.w)); };
  const tSim = (title, list) => {
    const el = box(); let S, k = 0, l = 0, timer = 0; el.innerHTML = `<h2>${title}</h2><div class="stage"><div class="opt">${list.map((x, i) => `<button type="button" data-l="${i}">${x[0]}</button>`).join("")}</div><p class="feedback qq" style="font-size:clamp(17px,4.6vw,26px);margin:8px 0"></p><div style="min-height:300px;display:grid;place-items:center"><svg role="img" aria-label="عمليّة على الزمن" style="background:#fffdf6;border-radius:16px;width:min(100%,460px);max-height:420px"></svg></div><div class="ctrl">${btn("pv", "السابق", "alt")}${btn("pl", "▶️ أشاهد الحلّ")}${btn("nx", "الخطوة التالية", "blue")}${btn("nw", "🎲 عمليّة أخرى")}</div><div class="say" aria-live="polite"></div></div>`;
    const $ = s => el.querySelector(s), stop = () => { clearInterval(timer); timer = 0; $(".pl").textContent = "▶️ أشاهد الحلّ"; }, show = () => { const n = S.ms.length - 1; $("svg").innerHTML = S.svg(k); $(".say").innerHTML = fx(S.ms[k] + (k === n ? " ✅" : "")); $(".pv").disabled = !k; $(".nx").disabled = k === n; };
    const make = () => { stop(); const a = list[l][1](); S = tcol(...a); k = 0; $("svg").setAttribute("viewBox", `0 0 ${S.w} ${S.h}`); $(".qq").textContent = `${hms(a[1])} ${a[0]} ${a[0] === "×" ? a[2] : hms(a[2])} = ؟`; el.querySelectorAll("[data-l]").forEach((b, j) => b.setAttribute("aria-pressed", j === l)); show(); };
    el.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { l = +b.dataset.l; make(); }); $(".nw").onclick = make; $(".pv").onclick = () => { stop(); k--; show(); }; $(".nx").onclick = () => { stop(); k++; show(); };
    $(".pl").onclick = () => { if (timer) return stop(); if (k === S.ms.length - 1) k = 0; show(); $(".pl").textContent = "⏸️ أوقف"; timer = setInterval(() => { k++; show(); if (k === S.ms.length - 1) stop(); }, 2300); }; make();
  };

  // الأرقام تقفز بين المنازل : الضرب في 10 و100 و0,1... أو القسمة. ops : [[العلامة، العدد، القفزة]..] (القفزة موجبة نحو اليسار)
  const jump = (title, nums, ops) => {
    const RK = ["عشرات الآلاف", "آلاف", "مئات", "عشرات", "آحاد", "أعشار", "مائويّة", "ألفيّة"], cw = 92, X = i => 32 + cw / 2 + i * cw, L = lab(title, 270, [ops.map((o, i) => btn("o" + i, eq(`${o[0]} ${f(o[1])}`), o[2] > 0 ? "" : "blue")).join(""), btn("n", "🎲 عدد آخر", "alt")], "جدول المنازل وأرقام تتحرّك"); let v = nums[0], stop = () => {};
    const cells = v => { const [p, q = ""] = String(v).split("."); return [...p].map((c, i) => [4 - (p.length - 1 - i), c]).concat([...q].map((c, i) => [5 + i, c])); };
    const draw = (v, sh, t, res) => { let c = cells(v); if (c[0][1] === "0" && sh) c = c.filter((x, i) => c.slice(0, i + 1).some(y => y[1] !== "0")); const set = new Set(c.map(x => x[0] - sh)), lo = Math.min(...set), hi = Math.max(...set), z = []; if (res) { for (let i = Math.min(4, lo); i <= Math.max(4, hi); i++) if (!set.has(i)) z.push(i); } L.svg(`<rect width="800" height="270" fill="#fffaf0"/>${RK.map((r, i) => `<rect x="${X(i) - cw / 2}" y="50" width="${cw}" height="160" fill="${i < 5 ? "#e8f3ff" : "#fff1d6"}" stroke="${I}" stroke-width="2.5"/>${T(X(i), 36, r, I, i ? 17 : 13)}`).join("")}${T(X(4) + cw / 2, 178, ",", RED, 84)}${c.map(([i, d]) => T(X(i - sh * t), 150 - Math.sin(Math.PI * t) * 40, d, BLUE, 62)).join("")}${z.map(i => T(X(i), 150, "0", RED, 62)).join("")}${T(400, 250, t && !res ? "" : f(res || v), RED, 30)}`); };
    ops.forEach((o, i) => L.$(".o" + i).onclick = () => { stop(); const r = +(v * 10 ** o[2]).toPrecision(12), n = Math.abs(o[2]); if (r >= 1e5 || String(r).includes("e") || (String(r).split(".")[1] || "").length > 3) return L.say(`الناتج ${f(r)} لا يدخل في هذا الجدول. أجرّب عمليّة أخرى أو عددًا آخر.`); stop = anim(1100, k => draw(v, o[2], ease(k), k === 1 ? r : 0), () => L.say(`${f(v)} ${o[0]} ${f(o[1])} = ${f(r)}. ${o[2] > 0 ? "كبُر العدد" : "صغُر العدد"} ${10 ** n} ${n > 1 ? "مرّة" : "مرّات"}: كلّ رقم انتقل ${n === 1 ? "رتبة واحدة" : n === 2 ? "رتبتين" : `${n} رتب`}.`)); });
    L.$(".n").onclick = () => { stop(); v = R(nums.filter(x => x !== v)); draw(v, 0, 0); L.say(`العدد ${f(v)}. أتوقّع الناتج قبل أن أضغط على عمليّة.`); }; draw(v, 0, 0); L.say(`العدد ${f(v)}. الفاصلة ثابتة والأرقام هي التي تتحرّك. أختار عمليّة.`);
  };

  const lri = t => `\u2066${t}\u2069`; // عزل داخل نصّ عادي (بلا HTML)
  return {lesson, fx, eq, lri, tcol, tfig, tSim, jump, build, col, box, lab, btn, rng, sel, anim, ease, opSim, pv, conv, grid, co, clock, hms, prot, words, sheet};
})();
