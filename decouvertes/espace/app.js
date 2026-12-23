/* النظام الشمسي. الأرقام من جدول الكواكب لوكالة ناسا (NSSDC). المدارات والأحجام في المشهد ليست بالسلّم. */
{
  // nom, couleur, diamètre km, distance (millions km), année (jours), jour (heures), température, lunes, rayon dessiné, texte
  const P = [
    ["عطارد", "#a9a3a0", 4879, 57.9, 88, 4222.6, 167, 0, 7, "أصغر الكواكب وأقربها إلى الشمس."],
    ["الزهرة", "#e8b661", 12104, 108.2, 224.7, 2802, 464, 0, 11, "أشدّ الكواكب حرارة: غلافها الكثيف يحبس الحرارة."],
    ["الأرض", "#3f8efc", 12756, 149.6, 365.2, 24, 15, 1, 12, "كوكبنا: الوحيد المعروف بوجود الحياة عليه، ويغطّي الماء أكثر من ثلثي سطحه."],
    ["المرّيخ", "#e0603a", 6792, 228, 687, 24.7, -65, 2, 9, "الكوكب الأحمر: لونه من أكسيد الحديد، أي الصدأ، في تربته."],
    ["المشتري", "#d9a877", 142984, 778.5, 4331, 9.9, -110, 95, 27, "أكبر الكواكب، وبقعته الحمراء عاصفة ضخمة."],
    ["زحل", "#ead08f", 120536, 1432, 10747, 10.7, -140, 274, 22, "حلقاته من قطع الجليد والصخور، وهو صاحب أكبر عدد من الأقمار."],
    ["أورانوس", "#8fdfe3", 51118, 2867, 30589, 17.2, -195, 28, 16, "يدور مائلًا على جنبه."],
    ["نبتون", "#4668ea", 49528, 4515, 59800, 16.1, -200, 16, 16, "أبعد الكواكب عن الشمس، ورياحه شديدة السرعة."]
  ];
  const R = [62, 92, 126, 160, 214, 276, 330, 376], f = (v, d = 1) => (Math.round(v * 10 ** d) / 10 ** d).toString().replace(".", ","), big = v => String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
  const dur = d => d < 700 ? f(d, 0) + " يومًا" : f(d / 365.25) + " سنة أرضيّة", hrs = h => h > 100 ? f(h / 24, 0) + " يومًا أرضيًّا" : f(h) + " ساعة";
  DECO({
    html: `<h2>أسافر بين الكواكب</h2><div class="stage" style="background:#0d0b2b;color:#fff">
      <svg viewBox="0 0 800 800" id="sky" role="img" aria-label="الكواكب الثمانية تدور حول الشمس">
        <defs><radialGradient id="sun"><stop offset="0" stop-color="#fff6c2"/><stop offset=".6" stop-color="#ffc93c"/><stop offset="1" stop-color="#ff8c1a"/></radialGradient>${P.map((p, i) => `<radialGradient id="p${i}" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${p[1]}"/><stop offset="1" stop-color="#1a1440"/></radialGradient>`).join("")}</defs>
        ${Array.from({length: 90}, (_, i) => `<circle cx="${i * 137.5 % 800}" cy="${i * 211.3 % 800}" r="${i % 3 * .6 + .6}" fill="#fff" opacity="${.3 + i % 5 * .13}"/>`).join("")}
        ${R.map((r, i) => `<circle class="orb" cx="400" cy="400" r="${r}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.5"/>`).join("")}
        <circle cx="400" cy="400" r="42" fill="url(#sun)"/>
        ${P.map((p, i) => `<g class="pl" data-i="${i}" style="cursor:pointer"><circle r="${Math.max(20, p[8] + 6)}" fill="transparent"/><circle class="ring" r="${p[8] + 5}" fill="none" stroke="#ffc93c" stroke-width="3" opacity="0"/>${i === 5 ? '<ellipse rx="38" ry="11" fill="none" stroke="#d8c08a" stroke-width="5" transform="rotate(-20)"/>' : ""}<circle r="${p[8]}" fill="url(#p${i})"/>${i === 5 ? '<path d="M-37 3A38 11 0 0 0 37 3" fill="none" stroke="#f3e2b5" stroke-width="5" transform="rotate(-20)"/>' : ""}${i === 2 ? '<circle id="moon" r="3.5" fill="#ddd"/>' : ""}</g>`).join("")}
      </svg>
      <div class="ctrl"><button class="btn small" id="pp"></button><label>السرعة <input type="range" id="sp" min="1" max="100" value="25" aria-label="سرعة الحركة"></label><b id="dd"></b></div></div>
      <div class="pick" id="pk" role="group" aria-label="أختار كوكبًا">${P.map((p, i) => `<button data-i="${i}">${p[0]}</button>`).join("")}</div>
      <div class="box" id="info" aria-live="polite"></div>
      <p class="tip">في الرسم قرّبنا الكواكب وغيّرنا أحجامها لنراها كلّها، أمّا سرعات دورانها بعضها بالنسبة إلى بعض فصحيحة: ألاحظ عطارد ونبتون!</p>
      <h2>كم عمري على الكواكب؟</h2><div class="stage"><div class="ctrl"><label>عمري على الأرض: <input type="number" id="age" min="1" max="110" value="11"> سنة</label></div><div class="nums" id="ages"></div><p class="tip">السنة هي مدّة دورة كاملة للكوكب حول الشمس. كلّما كان الكوكب أبعد، كانت سنته أطول.</p></div>`,
    facts: ["الشمس نجم، وليست كوكبًا. قطرها أكبر من قطر الأرض بحوالي 109 مرّات.", "يصل ضوء الشمس إلينا بعد 8 دقائق و20 ثانية تقريبًا.", "على الزهرة، من شروق إلى شروق تمرّ مدّة تساوي 117 يومًا أرضيًّا تقريبًا.", "منذ سنة 2006 يُصنَّف بلوتو كوكبًا قزمًا."],
    quiz: [["ما أكبر كوكب؟", ["زحل", "المشتري", "الأرض"], 1, "قطر المشتري حوالي 143 ألف كم، أي 11 مرّة قطر الأرض."], ["ما أشدّ الكواكب حرارة؟", ["عطارد", "الزهرة", "المرّيخ"], 1, "الزهرة أبعد من عطارد، لكنّ غلافها يحبس الحرارة."], ["ماذا تسمّى دورة الأرض حول الشمس؟", ["يوم", "شهر", "سنة"], 2, "تدوم الدورة حوالي 365 يومًا وربع اليوم."], ["ممّ تتكوّن حلقات زحل؟", ["جليد وصخور", "نار", "سحاب"], 0, "ملايين القطع من الجليد والصخور تدور حوله."]]
  });
  const $ = id => document.getElementById(id), G = [...document.querySelectorAll(".pl")], O = [...document.querySelectorAll(".orb")];
  let day = 0, run = !CALM, last = 0;
  const place = () => {
    G.forEach((g, i) => { const a = i * 2.4 + day / P[i][4] * 2 * Math.PI; g.setAttribute("transform", `translate(${400 + R[i] * Math.cos(a)} ${400 - R[i] * Math.sin(a)})`); });
    const m = day / 27.3 * 2 * Math.PI; $("moon").setAttribute("cx", 20 * Math.cos(m)); $("moon").setAttribute("cy", -20 * Math.sin(m));
    $("dd").textContent = `الأيّام الأرضيّة: ${big(day)} · السنوات: ${f(day / 365.25)}`;
  };
  const btn = () => $("pp").textContent = run ? "⏸ توقّف" : "▶ حركة";
  const tick = t => { const dt = Math.min(60, t - last); last = t; if (run) { day += dt / 1000 * $("sp").value * 2; place(); } requestAnimationFrame(tick); };
  $("pp").onclick = () => { run = !run; btn(); };
  const pick = i => {
    const p = P[i], k = p[2] / P[2][2], big1 = Math.max(k, 1), r = 85 / big1;
    G.forEach((g, j) => g.querySelector(".ring").setAttribute("opacity", j === i ? 1 : 0)); O.forEach((o, j) => o.setAttribute("stroke-opacity", j === i ? .9 : .22));
    $("pk").querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
    $("info").innerHTML = `<h3>${p[0]}</h3><p style="margin:0">${p[9]}</p><div class="nums"><div><b>${big(p[2])} كم</b>القطر</div><div><b>${big(p[3])} مليون كم</b>البعد عن الشمس</div><div><b>${dur(p[4])}</b>مدّة السنة</div><div><b>${hrs(p[5])}</b>من ظهر إلى ظهر</div><div><b dir="ltr">${p[6]} °C</b>الحرارة المتوسّطة</div><div><b>${p[7]}</b>عدد الأقمار المعروفة</div></div>`
      + (i === 2 ? "" : `<svg class="fig" viewBox="0 0 560 210" role="img" aria-label="مقارنة الحجم بالأرض"><circle cx="370" cy="95" r="${r * k}" fill="${p[1]}"/><circle cx="150" cy="95" r="${r}" fill="${P[2][1]}"/><text x="370" y="205" text-anchor="middle" font-size="20" font-weight="800">${p[0]}</text><text x="150" y="205" text-anchor="middle" font-size="20" font-weight="800">الأرض</text></svg><p style="text-align:center;margin:0">${k > 1 ? `قطر ${p[0]} أكبر من قطر الأرض ${f(k)} مرّات تقريبًا.` : `قطر ${p[0]} يساوي ${f(k * 100, 0)} في المائة من قطر الأرض.`}</p>`);
  };
  G.forEach((g, i) => g.onclick = () => pick(i)); $("pk").onclick = e => { const b = e.target.closest("button"); if (b) pick(+b.dataset.i); };
  const ages = () => { const a = Math.min(110, Math.max(0, +$("age").value || 0)); $("ages").innerHTML = P.map(p => `<div><b>${f(a * 365.25 / p[4], p[4] > 4000 ? 2 : 1)}</b>${p[0]}</div>`).join(""); };
  $("age").oninput = ages; ages(); btn(); place(); pick(2); requestAnimationFrame(t => { last = t; tick(t); });
}
