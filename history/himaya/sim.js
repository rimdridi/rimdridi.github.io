/* 1) خريطة الاحتلال والمقاومة خطوة بخطوة. 2) لعبة: سبب أم حدث أم نتيجة؟ (6 بطاقات) */
{
  const {STEPS, P, land, pin} = HIMAYA, box = document.getElementById("sim"), $ = s => box.querySelector(s);
  box.innerHTML = `<h2>خريطة 1881 – 1883</h2><div class="stage"><svg viewBox="0 0 800 520" role="img" aria-label="خريطة تقريبيّة لتونس تظهر عليها الأحداث"><defs><clipPath id="cp"><rect width="800" height="520" rx="18"/></clipPath></defs><g clip-path="url(#cp)"><rect width="800" height="520" fill="#bfe3fa"/><g stroke="#fff" stroke-width="4" fill="none" opacity=".7">${[[350, 60], [330, 230], [360, 420], [300, 330]].map(w => `<path d="M${w[0]} ${w[1]}q10 -10 20 0t20 0"><animateTransform attributeName="transform" type="translate" values="0 0;12 0;0 0" dur="4s" repeatCount="indefinite"/></path>`).join("")}</g><path d="M0 0H70L95 55L70 85L80 200L25 260L40 340L120 380L160 520H0Z" fill="#e9dcc0"/><text x="32" y="190" font-size="20" font-weight="800" fill="#7a6a55" text-anchor="middle">الجزائر</text>${land}<g id="pins"></g><g id="mv" style="transition:transform 1s cubic-bezier(.5,0,.3,1)"><text font-size="38" text-anchor="middle" y="-18" id="ic"></text></g>
      <g transform="translate(410 40)"><rect width="370" height="440" rx="24" fill="#fff" stroke="#a8734a" stroke-width="4"/><g id="pn"></g></g></g></svg>
      <div class="ctrl"><button class="btn small blue" id="pv">السابق</button><button class="btn small mint" id="pl">▶ أتابع الأحداث</button><button class="btn small blue" id="nx">التالي</button></div><div class="say" id="s" aria-live="polite"></div></div>
    <h2>سبب أم حدث أم نتيجة؟</h2><div class="stage"><svg viewBox="0 0 800 170" id="cd" role="img" aria-label="بطاقة عليها جملة، النصّ مكتوب تحتها"></svg><p class="feedback" id="q"></p><div class="ctrl"><button class="btn small" data-c="0">🔥 سبب</button><button class="btn small blue" data-c="1">📅 حدث</button><button class="btn small alt" data-c="2">➡️ نتيجة</button></div><div class="say" id="z" aria-live="polite"></div></div>`;
  let i = 0, tm = null;
  const show = n => {
    i = n; const s = STEPS[i], [x, y] = P(...s.at), last = i === 5;
    $("#pins").innerHTML = STEPS.slice(0, i + 1).map((_, k) => pin(k, k === i, k === i)).join(""); $("#mv").style.transform = `translate(${x}px,${y}px)`; $("#ic").textContent = s.i;
    $("#pn").innerHTML = `<g class="pop"><text x="185" y="165" font-size="120" text-anchor="middle">${s.i}</text><rect x="35" y="205" width="300" height="56" rx="16" fill="#2b2350"/><text x="185" y="243" font-size="28" font-weight="800" fill="#fff" text-anchor="middle">${s.d}</text><text x="185" y="315" font-size="30" font-weight="800" fill="#c8322d" text-anchor="middle">${s.t}</text><text x="185" y="360" font-size="24" font-weight="700" fill="#5d557e" text-anchor="middle">${s.n}</text></g><g>${STEPS.map((_, k) => `<circle cx="${285 - k * 40}" cy="405" r="11" fill="${k <= i ? "#e34f4f" : "#ead9d9"}"/>`).join("")}</g>`;
    $("#s").textContent = `${i + 1}. ${s.x}`; $("#pv").disabled = i === 0; $("#nx").disabled = last;
  };
  const stop = () => { clearInterval(tm); tm = null; $("#pl").textContent = "▶ أتابع الأحداث"; };
  $("#pv").onclick = () => { stop(); if (i > 0) show(i - 1); }; $("#nx").onclick = () => { stop(); if (i < 5) show(i + 1); };
  $("#pl").onclick = () => { if (tm) return stop(); if (i === 5) show(0); $("#pl").textContent = "⏸ أتوقّف"; tm = setInterval(() => { show(i + 1); if (i === 5) stop(); }, 4500); };
  const T = ["سبب", "حدث", "نتيجة"], Q = [["ديون كثيرة أثقلت الدولة التونسيّة", 0, "💰", "الديون أضعفت الدولة قبل الاحتلال."], ["إمضاء معاهدة باردو", 1, "📜", "حدث وقع يوم 12 ماي 1881."], ["استيلاء المعمّرين على أراضٍ خصبة", 2, "🌾", "وقع ذلك بعد انتصاب الحماية وبفعلها."], ["رغبة فرنسا في توسيع نفوذها انطلاقًا من الجزائر", 0, "🗺️", "هذا دافع سبق الاحتلال."], ["قصف صفاقس واحتلالها", 1, "🛡️", "حدث وقع في جويلية 1881."], ["فقدان البلاد لسيادتها", 2, "🔒", "هذا ما ترتّب عن الحماية."]];
  let k = 0, good = 0, miss = false, wait = false;
  const card = c => { $("#cd").innerHTML = `<rect width="800" height="170" fill="#fff3df"/>${[0, 1, 2].map(j => `<rect x="${620 - j * 260}" y="118" width="140" height="44" rx="12" fill="${["#ff6b6b", "#3a86ff", "#7c5cff"][j]}"/><text x="${690 - j * 260}" y="149" font-size="24" font-weight="800" fill="#fff" text-anchor="middle">${T[j]}</text>`).join("")}<g style="transition:transform .7s;transform:translate(${c < 0 ? 0 : 290 - c * 260}px,${c < 0 ? 0 : 12}px)"><g class="pop"><circle cx="400" cy="58" r="48" fill="#fff" stroke="#2b2350" stroke-width="4"/><text x="400" y="77" font-size="52" text-anchor="middle">${Q[k][2]}</text></g></g>`; $("#q").textContent = `البطاقة ${k + 1} من 6: ${Q[k][0]}`; };
  box.querySelectorAll("[data-c]").forEach(b => b.onclick = () => {
    if (wait) return; const c = +b.dataset.c; if (c !== Q[k][1]) { miss = true; return $("#z").textContent = "❌ أفكّر: هل وقع قبل الاحتلال، أم هو الحدث نفسه، أم جاء بعده؟"; }
    if (!miss) good++; miss = false; card(c); const end = k === 5; $("#z").textContent = `${end ? "🏆" : "✅"} ${T[c]}. ${Q[k][3]}${end ? ` النتيجة: ${good} من 6 من المحاولة الأولى.` : ""}`; wait = true;
    setTimeout(() => { wait = false; k = (k + 1) % 6; if (!k) good = 0; card(-1); }, end ? 4500 : 2600);
  });
  show(0); card(-1); $("#z").textContent = "أقرأ البطاقة ثمّ أختار الصندوق المناسب.";
}
