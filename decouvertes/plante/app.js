/* نموّ بذرة الفاصولياء: نموذج مبسّط يوضّح دور الماء والضوء والحرارة */
{
  const N = 60, ST = [[0, "البذرة", "بذرة الفاصولياء جافّة. بداخلها نبتة صغيرة نائمة ومدّخرات غذائيّة."], [2, "الانتفاخ", "تمتصّ البذرة الماء فتنتفخ ويتشقّق غلافها."], [4, "ظهور الجذر", "يخرج الجذر أوّلًا ويتّجه إلى الأسفل ليثبّت النبتة ويمتصّ الماء."], [8, "ظهور الساق", "ترتفع الساق فوق التربة حاملة الفلقتين، وتتغذّى النبتة من مدّخراتهما."], [14, "الأوراق الأولى", "تنفتح الأوراق الخضراء وتصنع غذاءها بفضل الضوء: إنّه التركيب الضوئي."], [25, "النموّ", "تطول الساق وتكثر الأوراق والجذور."], [40, "الإزهار", "تتفتّح الأزهار وتزورها الحشرات الملقِّحة."], [52, "الثمار", "تتحوّل الأزهار إلى قرون فيها بذور جديدة، وتبدأ الدورة من جديد!"]];
  DECO({
    html: `<h2>أعتني ببذرتي</h2><div class="stage"><svg viewBox="0 0 800 560" id="g" role="img" aria-label="نبتة فاصولياء تنمو"></svg>
      <div class="ctrl"><label>الماء <select id="w"><option value="0">دون ماء</option><option value="1" selected>سقي معتدل</option><option value="2">ماء كثير جدًّا</option></select></label><label>الضوء <select id="l"><option value="1">في الضوء</option><option value="0">في الظلام</option></select></label><label>الحرارة <select id="t"><option value="0">بارد (5 درجات)</option><option value="1" selected>معتدل (22 درجة)</option></select></label></div>
      <div class="ctrl"><button class="btn small mint" id="go"></button><label>اليوم <input type="range" id="d" min="0" max="${N}" value="0" aria-label="اليوم"> <b id="dv"></b></label></div><div class="say" id="s" aria-live="polite"></div></div>
      <h2>التركيب الضوئي: مطبخ النبتة</h2><div class="stage"><svg viewBox="0 0 800 330" role="img" aria-label="الورقة تأخذ الماء وثاني أكسيد الكربون والضوء وتعطي السكّر والأكسجين"><path d="M210 180C290 40 500 40 600 180C500 310 300 310 210 180Z" fill="#7ccf62" stroke="#2f8a3b" stroke-width="6"/><path d="M130 180H590M330 180L390 95M330 180L390 262M440 180L495 105M440 180L495 252" stroke="#2f8a3b" stroke-width="5" fill="none"/><text x="70" y="60" font-size="60">☀️</text><g id="ph"></g></svg>
      <div class="pick"><button data-k="0">☀️ الضوء</button><button data-k="1">💧 الماء</button><button data-k="2">💨 ثاني أكسيد الكربون</button></div><div class="say" id="ps" aria-live="polite">أضغط على ما تحتاجه الورقة لتصنع غذاءها.</div></div>`,
    facts: ["تحتاج البذرة إلى الماء والحرارة والهواء لتنبت، ولا تحتاج بذرة الفاصولياء إلى الضوء كي تنبت.", "تدور أزهار عبّاد الشمس الفتيّة مع الشمس من الشرق إلى الغرب.", "بعض أنواع الخيزران ينمو أكثر من 80 صم في يوم واحد.", "يعيش شجر الزيتون مئات السنين، وفي تونس أشجار زيتون معمّرة جدًّا."],
    quiz: [["ما أوّل ما يخرج من البذرة؟", ["الورقة", "الجذر", "الزهرة"], 1, "يثبّت الجذر النبتة ويمتصّ الماء."], ["نبتة في الظلام تصبح:", ["خضراء قويّة", "صفراء طويلة ضعيفة", "حمراء"], 1, "دون ضوء لا تتكوّن المادّة الخضراء، فتطول الساق باحثة عن الضوء."], ["ما الغاز الذي تطلقه الورقة أثناء التركيب الضوئي؟", ["الأكسجين", "النتروجين", "ثاني أكسيد الكربون"], 0, "تأخذ الورقة ثاني أكسيد الكربون وتطلق الأكسجين."], ["إلى ماذا تتحوّل الزهرة بعد التلقيح؟", ["جذر", "ثمرة", "ورقة"], 1, "تحمل الثمرة البذور الجديدة."]]
  });
  const $ = id => document.getElementById(id); let timer;
  const c01 = v => Math.max(0, Math.min(1, v));
  // âge biologique atteint selon les conditions
  const state = d => {
    const w = +$("w").value, l = +$("l").value, t = +$("t").value;
    if (w === 0) return {a: 0, msg: "دون ماء تبقى البذرة نائمة ولا تنبت."};
    if (!t) return {a: Math.min(d, 2), msg: "الجوّ بارد جدًّا على بذرة الفاصولياء: تنتفخ لكنّها لا تنبت."};
    if (w === 2) return {a: Math.min(d, 3), rot: d > 8, msg: d > 8 ? "الماء الكثير طرد الهواء من التربة فتعفّنت البذرة. حتّى البذور تتنفّس!" : ""};
    if (!l) return {a: Math.min(d, 18), pale: true, dead: d > 28, msg: d > 28 ? "نفدت مدّخرات البذرة فذبلت النبتة: دون ضوء لا تستطيع صنع غذائها." : d > 8 ? "أنبتت البذرة في الظلام، لكنّ الساق طويلة وضعيفة والأوراق صفراء." : ""};
    return {a: d};
  };
  const leaf = (x, y, s, dir, c) => s <= .02 ? "" : `<path d="M${x} ${y}q${dir * 30 * s} ${-38 * s} ${dir * 78 * s} ${-14 * s}q${-dir * 28 * s} ${34 * s} ${-dir * 78 * s} ${14 * s}Z" fill="${c}" stroke="#2f6b34" stroke-width="2"/>`;
  const draw = () => {
    const d = +$("d").value, s = state(d), a = s.a, light = +$("l").value, green = s.dead ? "#b08d4f" : s.pale ? "#e3dd84" : "#58b84a", stem = s.dead ? "#a58449" : s.pale ? "#e9e6ad" : "#4aa23f";
    const G = 370, root = c01((a - 3) / 22), h = c01((a - 7) / 40) * 270 * (s.pale ? 1.9 : 1), lean = s.dead ? 90 : 0, up = c01((a - 7) / 4), y = 435 - up * 65 - h, X = u => 400 + lean * u * u + Math.sin(u * 5) * 6, Yh = u => 435 + (y - 435) * u + (s.dead ? u * u * 80 : 0);
    let o = `<rect width="800" height="560" fill="${light ? "#d9f1ff" : "#2a2a4a"}"/><text x="60" y="90" font-size="64">${light ? "☀️" : "🌙"}</text>${+$("w").value ? `<text x="660" y="80" font-size="44">${+$("w").value === 2 ? "🌧️💧" : "💧"}</text>` : ""}<rect y="${G}" width="800" height="190" fill="${+$("w").value === 2 ? "#5b3d28" : +$("w").value ? "#7c5536" : "#b98f63"}"/><path d="M0 ${G}H800" stroke="#4f3520" stroke-width="5"/>`;
    // racines
    if (root) o += `<g fill="none" stroke="#f3e3c3" stroke-linecap="round"><path d="M400 445q-6 ${50 * root} 4 ${95 * root}" stroke-width="7"/>${root > .3 ? [-1, 1].map(k => `<path d="M400 ${445 + 25 * root}q${k * 40 * root} 6 ${k * 85 * root} ${36 * root}M402 ${445 + 48 * root}q${k * 30 * root} 6 ${k * 60 * root} ${32 * root}" stroke-width="4"/>`).join("") : ""}</g>`;
    if (up) { let p = "M400 440"; for (let i = 1; i <= 20; i++) p += `L${X(i / 20)} ${Yh(i / 20)}`; o += `<path d="${p}" fill="none" stroke="${stem}" stroke-width="${s.pale ? 6 : 10}" stroke-linecap="round" stroke-linejoin="round"/>`; }
    // graine ou cotylédons
    const seed = s.rot ? "#5d5a45" : "#c65b4a", big = 1 + c01(a / 3) * .3;
    if (a < 9) o += `<g transform="translate(400 435) scale(${big})"><ellipse rx="26" ry="17" fill="${seed}" stroke="#7a2f25" stroke-width="3"/><path d="M-6 -11q10 -5 16 2" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none"/>${a >= 2 ? '<path d="M-4 16L2 4L-3 -4" stroke="#fff" stroke-width="3" fill="none"/>' : ""}</g>`;
    else if (a < 26) { const k = 1 - c01((a - 18) / 8); o += [-1, 1].map(z => `<ellipse cx="${X(.35) + z * 18}" cy="${Yh(.35)}" rx="${20 * k}" ry="${11 * k}" fill="#e6d59a" stroke="#a8925a" stroke-width="2"/>`).join(""); }
    [.55, .7, .84, .95].forEach((u, i) => { const z = c01((a - 11 - i * 6) / 9) * (s.pale ? .4 : 1.15 - i * .12); o += leaf(X(u), Yh(u), z, 1, green) + leaf(X(u), Yh(u), z, -1, green); });
    o += leaf(X(1), Yh(1), c01((a - 10) / 6) * (s.pale ? .4 : .7), 1, green) + leaf(X(1), Yh(1), c01((a - 10) / 6) * (s.pale ? .4 : .7), -1, green);
    if (a >= 38) [.62, .77, .9].forEach((u, i) => [-1, 1].forEach(k => { const x = X(u) + k * 34, yy = Yh(u) + 8, fl = c01((a - 38 - i) / 4), po = c01((a - 49 - i) / 8); o += po > 0 ? `<path d="M${x} ${yy}q${k * 16} ${40 * po} ${k * 4} ${78 * po}q${-k * 16} ${-30 * po} ${-k * 4} ${-78 * po}Z" fill="#8bd05f" stroke="#3f7d2f" stroke-width="2"/>` : fl > 0 ? `<g fill="#fff" stroke="#e58fb8" stroke-width="2">${[0, 72, 144, 216, 288].map(r => `<ellipse cx="${x}" cy="${yy - 8 * fl}" rx="${5 * fl}" ry="${9 * fl}" transform="rotate(${r} ${x} ${yy})"/>`).join("")}<circle cx="${x}" cy="${yy}" r="${4 * fl}" fill="#ffc93c"/></g>` : ""; }));
    if (a >= 42 && a < 52) o += `<text x="${520 + Math.sin(d) * 30}" y="${190 + Math.cos(d * 2) * 20}" font-size="38">🐝</text>`;
    $("g").innerHTML = o; $("dv").textContent = d;
    const st = ST.filter(x => x[0] <= a).pop(); $("s").innerHTML = `<b>${st[1]}:</b> ${s.msg || st[2]}`;
  };
  const stop = () => { clearInterval(timer); timer = null; $("go").textContent = "▶ أشاهد النموّ"; };
  $("go").onclick = () => { if (timer) return stop(); if (+$("d").value >= N) $("d").value = 0; $("go").textContent = "⏸ توقّف"; timer = setInterval(() => { $("d").value = +$("d").value + 1; draw(); if (+$("d").value >= N) stop(); }, 350); };
  $("d").oninput = () => { stop(); draw(); }; ["w", "l", "t"].forEach(i => $(i).onchange = draw); stop(); draw();
  const on = new Set(), M = ["الضوء هو الطاقة التي يشتغل بها مطبخ النبتة.", "تمتصّ الجذور الماء فيصعد عبر الساق إلى الأوراق.", "يدخل ثاني أكسيد الكربون من ثقوب صغيرة جدًّا في الورقة."];
  document.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
    const k = +b.dataset.k; on.has(k) ? on.delete(k) : on.add(k); b.setAttribute("aria-pressed", on.has(k));
    $("ph").innerHTML = (on.has(0) ? '<path d="M150 80L265 135M130 100L250 165" stroke="#ffb703" stroke-width="7" stroke-dasharray="14 8"/>' : "") + (on.has(1) ? '<text x="60" y="195" font-size="44">💧</text>' : "") + (on.has(2) ? '<text x="60" y="290" font-size="44">💨</text>' : "") + (on.size === 3 ? '<path d="M610 150L690 90M610 210L690 260" stroke="#2b2350" stroke-width="5"/><text x="690" y="80" font-size="26" font-weight="800" fill="#1f6f9c" text-anchor="middle">الأكسجين</text><text x="690" y="300" font-size="26" font-weight="800" fill="#a3541b" text-anchor="middle">السكّر</text>' : "");
    $("ps").textContent = on.size === 3 ? "🎉 اكتمل المطبخ! صنعت الورقة السكّر الذي يغذّي النبتة، وأطلقت الأكسجين." : on.has(k) ? M[k] + ` ينقص ${3 - on.size === 1 ? "عنصر واحد" : "عنصران"}.` : "أكمل العناصر الثلاثة.";
  });
}
