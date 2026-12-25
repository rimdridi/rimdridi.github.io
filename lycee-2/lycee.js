/* 2e année secondaire : moteur commun des pages (leçon expliquée + exercices corrigés), toutes matières.
   Une matière = un dossier avec plan.js ; un chapitre = <matière>/<id>.js. Mode d'emploi : LISEZMOI.md */
(() => {
  const R = String.raw, prof = "Rim Dridi";
  if (window.document) document.head.append(Object.assign(document.createElement("script"), {src: new URL("../ism.js", document.currentScript.src).href})); // nom en filigrane des feuilles imprimées
  /* Matières : chaque dossier <matière>/ a son plan.js qui appelle LY.matiere({...}) */
  const matieres = {}, matiere = m => { m.tous = m.tomes.flatMap(t => t.ch.map((c, i) => ({id: c[0], titre: c[1], sous: c[2], tome: t.court, n: (t.de || 1) + i}))); matieres[m.id] = m; };

  /* ---------- texte : paragraphes, listes « - », **gras**, $formule$, $$formule centrée$$,
     blocs « > » (à retenir), « ! » (attention), « ? » (méthode), tableaux « | a | b | » ---------- */
  const K = (t, d) => katex.renderToString(t.replace(/(\d),(\d)/g, "$1{,}$2").replace(/(^|\\,|=|\(|\s)\](?=-)/g, "$1\\mathopen{]}"), {displayMode: d, throwOnError: true, strict: "ignore",
    macros: {"\\R": "\\mathbb{R}", "\\N": "\\mathbb{N}", "\\Z": "\\mathbb{Z}", "\\Q": "\\mathbb{Q}", "\\D": "\\mathbb{D}", "\\v": "\\overrightarrow{#1}", "\\ssi": "\\iff", "\\bar": "\\overline{#1}"}});
  const enLigne = s => s.replace(/(\()?\$([^$]+)\$([.,;:)]?)/g, (_, a, t, p) => K((a ? "\\text{(}" : "") + t + (p ? `\\text{${p}}` : ""))).replace(/\*\*([\s\S]+?)\*\*/g, "<b>$1</b>");
  function md(src) {
    const gard = [], met = h => `\u0001${gard.push(h) - 1}\u0001`;
    src = src.replace(/<figure[\s\S]*?<\/figure>/g, met).replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => met(`<div class="dm">${t.replace(/(\\qquad\\text\{[^}]*\})\\qquad/g, "$1\\quad ").split("\\qquad").map(x => `<div>${K(x, true)}</div>`).join("")}</div>`));
    const out = [], boite = {">": ["ret", "À retenir"], "!": ["att", "Attention"], "?": ["meth", "Méthode"]};
    for (const b of src.trim().split(/\n\s*\n/)) {
      const L = b.trim().split("\n").map(x => x.trim());
      const bloc = L => {
        const o = []; let ul = [], tb = [], p = [];
        const vide = () => { if (p.length) o.push(`<p>${enLigne(p.join(" "))}</p>`); if (ul.length) o.push(`<ul>${ul.map(x => `<li>${enLigne(x)}</li>`).join("")}</ul>`);
          if (tb.length) o.push(`<div class="tw"><table>${tb.map((r, i) => `<tr>${r.map((c, j) => (i && j) || (i && r.length > 2 && tb[0][0]) ? `<td>${enLigne(c)}</td>` : `<th>${enLigne(c)}</th>`).join("")}</tr>`).join("")}</table></div>`); p = []; ul = []; tb = []; };
        for (const x of L) {
          if (/^- /.test(x)) { if (p.length || tb.length) vide(); ul.push(x.slice(2)); }
          else if (/^\|.*\|$/.test(x)) { if (p.length || ul.length) vide(); tb.push(x.slice(1, -1).split(/ \|(?= )/).map(s => s.trim())); }
          else if (/^\u0001\d+\u0001$/.test(x)) { vide(); o.push(x); }
          else if (ul.length) ul[ul.length - 1] += " " + x;
          else { if (tb.length) vide(); p.push(x); }
        }
        vide(); return o.join("");
      };
      const m = boite[L[0][0]];
      if (m && L[0][1] === " ") out.push(`<div class="bx ${m[0]}"><b class="et">${m[1]}</b>${bloc(L.map(x => x.replace(/^[>!?] ?/, "")))}</div>`);
      else out.push(bloc(L));
    }
    return out.join("").replace(/\u0001(\d+)\u0001/g, (_, i) => gard[i]);
  }

  /* ---------- figures : F({x:[min,max], y:[min,max], axes, grille, f, p, s, d, c, poly, t, u, l}) ---------- */
  const coul = {b: "#2f6fd6", r: "#d64545", v: "#1f8f79", o: "#c76a00", m: "#7c5cff", g: "#8b8fa8", n: "#2b2350"};
  let nf = 0;
  function F(o) {
    const id = "f" + ++nf;
    const [x0, x1] = o.x, [y0, y1] = o.y, u = o.u || Math.min(56, 420 / (x1 - x0), 340 / (y1 - y0)), W = (x1 - x0) * u, H = (y1 - y0) * u;
    const X = x => +((x - x0) * u).toFixed(1), Y = y => +((y1 - y) * u).toFixed(1), P = o.p || {}, pt = n => Array.isArray(n) ? n : P[n] || (() => { throw Error("point " + n); })();
    const st = (k = "") => { const [c, ...r] = k.split(""); return `stroke="${coul[c] || coul.n}"${r.includes("-") ? ' stroke-dasharray="6 5"' : ""}`; };
    const s = [];
    if (o.grille) for (let i = Math.ceil(x0); i <= x1; i++) s.push(`<path d="M${X(i)} 0V${H}" class="gr"/>`);
    if (o.grille) for (let i = Math.ceil(y0); i <= y1; i++) s.push(`<path d="M0 ${Y(i)}H${W}" class="gr"/>`);
    const pas = o.pas || 1;
    if (o.axes) {
      s.push(`<path d="M0 ${Y(0)}H${W - 2}" class="ax" marker-end="url(#fl${id})"/><path d="M${X(0)} ${H}V2" class="ax" marker-end="url(#fl${id})"/>`);
      for (let i = Math.ceil(x0 / pas) * pas; i < x1; i += pas) if (i) s.push(`<path d="M${X(i)} ${Y(0) - 3}v6" class="ax"/><text x="${X(i)}" y="${Y(0) + 16}" class="gd">${i}</text>`);
      for (let i = Math.ceil(y0 / pas) * pas; i < y1; i += pas) if (i) s.push(`<path d="M${X(0) - 3} ${Y(i)}h6" class="ax"/><text x="${X(0) - 11}" y="${Y(i) + 4}" class="gd">${i}</text>`);
      s.push(`<text x="${X(0) - 9}" y="${Y(0) + 15}" class="gd">0</text>`);
    }
    for (const [a, k] of o.poly || []) s.push(`<polygon points="${[...a].map(n => pt(n)).map(q => X(q[0]) + "," + Y(q[1])).join(" ")}" ${st(k)} fill="${coul[(k || "b")[0]]}" fill-opacity=".1" class="tr"/>`);
    for (const [c, r, k] of o.c || []) s.push(`<circle cx="${X(pt(c)[0])}" cy="${Y(pt(c)[1])}" r="${r * u}" ${st(k || "b")} class="tr" fill="none"/>`);
    for (const [e, k, a, b] of o.f || []) {
      const g = typeof e === "function" ? e : Function("x", "return " + e); let d = "", on = 0;
      for (let i = 0; i <= 400; i++) { const x = (a ?? x0) + i * ((b ?? x1) - (a ?? x0)) / 400, y = g(x); if (isFinite(y) && y > y0 - 3 && y < y1 + 3) { d += (on ? "L" : "M") + X(x) + " " + Y(y); on = 1; } else on = 0; }
      s.push(`<path d="${d}" ${st(k || "b")} class="tr" fill="none"/>`);
    }
    for (const [a, b, k] of o.d || []) { const A = pt(a), B = pt(b), v = [B[0] - A[0], B[1] - A[1]], L = 60; s.push(`<path d="M${X(A[0] - L * v[0])} ${Y(A[1] - L * v[1])}L${X(A[0] + L * v[0])} ${Y(A[1] + L * v[1])}" ${st(k)} class="tr"/>`); }
    for (const [a, b, k, cl] of o.s || []) s.push(`<path d="M${X(pt(a)[0])} ${Y(pt(a)[1])}L${X(pt(b)[0])} ${Y(pt(b)[1])}" ${st(k)} class="${cl || "tr"}"/>`);
    for (const [a, b, k] of o.v || []) s.push(`<path d="M${X(pt(a)[0])} ${Y(pt(a)[1])}L${X(pt(b)[0])} ${Y(pt(b)[1])}" ${st(k || "r")} class="tr" marker-end="url(#fv${id})" color="${coul[(k || "r")[0]]}"/>`);
    for (const n in P) { if (P[n][2] === "x") continue; const q = P[n], dx = {g: -13, d: 13}[q[2]] || 0, dy = {h: -9, b: 19}[q[2]] || (dx ? 5 : -9); s.push(`<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="3.2" fill="#2b2350"/><text x="${X(q[0]) + dx}" y="${Y(q[1]) + dy}" class="nm">${n}</text>`); }
    for (const [x, y, t, k, cl] of o.t || []) s.push(`<text x="${X(x)}" y="${Y(y)}" class="${cl || "nm"}" fill="${coul[k] || coul.n}">${t}</text>`);
    return `<figure><svg viewBox="-24 -14 ${W + 48} ${H + 32}" style="max-width:${W + 48}px" role="img" aria-label="${(o.l || "Figure").replace(/"/g, "")}"><defs><marker id="fl${id}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#5d557e"/></marker><marker id="fv${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8z" fill="context-stroke"/></marker><clipPath id="cp${id}"><rect x="-22" y="-12" width="${W + 44}" height="${H + 28}"/></clipPath></defs><g clip-path="url(#cp${id})">${s.join("")}</g></svg>${o.l ? `<figcaption>${enLigne(o.l)}</figcaption>` : ""}</figure>`;
  }

  /* solides en perspective, à compléter : F({x, y, ...tetra("ABCD", points, segments, légende)}) (1re lettre = sommet du haut) ; cube("ABCDEFGH") = {p, s}, points (E au-dessus de A) et arêtes */
  const tetra = ([h, g, b, d], pts = {}, segs = [], l) => ({u: 50, l, p: {[h]: [2.2, 4.6, "h"], [g]: [0, 1.3, "g"], [b]: [1.8, 0, "b"], [d]: [5, 1, "d"], ...pts},
    s: [[h, g, "b"], [h, b, "b"], [h, d, "b"], [g, b, "b"], [b, d, "b"], [g, d, "b-"], ...segs]});
  const cube = (n = ["A", "B", "C", "D", "A′", "B′", "C′", "D′"]) => ({
    p: Object.fromEntries([[0, 0, "g"], [2.6, -0.5, "b"], [4, 0.5, "d"], [1.4, 1, "h"], [0, 2.8, "g"], [2.6, 2.3, "b"], [4, 3.3, "d"], [1.4, 3.8, "h"]].map((q, i) => [n[i], q])),
    s: ["01", "12", "23-", "30-", "45", "56", "67", "74", "04", "15", "26", "37-"].map(a => [n[a[0]], n[a[1]], a[2] ? "b-" : "b"])});

  const haut = (r, fil) => `<header class="top"><div class="w"><a class="marque" href="${r}index.html"><span>2</span><b>2<sup>e</sup> année secondaire</b></a><nav>${fil || ""}<a href="${r}../">Accueil du site</a></nav></div></header>`;
  const bas = m => `<footer><b>${prof}</b><br>${m ? m.nom + ", " : ""}2<sup>e</sup> année de l'enseignement secondaire<br><small>Explications et corrigés rédigés pour cette page. Les énoncés sont à lire dans le manuel officiel${m && m.sections ? ` (${m.sections})` : ""}.</small></footer>`;
  const heros = (k, t, s) => `<div class="hero"><div class="w"><p class="kic">${k}</p><h1>${t}</h1><p>${s}</p><p class="prof">Avec <b>${prof}</b></p></div></div>`;
  const teinte = m => document.documentElement.style.setProperty("--bleu", m.c);

  /* page du niveau : une carte par matière */
  function niveau() {
    document.title = `2e année secondaire – ${prof}`;
    document.body.innerHTML = haut("./") + heros("Sciences et Informatique", "2<sup>e</sup> année secondaire", "Pour chaque chapitre du manuel : la leçon expliquée simplement, puis les exercices corrigés pas à pas.") +
      `<main class="w"><section><h2>Choisis ta matière</h2><div class="grille">${Object.values(matieres).map(m => `<a class="carte" href="${m.id}/index.html" style="--bleu:${m.c}"><i>${m.icone}</i><span><b>${m.nom}</b><small>${m.sous}</small></span></a>`).join("")}</div></section></main>` + bas();
  }

  /* page d'une matière : la liste de ses chapitres (prets = ids déjà rédigés, écrit par tools/lycee2.js) */
  function accueil(id, prets) {
    const m = matieres[id]; teinte(m);
    document.title = `${m.nom}, 2e année secondaire – ${prof}`;
    document.body.innerHTML = haut("../") + heros("2<sup>e</sup> année secondaire", m.nom, m.sous) +
      `<main class="w">${m.tomes.map(t => `<section><h2>${t.titre}</h2><div class="grille">${t.ch.map((c, i) => prets.includes(c[0]) ? `<a class="carte" href="${c[0]}.html"><i>${(t.de || 1) + i}</i><span><b>${c[1]}</b><small>${c[2]}</small></span></a>` : `<div class="carte non"><i>${(t.de || 1) + i}</i><span><b>${c[1]}</b><small>Bientôt</small></span></div>`).join("")}</div></section>`).join("")}</main>` + bas(m);
  }

  const decoupe = src => src.trim().split(/^# /m).filter(x => x.trim()).map(x => { const i = x.indexOf("\n"); return [x.slice(0, i).trim(), x.slice(i + 1)]; });
  function page(o) {
    const [mid, prets] = LY.ici, m = matieres[mid], tous = m.tous.filter(c => prets.includes(c.id)), i = tous.findIndex(c => c.id === o.id), c = tous[i], cours = decoupe(o.cours), lien = (d, t) => d ? `<a href="${d.id}.html">${t(d)}</a>` : "<span></span>";
    let groupe = "", n = 0;
    const ex = decoupe(o.ex).map(([t, s]) => {
      if (t[0] === "=") { groupe = t.slice(1).trim(); return `<h3 class="gp">${groupe}</h3>${s.trim() ? md(s) : ""}`; }
      const [num, p, titre] = t.split(" | "); n++;
      return `<details class="ex" id="ex-${num.replace(/\W+/g, "-").toLowerCase()}-p${p}"><summary><b>${/^\d/.test(num) ? "Exercice " + num : num}</b> <em>p. ${p}</em> <span>${enLigne(titre)}</span></summary><div class="sol">${md(s)}</div></details>`;
    });
    teinte(m); document.title = `${c.titre} – cours et exercices corrigés – ${prof}`;
    document.body.innerHTML = haut("../", `<a href="index.html">${m.nom}</a><a href="#cours">Leçon</a><a href="#exercices">Exercices</a>`) + heros(`${m.nom} · ${c.tome ? c.tome + ", " : ""}chapitre ${c.n}`, c.titre, c.sous) + `
      <main class="w ism-s" style="position:relative"><section id="cours"><h2>La leçon expliquée</h2><ol class="som">${cours.map(([t], k) => `<li><a href="#c${k + 1}">${enLigne(t)}</a></li>`).join("")}</ol>${cours.map(([t, s], k) => `<article id="c${k + 1}"><h3><i>${k + 1}</i> ${enLigne(t)}</h3>${md(s)}</article>`).join("")}</section>
      <section id="exercices"><h2>Les exercices corrigés</h2><p class="intro">${n} corrigé${n > 1 ? "s" : ""}. Lis l'énoncé dans ton manuel, à la page indiquée. Cherche d'abord seul, puis ouvre le corrigé pour comparer. <button type="button" id="tout">Tout ouvrir</button></p>${ex.join("")}</section>
      <nav class="pn">${lien(tous[i - 1], d => "← " + d.titre)}${lien(tous[i + 1], d => d.titre + " →")}</nav></main>` + bas(m);
    const T = document.getElementById("tout"), D = [...document.querySelectorAll(".ex")], maj = v => { D.forEach(d => d.open = v); T.textContent = v ? "Tout fermer" : "Tout ouvrir"; };
    T.addEventListener("click", () => maj(T.textContent === "Tout ouvrir")); addEventListener("beforeprint", () => maj(true));
    const va = () => { const e = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (e) { if (e.matches("details")) e.open = true; e.scrollIntoView(); } }; va(); addEventListener("hashchange", va);
  }
  window.LY = {page, accueil, niveau, matiere, matieres, F, tetra, cube, R, md};
})();
