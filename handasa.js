/* handasa.js : أدوات مشتركة لدروس كتاب السنة السادسة (إعداد الأستاذة ريم الدريدي)
   GEO.steps  : بناء هندسي متحرّك، خطوة بخطوة          GEO.quiz : مسابقة من 6 أسئلة (عدد أو اختيار)
   GEO.solid  : متوازي مستطيلات أو مكعّب ينطوي وينتشر   GEO.sheet : ورقة A4 ملوّنة (مع waraqa.js)
   في كلّ النصوص : {3/4} يظهر كسرًا، والعمليّات تُقرأ من اليمين إلى اليسار كما في الكتاب المدرسي. */
window.GEO = (() => {
  const I = "#2b2350", RED = "#d6322d", BLUE = "#1f5fc4", GREEN = "#14735f", VIO = "#7c5cff", GREY = "#8a83a3", D2R = Math.PI / 180;
  document.head.append(Object.assign(document.createElement("style"), {textContent: ".trace path.t{stroke-dasharray:1;animation:geot .9s ease-out both}@keyframes geot{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}.trace text,.trace circle,.trace .fd{animation:geof .5s .5s both}@keyframes geof{from{opacity:0}}.opt{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.opt button{font:inherit;font-weight:800;min-height:48px;min-width:90px;padding:6px 18px;border:3px solid #cfd8ea;border-radius:16px;background:#fff;color:#2b2350;cursor:pointer}.opt button[aria-pressed=true]{background:#2b2350;color:#fff;border-color:#2b2350}.opt button.good{background:#c9f0dc;border-color:#14735f;color:#14735f}.opt button.bad{background:#ffe1d9;border-color:#d6322d;color:#d6322d}@media(prefers-reduced-motion:reduce){.trace *{animation:none!important}}"}));
  const f = v => String(Math.round(v * 1000) / 1000).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d)(?<!,\d*))/g, "\u00a0");
  // عزل العمليّات، ثمّ الكسور (نفس قاعدة site.js، للأوراق التي لا تحمّله)
  const N = "\\(?\\d+(?:[ \\u00a0]\\d{3})*(?:,\\d+)?(?: ?%|°)?\\)?", Q = "\\{\\w+\\/\\w+\\}", EQ = new RegExp(`(?:${Q}|${N}|\\.{3,}(?=\\s*[+−×÷=]\\s*\\d))(?:\\s*[+−×÷=<>]\\s*(?:${Q}|${N}|\\.{3,}|؟))+`, "g");
  const F = t => String(t).replace(/<[^>]*>|[^<]+/g, s => s[0] === "<" ? s : s.replace(EQ, m => { const wrap = x => `<bdi dir="rtl" class="eq" style="white-space:nowrap">${x.replace(/([\d)°%])([+−×÷=])(?=[\d(])/g, "$1 $2 ")}</bdi>`, o = m.split("(").length - m.split(")").length; return !o ? wrap(m) : o === -1 && m.endsWith(")") ? wrap(m.slice(0, -1)) + ")" : o === 1 && m[0] === "(" ? "(" + wrap(m.slice(1)) : m; }).replace(/\{(\w+)\/(\w+)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>'));

  // عناصر الرسم (الزوايا بالدرجة، والاتّجاه الموجب إلى الأعلى)
  const pt = (x, y, r, a) => [x + r * Math.cos(a * D2R), y - r * Math.sin(a * D2R)], n1 = v => (+v).toFixed(1);
  const L = (a, b, c = I, w = 4, dash) => `<path class="${dash ? "fd" : "t"}" ${dash ? 'stroke-dasharray="9 7"' : 'pathLength="1"'} d="M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const A = (o, r, a, b, c = VIO, w = 3) => { const p = pt(...o, r, a), q = pt(...o, r, b); return `<path class="t" pathLength="1" d="M${p.map(n1).join(" ")}A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${b > a ? 0 : 1} ${q.map(n1).join(" ")}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
  const T = (x, y, s, c = I, z = 24) => `<text x="${n1(x)}" y="${n1(y)}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${c}" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" style="direction:${/[ء-ي]|\d.*[+−×÷=<>]/.test(s) ? "rtl" : "ltr"}">${s}</text>`;
  const P = (p, s = "", dx = 0, dy = -14, c = RED) => `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="6" fill="${c}"/>${s ? T(p[0] + dx, p[1] + dy, s) : ""}`;
  const poly = (ps, fill = "#ffe3a3", c = I) => `<path class="fd" d="M${ps.map(p => p.map(n1).join(" ")).join("L")}Z" fill="${fill}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`;
  // قوس زاوية مع قيسها، أو علامة الزاوية القائمة
  const ang = (o, r, a, b, s = "", c = RED) => { const m = pt(...o, r + 26, (a + b) / 2), p = pt(...o, r, a), q = pt(...o, r, b); return `<path class="fd" d="M${o.map(n1).join(" ")}L${p.map(n1).join(" ")}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${q.map(n1).join(" ")}Z" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="3"/>${s ? T(m[0], m[1] + 8, s, c, 22) : ""}`; };
  const sq = (o, a, k = 18, c = RED) => { const p = pt(...o, k, a), q = pt(...o, k, a + 90), m = [p[0] + q[0] - o[0], p[1] + q[1] - o[1]]; return `<path class="fd" d="M${p.map(n1).join(" ")}L${m.map(n1).join(" ")}L${q.map(n1).join(" ")}" fill="none" stroke="${c}" stroke-width="3"/>`; };
  const fig = (w, h, g, label = "رسم هندسي", max = 420) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:6px auto;direction:ltr">${g}</svg>`;
  const row = (...x) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;align-items:end">${x.map(v => `<div>${v}</div>`).join("")}</div>`;
  const cap = t => `<p style="text-align:center;font-weight:700">${t}</p>`;

  // قرص وشريط كسري
  const pie = (n, d, r = 46, c = VIO) => { const p = i => pt(50, 50, r, 90 - 360 * i / d).map(n1).join(" "); return d === 1 ? `<circle cx="50" cy="50" r="${r}" fill="${n ? c : "#fff"}" stroke="${I}" stroke-width="2"/>` : Array.from({length: d}, (_, i) => `<path d="M50 50L${p(i)}A${r} ${r} 0 0 1 ${p(i + 1)}Z" fill="${i < n ? c : "#fff"}" stroke="${I}" stroke-width="2"/>`).join(""); };
  const bar = (n, d, x, y, w, h, c = "#ff6b6b", from = 0) => Array.from({length: d}, (_, i) => `<rect x="${n1(x + i * w / d)}" y="${y}" width="${n1(w / d)}" height="${h}" fill="${i >= from && i < from + n ? c : "#fff"}" stroke="${I}" stroke-width="2.5"/>`).join("");
  const bars = (n, d, w = 300) => fig(304, 48, bar(n, d, 2, 2, 300, 44), `${d} أجزاء متساوية، ${n} منها ملوّنة`, w);

  // بناء متحرّك : list = [{name, steps:[[نصّ, رسم]..]}]
  const steps = (el, title, W, H, list) => {
    el.innerHTML = `<h2>${title}</h2><div class="stage">${list.length > 1 ? `<div class="opt">${list.map((x, i) => `<button type="button" data-l="${i}">${x.name}</button>`).join("")}</div>` : ""}<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}"></svg><div class="ctrl"><button class="btn small alt pv">السابق</button><button class="btn small mint pl">▶️ أشاهد البناء</button><button class="btn small blue nx">الخطوة التالية</button></div><div class="say" aria-live="polite"></div></div>`;
    const $ = s => el.querySelector(s); let k = 0, i = 0, timer = 0;
    const show = () => { const s = list[k].steps; $("svg").innerHTML = `<rect width="${W}" height="${H}" fill="#fffdf6"/>${s.slice(0, i).map(x => `<g>${x[1]}</g>`).join("")}<g class="trace">${s[i][1]}</g>`; $(".say").innerHTML = F(`<b>${i + 1} من ${s.length}:</b> ${s[i][0]}`) + (i === s.length - 1 ? " ✅" : ""); $(".pv").disabled = !i; $(".nx").disabled = i === s.length - 1; el.querySelectorAll("[data-l]").forEach((b, j) => b.setAttribute("aria-pressed", j === k)); };
    const stop = () => { clearInterval(timer); timer = 0; $(".pl").textContent = "▶️ أشاهد البناء"; };
    $(".pv").onclick = () => { stop(); i--; show(); }; $(".nx").onclick = () => { stop(); i++; show(); };
    $(".pl").onclick = () => { if (timer) return stop(); i = 0; show(); $(".pl").textContent = "⏸️ أوقف"; timer = setInterval(() => { i++; show(); if (i === list[k].steps.length - 1) stop(); }, 2600); };
    el.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { stop(); k = +b.dataset.l; i = 0; show(); }); show();
  };

  // مسابقة : gen(i) = {fig, q, a, u, how, tip} أو {.., opts:[..], a: رقم الخيار}. تُحسب المحاولة الأولى فقط
  const quiz = (el, title, gen) => {
    el.innerHTML = `<h2>${title}</h2><div class="stage"><div class="qf"></div><p class="feedback qq"></p><div class="qa"></div><div class="ctrl"><button class="btn small mint vf">✔ أتحقّق</button><button class="btn small blue nx" disabled>السؤال التالي</button></div><div class="say" aria-live="polite"></div></div>`;
    const $ = s => el.querySelector(s), start = "أفكّر، أحسب على الكرّاس، ثمّ أجيب."; let i = 0, good = 0, miss, G, pick;
    const say = t => $(".say").innerHTML = F(t);
    const ask = () => {
      if (!i) good = 0; miss = false; pick = -1; G = gen(i); $(".qf").innerHTML = G.fig || ""; $(".qq").innerHTML = F(`${i + 1} من 6: ${G.q}`); $(".vf").disabled = false; $(".nx").disabled = true; say(start);
      $(".qa").innerHTML = G.opts ? `<div class="opt">${G.opts.map((o, j) => `<button type="button" aria-pressed="false" data-j="${j}">${F(o)}</button>`).join("")}</div>` : `<div class="ctrl"><label>الجواب: <input type="text" inputmode="decimal" autocomplete="off" style="font:inherit;font-weight:800;width:120px;min-height:44px;border:3px solid #cfd8ea;border-radius:14px;text-align:center"></label><b>${F(G.u || "")}</b></div>`;
      $(".qa").querySelectorAll("button").forEach(b => b.onclick = () => { if ($(".vf").disabled) return; pick = +b.dataset.j; $(".qa").querySelectorAll("button").forEach(x => { x.setAttribute("aria-pressed", x === b); x.className = ""; }); });
      const inp = $(".qa input"); if (inp) inp.onkeydown = e => { if (e.key === "Enter") $(".vf").click(); };
    };
    $(".vf").onclick = () => {
      const v = G.opts ? pick : ($(".qa input").value.replace(/\s/g, "").replace("٫", ",").replace(",", ".")); if (v === "" || v === -1) return say(G.opts ? "أختار جوابًا أوّلًا." : "أكتب الجواب أوّلًا.");
      const ok = Math.abs(+v - G.a) < 1e-6, b = G.opts && $(".qa").children[0].children[pick]; if (b) { b.className = ok ? "good" : "bad"; b.setAttribute("aria-pressed", "false"); }
      if (!ok) { say(miss ? `❌ أتابع الطريقة: ${G.how}` : `❌ ليس بعد. ${G.tip || "أعيد الحساب."}`); miss = true; return; }
      if (!miss) good++; $(".vf").disabled = true; $(".nx").disabled = false; $(".nx").textContent = i === 5 ? "🔄 من جديد" : "السؤال التالي"; say(`${i === 5 ? "🏆" : "✅"} ${G.how}${i === 5 ? `. النتيجة: ${good} من 6 من المحاولة الأولى.` : ""}`);
    };
    $(".nx").onclick = () => { i = (i + 1) % 6; ask(); }; ask();
  };
  const R = a => a[Math.floor(Math.random() * a.length)], shuf = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  // خيارات مخلوطة : الأوّل في القائمة هو الصحيح
  const opts = a => { const s = shuf(a); return {opts: s, a: s.indexOf(a[0])}; };

  // نشر متوازي المستطيلات : a الطول، b العرض، c الارتفاع، t من 0 (منشور) إلى 1 (مطويّ)
  const COL = {base: "#ffd166", top: "#ffd166", front: "#7cc6ff", back: "#7cc6ff", left: "#8fe0b8", right: "#8fe0b8"};
  const solid = (a, b, c, t, {w = 800, h = 420, turn = 28, tilt = 32, k = 0, col = COL, label = true} = {}) => {
    const g = t * 90 * D2R, C = Math.cos(g), S = Math.sin(g), C2 = Math.cos(2 * g), S2 = Math.sin(2 * g), x0 = -a / 2, x1 = a / 2, y0 = -b / 2, y1 = b / 2, by = y1 + c * C, bz = c * S;
    const fs = [["base", [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]]], ["front", [[x0, y0, 0], [x1, y0, 0], [x1, y0 - c * C, c * S], [x0, y0 - c * C, c * S]]], ["back", [[x0, y1, 0], [x1, y1, 0], [x1, by, bz], [x0, by, bz]]], ["left", [[x0, y0, 0], [x0, y1, 0], [x0 - c * C, y1, c * S], [x0 - c * C, y0, c * S]]], ["right", [[x1, y0, 0], [x1, y1, 0], [x1 + c * C, y1, c * S], [x1 + c * C, y0, c * S]]], ["top", [[x0, by, bz], [x1, by, bz], [x1, by + b * C2, bz + b * S2], [x0, by + b * C2, bz + b * S2]]]];
    const q = turn * D2R * t, e = (90 - (90 - tilt) * t) * D2R, pr = ([x, y, z]) => { const X = x * Math.cos(q) - y * Math.sin(q), Y = x * Math.sin(q) + y * Math.cos(q); return [X, -(Y * Math.sin(e) + z * Math.cos(e)), Y * Math.cos(e) - z * Math.sin(e)]; };
    const all = fs.map(([n, p]) => [n, p.map(pr)]), xs = all.flatMap(x => x[1].map(p => p[0])), ys = all.flatMap(x => x[1].map(p => p[1])), mx = Math.min(...xs), Mx = Math.max(...xs), my = Math.min(...ys), My = Math.max(...ys);
    const kk = k || Math.min((w - 60) / (a + 2 * c), (h - 40) / (2 * b + 2 * c)) * (1 + .35 * t), ox = w / 2 - kk * (mx + Mx) / 2, oy = h / 2 - kk * (my + My) / 2, z = p => p.reduce((s, v) => s + v[2], 0) / 4, nm = {base: "القاعدة", top: "الغطاء", front: "أمام", back: "خلف", left: "جانب", right: "جانب"};
    return all.sort((u, v) => z(v[1]) - z(u[1])).map(([n, p]) => { const s = p.map(v => [ox + v[0] * kk, oy + v[1] * kk]), m = [0, 1].map(i => s.reduce((r, v) => r + v[i], 0) / 4); return `<path d="M${s.map(v => v.map(n1).join(" ")).join("L")}Z" fill="${col[n]}" fill-opacity="${t > .98 ? .82 : .95}" stroke="${I}" stroke-width="3" stroke-linejoin="round"/>${label && t < .05 ? T(m[0], m[1] + 7, nm[n], I, 19) : ""}`; }).join("");
  };
  // مجسّم مرسوم بالمنظور، مع الأحرف المخفيّة والأبعاد
  const box = (a, b, c, ta, tb, tc, max = 300, fill = ["#ffd166", "#7cc6ff", "#8fe0b8"]) => {
    const k = 210 / Math.max(a + b * .5, c + b * .4), A2 = a * k, B = b * k * .5, D = b * k * .38, C2 = c * k, x = 84, y = 24 + D, W = A2 + B + 154, H = C2 + D + 74, p = (i, j) => `${n1(i)} ${n1(j)}`;
    return fig(n1(W), n1(H), `<path d="M${p(x, y)}h${n1(A2)}v${n1(C2)}h${n1(-A2)}Z" fill="${fill[1]}"/><path d="M${p(x, y)}l${p(B, -D)}h${n1(A2)}l${p(-B, D)}Z" fill="${fill[0]}"/><path d="M${p(x + A2, y)}l${p(B, -D)}v${n1(C2)}l${p(-B, D)}Z" fill="${fill[2]}"/><path d="M${p(x, y + C2)}l${p(B, -D)}h${n1(A2)}M${p(x + B, y + C2 - D)}v${n1(-C2)}" fill="none" stroke="${I}" stroke-width="2" stroke-dasharray="6 5"/><path d="M${p(x, y)}h${n1(A2)}v${n1(C2)}h${n1(-A2)}ZM${p(x, y)}l${p(B, -D)}h${n1(A2)}l${p(-B, D)}M${p(x + A2 + B, y - D)}v${n1(C2)}l${p(-B, D)}" fill="none" stroke="${I}" stroke-width="3.5" stroke-linejoin="round"/>${ta ? T(x + A2 / 2, y + C2 + 30, ta, BLUE, 20) : ""}${tb ? T(x + A2 + B / 2 + 34, y + C2 - D / 2 + 20, tb, GREEN, 20) : ""}${tc ? T(x - 42, y + C2 / 2 + 6, tc, RED, 20) : ""}`, "مجسّم عليه الأبعاد", max);
  };
  // نشر مسطّح (شكل صليب)
  const net = (a, b, c, max = 280, lab = true, col = COL) => { const k = 300 / Math.max(a + 2 * c, 2 * b + 2 * c), r = (x, y, w, h, n, s) => `<rect x="${n1(x * k + 4)}" y="${n1(y * k + 4)}" width="${n1(w * k)}" height="${n1(h * k)}" fill="${col[n]}" stroke="${I}" stroke-width="3"/>${lab ? T((x + w / 2) * k + 4, (y + h / 2) * k + 11, s, I, 17) : ""}`; return fig(n1((a + 2 * c) * k + 8), n1((2 * b + 2 * c) * k + 8), r(c, 0, a, b, "top", "الغطاء") + r(c, b, a, c, "back", "خلف") + r(0, b + c, c, b, "left", "جانب") + r(c, b + c, a, b, "base", "القاعدة") + r(c + a, b + c, c, b, "right", "جانب") + r(c, 2 * b + c, a, c, "front", "أمام"), "نشر المجسّم", max); };

  // أوراق A4
  const d = (a, c = "") => `<span class="d ${c}"><i>${a}</i></span>`;
  const kit = {d, b: (h, c, s = "", k = "") => `<section class="b ${k}" style="${s}"><h2>${h}</h2>${c}</section>`, m: v => d(v, "m"), op: t => `<bdi dir="rtl" style="white-space:nowrap">${t}</bdi>`, q: (t, ...a) => `<p style="margin-bottom:0">${t}</p>${a.map(x => d(x, "l")).join("")}`, col: (n, ...c) => `<div style="display:grid;grid-template-columns:repeat(${n},1fr);gap:12px;align-items:center">${c.map(x => `<div>${x}</div>`).join("")}</div>`, big: t => `<p class="con" style="font-size:1.15em">${t}</p>`, sand: t => `<div class="sand">${t}</div>`, tb: (h, ...r) => `<table>${h ? `<tr>${h.map(x => `<th>${x}</th>`).join("")}</tr>` : ""}${r.map(x => `<tr>${x.map(v => `<td>${v}</td>`).join("")}</tr>`).join("")}</table>`, c: t => `<p style="text-align:center;font-weight:700">${t}</p>`};
  const sheet = o => WARAQA({subject: "الرياضيات", level: "السنة السادسة ابتدائي", ...o, body: F(o.body), memo: o.memo.map(F)});
  return {I, RED, BLUE, GREEN, VIO, GREY, f, F, pt, L, A, T, P, poly, ang, sq, fig, row, cap, pie, bar, bars, steps, quiz, R, shuf, opts, solid, box, net, kit, sheet, COL};
})();

