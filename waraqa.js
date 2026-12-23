/* waraqa.js : محرّك الأوراق الملوّنة A4 (feuilles A4 illustrées, une page chacune).
   WARAQA({subject, level, title, name, back, answers, body, memo}) construit la page ; le nom vient de data.js. */
window.WQ = (() => {
  const at = (x, y, k, g) => `<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`;
  const svg = (w, h, label, g) => `<svg viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} style="width:100%;height:auto;display:block;direction:ltr">${g}</svg>`;
  const O = {
    leaf: `<path d="M0 50Q-4 0 13-44" stroke="#4c9a3a" stroke-width="4" fill="none"/>${[[-2, 22, -60], [2, 12, 50], [0, -6, -50], [6, -16, 60], [12, -36, 10]].map(l => `<path transform="translate(${l[0]} ${l[1]}) rotate(${l[2]})" d="M0 0C-16-10-12-30 0-38C12-30 16-10 0 0Z" fill="#7bc856" stroke="#4c9a3a" stroke-width="2"/>`).join("")}`,
    flower: `${[0, 72, 144, 216, 288].map(r => `<ellipse transform="rotate(${r})" cy="-10" rx="7" ry="10" fill="#ff8cc0"/>`).join("")}<circle r="6" fill="#ffd23f"/>`
  };
  // المعلّمة : شعر طويل بنّيّ وسترة ورديّة وكتب، مثل أوراق ريم
  const F = {
    teacher: () => svg(150, 160, "المعلّمة ريم الدريدي", `<path d="M34 66C30 14 116 10 116 64C122 92 132 104 122 130C108 138 100 124 98 108H50C46 128 34 136 24 126C18 104 32 92 34 66Z" fill="#b5532a"/><path d="M26 160Q28 118 74 114Q120 118 124 160Z" fill="#f29ac0"/><path d="M62 114L75 134L88 114Z" fill="#fff"/><rect x="66" y="98" width="18" height="22" rx="8" fill="#f2b48c"/><ellipse cx="75" cy="74" rx="32" ry="35" fill="#fbd0ae"/><path d="M42 72C42 34 108 34 108 72C98 60 92 52 84 46C74 60 58 66 42 72Z" fill="#b5532a"/><g fill="#fff"><ellipse cx="62" cy="78" rx="7" ry="9"/><ellipse cx="89" cy="78" rx="7" ry="9"/></g><g fill="#4a7bd0"><circle cx="63" cy="79" r="5"/><circle cx="88" cy="79" r="5"/></g><g fill="#2b2350"><circle cx="63" cy="79" r="2.6"/><circle cx="88" cy="79" r="2.6"/></g><g fill="#ff8fab" opacity=".6"><circle cx="54" cy="91" r="5"/><circle cx="97" cy="91" r="5"/></g><path d="M66 94Q76 104 86 94Q76 98 66 94Z" fill="#d6455a"/><path d="M96 30L112 20Q116 32 110 38ZM96 30L82 18Q76 30 84 38Z" fill="#ee4f8b"/><circle cx="96" cy="31" r="5" fill="#c7306b"/><g transform="rotate(-8 52 142)"><rect x="34" y="124" width="36" height="32" rx="3" fill="#3a86ff"/><path d="M40 124V156" stroke="#fff" stroke-width="3"/></g>`),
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
window.WARAQA = ({subject, level, title, name, back, answers, body, memo}) => {
  const T = SITE.teacher, {fig} = WQ;
  document.title = `${title} (${level}) – ${T.title} ${T.name}`;
  document.body.innerHTML = `<nav class="bar"><button type="button" onclick="print()">🖨️ أطبع الورقة</button>${answers ? `<button type="button" class="s" id="s" aria-pressed="false">👁️ أظهر الإجابات</button>` : ""}<a href="${back[0]}">↩️ ${back[1]}</a></nav>
    <div class="scroll"><main class="a4"><div class="in"><header class="top">${fig("leaf")}<div class="tt"><span class="pill">${subject} – ${level}</span><h1>${title}</h1>${name ? `<span class="pill nm">الاسم واللقب: ................................ القسم: ............</span>` : ""}</div><div class="who"><b>المعلّمة<br>${T.name}</b>${fig("teacher")}</div></header>
    ${body}${memo ? `<section class="mem">${fig("leaf2")}<h2>أحفظ وأتذكّر</h2>${memo.map(t => `<p>${t}</p>`).join("")}${fig("leaf2")}</section>` : ""}<p class="sig">إعداد ${T.title} ${T.name} · ${T.school}</p></div></main></div>`;
  const s = document.getElementById("s");
  if (s) s.onclick = () => { const on = document.body.classList.toggle("sol"); s.setAttribute("aria-pressed", on); s.textContent = on ? "🙈 أخفي الإجابات" : "👁️ أظهر الإجابات"; };
  // une seule page, bien remplie : on cherche la plus grande taille de texte qui tient dans la hauteur
  const p = document.querySelector(".in"), fit = () => { p.style.height = "auto"; let z = 1.3; const set = () => { p.style.zoom = z; p.style.width = 754 / z + "px"; return p.offsetHeight * z; }; while (set() > 1080 && z > .7) z -= .02; p.style.height = 1084 / z + "px"; };
  fit(); document.fonts?.ready.then(fit); addEventListener("load", fit);
};
