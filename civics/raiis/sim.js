/* أربع مهامّ: أختار شعار المهمّة لكلّ حدث، ثمّ أرافق قانونًا في رحلته */
{
  const box = document.getElementById("sim");
  box.innerHTML = `<h2>أيّ مهمّة هذه؟</h2><div id="g1"></div><p class="tip">الأحداث هنا خياليّة.</p><h2>رحلة قانون</h2><div id="g2"></div>`;
  const T = (x, y, s, e, c = "", d = 0) => `<text class="${c}" style="animation-delay:${d}s" x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const R = [["🛡️", "ضامن الاستقلال", "#e34f4f"], ["⭐", "القائد الأعلى", "#3a86ff"], ["🧭", "السياسة العامّة", "#2ec4a6"], ["📜", "السلطة الترتيبيّة", "#ff9f1c"]];
  const E = [
    {q: "✋ يقسم الرئيس المنتخب أن يحافظ على سلامة تراب الوطن.", a: 0, i: "✋", ok: "اليمين التزام بحماية الاستقلال والدستور."},
    {q: "🌊 حاصرت السيول قرية، فأُمرت وحدات الجيش بنجدة السكّان.", a: 1, i: "🚁", ok: "أوامر عليا إلى الجيش في زمن السلم."},
    {q: "🤝 يوقّع الرئيس معاهدة تعاون مع بلد صديق.", a: 2, i: "✍️", ok: "هذه سياسة خارجيّة."},
    {q: "🏫 يصدر أمر يوضّح تنظيم الحياة المدرسيّة في كلّ مدارس البلاد.", a: 3, i: "🏫", ok: "قاعدة عامّة تساعد على تطبيق القانون."},
    {q: "🎖️ يشرف الرئيس على استعراض للقوّات المسلّحة.", a: 1, i: "🎖️", ok: "تؤدّى له التحيّة بصفته القائد الأعلى."},
    {q: "🌾 يختار الرئيس أن تكون مساعدة الجهات الداخليّة أولويّة البلاد.", a: 2, i: "🌾", ok: "هذه سياسة داخليّة، وتنفّذها الحكومة."}
  ].map(o => ({no: "أفكّر: حماية السيادة؟ أوامر للجيش؟ اختيارات كبرى؟ أم قاعدة عامّة؟", ...o}));
  LIBA(document.getElementById("g1"), {
    label: "قصر يرفرف فوقه العلم وحوله أربعة شعارات", opts: R.map(r => `${r[0]} ${r[1]}`), items: E,
    scene: (i, d, ph) => {
      const got = R.map((_, r) => [...d].some(n => E[n].a === r)), P = [[800, 90], [800, 235], [100, 90], [100, 235]], a = E[i].a;
      return `<defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="#8fd3ff"/><stop offset="1" stop-color="#fff3df"/></linearGradient></defs><rect width="900" height="340" fill="url(#sk)"/><g class="cloudy" fill="#fff" opacity=".9"><ellipse cx="60" cy="40" rx="60" ry="16"/><ellipse cx="90" cy="28" rx="30" ry="16"/></g><rect y="290" width="900" height="50" fill="#8fce7a"/><path d="M400 340L430 280H470L500 340Z" fill="#f3e2c0"/>
      <rect x="240" y="170" width="420" height="120" fill="#fff" stroke="#d8d0e6" stroke-width="3"/><path d="M360 170Q450 70 540 170Z" fill="#2f9e8f"/>${Array.from({length: 8}, (_, j) => `<path d="M${258 + j * 50} 290V222A17 17 0 0 1 ${292 + j * 50} 222V290Z" fill="${j === 3 || j === 4 ? "#7c5cff" : "#bfe0ff"}"/>`).join("")}
      <path d="M450 116V26" stroke="#6b5a44" stroke-width="6"/><g><path fill="#e70013" d="M453 28Q480 18 507 28T561 28V84Q534 94 507 84T453 84Z"><animate attributeName="d" dur="1.6s" repeatCount="indefinite" values="M453 28Q480 18 507 28T561 28V84Q534 94 507 84T453 84Z;M453 28Q480 38 507 28T561 28V84Q534 74 507 84T453 84Z;M453 28Q480 18 507 28T561 28V84Q534 94 507 84T453 84Z"/></path><circle cx="507" cy="56" r="17" fill="#fff"/><path d="M511 46A12 12 0 1 0 511 66A9.500 9.500 0 1 1 511 46Z" fill="#e70013"/><path d="M504 56l11-3.500-7 9v-11l7 9Z" fill="#e70013"/></g>
      ${R.map((r, k) => `<g opacity="${got[k] || ph === "end" ? 1 : .55}">${ph === "ok" && k === a ? `<circle cx="${P[k][0]}" cy="${P[k][1]}" r="46" fill="none" stroke="${r[2]}" stroke-width="6"><animate attributeName="r" values="46;78" dur="1.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.2s" repeatCount="indefinite"/></circle>` : ""}<circle cx="${P[k][0]}" cy="${P[k][1]}" r="44" fill="#fff" stroke="${r[2]}" stroke-width="7"/>${T(P[k][0], P[k][1] + 16, 44, r[0], ph === "end" ? "sway" : "")}<text x="${P[k][0]}" y="${P[k][1] + 70}" font-size="18" font-weight="800" text-anchor="middle" fill="#2b2350">${r[1]}</text></g>`).join("")}
      ${ph === "end" ? T(330, 150, 48, "🎉", "pop") + T(590, 150, 48, "🎉", "pop", .3) : `<g class="pop"><circle cx="300" cy="96" r="50" fill="#fff" stroke="#2b2350" stroke-width="5"/>${T(300, 116, 54, E[i].i)}</g>${ph === "ok" ? `<circle r="10" fill="#ffd23f"><animateMotion path="M300 96Q450 10 ${P[a]}" dur="1s" repeatCount="indefinite"/></circle>` : ""}`}`;
    },
    end: "أعرف الآن المهامّ الأربع لرئيس الجمهوريّة: يضمن الاستقلال، ويقود القوّات المسلّحة، ويضبط السياسة العامّة، ويمارس السلطة الترتيبيّة العامّة."
  });

  // رحلة القانون: أختار المحطّة الموالية، من اليمين إلى اليسار
  const S = [["💡", "مشروع القانون", "فكرة: حماية أشجار المدارس. يُكتب مشروع قانون."], ["🗣️", "البرلمان", "يناقش النوّاب المشروع ويصوّتون."], ["🖋️", "رئيس الجمهوريّة", "يختم القانون ويأذن بنشره."], ["📰", "الرائد الرسمي", "يُنشر النصّ ليعلم به كلّ الناس."], ["📜", "الأمر الترتيبي", "يوضّح كيف تُغرس الأشجار وتُحمى."], ["🌳", "التطبيق", "كلّ مدرسة تطبّق القانون."]];
  const g = document.getElementById("g2"), $ = s => g.querySelector(s), X = i => 825 - i * 150, Y = i => i % 2 ? 190 : 100;
  g.innerHTML = `<div class="stage"><div id="rv"></div><div class="say" id="rs"></div><div class="ctrl" id="ro"></div><p class="feedback" id="rf" aria-live="polite"></p></div>`;
  let k;
  const draw = () => {
    const p = k > 1 ? `M${X(k - 2)} ${Y(k - 2)}L${X(k - 1)} ${Y(k - 1)}` : "";
    $("#rv").innerHTML = `<svg viewBox="0 0 900 290" role="img" aria-label="طريق فيه ستّ محطّات"><rect width="900" height="290" fill="#eaf7e2"/><path d="M${S.map((_, i) => `${X(i)} ${Y(i)}`).join("L")}" fill="none" stroke="#fff" stroke-width="26" stroke-linejoin="round"/><path d="M${S.map((_, i) => `${X(i)} ${Y(i)}`).join("L")}" fill="none" stroke="#b9b3cc" stroke-width="4" stroke-dasharray="14 12"/>
      ${S.map((s, i) => i < k ? `<g class="${i === k - 1 ? "pop" : ""}"><circle cx="${X(i)}" cy="${Y(i)}" r="42" fill="#fff" stroke="#2ec4a6" stroke-width="7"/>${T(X(i), Y(i) + 15, 42, s[0])}<text x="${X(i)}" y="${Y(i) + 68}" font-size="18" font-weight="800" text-anchor="middle" fill="#2b2350">${s[1]}</text></g>` : `<circle cx="${X(i)}" cy="${Y(i)}" r="34" fill="#f1eff8" stroke="#c9c2dd" stroke-width="5" stroke-dasharray="8 7"/><text x="${X(i)}" y="${Y(i) + 11}" font-size="32" font-weight="800" text-anchor="middle" fill="#8a86a0">${i + 1}</text>`).join("")}
      ${p ? `<g>${T(0, -44, 38, "📄")}<animateMotion path="${p}" dur=".9s" fill="freeze"/></g>` : ""}${k === S.length ? [70, 260, 450, 640].map((x, j) => T(x, 278, 40, "🌳", "pop", j * .2)).join("") : ""}</svg>`;
  };
  const load = () => {
    draw(); $("#rs").textContent = k ? S[k - 1][2] : "أساعد القانون على الوصول إلى المدارس. بأيّ محطّة أبدأ؟";
    if (k === S.length) { $("#rf").innerHTML = `<span class="ok">🏆 وصل القانون إلى كلّ المدارس!</span>`; $("#ro").innerHTML = `<button class="btn mint">أعيد الرحلة</button>`; $("#ro button").onclick = start; return; }
    const o = S.map((_, i) => i).filter(i => i >= k).sort(() => Math.random() - .5);
    $("#ro").innerHTML = o.map(i => `<button class="btn alt small" data-i="${i}">${S[i][0]} ${S[i][1]}</button>`).join("");
    g.querySelectorAll("#ro button").forEach(b => b.onclick = () => { if (+b.dataset.i !== k) { b.disabled = true; $("#rf").innerHTML = `<span class="ko">❌ ليس الآن. ماذا يجب أن يحدث قبل ذلك؟</span>`; return; } k++; $("#rf").innerHTML = k < S.length ? `<span class="ok">✅ أحسنت! وما المحطّة الموالية؟</span>` : ""; load(); });
  };
  const start = () => { k = 0; $("#rf").innerHTML = ""; load(); };
  start();
}