/* الوضع العمودي للجمع والطرح : GEO.amudi("+" أو "−", "18,75", "6,5", {show, hl, max})
   show : عدد أرقام الناتج الظاهرة انطلاقًا من اليمين (0 : الناتج مخفيّ)، hl : العمود الملوّن. الأصفار المضافة رماديّة.
   GEO.amudiSteps(op, a, b) : شرح كلّ عمود، من اليمين إلى اليسار */
{
  const cut = (a, b) => { const p = [a, b].map(s => { const [i, d = ""] = String(s).replace(/\s/g, "").split(","); return {i, d}; }), D = Math.max(...p.map(x => x.d.length)); return {p, D, v: p.map(x => +(x.i + x.d.padEnd(D, "0")))}; };
  GEO.amudi = (op, a, b, {show = 99, hl = -1, max = 300} = {}) => {
    const {p, D, v} = cut(a, b), r = String(op === "+" ? v[0] + v[1] : v[0] - v[1]).padStart(D + 1, "0"), I = Math.max(p[0].i.length, p[1].i.length, r.length - D), n = I + D, W = 74 + n * 40 + (D ? 16 : 0), x = j => 74 + j * 40 + (D && j >= I ? 16 : 0), cx = 74 + I * 40 - 12;
    const t = (X, y, s, c = GEO.I, z = 34) => `<text x="${X}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${c}">${s}</text>`;
    const line = (q, y) => [...q.i.padStart(I)].map((c, j) => c === " " ? "" : t(x(j), y, c)).join("") + [...q.d.padEnd(D, "0")].map((c, j) => t(x(I + j), y, c, j < q.d.length ? GEO.I : "#a79fbd")).join("") + (D ? t(cx, y, ",", q.d ? GEO.RED : "#a79fbd") : "");
    const res = [...r.padStart(n)].map((c, j) => c !== " " && n - j <= show ? t(x(j), 158, c, GEO.GREEN) : "").join("") + (D && show > D ? t(cx, 158, ",", GEO.RED) : "");
    return GEO.fig(W, 176, `${hl >= 0 && hl < n ? `<rect x="${x(n - 1 - hl) - 19}" y="8" width="38" height="160" rx="10" fill="#ffe9a8"/>` : ""}${line(p[0], 46)}${t(24, 72, op, GEO.BLUE)}${line(p[1], 98)}<path d="M8 116H${W - 10}" stroke="${GEO.I}" stroke-width="4" stroke-linecap="round"/>${res}`, `${a} ${op === "+" ? "زائد" : "ناقص"} ${b} بالوضع العمودي`, max);
  };
  GEO.amudiSteps = (op, a, b) => {
    const {p, D, v} = cut(a, b), add = op === "+", r = String(add ? v[0] + v[1] : v[0] - v[1]).padStart(D + 1, "0"), n = Math.max(p[0].i.length, p[1].i.length, r.length - D) + D, at = (k, i) => Math.floor(k / 10 ** i) % 10, name = i => i < D ? ["الأعشار", "الأجزاء من مئة", "الأجزاء من ألف"][D - 1 - i] : ["الآحاد", "العشرات", "المئات", "الآلاف", "عشرات الآلاف"][i - D], out = []; let k = 0;
    for (let i = 0; i < n; i++) {
      const u = at(v[0], i), w = at(v[1], i);
      if (add) { const s = u + w + k; out.push(`${name(i)}: ${u} + ${w}${k ? " + 1" : ""} = ${s}${s > 9 ? `. أكتب ${s - 10} وأحتفظ بـ 1` : ""}`); k = s > 9 ? 1 : 0; }
      else { const w2 = w + k, z = u < w2 ? u + 10 : u; out.push(`${name(i)}: ${u < w2 ? `لا أستطيع طرح ${w2} من ${u}، فأستلف 10. ` : ""}${z} − ${w2} = ${z - w2}`); k = u < w2 ? 1 : 0; }
    }
    return out;
  };
}
