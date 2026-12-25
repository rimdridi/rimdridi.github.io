/* Anglais 9e : corrigé du cahier d'activités (Activity Book), une page par module. À charger après neuf.js.
   act-m4.js appelle N9.activites({mod: 4, avant: md, lecons: [[ancre, titre, "pages 101 to 103", rep], …]}) ; ancres : l1 à l5, puis review.
   rep comme dans une leçon : ["=", rubrique] ou [numéro, page, titre, indice, réponse]. Texte : voir l'en-tête de neuf.js.
   Le livre est protégé : numéro et page seulement, jamais ses textes ni ses consignes. Pages créées par tools/anglais9.js. */
N9.activites = o => {
  const {prof, md, li, tar, haut, bas, heros, voix, dire, $, $$} = N9.o, D = document, m = PLAN9[o.mod - 1], T = N9.actes, i = T.indexOf(o.mod);
  const lien = (n, f) => n ? `<a href="act-m${n}.html">${f(PLAN9[n - 1][1])}</a>` : "<span></span>";
  const act = r => r[0] === "=" ? `<h3 class="gp">${r[1]}</h3>` : `<details class="ex"><summary><b>${r[0]}</b> <em>p. ${r[1]}</em> <span>${li(r[2])}</span></summary><div class="sol"><div class="barre"><button type="button" class="act" data-v="i">💡 Hint ${tar("تلميح")}</button><button type="button" class="act" data-v="r">✔ Answer ${tar("الإصلاح")}</button></div><div class="indice" hidden>${md(r[3])}</div><div class="rep" hidden>${md(r[4])}</div></div></details>`;
  D.title = `Activity Book, ${m[0]}: ${m[1]} – ${prof}`;
  D.body.innerHTML = haut("../", `<a href="index.html">All lessons</a><a href="index.html#activity">Activity Book</a>`) + heros(`English · Activity Book · ${m[0]}`, m[1], tar(`إصلاح كتاب الأنشطة: ${m[2]}`)) +
    `<main class="w"><section>${md(o.avant)}<ol class="pas">${o.lecons.map(l => `<li><a href="#${l[0]}">${l[0][0] === "l" ? l[0].slice(1) + ". " : ""}${l[1]}</a></li>`).join("")}</ol><div class="barre"><button type="button" class="act" id="sansar"></button></div></section>
    ${o.lecons.map(l => `<section id="${l[0]}"><h2><i>${l[0][0] === "l" ? "Lesson " + l[0].slice(1) : "Review"}</i> ${l[1]}</h2><p><em>Activity Book, ${l[2]}</em></p>${l[3].map(act).join("")}</section>`).join("")}
    <nav class="pn">${lien(T[i - 1], t => "← " + t)}${lien(T[i + 1], t => t + " →")}</nav></main>` + bas;
  const S = $("sansar"), maj = v => { D.body.classList.toggle("sansar", v); S.setAttribute("aria-pressed", v); S.innerHTML = v ? `Show the Arabic help ${tar("أظهر الشرح العربي")}` : `Hide the Arabic help ${tar("أخفي الشرح العربي")}`; };
  maj(false); S.onclick = () => maj(!D.body.classList.contains("sansar"));
  D.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("son")) return dire(b);
    if (b.dataset.v) { b.closest(".sol").querySelector(b.dataset.v === "i" ? ".indice" : ".rep").hidden = false; b.hidden = true; } });
  $$(".rep").forEach(voix); $$(".rep .son").forEach(b => b.dataset.dit.trim().endsWith(":") && b.remove()); // un titre ne se lit pas
  if (location.hash.length > 1) $(location.hash.slice(1))?.scrollIntoView();
};
