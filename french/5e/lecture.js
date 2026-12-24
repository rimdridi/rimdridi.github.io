/* french/5e/lecture.js : affiche les leçons de livre.js en trois étapes (je lis, je réponds, je comprends) et la page d'accueil du livre.
   body[data-lesson] = une leçon ; body[data-livre] = la liste. Pages créées par node tools/francais5.js.
   Le PDF du livre est ouvert depuis l'appareil de l'élève par reading/kitab.js (réglage « fr5 »). */
(() => {
  const M = FR.typo(LIVRE5), A = M.flatMap((m, i) => m.l.map((l, j) => ({...l, m, mod: i + 1, n: j + 1}))), B = document.body, D = document;
  const id = l => "f5-" + l.id, home = UI.root + "french/5e/", pg = ([a, b]) => b > a ? `pages ${a} ${b - a > 1 ? "à" : "et"} ${b}` : `page ${a}`;
  D.head.insertAdjacentHTML("beforeend", `<style>
    .et{scroll-margin-top:90px}.quest textarea{width:100%;min-height:74px;font:inherit;font-size:18px;border:2px solid #c7daf0;border-radius:14px;padding:10px 14px;margin:8px 0;resize:vertical}
    .quest .num{display:inline-block;background:var(--ink);color:#fff;border-radius:99px;padding:1px 14px;font-weight:800}.quest .rep{background:#e8fff9;border:2px solid var(--mint);border-radius:14px;padding:10px 16px;margin-top:10px}
    .voir{border:0;background:none;color:#2457b3;font:inherit;font-weight:700;text-decoration:underline;cursor:pointer;padding:6px 4px}
    .mots5{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:10px;padding:0!important;list-style:none}.mots5 li{background:#fff;border:2px solid #d9d0f5;border-radius:16px;padding:10px 14px;margin:0}.mots5 b{color:#b32d66}
    .verif .ch5{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}.ch5 button{font:inherit;font-weight:700;border:2px solid #c7daf0;background:#fff;border-radius:14px;padding:8px 16px;cursor:pointer;color:var(--ink)}.ch5 .juste{background:#d9f7ee;border-color:#1f8f79}.ch5 .faux{background:#ffe3e3;border-color:#c94848}
    .liste5{list-style:none;padding:0!important}.liste5 a{display:flex;gap:14px;align-items:center;text-decoration:none;color:var(--ink);padding:10px 6px;border-bottom:2px dashed #e3e9f3}.liste5 li:last-child a{border:0}.liste5 a:hover b{text-decoration:underline}.liste5 .e{font-size:34px}.liste5 small{color:var(--soft)}.liste5 span+span{flex:1;min-width:0}
    @media print{.quest .voir,.quest .btn,.fin5{display:none}}
  </style>`);

  if (B.dataset.livre) {
    const done = UI.seen();
    B.innerHTML = UI.header(`<a href="${UI.root}annee-5/">5e année</a> › <span>Français</span>`) + `
      <div class="l-hero"><span class="kicker">🗼 Français · 5e année de base</span><h1>Le français… un pas de plus</h1><p>Je lis le texte, je réponds aux questions, je comprends la leçon.</p>
        <nav class="tabs" aria-label="Les modules">${M.map((m, i) => `<a href="#module-${i + 1}">${m.e} Module ${i + 1}</a>`).join("")}</nav></div>
      <main class="page">${M.map((m, i) => `<section class="box" id="module-${i + 1}" style="scroll-margin-top:90px"><h3>${m.e} Module ${i + 1} : ${m.t}</h3><ul class="liste5">${A.filter(l => l.mod === i + 1).map(l => `<li><a href="${home + l.id}/"><span class="e" aria-hidden="true">${l.e}</span><span><b>${l.t}</b>${done[id(l)] ? ' <span aria-label="déjà vu">✔</span>' : ""}<br>${l.desc}<br><small>Livre, ${pg(l.p)}</small></span></a></li>`).join("")}</ul><p class="tip">🎤 Les poèmes à réciter sont dans le livre, ${m.poemes}.</p></section>`).join("")}</main>` + UI.footer();
    return;
  }

  const k = A.findIndex(l => id(l) === B.dataset.lesson), L = A[k], N = A[k + 1], voir = n => `<button type="button" class="voir no-print" data-page="${n}">📖 Voir la page ${n}</button>`;
  UI.mark(id(L), "cours");
  B.innerHTML = UI.header(`<a href="${UI.root}annee-5/">5e année</a> › <a href="${home}">Français</a> › <span>${L.t}</span>`) + `
    <div class="l-hero"><span class="kicker">${L.e} Module ${L.mod} · leçon ${L.n}</span><h1>${L.t}</h1><p>Le français… un pas de plus, ${pg(L.p)}${L.auteur ? `. D’après ${L.auteur}` : ""}</p>
      <nav class="tabs" aria-label="Les trois étapes"><a href="#lire">1. Je lis</a><a href="#repondre">2. Je réponds</a><a href="#comprendre">3. Je comprends</a></nav></div>
    <main class="page">
      <section class="et" id="lire"><h2><span class="n" style="background:var(--blue)">1</span> Je lis le texte</h2>
        <div class="qkt" data-livre="fr5" data-from="${L.p[0]}" data-to="${L.p[1]}"></div>
        <p class="tip">Je n’ai pas le fichier ? Je lis dans mon livre, ${pg(L.p)}.</p>
        <div class="box c-blue"><h3>Les mots difficiles</h3><ul class="mots5">${L.mots.map(([a, b]) => `<li><b>${a}</b> ${FR.dire(a)}<br>${b}</li>`).join("")}</ul></div></section>
      <section class="et" id="repondre"><h2><span class="n">2</span> Je réponds aux questions</h2>
        <p>Je lis chaque question dans le livre. Je réponds avec une phrase complète, puis je compare.</p>
        ${L.q.map(([n, p, aide, r], i) => `<div class="box quest"><span class="num">${typeof n === "number" ? "Question " + n : n}</span> ${voir(p)}<p>💡 ${aide}</p><textarea aria-label="Ma réponse, ${typeof n === "number" ? "question " + n : n}" placeholder="J’écris ma réponse ici"></textarea><button type="button" class="btn small mint" aria-expanded="false" aria-controls="r${i}">Je vois la réponse</button><div class="rep" id="r${i}" hidden>${r}</div></div>`).join("")}</section>
      <section class="et" id="comprendre"><h2><span class="n" style="background:var(--violet)">3</span> Je comprends la leçon</h2>
        <div class="box c-orange"><h3>${L.auteur || L.ecrire ? "Ce que raconte le texte" : "Ce que je découvre"} ${FR.dire(L.resume.join(" "))}</h3><ul>${L.resume.map(x => `<li>${x}</li>`).join("")}</ul><p class="tip"><b>L’idée importante :</b> ${L.idee}</p></div>
        <div class="box c-violet"><h3>${L.langue.t}</h3>${voir(L.langue.p)}${L.langue.html}</div>
        ${L.ecrire ? `<div class="box c-mint"><h3>Les mots que je sais écrire</h3><ul class="mots5">${L.ecrire.map(([a, b]) => `<li><b>${a}</b> ${FR.dire(b)}<br>${b}</li>`).join("")}</ul></div>` : ""}
        <div class="box c-coral verif"><h3>Je vérifie que j’ai compris</h3>${L.verif.map(([q, o, w], i) => `<div data-i="${i}"><p><b>${i + 1}. ${q}</b></p><div class="ch5">${o.map((x, j) => [Math.random(), x, j]).sort((a, b) => a[0] - b[0]).map(([, x, j]) => `<button type="button" data-j="${j}">${x}</button>`).join("")}</div><p class="say5" role="status"></p></div>`).join("")}</div></section>
      <div class="actions no-print fin5">${N ? `<a class="btn" href="${home + N.id}/">Leçon suivante : ${N.t}</a>` : ""}<a class="btn alt" href="${home}">Toutes les leçons</a></div>
    </main>` + UI.footer();
  D.head.append(Object.assign(D.createElement("script"), {src: UI.root + "reading/kitab.js"}));

  D.querySelector("main").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.page) return D.querySelector(".qkt").onpage?.(+b.dataset.page);
    if (b.hasAttribute("aria-controls")) { const r = D.getElementById(b.getAttribute("aria-controls")); r.hidden = !r.hidden; b.setAttribute("aria-expanded", !r.hidden); b.textContent = r.hidden ? "Je vois la réponse" : "Je cache la réponse"; return; }
    const v = b.closest(".verif [data-i]"); if (!v || !b.dataset.j) return;
    const ok = b.dataset.j === "0"; b.className = ok ? "juste" : "faux"; b.disabled = !ok;
    if (ok) v.querySelectorAll("button").forEach(x => x.disabled = true);
    v.querySelector(".say5").textContent = ok ? "✅ Bravo ! " + L.verif[+v.dataset.i][2] : "❌ Ce n’est pas ça. Je relis la leçon et j’essaie encore.";
  });
})();
