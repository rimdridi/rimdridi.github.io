/* خريطة قرية خياليّة: أتنقّل بالجهات ثمّ أقيس بالسلّم. كلّ مربّع = 1 صم */
{
  const W = 11, H = 8, C = 60, P = [["المدرسة", "🏫", 5, 4], ["المستشفى", "🏥", 9, 1], ["السوق", "🛒", 1, 2], ["المكتبة", "📚", 8, 6], ["الحديقة", "🌳", 2, 6], ["الملعب", "⚽", 5, 0]];
  const box = document.getElementById("sim"), $ = s => box.querySelector(s);
  const map = (id, extra = "") => `<svg id="${id}" viewBox="0 0 ${W * C + 90} ${H * C}" role="img" aria-label="خريطة قرية خياليّة"><rect width="${W * C}" height="${H * C}" fill="#eaf7df"/><path d="M0 ${3.5 * C}H${W * C}M${3.5 * C} 0V${H * C}" stroke="#e8dcc0" stroke-width="24"/><path d="M${W * C} ${2.6 * C}C${8 * C} ${3 * C} ${7 * C} ${7 * C} ${6.3 * C} ${H * C}" stroke="#6fbdf7" stroke-width="22" fill="none"/><path class="riv" d="M${W * C} ${2.6 * C}C${8 * C} ${3 * C} ${7 * C} ${7 * C} ${6.3 * C} ${H * C}" stroke="#d8f0ff" stroke-width="5" fill="none"/><path d="M0 ${3.5 * C}H${W * C}M${3.5 * C} 0V${H * C}" stroke="#fff" stroke-width="3" stroke-dasharray="14 12"/>${[[0, 0], [2, 1], [4, 6], [6, 2], [7, 4], [10, 5], [10, 7], [0, 5], [3, 7], [7, 0]].map(q => `<text class="sway" style="animation-delay:-${q[0] * .3}s" x="${(q[0] + .5) * C}" y="${(q[1] + .66) * C}" font-size="30" text-anchor="middle">${q[0] % 3 ? "🌲" : "🏡"}</text>`).join("")}<g><text font-size="26" y="9" text-anchor="middle">🚗</text><animateMotion dur="11s" repeatCount="indefinite" path="M${W * C} ${3.5 * C}H0"/></g><g><text font-size="24" y="9" text-anchor="middle">🚌</text><animateMotion dur="15s" repeatCount="indefinite" path="M${3.5 * C} ${H * C}V0"/></g>
    <path d="${Array.from({length: W + 1}, (_, i) => `M${i * C} 0V${H * C}`).join("")}${Array.from({length: H + 1}, (_, i) => `M0 ${i * C}H${W * C}`).join("")}" stroke="#2b2350" stroke-opacity=".18"/>
    ${P.map(p => `<g><text x="${(p[2] + .5) * C}" y="${(p[3] + .62) * C}" font-size="34" text-anchor="middle">${p[1]}</text></g>`).join("")}
    <g transform="translate(${W * C + 46} 80)"><path d="M0 -44L13 10L0 0L-13 10Z" fill="#e34f4f"/><text y="36" font-size="18" font-weight="800" text-anchor="middle" fill="#2b2350">الشمال</text></g>${extra}</svg>`;
  box.innerHTML = `<h2>أتنقّل بالجهات</h2><div class="stage"><p class="feedback" id="m"></p>${map("a", '<polyline id="path" fill="none" stroke="#ff7b00" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 15"/><g id="tg"><circle r="32" fill="none" stroke="#e34f4f" stroke-width="5"><animate attributeName="r" values="22;40;22" dur="1.6s" repeatCount="indefinite"/></circle></g><g id="me" style="transition:transform .35s"><circle r="25" fill="#ffc93c" stroke="#2b2350" stroke-width="3"/><text y="11" font-size="30" text-anchor="middle">🧒</text></g>')}
      <div class="ctrl"><button class="btn small" data-d="0,-1">الشمال ⬆</button><button class="btn small" data-d="0,1">الجنوب ⬇</button><button class="btn small blue" data-d="1,0">الشرق ➡</button><button class="btn small blue" data-d="-1,0">الغرب ⬅</button></div>
      <div class="say" id="s" aria-live="polite"></div></div>
    <p class="tip"><b>المفتاح:</b> ${P.map(p => p[1] + " " + p[0]).join(" · ")} · الخطّ الأزرق: واد · الخطّ الأصفر: طريق</p>
    <h2>أقيس بالسلّم</h2><div class="stage">${map("b", '<path id="ln" stroke="#e34f4f" stroke-width="6" stroke-dasharray="10 7"/>')}
      <div class="ctrl"><label>من <select id="f"></select></label><label>إلى <select id="t"></select></label><label>السلّم <select id="k"><option value="10000">1/10000</option><option value="50000">1/50000</option><option value="100000">1/100000</option></select></label></div>
      <div class="say" id="d" aria-live="polite"></div></div>`;
  let x, y, goal, steps, wins = 0;
  const cx = v => (v + .5) * C, dirs = {"0,-1": "الشمال", "0,1": "الجنوب", "1,0": "الشرق", "-1,0": "الغرب"};
  let trail = []; const put = () => { trail.push(`${cx(x)},${cx(y)}`); $("#me").style.transform = `translate(${cx(x)}px,${cx(y)}px)`; $("#path").setAttribute("points", trail.join(" ")); };
  const mission = () => { const from = goal || P[0]; x = from[2]; y = from[3]; steps = []; do goal = P[Math.floor(Math.random() * P.length)]; while (goal === from); trail = []; put(); $("#tg").setAttribute("transform", `translate(${cx(goal[2])} ${cx(goal[3])})`); $("#m").textContent = `المهمّة: أذهب من ${from[0]} إلى ${goal[0]} ${goal[1]}`; };
  box.querySelectorAll("[data-d]").forEach(b => b.onclick = () => {
    const [a, c] = b.dataset.d.split(",").map(Number); if (x + a < 0 || x + a >= W || y + c < 0 || y + c >= H) return $("#s").textContent = "هنا تنتهي الخريطة، أختار جهة أخرى.";
    x += a; y += c; steps.push(dirs[b.dataset.d]); put();
    if (x === goal[2] && y === goal[3]) { wins++; $("#s").innerHTML = `🎉 وصلت إلى ${goal[0]}! سرت ${steps.length} مربّعات، أي ${steps.length * 100} م بالسلّم 1/10000. المهمّات الناجحة: ${wins}`; mission(); }
    else $("#s").textContent = `سرت نحو ${dirs[b.dataset.d]}. قطعت ${steps.length} من المربّعات.`;
  });
  $("#f").innerHTML = $("#t").innerHTML = P.map((p, i) => `<option value="${i}">${p[0]}</option>`).join(""); $("#t").value = 1;
  const measure = () => {
    const a = P[$("#f").value], b = P[$("#t").value], k = +$("#k").value;
    $("#ln").setAttribute("d", `M${cx(a[2])} ${cx(a[3])}L${cx(b[2])} ${cx(b[3])}`);
    const cm = Math.round(Math.hypot(a[2] - b[2], a[3] - b[3]) * 10) / 10, m = Math.round(cm * k / 100), v = b[3] < a[3] ? "الشمال" : b[3] > a[3] ? "الجنوب" : "", h = b[2] > a[2] ? "الشرق" : b[2] < a[2] ? "الغرب" : "";
    const dir = v && h ? `${v} ${{"الشرق": "الشرقي", "الغرب": "الغربي"}[h]}` : v || h, fr = n => String(n).replace(".", ",");
    $("#d").innerHTML = a === b ? "أختار مكانين مختلفين." : `المسافة على الخريطة: ${fr(cm)} صم. الاتّجاه: ${dir}.<br>المسافة الحقيقيّة = ${fr(cm)} × ${k} = ${fr(Math.round(cm * k))} صم = ${m >= 1000 ? fr(m / 1000) + " كم" : m + " م"}`;
  };
  ["#f", "#t", "#k"].forEach(s => $(s).onchange = measure);
  mission(); $("#s").textContent = "أضغط على الجهات لأصل إلى المكان."; measure();
}
