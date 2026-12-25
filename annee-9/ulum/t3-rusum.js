/* المحور الثالث : أدوات رسم مشتركة لدروس t3-1 إلى t3-6 (رسوم أصليّة، لا صور من الكتاب).
   t(x, y, نصّ, "c" وسط | "r" ينتهي يمينًا عند x | "l" يبدأ يسارًا عند x, لون, حجم) · p مسار · c دائرة · fl سهم · bx إطار · F(عرض, ارتفاع, تعليق, رسم) */
window.T3 = (() => {
  const K = {n: "#2b2350", r: "#c94848", b: "#2467d1", v: "#13705d", o: "#b35c00", m: "#6a48e0", g: "#8b8fa8"};
  const t = (x, y, s, a = "c", k = "n", z = 15) => `<text x="${x}" y="${y}" direction="rtl" text-anchor="${{c: "middle", r: "start", l: "end"}[a]}" font-size="${z}" font-weight="700" fill="${K[k] || k}">${s}</text>`;
  const p = (d, k = "n", w = 2, f = "none", x = "") => `<path d="${d}" stroke="${K[k] || k}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const c = (x, y, r, f = "#fff", k = "n", w = 2, ry = r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" stroke="${K[k] || k}" stroke-width="${w}"/>`;
  const fl = (x1, y1, x2, y2, k = "n", w = 2.5) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (d, e) => `${(x2 - 10 * Math.cos(a) + d * Math.sin(a) + e).toFixed(1)} ${(y2 - 10 * Math.sin(a) - d * Math.cos(a)).toFixed(1)}`; return p(`M${x1} ${y1}L${(x2 - 8 * Math.cos(a)).toFixed(1)} ${(y2 - 8 * Math.sin(a)).toFixed(1)}`, k, w) + `<path d="M${x2} ${y2}L${q(6, 0)}L${q(-6, 0)}z" fill="${K[k] || k}"/>`; };
  // إطار بنصّ من سطر أو سطرين (السطر الثاني أصغر)
  const bx = (x, y, w, h, s, f = "#eef4ff", k = "b") => { const L = [].concat(s); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${f}" stroke="${K[k] || k}" stroke-width="2"/>` + L.map((q, i) => t(x + w / 2, y + h / 2 + 5 + (i - (L.length - 1) / 2) * 20, q, "c", i ? "n" : k, i ? 13.5 : 15.5)).join(""); };
  const F = (w, h, l, s) => `<figure><svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${Math.round(w * 1.3)}px" role="img" aria-label="${l}">${s}</svg><figcaption>${l}</figcaption></figure>`;
  // الجهاز التناسلي للمرأة، رسم مبسّط من الأمام
  const rahm = () => {
    const nisf = p("M148 98C112 44 44 48 42 112", "#a5443f", 17) + p("M148 98C112 44 44 48 42 112", "#fbd5cf", 13) + p("M28 136L33 108H51L64 132L55 124L49 138L43 125L36 138z", "#a5443f", 2, "#fbd5cf") + p("M106 134L150 130", "#c98b84", 4) + c(84, 136, 24, "#ffd98a", "#a56a00", 2, 15) + c(78, 134, 4, "#fff", "#a56a00", 1.5) + c(91, 139, 5, "#fff", "#a56a00", 1.5);
    return nisf + `<g transform="translate(400 0) scale(-1 1)">${nisf}</g>` + p("M176 214V280H224V214", "#a5443f", 2, "#fbe5e1") + p("M140 92C160 70 240 70 260 92C258 140 232 170 226 218H174C168 170 142 140 140 92z", "#a5443f", 2, "#f3a59b") + p("M160 100C180 90 220 90 240 100C232 142 211 165 207 218H193C189 165 168 142 160 100z", "#a5443f", 1.5, "#d8655d") + p("M172 107Q200 100 228 107C222 140 205 160 202 218H198C195 160 178 140 172 107z", "#a5443f", 1, "#fff");
  };
  return {K, t, p, c, fl, bx, F, rahm};
})();
