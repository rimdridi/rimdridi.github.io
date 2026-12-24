/* writing/adawat.js : أدوات دروس قواعد اللغة والإنتاج الكتابي (يحمّلها المولّد بعد reading/adawat.js وقبل content.js).
   كتاب التمارين محميّ بحقوق التأليف : نذكر عنوان الدرس وصفحته فقط. كلّ النصوص والأمثلة والتمارين من تأليفنا.
   LQ.lesson({...}) يسجّل الدرس. في nass.parts نضع الكلمات المطلوبة بين [[ ]] : تُلوَّن في الدرس وتُصطاد في المحاكي وتُحذف علامتها من الورقة.
   hunt : ما نصطاده («الأفعال الناقصة»)،  forge : {t: عنوان, q: سؤال فيه {a} و{b}, rows: [[المدخل, المطلوب, الصحيح, خطأ 1, خطأ 2, السبب] × 6]}
   LQ.text() النصّ الملوّن · LQ.hunt() صيّاد الكلمات · LQ.forge() مصنع الكلمات · LQ.table(رؤوس, أسطر) جدول. في الجداول والقواعد <i>…</i> تلوّن الجزء المهمّ. */
window.LQ = (() => {
  const INK = "#2b2350", COL = ["#dcebff", "#ffe9d6", "#d9f5e6"], MARK = /\[\[(.+?)\]\]/g;
  const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  document.head.insertAdjacentHTML("beforeend", `<style>
    .nass mark{background:#ffd95e;border-radius:8px;padding:0 4px;color:inherit}.lq{font-size:20px;line-height:1.95}.lqw{overflow-x:auto}
    .lq i,.box p i,.box li i{font-style:normal;font-weight:800;color:#c02663}
    .lq-t span{cursor:pointer;border-radius:8px;padding:1px 3px;border:2px solid transparent}.lq-t span:hover{background:#fff6d6}.lq-t span.ok{background:#b9efcf;border-color:#1f8f79}.lq-t span.no{background:#ffd3cc;border-color:#d6322d}
    .lq-f{display:grid;grid-template-columns:1fr 240px 1fr;gap:10px;align-items:center}.lq-c{background:#fff;border:4px solid ${INK};border-radius:18px;padding:12px;min-height:84px;display:grid;place-items:center;text-align:center;font-size:23px;font-weight:800;line-height:1.7;box-shadow:0 6px 0 #d8d2ea}.lq-c small{display:block;font-size:15px;font-weight:700;color:#5d557e}
    .lq-c.out{border-style:dashed;color:#8a83a3}.lq-c.out.done{border-style:solid;border-color:#1f8f79;background:#e3f9ee;color:${INK};animation:lqin .5s}
    .lq-f .gear{transform-box:fill-box;transform-origin:center}.lq-f.run .gear{animation:lqr 1s linear infinite}.lq-f.run .gear.r{animation-direction:reverse}.lq-f .puff{opacity:0}.lq-f.bad .puff{animation:lqp .9s}.lq-f.bad svg{animation:lqs .5s}
    @keyframes lqr{to{transform:rotate(360deg)}}@keyframes lqp{0%{opacity:.9;transform:none}100%{opacity:0;transform:translateY(-30px)}}@keyframes lqs{25%,75%{transform:translateX(5px)}50%{transform:translateX(-5px)}}@keyframes lqin{0%{transform:translateX(70px) scale(.6);opacity:0}}
    #sim .lq-o .btn{font-size:19px;line-height:1.7}
    @media (max-width:640px){.lq-f{grid-template-columns:1fr}.lq-f svg{max-width:200px;margin:auto}.lq-c{min-height:60px}.lq{font-size:18px}}
    @media (prefers-reduced-motion:reduce){.lq-f *,.lq-f{animation:none!important}}
  </style>`);
  const lesson = L => { L.nass.raw = L.nass.parts; L.nass.parts = L.nass.raw.map(p => [p[0], p[1].replace(MARK, "$1")]); window.LESSON = L; };
  const text = () => `<div class="nass">${window.LESSON.nass.raw.map((p, i) => `<p style="background:${COL[i]}">${p[1].replace(MARK, "<mark>$1</mark>")}</p>`).join("")}</div>`;
  const table = (h, rows) => `<div class="lqw"><table class="tbl lq"><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table></div>`;

  // صيّاد الكلمات : أضغط في النصّ على كلّ ما يطلبه الدرس
  const hunt = () => {
    const L = window.LESSON, box = document.getElementById("sim"), $ = s => box.querySelector(s);
    const word = w => `<span role="button" tabindex="0">${w}</span>`, free = t => t.split(/(\s+)/).map(w => /[ء-ي]/.test(w) ? word(w) : w).join("");
    box.insertAdjacentHTML("beforeend", `<h2>🎯 صيّاد الكلمات</h2><div class="stage"><p class="feedback">أصطاد من «${L.nass.short}»: ${L.hunt}</p><div class="nass lq-t">${L.nass.raw.map((p, i) => `<p style="background:${COL[i]}">${p[1].split(MARK).map((t, k) => k % 2 ? word(t).replace("<span", "<span data-ok") : free(t)).join("")}</p>`).join("")}</div>
      <div class="ctrl"><button type="button" class="btn small blue" id="lqh">💡 مساعدة</button><button type="button" class="btn small alt" id="lqn">🔄 من جديد</button></div><div class="say" id="lqs" aria-live="polite"></div></div>`);
    const all = box.querySelectorAll("[data-ok]"), say = t => $("#lqs").textContent = t; let got = 0, miss = 0;
    const reset = () => { got = miss = 0; box.querySelectorAll(".lq-t span").forEach(s => s.className = ""); say(`في النصّ ${all.length} للصيد. أضغط عليها.`); };
    const hit = s => {
      if (s.className) return; const ok = s.hasAttribute("data-ok"); s.className = ok ? "ok" : "no"; ok ? got++ : miss++;
      if (!ok) setTimeout(() => s.className === "no" && (s.className = ""), 900);
      say(got === all.length ? `🏆 اصطدت الكلّ (${got})! ${miss ? `أخطأت ${miss} مرّة، أعيد لأتقن.` : "دون أيّ خطإ!"}` : ok ? `✅ أحسنت! ${got} من ${all.length}.` : "❌ ليست هذه. أتذكّر القاعدة.");
    };
    const T = $(".lq-t"); T.onclick = e => { const s = e.target.closest("span"); if (s) hit(s); };
    T.onkeydown = e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("span")) { e.preventDefault(); hit(e.target); } };
    $("#lqn").onclick = reset; $("#lqh").onclick = () => { const s = [...all].find(x => !x.className); if (s) { hit(s); say(`💡 هذه واحدة: ${s.textContent}. ${got} من ${all.length}.`); } }; reset();
  };

  // مصنع الكلمات : تدخل الكلمة، أختار القالب الصحيح، فتدور التروس وتخرج الصيغة
  const forge = () => {
    const F = window.LESSON.forge, box = document.getElementById("sim"), $ = s => box.querySelector(s);
    const gear = (x, y, r, c, k = "") => `<g class="gear ${k}">${[...Array(8)].map((_, i) => `<rect x="${x - 6}" y="${y - r - 8}" width="12" height="16" rx="3" fill="${c}" transform="rotate(${i * 45} ${x} ${y})"/>`).join("")}<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r / 2.5}" fill="#fff"/></g>`;
    box.insertAdjacentHTML("beforeend", `<h2>🏭 ${F.t}</h2><div class="stage"><div class="lq-f" id="lqf"><div class="lq-c" id="lqi"></div>
      <svg viewBox="0 0 240 170" role="img" aria-label="آلة تصنع الكلمات"><g class="puff" fill="#b9b3cc"><circle cx="58" cy="22" r="12"/><circle cx="74" cy="12" r="9"/></g><rect x="50" y="26" width="18" height="30" fill="#8a83a3"/><rect x="24" y="52" width="192" height="88" rx="16" fill="#7c5cff" stroke="${INK}" stroke-width="5"/><rect x="0" y="138" width="240" height="14" rx="7" fill="#52607a"/>${[20, 70, 120, 170, 220].map(x => `<circle cx="${x}" cy="158" r="9" fill="${INK}"/>`).join("")}${gear(84, 96, 24, "#ffc93c")}${gear(140, 92, 18, "#ff8cc0", "r")}${gear(182, 106, 13, "#2ec4a6")}</svg>
      <div class="lq-c out" id="lqo" aria-live="polite"></div></div><p class="feedback" id="lqq"></p><div class="ctrl lq-o" id="lqb"></div><div class="say" id="lqm" aria-live="polite"></div></div>`);
    let q, ok, first, tm; const M = $("#lqf"), move = (c, ms) => { clearTimeout(tm); M.classList.remove("run", "bad"); void M.offsetWidth; M.classList.add(c); tm = setTimeout(() => M.classList.remove(c), ms); };
    const ask = () => { const r = q[0]; first = true; $("#lqi").innerHTML = `<div>${r[0]}<small>${r[1]}</small></div>`; $("#lqo").className = "lq-c out"; $("#lqo").textContent = "؟";
      $("#lqq").textContent = F.q.replace("{a}", r[0]).replace("{b}", r[1]); $("#lqb").innerHTML = mix([2, 3, 4]).map(k => `<button type="button" class="btn small alt" data-k="${k}">${r[k]}</button>`).join(""); };
    const start = () => { q = mix(F.rows); ok = 0; ask(); $("#lqm").textContent = "أختار القالب الصحيح لتشتغل الآلة."; };
    $("#lqb").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.go) return q.length ? ask() : start();
      if (+b.dataset.k > 2) { first = false; b.disabled = true; move("bad", 900); $("#lqm").textContent = "❌ توقّفت الآلة! أفكّر في القاعدة وأحاول مرّة أخرى."; return; }
      const r = q.shift(); if (first) ok++; move("run", 1600); $("#lqo").className = "lq-c out done"; $("#lqo").textContent = r[2];
      $("#lqm").textContent = `✅ ${r[5]}` + (q.length ? "" : ` 🏆 ${ok} من ${F.rows.length} من المحاولة الأولى.`); $("#lqb").innerHTML = `<button type="button" class="btn small blue" data-go="1">${q.length ? "التالي" : "🔄 من جديد"}</button>`; };
    start();
  };
  return {lesson, text, table, hunt, forge};
})();
