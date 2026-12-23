/* مدرّب العمليّات: يولّد عمليّات ويعرض الحلّ بالوضع العمودي. window.OPS = {ops, dec, big} */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), O = window.OPS, R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  // كلّ الحسابات بأعداد صحيحة + عدد الأرقام بعد الفاصل
  const str = (v, d) => { if (!d) return String(v); const s = String(v).padStart(d + 1, "0"); return s.slice(0, -d) + "," + s.slice(-d); };
  const trim = s => s.includes(",") ? s.replace(/,?0+$/, "") : s;
  box.innerHTML = `<h2>مدرّب العمليّات</h2><div class="stage"><div class="ctrl"><label>العمليّة: <select id="o">${O.ops.map(x => `<option>${x}</option>`).join("")}</select></label><label>المستوى: <select id="l"><option value="1">سهل</option><option value="2">متوسّط</option><option value="3">صعب</option></select></label><button class="btn small blue" id="nw">عمليّة جديدة</button></div>
    <p class="feedback" id="q" style="font-size:34px"></p>
    <div class="ctrl"><label id="l1">الناتج: <input class="in" id="a" inputmode="decimal" autocomplete="off"></label><label id="l2">الباقي: <input class="in" id="b" inputmode="numeric" autocomplete="off"></label><button class="btn small mint" id="ck">✔ أتحقّق</button><button class="btn small" id="sh">أرى الحلّ</button></div>
    <div class="say" id="s" aria-live="polite"></div><div class="mono" id="v"></div></div>
    <style>.in{font:inherit;font-weight:800;width:150px;min-height:44px;border:3px solid #cfd8ea;border-radius:14px;padding:2px 12px;text-align:center}</style>`;
  let P, ok = 0;
  const make = () => {
    const o = $("#o").value, lv = +$("#l").value, dec = O.dec && lv > 1; P = {o};
    if (o === "+" || o === "−") { const da = dec ? R(0, 2) : 0, db = dec ? R(1, 2) : 0, d = Math.max(da, db), hi = [0, 999, 9999, 99999][lv]; let a = R(hi / 9 | 0, hi) * 10 ** (d - da), b = R(hi / 20 | 0, hi) * 10 ** (d - db); if (o === "−" && a < b) [a, b] = [b, a]; Object.assign(P, {a, b, d, r: o === "+" ? a + b : a - b}); }
    else if (o === "×") { const a = R(12, [0, 99, 999, 9999][lv]), b = lv === 1 ? R(2, 9) : lv === 2 ? R(12, 99) : R(102, 999); Object.assign(P, {a, b, da: dec ? R(0, 2) : 0, db: dec ? R(0, 1) : 0, r: a * b}); }
    else { const b = lv === 1 ? R(2, 9) : lv === 2 ? R(11, 39) : (O.dec ? R(101, 499) : R(41, 99)), q = R(12, [0, 99, 499, 999][lv]), rest = R(0, 1) ? R(0, b - 1) : 0; Object.assign(P, {a: b * q + rest, b, r: q, rest}); }
    P.A = o === "×" ? trim(str(P.a, P.da)) : o === "÷" ? String(P.a) : trim(str(P.a, P.d)); P.B = o === "×" ? trim(str(P.b, P.db)) : o === "÷" ? String(P.b) : trim(str(P.b, P.d));
    P.res = o === "×" ? trim(str(P.r, P.da + P.db)) : o === "÷" ? String(P.r) : trim(str(P.r, P.d));
    $("#q").textContent = `${P.A} ${o} ${P.B} = ؟`; $("#l2").hidden = o !== "÷"; $("#l1").firstChild.data = o === "÷" ? "الخارج: " : "الناتج: "; $("#a").value = $("#b").value = ""; $("#v").innerHTML = ""; $("#s").textContent = "أحسب على ورقتي ثمّ أكتب النتيجة.";
  };
  const num = s => { const t = s.trim().replace(/\s/g, "").replace(",", "."); return t === "" ? NaN : +t; };
  const rowsHtml = rows => { const w = Math.max(...rows.map(r => r[1].length)); return `<table>${rows.map(r => `<tr${r[2] ? ' class="line"' : ""}><td>${r[0]}</td>${[...r[1].padStart(w)].map(c => `<td>${c.trim()}</td>`).join("")}</tr>`).join("")}</table>`; };
  const solve = () => {
    const {o, a, b} = P; let h = "", t = "";
    if (o === "+" || o === "−") { h = rowsHtml([["", str(a, P.d)], [o, str(b, P.d)], ["", str(P.r, P.d), 1]]); t = P.d ? "أضع الفاصل تحت الفاصل وأكمل بالأصفار." : "أضع الآحاد تحت الآحاد."; }
    else if (o === "×") { const ds = [...String(b)].reverse().map(Number), part = ds.map((d, i) => ["+", String(a * d * 10 ** i)]).filter((_, i) => ds[i]); part[0][0] = ""; part[0][2] = 1; h = rowsHtml([["", String(a)], ["×", String(b)], ...part, ...(part.length > 1 ? [["", String(P.r), 1]] : [])]); const n = P.da + P.db; t = n ? `أضرب دون فاصل، ثمّ أضع ${n === 1 ? "رقمًا واحدًا" : n === 2 ? "رقمين" : n + " أرقام"} بعد الفاصل: ${P.res}` : "أجمع الجداءات الجزئيّة."; }
    else { let r = 0, st = [], on = false; for (const c of String(a)) { r = r * 10 + +c; const q = Math.floor(r / b); if (q || on) { on = true; st.push(`${r} ÷ ${b}: أكتب ${q} في الخارج، ${r} − ${q * b} = ${r - q * b}`); } r -= q * b; } h = `<ol class="steps" dir="rtl" style="text-align:start;font:700 19px/1.6 inherit;font-family:inherit">${st.map(x => `<li>${x}</li>`).join("")}</ol>`; t = `أتحقّق: ${b} × ${P.r} + ${P.rest} = ${a}`; }
    $("#v").innerHTML = h; return `${P.A} ${o} ${P.B} = ${P.res}${o === "÷" ? ` والباقي ${P.rest}` : ""}. ${t}`;
  };
  $("#ck").onclick = () => { const g = Math.abs(num($("#a").value) - num(P.res)) < 1e-9 && (P.o !== "÷" || num($("#b").value) === P.rest); if (g) { if (!P.done) ok++; P.done = true; $("#s").textContent = `🏆 ممتاز! ${solve()} العمليّات الناجحة: ${ok}`; } else $("#s").textContent = "💪 ليس بعد. أراجع الاحتفاظ والفاصل وأحاول من جديد."; };
  $("#sh").onclick = () => { P.done = true; $("#s").textContent = solve(); };
  $("#o").onchange = $("#l").onchange = $("#nw").onclick = make; make();
}
