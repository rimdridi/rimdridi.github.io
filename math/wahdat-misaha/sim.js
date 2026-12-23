/* 1) جدول التحويل المتحرّك : الفاصلة تنتقل خانتين. 2) مسابقة من 6 تحويلات */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), {f, T, I, R, F} = GEO, U = ["كم²", "هم²", "دكم²", "م²", "دسم²", "صم²", "مم²"], S = ["", "هآ", "آر", "صآ", "", "", ""];
  box.innerHTML = `<h2>جدول التحويل السحري</h2><div class="stage"><svg viewBox="0 0 840 250" id="g" role="img" aria-label="جدول وحدات المساحة"></svg><div class="ctrl"><label>العدد: <select id="v">${["345", "7", "12,5", "0,48", "2030", "61,2"].map(x => `<option>${x}</option>`).join("")}</select></label><label>من: <select id="a">${U.map((u, i) => `<option value="${i}"${i === 3 ? " selected" : ""}>${u}</option>`).join("")}</select></label><label>إلى: <select id="b">${U.map((u, i) => `<option value="${i}"${i === 3 ? " selected" : ""}>${u}</option>`).join("")}</select></label></div><div class="ctrl"><button class="btn small alt" id="big">⬅️ وحدة أكبر</button><button class="btn small mint" id="sm">وحدة أصغر ➡️</button></div><div class="say" id="s" aria-live="polite"></div></div><div id="z"></div>`;
  const W = 60, col = ["#ffd1d1", "#ffe3bf", "#fff3b8", "#d5f3dd", "#cfe9ff", "#dcd6ff", "#ffd6ee"];
  const draw = () => {
    const [n, dec = ""] = $("#v").value.split(","), a = +$("#a").value, b = +$("#b").value, last = a * 2 + 1, D = {}, unit = b * 2 + 1;
    [...n].reverse().forEach((c, i) => D[last - i] = c); [...dec].forEach((c, i) => D[last + 1 + i] = c);
    const k = Object.keys(D).map(Number).filter(i => D[i] !== undefined), lo = Math.min(...k, unit), hi = Math.max(...k, unit), out = [...k, lo, hi].some(i => i < 0 || i > 13);
    let g = U.map((u, i) => `<rect x="${i * 120}" y="0" width="120" height="250" fill="${col[i]}"/>${T(i * 120 + 60, 36, u, I, 27)}${S[i] ? T(i * 120 + 60, 68, S[i], "#7a5200", 20) : ""}<path d="M${i * 120 + 60} 80V250" stroke="#2b235044" stroke-width="2" stroke-dasharray="5 5"/><path d="M${i * 120} 0V250" stroke="${I}" stroke-width="3"/>`).join("") + `<path d="M0 82H840" stroke="${I}" stroke-width="3"/><rect x="${b * 120 + 3}" y="84" width="114" height="162" rx="10" fill="none" stroke="#d6322d" stroke-width="5"/>`;
    for (let i = Math.max(0, lo); i <= Math.min(13, hi); i++) g += D[i] !== undefined ? `<text class="dropin" style="animation-delay:${(i - lo) * .06}s" x="${i * W + 30}" y="180" font-size="52" font-weight="800" text-anchor="middle" fill="${I}">${D[i]}</text>` : `<text class="pop" x="${i * W + 30}" y="180" font-size="52" font-weight="800" text-anchor="middle" fill="#d6322d">0</text>`;
    const v = +$("#v").value.replace(",", "."), r = v * 100 ** (b - a), show = Number.isInteger(+r.toPrecision(10)) ? f(+r.toPrecision(10)) : String(+r.toPrecision(10)).includes("e") ? "" : String(+r.toPrecision(10)).replace(".", ",");
    if (hi > unit) g += `<circle class="pop" cx="${(unit + 1) * W}" cy="188" r="8" fill="#d6322d"/>`;
    $("#g").innerHTML = g;
    $("#s").innerHTML = out || !show ? "العدد لا يتّسع له الجدول. أختار وحدة أقرب." : F(`${$("#v").value} ${U[a]} تساوي ${show} ${U[b]}. `) + (a === b ? "أضغط على زرّ لأغيّر الوحدة." : F(b > a ? `انتقلت إلى وحدة أصغر: أضرب في ${f(100 ** (b - a))}.` : `انتقلت إلى وحدة أكبر: أقسم على ${f(100 ** (a - b))}.`));
    $("#big").disabled = !b; $("#sm").disabled = b === 6;
  };
  $("#big").onclick = () => { $("#b").value = +$("#b").value - 1; draw(); }; $("#sm").onclick = () => { $("#b").value = +$("#b").value + 1; draw(); };
  ["#v", "#a", "#b"].forEach(s => $(s).onchange = draw); draw();
  GEO.quiz($("#z"), "مسابقة التحويلات", i => {
    const [a, b, k, m] = [["م²", "دسم²", 100, 1], ["صم²", "دسم²", 100, 0], ["هآ", "آر", 100, 1], ["آر", "م²", 100, 1], ["م²", "هآ", 10000, 0], ["هآ", "م²", 10000, 1]][i], x = m ? R([2, 3.5, 0.6, 4.2, 7.05]) : R([3, 4.5, 0.8, 2.4]) * k, v = m ? x * k : x / k;
    return {q: `كم تساوي ${f(x)} ${a} بوحدة ${b}؟`, a: Math.round(v * 1e6) / 1e6, u: b, how: `${f(x)} ${m ? "×" : "÷"} ${f(k)} = ${f(v)}`, tip: m ? `${b} أصغر من ${a}: أضرب. كم أضرب؟` : `${b} أكبر من ${a}: أقسم. على كم أقسم؟`};
  });
}
