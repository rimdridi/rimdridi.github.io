/* Anglais : une leçon en six étapes. Une leçon = <id>.js qui appelle EL.page({...}) (modèle : l01.js).
   Textes en Markdown de lycee.js (LY.md). [[نص]] = aide arabe cachée derrière un bouton.
   { id, pages, but: [ce que l'élève saura faire],
     mots: [[mot, phonétique, sens arabe, exemple, traduction de l'exemple]],
     texte: { idee, parties: [[titre, explication]], astuce, avant, titre, intro (facultatifs : noms des étapes 1 et 2, phrase d’introduction) },
     regle: LY.R`# titre …`,
     rep: [["=", groupe] | [numéro, page, titre, indice, réponse]],
     ecrire: { sujet, etapes: [], phrases: [[anglais, arabe]], modele },
     resume: [[titre, md]],
     quiz: [[question, [choix], n° du bon choix (0…), explication]] }
   Lecture à voix haute : boutons posés automatiquement par EL.page sur chaque bloc, rien à écrire dans la leçon.
   La colonne « Wrong » d'un tableau d'erreurs n'est jamais lue.
   Ne jamais recopier un texte ou un énoncé du manuel : numéro, page, explication rédigée. */
(() => {
  const prof = "Rim Dridi", $$ = s => [...document.querySelectorAll(s)];
  const noms = {"À retenir": "Remember", "Attention": "Be careful", "Méthode": "How to do it"};
  const ar = h => h.replace(/\[\[([\s\S]+?)\]\]/g, (_, t) => `<span class="aide"><button type="button" class="bar" aria-expanded="false" lang="ar">بالعربيّة</button><span class="ar" lang="ar" dir="rtl" hidden>${t}</span></span>`);
  const md = t => ar(LY.md(t)).replace(/<b class="et">([^<]+)<\/b>/g, (_, n) => `<b class="et">${noms[n] || n}</b>`);
  const li = t => md(t).replace(/^<p>([\s\S]*)<\/p>$/, "$1");
  const son = t => `<button type="button" class="son" data-dit="${t.replace(/"/g, "&quot;")}" aria-label="Listen: ${t.replace(/"/g, "&quot;")}">🔊</button>`;
  const css = `
    .ar{display:block;font-family:Tahoma,"Segoe UI",sans-serif;line-height:1.8;color:#5a3b10;background:#fff7e8;border-radius:10px;padding:6px 12px;margin:6px 0;text-align:right}.ar[hidden]{display:none}
    .aide{display:block}.bar,.son,.act{font-family:inherit;font-weight:700;font-size:16px;line-height:1.3;border:1px solid var(--bleu);background:#fff;color:var(--bleu);border-radius:10px;padding:6px 12px;cursor:pointer;min-height:38px}
    .bar{font-family:Tahoma,sans-serif;font-size:15px}.son{padding:4px 9px;border-color:var(--trait)}.act.plein{background:var(--bleu);color:#fff}
    .som.six{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:4px 26px}
    .barre{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 14px}
    .mots{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,390px),1fr));gap:10px}
    .mot{background:#fff;border:1px solid var(--trait);border-radius:14px;padding:11px 15px}.mot>div{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center}.mot b{font-size:20px}.mot .ph{color:var(--doux);font:16px "Segoe UI",system-ui,sans-serif}.mot .sens{margin-inline-start:auto;font:700 17px Tahoma,sans-serif;color:#8a4b00}.mot p{margin:4px 0 6px}
    .indice{background:#fff5e6;border-radius:10px;padding:8px 14px;margin:0 0 10px}.rep>.act{margin:0 0 10px}
    .phr{list-style:none;padding:0}.phr li{border-bottom:1px solid var(--trait);padding:6px 0}.phr small{display:block;font:15px/1.7 Tahoma,sans-serif;color:#5a3b10;text-align:right}
    .modele{border:1px solid var(--trait);border-radius:12px;padding:12px 16px 2px;margin:0 0 12px;background:#fbfcff}
    .feuille{background:#fff;border:2px solid var(--bleu);border-radius:16px;padding:18px 22px}.feuille header{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:2px solid var(--bleu);padding:0 0 8px;margin:0 0 12px}.feuille h3{margin:0}.feuille h4{margin:10px 0 4px;font-size:18px;color:var(--bleu)}.feuille p,.feuille ul{margin-bottom:6px}
    .q{background:#fff;border:1px solid var(--trait);border-radius:14px;padding:12px 16px;margin:0 0 10px}.q p{margin:0 0 8px;font-weight:700}.q .ch{display:flex;flex-wrap:wrap;gap:8px}.q button{font-family:inherit;font-weight:600;font-size:17px;line-height:1.35;border:1px solid #b9c6dc;background:#fff;color:var(--encre);border-radius:10px;padding:8px 14px;min-height:42px;cursor:pointer;text-align:left}
    .q button:disabled{cursor:default;color:var(--encre);opacity:1}.q .bon{background:#dff5ee;border-color:var(--vert)}.q .faux{background:#fbe3e3;border-color:var(--rouge)}.q .exp{font-weight:400;margin:9px 0 0}
    .score{font-weight:800;font-size:20px}
    .ecoute{display:inline-block;margin:0 0 10px}.lu{background:#ffe9a8!important;border-radius:6px;box-shadow:0 0 0 4px #ffe9a8}tr.lu>*{background:#ffe9a8}
    .ar .son{float:left;margin:0 8px 0 0}.mot p .son,.phr .son,.q .son{margin-right:8px}
    .lecteur{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:9;display:flex;gap:8px;align-items:center;background:#fff;border:2px solid var(--bleu);border-radius:14px;padding:8px 10px;box-shadow:0 6px 20px #0003;white-space:nowrap}.lecteur[hidden]{display:none}
    @media print{.lecteur{display:none!important}.lu{background:none!important;box-shadow:none}.bar,.son,.act,.barre{display:none!important}
      body.une>*:not(main),body.une main>*:not(#s6),body.une #s6>*:not(.feuille):not(h2),body.une #s6 h2{display:none!important}body.une>.ism-p{display:block!important}
      body.une #s6{padding:0}body.une .feuille{border:0;padding:0;font-size:11.5pt;line-height:1.45}@page{size:A4;margin:14mm}}`;

  /* ---------- lecture à voix haute : lit bloc par bloc et surligne ce qui est lu ---------- */
  const S = window.speechSynthesis; let tour = 0, lent = false, enCours = null, garde, lecteur;
  const texte = e => { const c = e.cloneNode(true); c.querySelectorAll("button,.aide,.ph,.sens,[lang=ar]").forEach(x => x.remove());
    if (e.matches("tr")) { const t = [...e.closest("table").rows[0].cells], k = t.findIndex(x => x.textContent.trim() === "Wrong"); if (k >= 0) c.cells[k].remove(); [...c.cells].forEach(x => x.append(/[.!?]\s*$/.test(x.textContent) ? " " : ". ")); }
    return c.textContent.replace(/[\u0600-\u06ff«»]+/g, " ").replace(/\(\s*\)/g, " ").replace(/_{2,}/g, " blank ").replace(/\s*\+\s*/g, " plus ").replace(/\s*=\s*/g, ", ").replace(/\s+\/\s+/g, " or ").replace(/\s+/g, " ").replace(/\s+([.,;:!?])/g, "$1").trim().replace(/^\d+\. /, ""); };
  const visible = e => !e.closest("[hidden]") && e.getClientRects().length;
  const blocs = z => { const q = "h3,h4,p,li,tr,.indice,.mot b,.ch>button"; return (z.matches("p,li,tr") ? [z] : [...z.querySelectorAll(q)]).filter(e => visible(e) && !e.closest(".aide,.som,.score") && !e.querySelector(q)); };
  const arabe = () => S.getVoices().some(v => /^ar/i.test(v.lang));
  function stop() { tour++; S.cancel(); if (lecteur) lecteur.hidden = true; document.querySelectorAll(".lu").forEach(e => e.classList.remove("lu")); if (enCours) { enCours.removeAttribute("aria-pressed"); enCours = null; } }
  function lire(file, b) { /* file : [[élément ou null, texte, langue]] ; chaque phrase est dite à part, car certains navigateurs coupent les longs textes */
    stop(); const moi = tour; enCours = b; b.setAttribute("aria-pressed", "true"); lecteur.hidden = false;
    const L = file.flatMap(([e, t, l]) => (t.match(/[^.!?؟]+[.!?؟]*/g) || []).filter(x => /[\p{L}\d]/u.test(x)).map(x => [e, x.trim(), l || "en"]));
    const suite = i => { if (moi !== tour) return; document.querySelectorAll(".lu").forEach(e => e.classList.remove("lu")); if (i >= L.length) return stop();
      const [e, t, l] = L[i], u = garde = new SpeechSynthesisUtterance(t), V = S.getVoices(), v = l === "ar" ? V.find(x => /^ar/i.test(x.lang)) : V.find(x => /^en[-_]GB/i.test(x.lang)) || V.find(x => /^en/i.test(x.lang));
      u.lang = l === "ar" ? "ar-SA" : "en-GB"; if (v) u.voice = v; u.rate = lent ? .6 : .85;
      if (e) { e.classList.add("lu"); const r = e.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 80) e.scrollIntoView({block: "center", behavior: "smooth"}); }
      u.onend = () => suite(i + 1); u.onerror = () => { if (moi === tour) stop(); }; S.speak(u); };
    suite(0);
  }
  /* zones() : éléments à lire, choisis au moment du clic (une réponse encore cachée n'est pas lue) */
  const bouton = (t, nom, zones, cl = "son") => { const b = Object.assign(document.createElement("button"), {type: "button", className: cl, textContent: t}); if (nom) b.setAttribute("aria-label", nom);
    b.addEventListener("click", () => { if (enCours === b) return stop(); lire(zones().flatMap(blocs).map(e => [e, texte(e)]), b); }); return b; };
  function voix() {
    const vite = () => $$(".vite").forEach(b => { b.textContent = lent ? "Voice: slow" : "Voice: normal"; b.setAttribute("aria-pressed", lent); });
    if (!S) return $$(".son,.vite").forEach(b => b.remove());
    lecteur = document.createElement("div"); lecteur.className = "lecteur"; lecteur.hidden = true; lecteur.innerHTML = `<button type="button" class="act plein">■ Stop</button><button type="button" class="act vite"></button>`; document.body.append(lecteur);
    lecteur.firstChild.addEventListener("click", stop); $$(".vite").forEach(b => b.addEventListener("click", () => { lent = !lent; vite(); })); vite(); addEventListener("pagehide", stop);
    $$(".son[data-dit]").forEach(b => b.addEventListener("click", () => enCours === b ? stop() : lire([[null, b.dataset.dit]], b)));
    const gros = (t, z) => bouton("🔊 " + t, "", z, "act ecoute");
    $$("#s0").forEach(e => e.querySelector("ul").after(gros("Listen", () => [e])));
    $$("#s1 .intro,#s2 .intro").forEach(e => { const s = e.parentElement; e.after(gros(s.id === "s1" ? "Listen to all the words" : "Listen to the whole explanation", s.id === "s1" ? () => $$(".mot") : () => $$("#s2 article,#s2>.bx"))); });
    $$("#s2 article,#s3 article,#s5 article").forEach(a => a.querySelector("h3").after(gros("Listen", () => [a])));
    $$("#s2>.bx").forEach(e => e.querySelector(".et").after(gros("Listen", () => [e])));
    $$(".sol").forEach(e => e.prepend(gros("Listen", () => [e])));
    $$(".feuille").forEach(e => e.before(gros("Listen to the summary", () => [e])));
    $$(".mot>p,.phr li").forEach(e => e.prepend(bouton("🔊", "Listen: " + texte(e), () => [e])));
    /* l'aide arabe n'a un bouton que si l'appareil a une voix arabe */
    const ajoute = () => arabe() && $$(".ar:not(:has(.son))").forEach(e => { const t = e.textContent, b = Object.assign(document.createElement("button"), {type: "button", className: "son", textContent: "🔊"}); b.setAttribute("aria-label", "استمع"); b.addEventListener("click", () => enCours === b ? stop() : lire([[e, t, "ar"]], b)); e.prepend(b); });
    ajoute(); S.addEventListener?.("voiceschanged", ajoute);
  }

  function page(o) {
    const [mid, prets] = LY.ici, m = LY.matieres[mid], tous = m.tous.filter(c => prets.includes(c.id)), i = tous.findIndex(c => c.id === o.id), c = tous[i];
    const nom = c.id[0] === "l" ? `Lesson ${c.n}` : `${c.tome} ${c.n}`, lien = (d, t) => d ? `<a href="${d.id}.html">${t(d)}</a>` : "<span></span>";
    const etapes = [o.texte.avant || "Before you read", o.texte.titre || "Understand the text", "The grammar", "Answers to the exercises", "Write", "Summary and quiz"];
    const sec = (n, h) => `<section id="s${n}"><h2>${n}. ${etapes[n - 1]}</h2>${h}</section>`;
    const regle = o.regle.trim().split(/^# /m).filter(x => x.trim()).map(x => { const k = x.indexOf("\n"); return `<article><h3>${li(x.slice(0, k))}</h3>${md(x.slice(k + 1))}</article>`; }).join("");
    const vus = {}, cle = r => { const k = `ex-${r[0].replace(/\W+/g, "-").toLowerCase()}-p${r[1]}`; vus[k] = (vus[k] || 0) + 1; return k + (vus[k] > 1 ? "-" + vus[k] : ""); };
    const rep = o.rep.map(r => r[0] === "=" ? `<h3 class="gp">${r[1]}</h3>` : `<details class="ex" id="${cle(r)}"><summary><b>${r[0]}</b> <em>p. ${r[1]}</em> <span>${li(r[2])}</span></summary><div class="sol"><div class="indice"><b>Hint.</b> ${li(r[3])}</div><div class="rep"><button type="button" class="act voir">I tried. Show the answer</button><div class="cache" hidden>${md(r[4])}</div></div></div></details>`).join("");
    document.documentElement.lang = "en"; document.documentElement.style.setProperty("--bleu", m.c);
    document.title = `${nom}: ${c.titre} – ${prof}`;
    document.head.append(Object.assign(document.createElement("style"), {textContent: css}));
    document.body.innerHTML = `<header class="top"><div class="w"><a class="marque" href="../index.html"><span>2</span><b>2nd year secondary</b></a><nav><a href="index.html">All lessons</a><a href="#s4">Answers</a><a href="#s6">Summary</a></nav></div></header>
      <div class="hero"><div class="w"><p class="kic">English · ${nom}</p><h1>${c.titre}</h1><p>${c.sous}</p><p class="prof">With <b>${prof}</b></p></div></div>
      <main class="w"><section id="s0"><p>Open your book, <b>Perform to Learn</b>, at ${o.pages}. After this lesson you can:</p><ul>${o.but.map(x => `<li>${li(x)}</li>`).join("")}</ul>
        <ol class="som six">${etapes.map((t, k) => `<li><a href="#s${k + 1}">${t}</a></li>`).join("")}</ol>
        <div class="barre"><button type="button" class="act vite"></button><button type="button" class="act" id="toutar" lang="ar" dir="rtl" aria-pressed="false">إظهار كلّ الشرح العربي</button></div></section>
      ${sec(1, `<p class="intro">Learn these words first. Listen, repeat, then read the example.</p><div class="mots">${o.mots.map(w => `<div class="mot"><div><b>${w[0]}</b><span class="ph">/${w[1]}/</span>${son(w[0])}<span class="sens" lang="ar" dir="rtl">${w[2]}</span></div><p>${w[3]}</p>${ar(`[[${w[4]}]]`)}</div>`).join("")}</div>`)}
      ${sec(2, `<p class="intro">${o.texte.intro || "Read the text in your book first. Then come back: this is an explanation, not the text."}</p><article><h3>The main idea</h3>${md(o.texte.idee)}</article>${o.texte.parties.map(p => `<article><h3>${p[0]}</h3>${md(p[1])}</article>`).join("")}${o.texte.astuce ? md(o.texte.astuce) : ""}`)}
      ${sec(3, regle)}
      ${sec(4, `<p class="intro">Do each exercise on paper first. Open it here, read the hint, try again, then show the answer.</p>${rep}`)}
      ${sec(5, `<article><h3>Your topic</h3>${md(o.ecrire.sujet)}<h3>Steps</h3><ol>${o.ecrire.etapes.map(x => `<li>${li(x)}</li>`).join("")}</ol></article><article><h3>Useful sentences</h3><ul class="phr">${o.ecrire.phrases.map(p => `<li>${p[0]}<small lang="ar" dir="rtl">${p[1]}</small></li>`).join("")}</ul></article><article class="rep"><h3>A short model</h3><p>Write your own paragraph first. Then compare.</p><button type="button" class="act voir">Show the model</button><div class="cache modele" hidden>${md(o.ecrire.modele)}</div></article>`)}
      ${sec(6, `<div class="barre"><button type="button" class="act plein" id="imp">Print the summary</button></div><div class="feuille"><header><h3>${nom}: ${c.titre}</h3><span>${prof}</span></header>${o.resume.map(r => `<h4>${r[0]}</h4>${md(r[1])}`).join("")}</div>
        <h2 id="quiz">Test yourself</h2><p class="intro">${o.quiz.length} quick questions. Choose one answer.</p><div id="qs"></div><p class="score" id="score" role="status"></p>`)}
      <nav class="pn">${lien(tous[i - 1], d => "← " + d.titre)}${lien(tous[i + 1], d => d.titre + " →")}</nav></main>
      <footer><b>${prof}</b><br>English, 2nd year secondary education<br><small>Explanations and answers written for this page. The texts and exercises are in the official textbook, Perform to Learn.</small></footer>`;

    /* aide arabe */
    const mets = (b, v) => { b.nextElementSibling.hidden = !v; b.setAttribute("aria-expanded", v); b.textContent = v ? "إخفاء" : "بالعربيّة"; }, tb = document.getElementById("toutar");
    const tout = v => { $$(".bar").forEach(b => mets(b, v)); tb.setAttribute("aria-pressed", v); tb.textContent = v ? "إخفاء الشرح العربي" : "إظهار كلّ الشرح العربي"; };
    $$(".bar").forEach(b => b.addEventListener("click", () => mets(b, b.nextElementSibling.hidden)));
    tb.addEventListener("click", () => tout(tb.getAttribute("aria-pressed") !== "true"));
    /* réponses cachées */
    $$(".voir").forEach(b => b.addEventListener("click", () => { b.nextElementSibling.hidden = false; b.remove(); }));
    voix();
    /* impression : le résumé seul */
    document.getElementById("imp").addEventListener("click", () => { document.body.classList.add("une"); window.print(); });
    addEventListener("afterprint", () => document.body.classList.remove("une"));
    /* quiz */
    const zone = document.getElementById("qs"), score = document.getElementById("score");
    const jouer = () => {
      let faits = 0, bons = 0; score.textContent = "";
      zone.innerHTML = o.quiz.map((q, k) => `<div class="q"><p>${k + 1}. ${li(q[0])}</p><div class="ch">${q[1].map(x => `<button type="button">${x}</button>`).join("")}</div><p class="exp" role="status" hidden></p></div>`).join("");
      if (window.speechSynthesis) [...zone.children].forEach(d => d.firstElementChild.prepend(bouton("🔊", "Listen to the question", () => [d])));
      [...zone.children].forEach((d, k) => { const q = o.quiz[k], B = [...d.querySelectorAll(".ch button")], e = d.querySelector(".exp");
        B.forEach((b, j) => b.addEventListener("click", () => {
          const ok = j === q[2]; faits++; bons += ok; B.forEach(x => x.disabled = true); B[q[2]].classList.add("bon"); if (!ok) b.classList.add("faux");
          e.innerHTML = `<b>${ok ? "Correct." : "Not this one."}</b> ${li(q[3])}`; e.hidden = false;
          if (faits === o.quiz.length) { score.innerHTML = `Your score: ${bons} / ${faits}. ${bons === faits ? "Excellent!" : bons >= faits * 2 / 3 ? "Well done. Look again at your mistakes." : "Read the summary again, then retry."} <button type="button" class="act">Try again</button>`; score.querySelector("button").addEventListener("click", () => { jouer(); document.getElementById("quiz").scrollIntoView(); }); }
        })); });
    };
    jouer();
    const va = () => { const e = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (e) { if (e.matches("details")) e.open = true; e.scrollIntoView(); } }; va(); addEventListener("hashchange", va);
  }
  window.EL = {page};
})();
