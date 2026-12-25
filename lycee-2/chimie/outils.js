/* Outils de chimie, chargés avant chaque chapitre.
   CH`…`      texte d'un chapitre (comme LY.R) avec en plus :
     @Fe^2+ + 2OH- -> Fe(OH)2(sd)@   formules et équations (^ seulement si la charge a un chiffre ; <-> équilibre ; #, = et - : liaisons)
     @63/29Cu@                        noyau (A/Z puis symbole) ; @[H3O+]@ concentration ; @…@ marche aussi dans $…$
     \molL \gL \gmol \Lmol \mol \gr \kg \Li \mL \cm \Cb   unités ; \e{-3} = ·10⁻³ (dans une formule)
   SD(["CH3-CH(CH3)-CH3 | nom", …], légende)   formules semi-développées, ramifications entre parenthèses (1re en bas, 2e en haut)
   LEW([{a: [[symbole, x, y, [angles des doublets non liants], charge]], b: [[i, j, ordre]], t: titre}, …], légende)   schémas de Lewis
   NIV([[titre, [2, 8, 1]], …], légende)   couches K, L, M en traits et points
   TUB([{c: couleur, p: couleur du précipité, t: titre, s: sous-titre}, …], légende)   tubes à essais
   SVG(largeur, hauteur, contenu, légende)   dessin libre */
