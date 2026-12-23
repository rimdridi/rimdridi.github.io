/* 1) ثلاثة أضلاع أغيّرها : هل يلتقي القوسان؟ 2) ثلاثة بناءات متحرّكة. 3) مسابقة */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), {L, A, P, T, sq, ang, poly, pt, BLUE, GREEN, RED, VIO, R, opts} = GEO;
  box.innerHTML = `<h2>هل يلتقي القوسان؟</h2><div class="stage"><svg viewBox="0 0 800 380" id="g" role="img" aria-label="بناء مثلّث بثلاثة أضلاع"></svg><div class="ctrl"><label>أ ب: <input type="range" id="c" min="2" max="12" value="8"></label><label>أ ج: <input type="range" id="b" min="2" max="10" value="6"></label><label>ب ج: <input type="range" id="a" min="2" max="10" value="5"></label></div><div class="say" id="s" aria-live="polite"></div></div><div id="w"></div><div id="z"></div>`;
  const draw = () => {
    const c = +$("#c").value, b = +$("#b").value, a = +$("#a").value, u = 34, X = 400 - c * u / 2, Y = 350, p = [X, Y], q = [X + c * u, Y], cx = (b * b + c * c - a * a) / (2 * c), h2 = b * b - cx * cx, m = Math.max(a, b, c), rest = a + b + c - m, ok = m < rest;
    const near = (o, r, dir) => { const g = ok ? Math.atan2(Math.sqrt(h2), dir > 0 ? cx : c - cx) * 180 / Math.PI : 12; return dir > 0 ? A(o, r * u, Math.max(-6, g - 24), g + 24, VIO, 4) : A(o, r * u, 180 - g - 24, Math.min(186, 180 - g + 24), GREEN, 4); };
    let g = `<rect width="800" height="380" fill="#fffdf6"/>`; const top = ok ? [X + cx * u, Y - Math.sqrt(h2) * u] : 0;
    if (ok) g += `<g class="pop">${poly([p, q, top], "#ffe3a3")}</g>`; g += L(p, q, BLUE, 6) + near(p, b, 1) + near(q, a, -1) + P(p, "أ", -20, 8) + P(q, "ب", 20, 8) + (ok ? P(top, "ج", 0, -16) : "") + T((p[0] + q[0]) / 2, Y - 14, c + " صم", BLUE);
    if (ok) g += T((p[0] + top[0]) / 2 - 34, (Y + top[1]) / 2, b + " صم", VIO) + T((q[0] + top[0]) / 2 + 34, (Y + top[1]) / 2, a + " صم", GREEN);
    $("#g").innerHTML = g; const [x, y] = [a, b, c].sort((i, j) => i - j), kind = a === b && b === c ? "متقايس الأضلاع" : a === b || b === c || a === c ? "متقايس الضلعين" : x * x + y * y === m * m ? "قائم الزاوية" : "عادي";
    $("#s").innerHTML = GEO.F(ok ? `${x} + ${y} = ${x + y}، وهو أكبر من ${m}: البناء ممكن. المثلّث ${kind}.` : `${x} + ${y} = ${x + y}، و${x + y === m ? `هو يساوي ${m}: النقاط على استقامة واحدة` : `هو أصغر من ${m}: القوسان لا يلتقيان`}. لا يوجد مثلّث!`);
  };
  ["#a", "#b", "#c"].forEach(i => $(i).oninput = draw); draw();
  const p = [200, 340], q = [560, 340], c1 = pt(...p, 300, 53.13), t2 = pt(...p, 300, 50), C = 360 * Math.sin(Math.PI / 3) / Math.sin(75 * Math.PI / 180), t3 = pt(...p, C, 45), base = L(p, q, BLUE, 5) + P(p, "أ", -22, 8) + P(q, "ب", 22, 8) + T(380, 372, "6 صم", BLUE);
  const at = Math.atan2(340 - c1[1], q[0] - c1[0]) * 180 / Math.PI, r2 = Math.hypot(340 - c1[1], q[0] - c1[0]);
  GEO.steps($("#w"), "ورشة المثلّثات", 800, 400, [
    {name: "3 أضلاع", steps: [["أرسم [أ ب] طولها 6 صم.", base], ["أفتح البركار 5 صم وأرسم قوسًا مركزه أ.", A(p, 300, 36, 70)], ["أفتح البركار بطول الضلع الثالث وأرسم قوسًا مركزه ب.", A(q, r2, 180 - at - 16, 180 - at + 16, GREEN)], ["أصل نقطة التقاطع ج بالطرفين.", L(p, c1) + L(q, c1) + P(c1, "ج", 0, -16)]]},
    {name: "ضلعان وزاوية", steps: [["أرسم [أ ب] طولها 6 صم.", base], ["أرسم من أ زاوية قيسها 50°.", L(p, pt(...p, 380, 50), VIO, 3) + ang(p, 60, 0, 50, "50°")], ["أعيّن ج بحيث أ ج يساوي 5 صم.", P(t2, "ج", -8, -16) + T(265, 200, "5 صم", RED)], ["أصل ب بـ ج.", L(p, t2) + L(q, t2)]]},
    {name: "ضلع وزاويتان", steps: [["أرسم [أ ب] طولها 6 صم.", base], ["أرسم من أ زاوية 45°.", L(p, pt(...p, C + 50, 45), VIO, 3) + ang(p, 60, 0, 45, "45°")], ["أرسم من ب زاوية 60° من نفس الجهة.", L(q, pt(...q, 310, 120), GREEN, 3) + ang(q, 54, 120, 180, "60°", GREEN)], ["نقطة التقاطع هي ج.", L(p, t3) + L(q, t3) + P(t3, "ج", 26, 4)]]}
  ]);
  GEO.quiz($("#z"), "مسابقة: ممكن أم غير ممكن؟", i => {
    if (i % 2 === 0) { const [a, b, c, ok] = R(i ? [[3, 5, 9, 0], [4, 4, 8, 0], [6, 7, 12, 1]] : [[5, 6, 8, 1], [2, 5, 6, 1], [2, 3, 8, 0]]); return {q: `أضلاع قيسها ${a} صم و${b} صم و${c} صم. هل أستطيع بناء مثلّث؟`, opts: ["نعم، ممكن", "لا، غير ممكن"], a: ok ? 0 : 1, how: `${a} + ${b} = ${a + b}، وأكبر ضلع ${c}: ${ok ? "ممكن" : "غير ممكن"}`, tip: "أجمع الضلعين الصغيرين وأقارن بأكبر ضلع."}; }
    if (i === 1) { const s = R([4, 6, 7, 9]); return {q: `مثلّث متقايس الأضلاع محيطه ${s * 3} صم. ما طول ضلعه؟`, a: s, u: "صم", how: `${s * 3} ÷ 3 = ${s}`}; }
    if (i === 3) { const s = R([5, 7, 8]), k = R([4, 6]); return {q: `مثلّث متقايس الضلعين، قاعدته ${k} صم ومحيطه ${2 * s + k} صم. ما طول أحد الضلعين المتقايسين؟`, a: s, u: "صم", how: `${2 * s + k} − ${k} = ${2 * s}، ثمّ ${2 * s} ÷ 2 = ${s}`, tip: "أطرح القاعدة ثمّ أقسم على 2."}; }
    return {q: "أعرف ضلعين والزاوية بينهما. ماذا أرسم بعد الضلع الأوّل؟", ...opts(["الزاوية", "منصّفًا", "دائرة كاملة"]), how: "ضلع، ثمّ الزاوية، ثمّ الضلع الثاني."};
  });
}
