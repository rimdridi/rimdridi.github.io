/* الرسم البياني: الطول والعرض بالأجزاء، انطلاقًا من الفرق أو من المحيط */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s);
  box.innerHTML = `<h2>أحلّ برسم بياني</h2><div class="stage"><div class="ctrl"><label>العرض = <select id="f"><option>3/5</option><option>2/3</option><option>1/2</option><option>3/4</option><option>2/5</option></select> الطول</label><label>أعرف <select id="k"><option value="d">الفرق بينهما</option><option value="p">المحيط</option></select></label><label>قيمة الجزء: <input type="range" id="u" min="10" max="60" step="5" value="30"></label></div>
    <p class="feedback" id="q"></p><svg viewBox="0 0 800 170" id="g" role="img" aria-label="الطول والعرض مقسّمان إلى أجزاء متساوية"></svg>
    <div class="ctrl"><button class="btn small mint" id="n">الخطوة التالية</button></div><ol class="steps" id="s" aria-live="polite"></ol></div>`;
  let st, i;
  const start = () => {
    const [w, l] = $("#f").value.split("/").map(Number), u = +$("#u").value, d = $("#k").value === "d", L = l * u, W = w * u, c = 740 / l;
    $("#q").textContent = `قطعة أرض مستطيلة، ${d ? `الفرق بين بعديها ${L - W} م` : `محيطها ${2 * (L + W)} م`}. أحسب الطول والعرض والمساحة.`;
    const bar = (n, y, col, t) => Array.from({length: n}, (_, j) => `<rect x="${770 - (j + 1) * c}" y="${y}" width="${c}" height="48" fill="${col}" stroke="#2b2350" stroke-width="3"/>`).join("") + `<text x="${770 - n * c / 2}" y="${y + 32}" text-anchor="middle" font-size="22" font-weight="800" fill="#2b2350">${t}</text>`;
    $("#g").innerHTML = bar(l, 20, "#9cc3ff", "الطول") + bar(w, 90, "#ffc9c9", "العرض") + (d ? `<path d="M30 114H${770 - w * c - 6}" stroke="#d97b00" stroke-width="5"/><text x="${30 + (l - w) * c / 2}" y="${150}" text-anchor="middle" font-size="20" font-weight="800" fill="#9a5700">الفرق</text>` : "");
    st = [`الطول ${l} أجزاء متساوية، والعرض ${w === 1 ? "جزء واحد" : w === 2 ? "جزءان" : w + " أجزاء"} من نفس النوع.`, ...(d ? [`فرق الأجزاء: ${l} − ${w} = ${l - w}`, `قيمة الجزء الواحد: ${L - W} ÷ ${l - w} = ${u} م`] : [`نصف المحيط (الطول + العرض): ${2 * (L + W)} ÷ 2 = ${L + W} م`, `مجموع الأجزاء: ${l} + ${w} = ${l + w}، والجزء الواحد: ${L + W} ÷ ${l + w} = ${u} م`]), `الطول: ${u} × ${l} = ${L} م`, `العرض: ${u} × ${w} = ${W} م`, `المساحة: ${L} × ${W} = ${L * W} م² = ${String(L * W / 100).replace(".", ",")} آر`];
    i = 0; $("#s").innerHTML = ""; $("#n").disabled = false;
  };
  $("#n").onclick = () => { $("#s").insertAdjacentHTML("beforeend", `<li>${st[i++]}</li>`); $("#n").disabled = i === st.length; };
  $("#f").onchange = $("#k").onchange = $("#u").oninput = start; start();
}