(() => {
  const unites = {molL: "mol\\cdot L^{-1}", gL: "g\\cdot L^{-1}", gmol: "g\\cdot mol^{-1}", Lmol: "L\\cdot mol^{-1}", mol: "mol", gr: "g", kg: "kg", Li: "L", mL: "mL", cm: "cm^3", Cb: "C"};
  const espece = s => {
    let m = s.match(/^(\d+)\/(\d+)([A-Z][a-z]?)$/); if (m) return `{}^{${m[1]}}_{${m[2]}}\\mathrm{${m[3]}}`;
    m = s.match(/^(\d+|n(?=[A-Z(]))?(.+)$/); let r = m[2];
    r = r.replace(/\((sd|g|liq)\)$/, "\u0002$1").replace(/\^(\d[+-])/g, "\u0003$1\u0004").replace(/([+-])(?=$|\]|\u0002)/g, "\u0003$1\u0004");
    r = r.replace(/([A-Za-z)\]])(\d+|(?<=\))n(?=$))/g, "$1_{$2}").replace(/-(?![^\u0003]*\u0004)/g, "{-}").replace(/=/g, "{=}").replace(/#/g, "{\\equiv}");
    r = r.replace(/\u0003([^\u0004]+)\u0004/g, "^{$1}").replace(/\u0002(\w+)/, "\\,\\scriptstyle{($1)}");
    return (m[1] ? m[1] + "\\," : "") + `\\mathrm{${r}}`;
  };
  const chim = t => t.trim().split(/\s+/).map(x => ({"+": "+", "->": "\\longrightarrow", "<->": "\\rightleftharpoons", "=": "=", "<": "<", ">": ">", ";": "\\;;\\;", "et": "\\text{ et }"})[x] || (/^\d+(,\d+)?$/.test(x) ? x : espece(x))).join(" ");
  const maths = s => s.replace(/@([^@\n]+)@/g, (_, t) => chim(t)).replace(/\\e\{([^}]+)\}/g, "\\mathord{\\,\\cdot\\,}10^{$1}").replace(/\\(molL|gL|gmol|Lmol|mol|gr|kg|Li|mL|cm|Cb)(?![a-zA-Z])/g, (_, u) => `\\ \\mathrm{${unites[u]}}`);
  window.CH = (c, ...v) => {
    const g = [], src = c.raw.map((x, i) => x.replace(/ (?=[;:?!»])/g, "\u00a0").replace(/« /g, "«\u00a0") + (i < v.length ? `\u0005${g.push(v[i]) - 1}\u0005` : "")).join("");
    return src.replace(/\$\$[\s\S]+?\$\$|\$[^$]+\$|@([^@\n]+)@/g, (m, t) => t ? `$${chim(t)}$` : maths(m)).replace(/\u0005(\d+)\u0005/g, (_, i) => g[i]);
  };

  const N = "#2b2350", R = "#d64545", fig = (h, l) => `<figure>${h}${l ? `<figcaption>${l}</figcaption>` : ""}</figure>`;
  const bloc = (w, h, s, t) => `<span style="display:inline-block;margin:4px 14px 8px;max-width:100%;vertical-align:middle"><svg viewBox="0 0 ${w} ${h}" style="width:${w}px;max-width:100%;height:auto" role="img" aria-label="${(t || "Schéma").replace(/<[^>]+>|"/g, "")}">${s}</svg>${t ? `<span style="display:block;font-size:16px;line-height:1.3">${t}</span>` : ""}</span>`;
  const txt = (x, y, t, o = "") => `<text x="${x}" y="${y}" text-anchor="middle" fill="${N}" style="font:600 ${/taille=(\d+)/.test(o) ? RegExp.$1 : 15}px system-ui;${/style="([^"]+)"/.test(o) ? RegExp.$1 : ""}" ${o.replace(/taille=\d+|style="[^"]*"/g, "")}>${t}</text>`;
  const li = (a, b, c, d, k = N, w = 2) => `<path d="M${a} ${b}L${c} ${d}" stroke="${k}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  window.SVG = (w, h, s, l) => fig(`<svg viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="${(l || "Schéma").replace(/<[^>]+>|"/g, "")}">${s}</svg>`, l);
  Object.assign(window, {TX: txt, LI: li});

  const ind = s => s.replace(/(\d+|(?<=\))n)/g, '<tspan dy="4" font-size="11">$1</tspan><tspan dy="-4">\u200b</tspan>'), larg = s => [...s].reduce((a, c) => a + (/\d/.test(c) ? 6.5 : 11), 0);
  const groupes = s => { const o = []; let i = 0, l = ""; while (i < s.length) { if ("-=#".includes(s[i])) { l = s[i++]; continue; } let g = "", br = []; while (i < s.length && !"-=#".includes(s[i])) { if (s[i] === "(") { let p = 1, j = i + 1; while (p) { if (s[j] === "(") p++; if (s[j] === ")") p--; j++; } br.push(s.slice(i + 1, j - 1)); i = j; } else g += s[i++]; } o.push({g, br, l}); l = ""; } return o; };
  const trait = (x, y, X, Y, l) => { const v = x === X, d = {"-": [0], "=": [-2.6, 2.6], "#": [-4, 0, 4]}[l]; return d.map(e => v ? li(x + e, y, X + e, Y, N, 1.7) : li(x, y + e, X, Y + e, N, 1.7)).join(""); };
  const semi = src => {
    const [f, nom] = src.split(" | "), G = groupes(f); let bas = 0, haut = 0;
    G.forEach(g => { if (g.br[0]) bas = Math.max(bas, groupes(g.br[0]).length); if (g.br[1]) haut = Math.max(haut, groupes(g.br[1]).length); });
    const y = 20 + haut * 36, s = []; let x = 6, fin = 0, serre = 0;
    for (const g of G) {
      if (g.l) { s.push(trait(x + 2, y - 5, x + 20 + serre, y - 5, g.l)); x += 22 + serre; }
      const w = larg(g.g), gauche = x; s.push(`<text x="${x}" y="${y}" fill="${N}" style="font:600 16px system-ui" textLength="${w}" lengthAdjust="spacingAndGlyphs">${ind(g.g)}</text>`);
      g.br.forEach((b, k) => { let Y = y; for (const q of groupes(b)) { const sg = k ? -1 : 1, l = q.l || "-"; s.push(trait(gauche + 6, Y + (k ? -15 : 5), gauche + 6, Y + (k ? -31 : 21), l)); Y += sg * 36; s.push(`<text x="${gauche}" y="${Y}" fill="${N}" style="font:600 16px system-ui" textLength="${larg(q.g)}" lengthAdjust="spacingAndGlyphs">${ind(q.g)}</text>`); fin = Math.max(fin, gauche + larg(q.g)); } });
      x += w; serre = g.g === "C" && g.br[0] ? 12 : 0;
    }
    return bloc(Math.max(x, fin) + 6, y + bas * 36 + 10, s.join(""), nom);
  };
  window.SD = (L, l) => fig(L.map(semi).join(""), l);

  const lewis = m => {
    const u = 46, xs = m.a.map(a => a[1]), ys = m.a.map(a => a[2]), x0 = Math.min(...xs) - .65, y1 = Math.max(...ys) + .65, w = (Math.max(...xs) + .65 - x0) * u, h = (y1 - Math.min(...ys) + .65) * u, X = x => (x - x0) * u, Y = y => (y1 - y) * u, s = [];
    for (const [i, j, o = 1, k] of m.b) { const A = m.a[i], B = m.a[j], a = [X(A[1]), Y(A[2])], b = [X(B[1]), Y(B[2])], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; for (const e of [[0], [-3.2, 3.2], [-5, 0, 5]][o - 1]) s.push(li(a[0] + 13 * d[0] - e * d[1], a[1] + 13 * d[1] + e * d[0], b[0] - 13 * d[0] - e * d[1], b[1] - 13 * d[1] + e * d[0], k || N)); }
    for (const [t, x, y, D = [], q] of m.a) { s.push(txt(X(x), Y(y) + 6, t, "taille=17")); for (const a of D) { const r = a * Math.PI / 180, c = [X(x) + 15 * Math.cos(r), Y(y) - 15 * Math.sin(r)], v = [-Math.sin(r) * 7, -Math.cos(r) * 7]; s.push(li(c[0] - v[0], c[1] - v[1], c[0] + v[0], c[1] + v[1], R, 2.4)); } if (q) s.push(txt(X(x) + 15, Y(y) - 9, q, "taille=14")); }
    return bloc(Math.round(w), Math.round(h), s.join(""), m.t);
  };
  window.LEW = (L, l) => fig(L.map(lewis).join(""), l);

  window.NIV = (L, l) => fig(L.map(([t, n]) => bloc(150, 118, n.map((k, i) => { const y = 98 - i * 32, max = [2, 8, 8][i]; let s = txt(12, y + 5, "KLM"[i]) + li(26, y, 144, y); const pas = 22; const paires = k > 4 ? k - 4 : 0, cases = i ? 4 : 1, x0 = 85 - (cases - 1) * pas / 2 - (0);
    for (let c = 0; c < cases; c++) { const nb = i ? (c < Math.min(k, 4) ? 1 : 0) + (c < paires ? 1 : 0) : k; for (let e = 0; e < nb; e++) s += `<circle cx="${x0 + c * pas + (nb === 2 ? (e ? 4.5 : -4.5) : 0)}" cy="${y - 7}" r="3.6" fill="${i === n.length - 1 ? R : "#2f6fd6"}"/>`; } return s; }).join(""), t)).join(""), l);

  window.TUB = (L, l) => fig(L.map(o => bloc(70, 128, `<path d="M20 34V98a15 15 0 0 0 30 0V34z" fill="${o.c || "#eef6fb"}"/>${o.p ? `<path d="M20 78V98a15 15 0 0 0 30 0V78q-7 5-15 0t-15 0z" fill="${o.p}" stroke="#5d557e" stroke-width=".6"/>` : ""}<path d="M20 10V98a15 15 0 0 0 30 0V10M15 10H55" fill="none" stroke="${N}" stroke-width="2"/>`, `<b>${o.t}</b>${o.s ? `<br>${o.s}` : ""}`)).join(""), l);
})();
