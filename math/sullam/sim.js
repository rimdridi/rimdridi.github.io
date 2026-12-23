/* 1) خريطة القرية : أختار مكانين فتقيس المسطرة وأحسب المسافة. 2) مكبّر السلّم. 3) مسابقة */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), {T, I, R, f, F, L, BLUE, RED} = GEO;
  // إحداثيّات بالصم على الخريطة، 1 صم = 50 وحدة رسم
  const V = [["🏫", "المدرسة", 2, 2], ["🏠", "البيت", 14, 2], ["🌳", "الحديقة", 14, 7], ["🕌", "الجامع", 8, 2], ["🏥", "المستشفى", 2, 7], ["⚽", "الملعب", 8, 7]], S = [1000, 2000, 5000, 10000];
  box.innerHTML = `<h2>مسطرتي على الخريطة</h2><div class="stage"><svg viewBox="0 0 800 440" id="g" role="img" aria-label="خريطة قرية"></svg><div class="opt" id="p">${V.map((v, i) => `<button type="button" data-i="${i}">${v[0]} ${v[1]}</button>`).join("")}</div><div class="ctrl"><label>سلّم الخريطة: <select id="k">${S.map(s => `<option value="${s}">1/${s}</option>`).join("")}</select></label><button class="btn small mint" id="r">👁️ أظهر الحساب</button></div><div class="say" id="s" aria-live="polite"></div></div>
    <h2>آلة التصغير</h2><div class="stage"><svg viewBox="0 0 800 300" id="h" role="img" aria-label="ملعب مصغّر على ورقة"></svg><div class="ctrl"><label>عدد مرّات التصغير: <input type="range" id="m" min="0" max="6" value="3"> <b id="mv"></b></label></div><div class="say" id="u" aria-live="polite"></div></div><div id="z"></div>`;
  let a = 0, b = 1, show = false;
  const X = v => v[2] * 50, Y = v => v[3] * 50 - 20;
  const draw = () => {
    const p = V[a], q = V[b], d = Math.round(Math.hypot(p[2] - q[2], p[3] - q[3]) * 10) / 10, an = Math.atan2(Y(q) - Y(p), X(q) - X(p)) * 180 / Math.PI, flip = an > 90 || an <= -90, A = flip ? q : p, an2 = flip ? an + 180 : an, s = +$("#k").value, m = Math.round(d * s) / 100;
    $("#g").innerHTML = `<rect width="800" height="440" fill="#d9f0c4"/><path d="M0 210Q200 160 400 205T800 200V240Q600 245 400 245T0 250Z" fill="#8fd0f5"/><path d="M100 80H700M100 330H700M100 80V330M400 80V330M700 80V330" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path d="M100 80H700M100 330H700M100 80V330M400 80V330M700 80V330" stroke="#e3b53b" stroke-width="2" stroke-dasharray="12 10"/>${V.map((v, i) => `<circle cx="${X(v)}" cy="${Y(v)}" r="31" fill="${i === a || i === b ? "#ffc93c" : "#fff"}" stroke="${I}" stroke-width="4"/><text x="${X(v)}" y="${Y(v) + 13}" font-size="34" text-anchor="middle">${v[0]}</text>${T(X(v), Y(v) + (v[3] < 5 ? -40 : 58), v[1], I, 20)}`).join("")}${a === b ? "" : `<g class="pop"><g transform="translate(${X(A)} ${Y(A)}) rotate(${an2})"><rect x="-8" y="0" width="${d * 50 + 16}" height="46" fill="#fff3b8" fill-opacity=".93" stroke="${I}" stroke-width="3"/>${Array.from({length: Math.floor(d * 2) + 1}, (_, i) => `<path d="M${i * 25} 0V${i % 2 ? 8 : 15}" stroke="${I}" stroke-width="2"/>${i % 2 ? "" : `<text x="${i * 25}" y="34" font-size="17" font-weight="800" text-anchor="middle" fill="${I}">${i / 2}</text>`}`).join("")}<path d="M0 0H${d * 50}" stroke="${RED}" stroke-width="5"/></g></g>`}`;
    box.querySelectorAll("#p button").forEach((e, i) => e.setAttribute("aria-pressed", i === a || i === b));
    $("#s").innerHTML = a === b ? "أختار مكانًا ثانيًا." : F(show ? `من ${p[1]} إلى ${q[1]}: ${f(d)} × ${f(s)} = ${f(d * s)} صم، أي ${m >= 1000 ? `${f(m / 1000)} كم` : `${f(m)} م`}.` : `المسطرة تبيّن ${f(d)} صم بين ${p[1]} و${q[1]}. ما المسافة الحقيقيّة بالسلّم {1/${s}}؟`);
  };
  box.querySelectorAll("#p button").forEach(e => e.onclick = () => { const i = +e.dataset.i; if (a === b) { if (i !== a) b = i; } else a = b = i; show = false; draw(); }); $("#k").onchange = () => { show = false; draw(); }; $("#r").onclick = () => { if (a !== b) { show = true; draw(); } }; draw();
  const M = [200, 250, 400, 500, 1000, 2000, 5000], zoom = () => {
    const n = M[$("#m").value], w = 10000 / n, h = 6000 / n, k = 13, W = w * k, H = h * k, fit = w <= 29.7 && h <= 21; $("#mv").textContent = n;
    $("#h").innerHTML = `<rect width="800" height="300" fill="#e9e2f3"/><rect x="${400 - 29.7 * k / 2}" y="${150 - 21 * k / 2}" width="${29.7 * k}" height="${21 * k}" fill="#fff" stroke="${I}" stroke-width="3"/><g><rect x="${400 - W / 2}" y="${150 - H / 2}" width="${W}" height="${H}" fill="#7ac47f" fill-opacity="${fit ? 1 : .6}" stroke="${fit ? "#14735f" : RED}" stroke-width="4"/><path d="M400 ${150 - H / 2}V${150 + H / 2}" stroke="#fff" stroke-width="3"/><circle cx="400" cy="150" r="${H * .15}" fill="none" stroke="#fff" stroke-width="3"/></g>`;
    $("#u").innerHTML = F(`ملعب 100 م × 60 م بالسلّم {1/${n}}: طوله على الورقة 10000 ÷ ${n} = ${f(w)} صم، وعرضه 6000 ÷ ${n} = ${f(h)} صم. ${fit ? n > 1000 ? "الرسم صغير جدًّا!" : "يتّسع له الورق: سلّم مناسب." : "أكبر من الورقة!"}`);
  }; $("#m").oninput = zoom; zoom();
  GEO.quiz($("#z"), "مسابقة المهندس", i => {
    const n = R([100, 200, 500, 1000]), d = R([3, 4, 6, 8]);
    if (i === 0 || i === 3) return {q: `${d} صم على تصميم بالسلّم {1/${n}}. ما البعد الحقيقي بالمتر؟`, a: d * n / 100, u: "م", how: `${d} × ${n} = ${d * n} صم، أي ${f(d * n / 100)} م`, tip: "أضرب في المقام، ثمّ أحوّل إلى المتر."};
    if (i === 1 || i === 4) return {q: `${f(d * n / 100)} م في الحقيقة. كم صم على تصميم بالسلّم {1/${n}}؟`, a: d, u: "صم", how: `${f(d * n / 100)} م هي ${d * n} صم، ثمّ ${d * n} ÷ ${n} = ${d}`, tip: "أحوّل إلى الصم، ثمّ أقسم على المقام."};
    if (i === 2) return {q: `${d} صم على التصميم تمثّل ${f(d * n / 100)} م. ما السلّم؟`, ...GEO.opts([`{1/${n}}`, `{1/${n * 10}}`, `{1/${n / 10}}`]), how: `${d * n} ÷ ${d} = ${n}، إذن السلّم {1/${n}}`, tip: "أحوّل إلى الصم، ثمّ أقسم البعد الحقيقي على البعد على التصميم."};
    return {q: `خريطة بالسلّم {1/100000}، والمسافة عليها ${d} صم. كم كيلومترًا في الحقيقة؟`, a: d, u: "كم", how: `${d} × 100000 = ${d}00000 صم، أي ${d} كم`, tip: "1 كم يساوي 100000 صم."};
  });
}
