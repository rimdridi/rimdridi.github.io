/* ashkal.js : رسم الأشكال الهندسيّة بقيسها، ومسابقة من 6 أسئلة للمحاكيات (دروس الثلاثي الثاني)
   ASH.draw({s:[{p:[[x,y]..], f}], l:[[x1,y1,x2,y2,"h"|"b"]], r:[[x,y,dx,dy]], t:[[x,y,نصّ,لون]]}, عرض) : الإحداثيّات بالوحدات، والمحور العمودي إلى الأعلى */
window.ASH = (() => {
  const I = "#2b2350", RED = "#d6322d", BLUE = "#1f5fc4", GREEN = "#14735f";
  const f = v => String(Math.round(v * 1000) / 1000).replace(".", ",");
  // قوس من دائرة على شكل نقاط
  const arc = (x, y, r, a, b) => Array.from({length: 41}, (_, i) => { const w = (a + (b - a) * i / 40) * Math.PI / 180; return [x + r * Math.cos(w), y + r * Math.sin(w)]; });
  const draw = (o, w = 300, label = "شكل هندسي عليه الأقيسة") => {
    const P = o.s.flatMap(s => s.p).concat((o.l || []).flatMap(l => [[l[0], l[1]], [l[2], l[3]]])), xs = P.map(p => p[0]), ys = P.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = Math.min(300 / (x1 - x0), 190 / (y1 - y0)), z = 17 * Math.min(1.6, Math.max(1, 330 / w)), T = o.t || [];
    // الهوامش تتّسع حسب مواضع النصوص حتّى لا يُقصّ أيّ قيس
    const ml = Math.max(12, ...T.map(t => (x0 - t[0]) * k + z * 1.7)), mr = Math.max(12, ...T.map(t => (t[0] - x1) * k + z * 1.7)), mt = Math.max(8, ...T.map(t => (t[1] - y1) * k + z)), mb = Math.max(8, ...T.map(t => (y0 - t[1]) * k + z));
    const X = v => ml + (v - x0) * k, Y = v => mt + (y1 - v) * k, W = ml + mr + (x1 - x0) * k, H = mt + mb + (y1 - y0) * k;
    const c = p => `${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`;
    return `<svg class="ash" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" style="width:100%;max-width:${Math.round(w * W / 400)}px;height:auto;display:block;margin:6px auto;direction:ltr" role="img" aria-label="${label}">${o.s.map(s => `<path d="M${s.p.map(c).join("L")}Z" fill="${s.f || "#ffe3a3"}" stroke="${s.n ? "none" : I}" stroke-width="3" stroke-linejoin="round"/>`).join("")}${(o.r || []).map(([x, y, a, b]) => `<path d="M${X(x) + a * 12} ${Y(y)}V${Y(y) - b * 12}H${X(x)}" fill="none" stroke="${RED}" stroke-width="2"/>`).join("")}${(o.l || []).map(l => `<path d="M${X(l[0])} ${Y(l[1])}L${X(l[2])} ${Y(l[3])}" stroke="${l[4] === "b" ? BLUE : l[4] === "g" ? "#8a83a3" : RED}" stroke-width="3"${l[4] === "b" ? "" : ' stroke-dasharray="7 5"'}/>`).join("")}${T.map(t => `<text x="${X(t[0])}" y="${Y(t[1]) + 6}" font-size="${z.toFixed(1)}" font-weight="800" text-anchor="middle" fill="${t[3] || I}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${t[2]}</text>`).join("")}</svg>`;
  };
  // نقل النصوص إلى خارج الأضلاع يتناسب مع حجم الشكل
  const pad = (a, b) => Math.max(a / 300, b / 190) * 17;
  const tri = (b, h, a, tb, th, w, c) => { const g = pad(b, h), o = a < 0 || a > b, q = Math.max(b, a) - Math.min(0, a), e = pad(q, h); return draw({s: [{p: [[0, 0], [b, 0], [a, h]], f: c || "#ffd0c2"}], l: [[a, 0, a, h, "h"], ...(o ? [[a < 0 ? a : b, 0, a < 0 ? 0 : a, 0, "g"]] : [])], r: [[a, 0, a < b / 2 ? 1 : -1, 1]], t: [[b / 2, -e, tb, BLUE], [a + (a > b / 2 ? -1 : 1) * e * 1.9, h * .4, th, RED]]}, w, "مثلّث عليه القاعدة والارتفاع"); };
  const para = (b, h, d, tb, th, w, c) => { const e = pad(b + d, h); return draw({s: [{p: [[0, 0], [b, 0], [b + d, h], [d, h]], f: c || "#cfe3ff"}], l: [[d, 0, d, h, "h"]], r: [[d, 0, 1, 1]], t: [[b / 2, -e, tb, BLUE], [d + e * 1.9, h * .5, th, RED]]}, w, "متوازي أضلاع عليه القاعدة والارتفاع"); };
  const rhomb = (D, d, tD, td, w, c) => { const e = pad(D, d); return draw({s: [{p: [[0, 0], [D / 2, d / 2], [D, 0], [D / 2, -d / 2]], f: c || "#e3d6ff"}], l: [[0, 0, D, 0, "b"], [D / 2, -d / 2, D / 2, d / 2, "h"]], r: [[D / 2, 0, 1, 1]], t: [[D * .27, -e * .9, tD, BLUE], [D / 2 + e * 1.9, d * .2, td, RED]]}, w, "معيّن عليه القطران"); };
  const trap = (B, b, h, a, tB, tb, th, w, c) => { const e = pad(B, h); return draw({s: [{p: [[0, 0], [B, 0], [a + b, h], [a, h]], f: c || "#c9f0dc"}], l: [[a, 0, a, h, "h"]], r: [[a, 0, 1, 1]], t: [[B / 2, -e, tB, BLUE], [a + b / 2, h + e * .9, tb, BLUE], [a + e * 1.9, h * .5, th, RED]]}, w, "شبه منحرف عليه القاعدتان والارتفاع"); };

  // مسابقة : gen(i) = {fig, q, a, u, how}. تُحسب المحاولة الأولى فقط
  const quiz = (el, title, gen) => {
    el.innerHTML = `<h2>${title}</h2><div class="stage"><div class="qf"></div><p class="feedback qq"></p><div class="ctrl"><label>الجواب: <input type="number" step="any" min="0" inputmode="decimal"></label><b class="qu"></b><button class="btn small mint vf">✔ أتحقّق</button><button class="btn small blue nx" disabled>السؤال التالي</button></div><div class="say" aria-live="polite"></div></div>`;
    const $ = s => el.querySelector(s), inp = $("input"); let i = 0, good = 0, miss, Q;
    const ask = () => { if (!i) good = 0; miss = false; Q = gen(i); $(".qf").innerHTML = Q.fig || ""; $(".qq").innerHTML = `${i + 1} من 6: ${Q.q}`; $(".qu").textContent = Q.u || ""; inp.value = ""; $(".vf").disabled = false; $(".nx").disabled = true; };
    $(".vf").onclick = () => {
      if (inp.value === "") return $(".say").textContent = "أكتب الجواب أوّلًا.";
      if (Math.abs(+inp.value - Q.a) > 1e-6) { if (miss) { $(".say").textContent = `❌ أتابع الطريقة: ${Q.how}`; } else $(".say").textContent = `❌ ليس بعد. ${Q.tip || "أعيد الحساب."}`; miss = true; return; }
      if (!miss) good++; $(".vf").disabled = true; $(".nx").disabled = false; $(".nx").textContent = i === 5 ? "🔄 من جديد" : "السؤال التالي";
      $(".say").textContent = `${i === 5 ? "🏆" : "✅"} ${Q.how}${i === 5 ? `. النتيجة: ${good} من 6 من المحاولة الأولى.` : ""}`;
    };
    $(".nx").onclick = () => { i = (i + 1) % 6; ask(); $(".say").textContent = "أحسب على الكرّاس، ثمّ أكتب الجواب."; };
    ask(); $(".say").textContent = "أحسب على الكرّاس، ثمّ أكتب الجواب.";
  };
  const R = a => a[Math.floor(Math.random() * a.length)];
  return {I, RED, BLUE, GREEN, f, arc, draw, tri, para, rhomb, trap, quiz, R};
})();
