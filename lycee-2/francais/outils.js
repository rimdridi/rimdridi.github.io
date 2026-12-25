/* Français : outils des séquences.
   FR.mots([[mot à dire, sens, phrase d'exemple], …]) : cartes de vocabulaire avec prononciation.
   FR.page({id, cours, ex, fiche, test}) : comme LY.page, avec en plus, après les corrigés,
   fiche = résumé d'une page à imprimer (même écriture que cours, sans titres « # »),
   test = [[question, [choix], numéro du bon choix, explication], …] (9 questions). */
(() => {
  document.head.insertAdjacentHTML("beforeend", `<style>
    .tw td{text-align:left}
    .top nav{flex-wrap:wrap}
    .mots{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:10px;text-align:left}
    .mot{border:1px solid var(--trait);border-radius:12px;padding:10px 14px;line-height:1.4}
    .mot b{font-size:19px;color:var(--bleu)}.mot small{display:block;color:var(--doux);font-size:16px;margin-top:4px}
    .son{border:0;background:none;cursor:pointer;font-size:18px;min-width:36px;min-height:36px;padding:0;margin-left:4px}
    .lire{font:700 15px/1.2 inherit;font-family:inherit;border:1px solid var(--trait);background:#fff;color:var(--bleu);border-radius:20px;padding:7px 13px;cursor:pointer;white-space:nowrap}
    h3 .lire{margin-left:auto}.sol>.lire,.fiche>.lire,.qz>.lire{margin:0 0 10px}.qz>.lire{display:inline-block;width:auto;border-radius:20px;color:var(--bleu);background:#fff;padding:5px 12px;text-align:center}
    .lu{background:#fff0b8!important;border-radius:6px;box-shadow:0 0 0 4px #fff0b8}
    #vitesse{position:fixed;right:14px;bottom:14px;z-index:9;display:flex;gap:8px;background:#fff;border:1px solid var(--bleu);border-radius:24px;padding:7px 10px;box-shadow:0 4px 16px #0002}#vitesse[hidden]{display:none}#vitesse .bouton{border-radius:18px;padding:6px 12px}
    .texte{text-align:left;font-family:Georgia,serif;font-size:1.05em;line-height:1.75}.texte span{cursor:pointer;border-radius:6px}.texte span:hover{background:#f6eaef}.texte p{margin:0 0 9px}.texte figcaption{font-family:"Baloo 2",system-ui,sans-serif}
    .bouton{font:700 16px/1.3 inherit;font-family:inherit;border:1px solid var(--bleu);background:#fff;color:var(--bleu);border-radius:10px;padding:8px 15px;cursor:pointer}
    .fiche{background:#fff;border:1px solid var(--trait);border-radius:18px;padding:18px 22px;margin:14px 0 20px}
    .fiche h3{color:var(--bleu)}.fiche .bx{margin-bottom:9px}
    .qz{background:#fff;border:1px solid var(--trait);border-radius:14px;padding:13px 16px;margin:0 0 10px;min-width:0}
    .qz p{font-weight:700;margin:0 0 8px}.qz button{display:block;width:100%;text-align:left;font:inherit;line-height:1.4;color:inherit;background:var(--fond);border:1px solid var(--trait);border-radius:10px;padding:8px 13px;margin:0 0 7px;cursor:pointer}
    .qz button:disabled{cursor:default}.qz .juste{background:#e9f7f3;border-color:#1f8f79;font-weight:700}.qz .faux{background:#fdeeee;border-color:#c23b3b}
    .qz .dit{font-weight:400;margin:4px 0 0}
    #score{font-weight:800;font-size:21px}
    @media(max-width:600px){html{scroll-padding-top:110px}.top nav{gap:0 13px}
      .pile,.pile tbody,.pile tr,.pile td{display:block;border:0}.pile tr:first-child{display:none}.pile tr{border:1px solid #c9d4e6;border-radius:10px;padding:7px 11px;margin:0 0 9px}.pile td{padding:2px 0;font-size:16px}.pile td::before{content:attr(data-l);color:var(--doux)}.pile td:first-child{font-weight:700}}
    @media print{.son,.lire,#vitesse,.bouton,#test{display:none!important}
      .seule .top,.seule .hero,.seule #cours,.seule #exercices,.seule .pn,.seule footer,.seule #fiche>h2,.seule #fiche>p{display:none}
      .seule{font-size:12.6pt;line-height:1.5}.seule .fiche{border:0;padding:0 3px;margin:0}.seule section{padding:0}.seule .fiche p,.seule .fiche ul{margin-bottom:9px}.seule .bx{padding:6px 12px 2px}.seule table{font-size:12pt;width:100%}.seule .w{max-width:none;padding:0}}
  </style>`);
  /* Lecture à voix haute : une file de morceaux [texte, élément surligné]. Un seul lecteur à la fois. */
  const synth = window.speechSynthesis; let file = [], tour = 0, bouton = null, lent = false;
  const propre = t => t.replace(/\s+/g, " ").replace(/\bl\. (?=\d)/g, "lignes ").replace(/\bp\. (?=\d)/g, "page ").replace(/(\d) ?-(?=\d)/g, "$1 à ").replace(/ [\/+] /g, ", ").replace(/[«»“”🔊]/g, "").replace(/([.!?…])\s*\.(?!\.)/g, "$1").trim();
  const stop = () => { tour++; file = []; synth && synth.cancel(); document.querySelectorAll(".lu").forEach(e => e.classList.remove("lu")); if (bouton) { bouton.textContent = bouton.dataset.t; bouton = null; } const v = document.getElementById("vitesse"); if (v) v.hidden = true; };
  const suite = n => { if (n !== tour) return; document.querySelectorAll(".lu").forEach(e => e.classList.remove("lu")); const x = file.shift(); if (!x) return stop();
    const [t, e] = x, u = new SpeechSynthesisUtterance(t), v = synth.getVoices().filter(v => /^fr/i.test(v.lang)); u.lang = "fr-FR"; u.rate = lent ? .65 : .92; u.voice = v.find(v => /fr.FR/i.test(v.lang)) || v[0] || null;
    if (e) { e.classList.add("lu"); const r = e.getBoundingClientRect(); if (r.bottom > innerHeight - 70 || r.top < 90) e.scrollIntoView({block: "center", behavior: "smooth"}); }
    let fini = 0; const ok = () => { if (!fini) { fini = 1; suite(n); } }; u.onend = u.onerror = ok; suite.u = u; synth.speak(u); };
  const lire = (L, b) => { const meme = b && b === bouton; stop(); if (meme || !synth) return; file = L.flatMap(([t, e]) => (propre(t).match(/[^.!?…;:]+[.!?…;:]*\s*/g) || []).reduce((o, x) => { if (o.length && (o[o.length - 1] + x).length < 180) o[o.length - 1] += x; else o.push(x); return o; }, []).filter(x => /[\p{L}\d]/u.test(x)).map(x => [x, e]));
    if (b) { bouton = b; b.dataset.t = b.textContent; b.textContent = "⏹ Arrêter"; } document.getElementById("vitesse").hidden = false; suite(tour); };
  const dire = t => lire([[t]]);
  /* morceaux lisibles d'une zone : titres, paragraphes, listes, encadrés, cartes de mots, tableaux ligne par ligne */
  const morceaux = z => [...z.querySelectorAll("h3,p,li,.et,.mot,.texte span,tr,.qz button")].filter(e => !e.closest(".prof,.dit") && !(e.matches("p") && e.closest(".texte,.mot"))).map(e => {
    if (e.matches("tr")) { const C = [...e.cells], h = [...e.closest("table").rows[0].cells].map(x => x.textContent); return e.rowIndex ? [C.map((x, i) => h[i] && (i || /^[\d, à-]+$/.test(x.textContent)) ? h[i] + " : " + x.textContent : x.textContent).join(". "), e] : ["", e]; }
    if (e.matches(".mot")) return [[...e.children].filter(x => !x.matches("button")).map(x => x.textContent).join(". "), e];
    const c = e.cloneNode(true); c.querySelectorAll(".lire,h3 i").forEach(x => x.remove()); return [c.textContent + (e.matches("h3,.et") ? "." : ""), e]; }).filter(x => x[0].trim());
  const btn = t => `<button type="button" class="lire">🔊 ${t}</button>`;
  /* FR.texte(source, [paragraphe, …]) : texte du domaine public seulement (auteur mort depuis plus de 70 ans), lu phrase par phrase */
  const texte = (src, P) => `<figure class="texte">${P.map(p => `<p>${p.match(/[^.!?]+[.!?…]*(?:\s*»)?\s*/g).map(x => `<span>${x}</span>`).join("")}</p>`).join("")}<figcaption>${src}</figcaption></figure>`;
  const mots = L => `<figure class="mots">${L.map(([m, s, e]) => `<div class="mot"><b>${m}</b><button type="button" class="son" data-dit="${(m + ". " + e).replace(/"/g, "")}" aria-label="Écouter : ${m}">🔊</button><div>${s}</div><small>${e}</small></div>`).join("")}</figure>`;

  function page(o) {
    LY.page(o);
    const c = LY.matieres.francais.tous.find(c => c.id === o.id), $ = s => document.querySelector(s);
    $(".top nav a[href='#exercices']").insertAdjacentHTML("afterend", `<a href="#fiche">Fiche</a><a href="#test">Test</a>`);
    $("nav.pn").insertAdjacentHTML("beforebegin", `<section id="fiche"><h2>La fiche à garder</h2><p class="intro">Toute la séquence sur une page. <button type="button" class="bouton" id="imprimer">Imprimer la fiche</button></p>
      <div class="fiche"><h3>${c.titre}</h3><p class="prof">Français, 2<sup>e</sup> année secondaire · ${c.tome}, séquence ${c.n} · Avec <b>Rim Dridi</b></p>${LY.md(o.fiche)}</div></section>
      <section id="test"><h2>Je me teste</h2><p class="intro">${o.test.length} questions. Réponds sans regarder la leçon.</p>
      ${o.test.map(([q, r], i) => `<fieldset class="qz"><p>${i + 1}. ${q}</p>${r.map(x => `<button type="button">${x}</button>`).join("")}<p class="dit" role="status"></p></fieldset>`).join("")}
      <p id="score" role="status"></p><p><button type="button" class="bouton" id="refaire" hidden>Recommencer</button></p></section>`);
    $(".kic").textContent = `Français · ${c.tome}, séquence ${c.n}`;
    document.querySelectorAll(".tw table").forEach(t => { const h = [...t.rows[0].cells].map(x => x.textContent); if (h.length > 2 && h[0]) { t.classList.add("pile"); [...t.rows].slice(1).forEach(r => [...r.cells].forEach((x, i) => x.dataset.l = h[i] + (h[i].endsWith("?") ? " " : " : "))); } }); // téléphone : une carte par ligne
    $("#imprimer").addEventListener("click", () => { document.body.classList.add("seule"); print(); });
    addEventListener("afterprint", () => document.body.classList.remove("seule"));
    const Q = [...document.querySelectorAll(".qz")]; let faits = 0, bons = 0;
    Q.forEach((f, i) => { const [, , ok, pq] = o.test[i], B = [...f.querySelectorAll("button:not(.lire)")];
      B.forEach((b, k) => b.addEventListener("click", () => { B.forEach(x => x.disabled = true); B[ok].classList.add("juste"); if (k !== ok) b.classList.add("faux"); else bons++; faits++;
        f.querySelector(".dit").textContent = (k === ok ? "Bonne réponse. " : "Pas tout à fait. ") + pq;
        if (faits === Q.length) { $("#score").textContent = `Ton résultat : ${bons} sur ${Q.length}. ` + (bons >= 8 ? "Excellent travail !" : bons >= 5 ? "C’est bien. Relis les points manqués." : "Relis la fiche, puis recommence."); $("#refaire").hidden = false; } })); });
    $("#refaire").addEventListener("click", () => { faits = bons = 0; Q.forEach(f => { f.querySelectorAll("button:not(.lire)").forEach(b => { b.disabled = false; b.className = ""; }); f.querySelector(".dit").textContent = ""; }); $("#score").textContent = ""; $("#refaire").hidden = true; $("#test").scrollIntoView(); });
    document.addEventListener("click", e => { const b = e.target.closest(".son"); if (b) dire(b.dataset.dit); });
    const T = document.createTreeWalker(document.querySelector("main"), 4); while (T.nextNode()) T.currentNode.data = T.currentNode.data.replace(/ (?=[?!;:»])/g, "\u00a0").replace(/« /g, "«\u00a0"); // espaces insécables
    document.querySelectorAll("#cours article h3").forEach(h => h.insertAdjacentHTML("beforeend", btn("Écouter")));
    document.querySelectorAll(".sol,.fiche,.qz").forEach(z => z.insertAdjacentHTML("afterbegin", btn(z.matches(".qz") ? "Écouter la question" : z.matches(".sol") ? "Écouter le corrigé" : "Écouter la fiche")));
    document.body.insertAdjacentHTML("beforeend", `<div id="vitesse" hidden><button type="button" class="bouton" id="lent">Lire plus lentement</button><button type="button" class="bouton" id="stop">⏹ Arrêter</button></div>`);
    document.addEventListener("click", e => { const b = e.target.closest(".lire"), s = e.target.closest(".texte span"); if (b) lire(morceaux(b.closest("article,.sol,.fiche,.qz")), b); else if (s) lire([[s.textContent, s]]); });
    $("#stop").addEventListener("click", stop); $("#lent").addEventListener("click", e => { lent = !lent; e.target.textContent = lent ? "Vitesse normale" : "Lire plus lentement"; });
    addEventListener("pagehide", stop); synth && synth.getVoices(); if (!synth) document.querySelectorAll(".lire,.son").forEach(b => b.hidden = true);
    if (/^#(fiche|test)$/.test(location.hash)) $(location.hash).scrollIntoView();
  }
  window.FR = {page, mots, texte, dire};
})();
