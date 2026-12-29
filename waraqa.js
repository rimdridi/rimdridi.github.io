/* waraqa.js : محرّك الأوراق الملوّنة A4 (feuilles A4 illustrées, une page chacune).
   WARAQA({subject, level, title, name, back, answers, body, memo}) construit la page ; le nom vient de data.js.
   Plusieurs pages dans un seul document : pages: [{title, name, body, memo}, ...] (title sert alors au document). */
window.WQ = (() => {
  const ROOT = document.currentScript.src.replace(/waraqa\.js.*$/, "");
  document.head.append(Object.assign(document.createElement("script"), {src: ROOT + "ism.js"})); // الاسم في خلفيّة الأوراق
  const at = (x, y, k, g) => `<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`;
  const svg = (w, h, label, g) => `<svg viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} style="width:100%;height:auto;display:block;direction:ltr">${g}</svg>`;
  const O = {
    leaf: `<path d="M0 50Q-4 0 13-44" stroke="#4c9a3a" stroke-width="4" fill="none"/>${[[-2, 22, -60], [2, 12, 50], [0, -6, -50], [6, -16, 60], [12, -36, 10]].map(l => `<path transform="translate(${l[0]} ${l[1]}) rotate(${l[2]})" d="M0 0C-16-10-12-30 0-38C12-30 16-10 0 0Z" fill="#7bc856" stroke="#4c9a3a" stroke-width="2"/>`).join("")}`,
    flower: `${[0, 72, 144, 216, 288].map(r => `<ellipse transform="rotate(${r})" cy="-10" rx="7" ry="10" fill="#ff8cc0"/>`).join("")}<circle r="6" fill="#ffd23f"/>`
  };
  // المعلّمة : portrait.svg، نفس الصورة في كامل الموقع
  const F = {
    teacher: () => `<img src="${ROOT}portrait.svg" width="400" height="400" alt="الأستاذة ريم الدريدي" style="width:100%;height:auto;display:block">`,
    leaf: () => svg(80, 110, "", at(36, 66, .85, O.leaf)), leaf2: () => svg(80, 110, "", at(36, 66, .85, O.leaf) + at(56, 84, .9, O.flower) + at(18, 40, .7, O.flower))
  };
  return {
    fig: (n, s = "") => `<div style="${s}">${F[n]()}</div>`,
    // réponse masquée : ligne pointillée, visible avec « أظهر الإجابات »
    d: (a, c = "") => `<span class="d ${c}"><i>${a}</i></span>`,
    b: (h, c, s = "", k = "") => `<section class="b ${k}" style="${s}"><h2>${h}</h2>${c}</section>`,
    two: (a, b, cols, s = "") => `<div style="display:grid;grid-template-columns:${cols};gap:12px;align-items:center;${s}"><div>${a}</div><div>${b}</div></div>`,
    fr: (n, d) => `<span class="fr"><i>${n}</i><i>${d}</i></span>`
  };
})();
window.WARAQA = ({subject, level, title, name, back, answers, body, memo, pages}) => {
  const T = SITE.teacher, {fig} = WQ;
  const sheet = ({title, name, body, memo}) => `<div class="in"><header class="top">${fig("leaf")}<div class="tt"><span class="pill">${subject} – ${level}</span><h1>${title}</h1>${name ? `<span class="pill nm">الاسم واللقب: ................................ القسم: ............</span>` : ""}</div><div class="who"><b>${T.title}<br>${T.name}</b>${fig("teacher")}</div></header>
    ${body}${memo ? `<section class="mem">${fig("leaf2")}<h2>أحفظ وأتذكّر</h2>${memo.map(t => `<p>${t}</p>`).join("")}${fig("leaf2")}</section>` : ""}<p class="sig">إعداد ${T.title} ${T.name} · ${T.school}</p></div>`;
  document.title = `${title} (${level}) – ${T.title} ${T.name}`;
  document.body.innerHTML = `<nav class="bar"><button type="button" onclick="print()">🖨️ أطبع الورقة</button>${answers ? `<button type="button" class="s" id="s" aria-pressed="false">👁️ أظهر الإجابات</button>` : ""}<a href="${back[0]}">↩️ ${back[1]}</a></nav>
    <div class="scroll">${pages ? `<main>${pages.map(p => `<section class="a4">${sheet({title, ...p})}</section>`).join("")}</main>` : `<main class="a4">${sheet({title, name, body, memo})}</main>`}</div>`;
  // 17 564 406 : فراغ غير فاصل حتّى لا ينقلب ترتيب مجموعات الأرقام
  const w = document.createTreeWalker(document.querySelector("main"), 4);
  while (w.nextNode()) { const n = w.currentNode; if (!n.parentElement.closest("svg,style,script")) n.data = n.data.replace(/(?<!\d)\d{1,3}(?: \d{3})+(?!\d)/g, x => x.replace(/ /g, "\u00a0")); }
  // العمليّات داخل الرسوم تُقرأ من اليمين إلى اليسار (نفس قاعدة site.js)
  document.querySelectorAll(".a4 svg text").forEach(t => { const c = getComputedStyle(t); if (c.direction === "ltr" && /\d[^\d+−×÷=<>]{0,14}[+−×÷=<>]\s*[\d(؟.]/.test(t.textContent)) { const a = {start: "end", end: "start"}[c.textAnchor]; t.style.direction = "rtl"; t.style.unicodeBidi = "embed"; if (a) t.style.textAnchor = a; } });
  const s = document.getElementById("s");
  if (s) s.onclick = () => { const on = document.body.classList.toggle("sol"); s.setAttribute("aria-pressed", on); s.textContent = on ? "🙈 أخفي الإجابات" : "👁️ أظهر الإجابات"; };
  // une seule page, bien remplie : on cherche la plus grande taille de texte qui tient dans la hauteur
  const fit = () => document.querySelectorAll(".in").forEach(p => { p.style.height = "auto"; let z = 1.3; const set = () => { p.style.zoom = z; p.style.width = 754 / z + "px"; return p.offsetHeight * z; }; while (set() > 1080 && z > .7) z -= .02; p.style.height = 1084 / z + "px"; });
  fit(); document.fonts?.ready.then(fit); addEventListener("load", fit);
};
