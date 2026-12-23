/* 1) البناء بالبركار. 2) مقصّ البيتزا. 3) الطيّ. 4) مسابقة */
{
  const {T, I, R, f, L: ln, A, P, pt, ang, RED, BLUE, GREEN, VIO, opts} = GEO, {lab, btn, rng, sel, box, anim, ease} = K5;
  const mk = (w, O, r = 190) => { const u = pt(...O, r, 0), v = pt(...O, r, w), t = pt(...O, 2 * r * Math.cos(w * Math.PI / 360), w / 2); return [["أرسم الزاوية التي رأسها أ.", ln(O, pt(...O, 360, 0)) + ln(O, pt(...O, 320, w)) + P(O, "أ", -20, 14, I)], ["السنّ على أ: قوس يقطع الضلعين في د وك.", A(O, r, -8, w + 8) + P(u, "د", 6, 30) + P(v, "ك", -22, -4)], ["السنّ على د: قوس داخل الزاوية.", A(u, r, w - 16, w + 16, GREEN)], ["بنفس الفتحة، السنّ على ك: قوس يقطعه في ن.", A(v, r, -16, 16, GREEN) + P(t, "ن", 8, -16)], ["أرسم نصف المستقيم من أ إلى ن: هذا هو المنصّف.", ln(O, pt(...O, 2 * r * Math.cos(w * Math.PI / 360) + 50, w / 2), BLUE, 5) + ang(O, 60, 0, w / 2, `${w / 2}°`) + ang(O, 74, w / 2, w, "", GREEN)]]; };
  GEO.steps(box(), "ورشة المنصّف", 800, 400, [{name: "زاوية حادّة", steps: mk(60, [220, 340])}, {name: "زاوية قائمة", steps: mk(90, [260, 350], 170)}, {name: "زاوية منفرجة", steps: mk(120, [400, 340], 180)}]);
  {
    const L = lab("مقصّ البيتزا", 380, [rng("c", "أوجّه السكّين", 2, 118, 20, 1), btn("go", "🔪 أقصّ") + btn("nw", "قطعة أخرى", "blue") + btn("fd", "🔁 أطوي للتحقّق", "alt")], "قطعة بيتزا نقصّها إلى نصفين"), O = [400, 340], r = 290; let w, b, cut, stop = () => {};
    const arc = (a, z, rr = r) => `M${O.join(" ")}${Array.from({length: 31}, (_, i) => `L${pt(...O, rr, a + (z - a) * i / 30).map(x => x.toFixed(1)).join(" ")}`).join("")}Z`;
    const slice = (a, z, tr = "") => `<g ${tr}><path d="${arc(a, z)}" fill="#e0a04a" stroke="#a8641e" stroke-width="5" stroke-linejoin="round"/><path d="${arc(a, z, r - 26)}" fill="#ffd84d"/></g>`, tops = k => Array.from({length: 7}, (_, i) => { const p = pt(...O, 90 + i % 3 * 72, b + w * (.12 + .125 * i)); return `<circle cx="${p[0]}" cy="${p[1]}" r="15" fill="#d6322d" stroke="#9c1f1b" stroke-width="3"/>`; }).join("");
    const cv = () => Math.min(w - 2, Math.max(2, +L.$(".c").value * w / 120)), rd = () => Math.round(cv()), draw = (g = 0, fo = 0) => { const c = rd(), m = b + c; L.svg(`<rect width="800" height="380" fill="#fbeee6"/>${fo ? slice(b, m) + `<g opacity=".8">${slice(m, m + (w - c) * (1 - 2 * fo) + .01).replace(/#ffd84d/, "#8fe0b8")}</g>` : slice(b, m, `transform="translate(${g * 26} ${g * 4})"`) + slice(m, b + w, `transform="translate(${-g * 26} ${-g * 4})"`) + (g ? "" : tops())}${cut ? T(...pt(...O, 175, b + c / 2), `${c}°`, RED, 28) + (fo ? "" : T(...pt(...O, 175, m + (w - c) / 2), `${w - c}°`, GREEN, 28)) : ln(O, pt(...O, r + 40, m), BLUE, 5, 1)}${T(90, 60, `${w}°`, I, 44)}`); };
    const nw = () => { stop(); cut = false; w = R([60, 70, 80, 96, 110, 120]); b = 90 - w / 2; L.$(".c").value = 20; draw(); L.say(`زاوية القطعة ${w} درجة. أوجّه السكّين نحو المنصّف ثمّ أقصّ. كم درجة لكلّ نصف؟`); }; L.$(".nw").onclick = nw; L.$(".c").oninput = () => { stop(); cut = false; draw(); L.say("هل النصفان متقايسان؟"); };
    L.$(".go").onclick = () => { stop(); cut = true; stop = anim(600, k => draw(ease(k)), () => { const c = rd(); L.say(Math.abs(c * 2 - w) < 2 ? `🏆 قسمة عادلة! ${w} ÷ 2 = ${w / 2}. السكّين على المنصّف.` : `❌ ${c} درجة و${w - c} درجة: ليسا متقايسين. أحسب نصف ${w}.`); }); };
    L.$(".fd").onclick = () => { stop(); cut = true; stop = anim(1200, k => draw(0, Math.max(.01, ease(k))), () => { const c = rd(); L.say(Math.abs(c * 2 - w) < 2 ? "✅ عند الطيّ انطبق الضلعان: المنصّف محور تناظر." : "❌ لم ينطبق الضلعان: هذا ليس المنصّف."); }); }; nw();
  }
  GEO.quiz(box(), "مسابقة المنصّف", i => {
    const a = R([50, 76, 98, 124, 160]);
    if (i === 0) return {q: `زاوية ${a} درجة. ما قيس كلّ نصف؟`, a: a / 2, u: "درجة", how: `${a} ÷ 2 = ${a / 2}`, tip: "زاويتان متقايستان."};
    if (i === 1) return {q: `كلّ نصف ${a / 2} درجة. ما قيس الزاوية؟`, a, u: "درجة", how: `${a / 2} × 2 = ${a}`, tip: "أجمع النصفين."};
    if (i === 2) return {q: "أين أضع سنّ البركار في الخطوة الأولى؟", ...opts(["على رأس الزاوية", "على أحد الضلعين", "داخل الزاوية"]), how: "أرسم من الرأس قوسًا يقطع الضلعين.", tip: "أتذكّر الورشة."};
    if (i === 3) { const x = R([80, 120, 160]); return {q: `رسمت منصّف زاوية ${x} درجة، ثمّ منصّف أحد النصفين. ما قيس الزاوية الصغيرة؟`, a: x / 4, u: "درجة", how: `${x} ÷ 2 = ${x / 2}، ثمّ ${x / 2} ÷ 2 = ${x / 4}`, tip: "أقسم على 2 مرّتين."}; }
    if (i === 4) return {q: "منصّف الزاوية المنبسطة يعطي زاويتين...", ...opts(["قائمتين", "حادّتين", "منفرجتين"]), how: "180 ÷ 2 = 90", tip: "الزاوية المنبسطة 180 درجة."};
    const x = R([28, 35, 41]); return {q: `المنصّف يكوّن ${x} درجة مع الضلع. ما المكمّلة للزاوية كلّها؟`, a: 180 - 2 * x, u: "درجة", how: `${x} × 2 = ${2 * x}، ثمّ 180 − ${2 * x} = ${180 - 2 * x}`, tip: "أجد الزاوية كلّها أوّلًا."};
  });
}
