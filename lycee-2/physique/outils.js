/* Dessins propres à la physique : fonctions rangées dans PH, utilisables dans un chapitre avec ${PH.nom(...)}.
   Dans tout texte : « R_1 » ou « U_{AB} » = indice. Couleurs : b bleu, r rouge, v vert, o orange, m violet, g gris, n noir.

   PH.circuit({w, h, f, d, n, i, u, t, l}) : schéma électrique. Unités : 1 = 44 px, y vers le bas.
     f: fils, listes de points [[0,0],[4,0],…]        d: dipôles [type, x, y, sens, étiquette, côté] (centre du dipôle, posé sur un fil)
     types : R résistor, RH rhéostat, L lampe, M moteur, E électrolyseur, A V W O appareils, G générateur alternatif, P pile, K interrupteur ouvert, F fusible, D diode, DL LED, C condensateur
     sens : "h" (pôle + ou flèche à droite), "h-" (à gauche), "v" (en haut), "v-" (en bas).   côté : h b g d
     n: points nommés [x, y, nom, côté]   i: flèches de courant [x, y, sens, étiquette, côté]   u: flèches de tension [x1, y1, x2, y2, étiquette] (pointe en 2)
   PH.graphe({x: [min, max, pas, "I (A)"], y: [...], f: [[fonction, couleur, a, b]], c: [[points, couleur]], p: [[x, y, nom, côté]], s: [[x1, y1, x2, y2, "g-"]], z: [[points, couleur]], t: [[x, y, texte, couleur]], l})
     f = courbe d'une fonction, c = courbe lissée passant par des points, s = segment, z = zone coloriée.
   PH.ecran({f: [[fonction de la division, couleur]], l}) : écran d'oscilloscope, 10 divisions sur 8, origine au centre.
   PH.anneaux(["rouge", "violet", "rouge", "doré"], légende) : résistor avec ses anneaux de couleur. */
(() => {
  const C = {b: "#2f6fd6", r: "#d64545", v: "#1f8f79", o: "#c76a00", m: "#7c5cff", g: "#8b8fa8", n: "#2b2350"}, K = k => C[(k || "n")[0]] || C.n, P = k => (k || "").includes("-") ? ' stroke-dasharray="6 5"' : "";
  const ind = t => String(t).replace(/_\{([^}]*)\}|_(.)/g, (_, a, b) => `<tspan dy="4" font-size="11">${a || b}</tspan><tspan dy="-4" font-size="1">&#8203;</tspan>`);
  const T = (x, y, t, k, a = "middle", cl = "nm") => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="${cl}" style="text-anchor:${a}" fill="${K(k)}">${ind(t)}</text>`;
  const cote = (x, y, t, c, r, k) => c === "g" ? T(x - r, y + 5, t, k, "end") : c === "d" ? T(x + r, y + 5, t, k, "start") : T(x, c === "b" ? y + r + 12 : y - r, t, k);
  const fig = (x, y, w, h, s, l, max) => `<figure><svg viewBox="${x} ${y} ${w} ${h}" style="max-width:${max || w}px" role="img" aria-label="${(l || "Schéma").replace(/["$]/g, "")}">${s}</svg>${l ? `<figcaption>${LY.md(l).replace(/^<p>|<\/p>$/g, "")}</figcaption>` : ""}</figure>`;
  const tr = `stroke="${C.n}" stroke-width="2" fill="none"`, bl = `stroke="${C.n}" stroke-width="2" fill="#fff"`;
  const rond = l => `<circle r="14" ${bl}/><text y="6" class="nm" fill="${C.n}">${l}</text>`, vide = r => `<path d="M${-r} 0H${r}" stroke="#fff" stroke-width="5"/>`;
  /* dessins horizontaux centrés en 0 : [svg, tourne avec le sens, demi-hauteur] */
  const S = {
    R: [`<rect x="-22" y="-8" width="44" height="16" fill="#fbe3c3" stroke="${C.n}" stroke-width="2"/>`, 1, 8],
    RH: [`<rect x="-22" y="-8" width="44" height="16" fill="#fbe3c3" stroke="${C.n}" stroke-width="2"/><path d="M-18 18L17 -17M17 -17l-9 3M17 -17l-3 9" ${tr}/>`, 1, 18],
    L: [`<circle r="14" ${bl}/><path d="M-10 -10L10 10M-10 10L10 -10" ${tr}/>`, 1, 14],
    E: [`<circle r="14" ${bl}/><path d="M-5 -8V8M5 -8V8M-14 0H-5M5 0H14" ${tr}/>`, 1, 14],
    P: [`${vide(5)}<path d="M5 -15V15" ${tr}/><path d="M-5 -8V8" stroke="${C.n}" stroke-width="5"/>`, 1, 15],
    K: [`${vide(14)}<path d="M-15 0L12 -13" ${tr}/><circle cx="-15" r="3" fill="${C.n}"/><circle cx="15" r="3" fill="${C.n}"/>`, 1, 13],
    F: [`<rect x="-20" y="-7" width="40" height="14" ${bl}/><path d="M-20 0H20" ${tr}/>`, 1, 7],
    D: [`<path d="M-9 -10V10L9 0z" ${bl}/><path d="M9 -10V10" ${tr}/>`, 1, 11],
    DL: [`<path d="M-9 -10V10L9 0z" ${bl}/><path d="M9 -10V10M0 -12l7 -8m-4 .5l4 -.5l0 4M8 -13l7 -8m-4 .5l4 -.5l0 4" ${tr}/>`, 1, 21],
    C: [`${vide(4)}<path d="M-4 -13V13M4 -13V13" ${tr}/>`, 1, 13],
    G: [`<circle r="14" ${bl}/><path d="M-8 0q4 -9 8 0t8 0" ${tr}/>`, 0, 14], M: [rond("M"), 0, 14], A: [rond("A"), 0, 14], V: [rond("V"), 0, 14], W: [rond("W"), 0, 14], O: [rond("Ω"), 0, 14]};
  const ang = {h: 0, "h-": 180, v: -90, "v-": 90};
  function circuit(o) {
    const u = 44, X = v => v * u, s = [];
    for (const f of o.f || []) s.push(`<path d="M${f.map(p => X(p[0]) + " " + X(p[1])).join("L")}" ${tr} stroke-linejoin="round"/>`);
    for (const [ty, x, y, se = "h", et, c] of o.d || []) {
      const [d, rot, r] = S[ty], vert = se[0] === "v";
      s.push(`<g transform="translate(${X(x)} ${X(y)})${rot ? ` rotate(${ang[se]})` : ""}">${d}</g>`);
      if (ty === "P") { const a = {h: [14, -8, -14, -8], "h-": [-14, -8, 14, -8], v: [-13, -7, -13, 17], "v-": [-13, 17, -13, -7]}[se]; s.push(T(X(x) + a[0], X(y) + a[1], "+", "r"), T(X(x) + a[2], X(y) + a[3], "–", "b")); }
      if (et) s.push(cote(X(x), X(y), et, c || (vert ? "d" : "h"), r + (c === "d" || c === "g" || (!c && vert) ? 6 : 7)));
    }
    for (const [x, y, se, et, c] of o.i || []) { s.push(`<path d="M-6 -6L6 0L-6 6z" fill="${C.r}" transform="translate(${X(x)} ${X(y)}) rotate(${ang[se]})"/>`); if (et) s.push(cote(X(x), X(y), et, c || (se[0] === "v" ? "d" : "h"), 11, "r")); }
    for (const [x1, y1, x2, y2, et, c] of o.u || []) { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, v = Math.abs(y2 - y1) > Math.abs(x2 - x1); s.push(`<path d="M${X(x1)} ${X(y1)}L${X(x2)} ${X(y2)}" stroke="${C.b}" stroke-width="1.6"/><path d="M-9 -5L0 0L-9 5" stroke="${C.b}" stroke-width="1.6" fill="none" transform="translate(${X(x2)} ${X(y2)}) rotate(${a})"/>`, cote(X((x1 + x2) / 2), X((y1 + y2) / 2), et, c || (v ? "d" : "b"), 7, "b")); }
    for (const [x, y, nom, c] of o.n || []) { s.push(`<circle cx="${X(x)}" cy="${X(y)}" r="3.6" fill="${C.n}"/>`); if (nom) s.push(cote(X(x), X(y), nom, c || "h", 9)); }
    for (const [x, y, t, k, a] of o.t || []) s.push(T(X(x), X(y), t, k, a));
    return fig(-66, -42, X(o.w) + 132, X(o.h) + 78, s.join(""), o.l);
  }
  const nb = v => String(+v.toFixed(3)).replace(".", ",").replace("-", "−");
  function graphe(o) {
    const [x0, x1, px, nx] = o.x, [y0, y1, py, ny] = o.y, W = o.w || 400, H = o.h || 270, X = x => (x - x0) / (x1 - x0) * W, Y = y => H - (y - y0) / (y1 - y0) * H, s = [], ox = Math.max(x0, Math.min(0, x1)), oy = Math.max(y0, Math.min(0, y1));
    for (let k = Math.ceil(x0 / px - 1e-9); k * px <= x1 + 1e-9; k++) { const x = k * px; s.push(`<path d="M${X(x)} 0V${H}" class="gr"/>`); if (Math.abs(x - ox) > 1e-9) s.push(T(X(x), Y(oy) + 17, nb(x), "", "middle", "gd")); }
    for (let k = Math.ceil(y0 / py - 1e-9); k * py <= y1 + 1e-9; k++) { const y = k * py; s.push(`<path d="M0 ${Y(y)}H${W}" class="gr"/>`); if (Math.abs(y - oy) > 1e-9) s.push(T(X(ox) - 7, Y(y) + 4, nb(y), "", "end", "gd")); }
    s.push(T(X(ox) - 7, Y(oy) + 15, oy ? nb(oy) : "0", "", "end", "gd"));
    for (const [p, k] of o.z || []) s.push(`<polygon points="${p.map(q => X(q[0]) + "," + Y(q[1])).join(" ")}" fill="${K(k)}" fill-opacity=".16"/>`);
    s.push(`<path d="M0 ${Y(oy)}H${W + 16}M${W + 9} ${Y(oy) - 4}l8 4l-8 4M${X(ox)} ${H}V-16M${X(ox) - 4} -9l4 -8l4 8" class="ax"/>`, T(W + 22, Y(oy) + (o.bas ? 34 : -9), nx, "", "end", "nm"), T(X(ox) + 8, -9, ny, "", "start", "nm"));
    for (const [a, b, c, d, k] of o.s || []) s.push(`<path d="M${X(a)} ${Y(b)}L${X(c)} ${Y(d)}" stroke="${K(k)}"${P(k)} stroke-width="${(k || "").includes("-") ? 1.5 : 2.3}"/>`);
    for (const [e, k, a = x0, b = x1] of o.f || []) { let d = "", on = 0; for (let i = 0; i <= 300; i++) { const x = a + (b - a) * i / 300, y = e(x), ok = isFinite(y) && y >= y0 - 1e-9 && y <= y1 + 1e-9; if (ok) d += (on ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); on = ok; } s.push(`<path d="${d}" stroke="${K(k)}"${P(k)} stroke-width="2.3" fill="none"/>`); }
    for (const [p, k] of o.c || []) { const q = p.map(a => [X(a[0]), Y(a[1])]); let d = `M${q[0]}`; for (let i = 0; i < q.length - 1; i++) { const a = q[i - 1] || q[i], b = q[i], c = q[i + 1], e = q[i + 2] || c; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c}`; } s.push(`<path d="${d}" stroke="${K(k)}"${P(k)} stroke-width="2.3" fill="none"/>`); }
    for (const [x, y, nom, c] of o.p || []) { s.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="3.8" fill="${C.n}"/>`); if (nom) s.push(cote(X(x), Y(y), nom, c || "h", 9)); }
    for (const [x, y, t, k, a] of o.t || []) s.push(T(X(x), Y(y), t, k, a));
    return fig(-46, -34, W + 74, H + 62 + (o.bas ? 12 : 0), s.join(""), o.l);
  }
  function ecran(o) {
    const u = 27, s = [`<rect x="-6" y="-6" width="${10 * u + 12}" height="${8 * u + 12}" rx="8" fill="#5b6b86"/><rect width="${10 * u}" height="${8 * u}" fill="#eaf4fb"/>`];
    for (let i = 0; i <= 10; i++) s.push(`<path d="M${i * u} 0V${8 * u}" stroke="${i === 5 ? "#5d557e" : "#b9cbdc"}"/>`);
    for (let i = 0; i <= 8; i++) s.push(`<path d="M0 ${i * u}H${10 * u}" stroke="${i === 4 ? "#5d557e" : "#b9cbdc"}"/>`);
    for (const [e, k] of o.f) { let d = ""; for (let i = 0; i <= 400; i++) d += (i ? "L" : "M") + (i * 10 * u / 400).toFixed(1) + " " + ((4 - e(i / 40 - 5)) * u).toFixed(1); s.push(`<path d="${d}" stroke="${K(k)}" stroke-width="2.4" fill="none"/>`); }
    for (const [a, b, c, d, t, g] of o.m || []) s.push(`<path d="M${(a + 5) * u} ${(4 - b) * u}L${(c + 5) * u} ${(4 - d) * u}" stroke="${C.r}" stroke-width="2"/>`, a === c ? T((a + 5) * u + (g ? -5 : 6), (4 - (b + d) / 2) * u + 14, t, "r", g ? "end" : "start") : T((a + c + 10) / 2 * u, (4 - b) * u - 6, t, "r"));
    return fig(-8, -8, 10 * u + 16, 8 * u + 16, s.join(""), o.l, 340);
  }
  const tons = {noir: "#222", marron: "#7a4419", rouge: "#d32f2f", orange: "#f57c00", jaune: "#f5cf1b", vert: "#2e8b3d", bleu: "#2456c4", violet: "#8e44ad", gris: "#8d8d8d", blanc: "#fff", "doré": "#c9a227", "argenté": "#b9bfc6"};
  const anneaux = (c, l) => fig(0, 0, 360, 82, `<path d="M0 34H360" stroke="#8b8fa8" stroke-width="4"/><rect x="60" y="10" width="240" height="48" rx="17" fill="#f1dcb8" stroke="${C.n}" stroke-width="1.6"/>${c.map((k, i) => { const x = i === c.length - 1 ? 262 : 80 + i * 47; if (!tons[k]) throw Error(k); return `<rect x="${x}" y="10" width="13" height="48" fill="${tons[k]}" stroke="#0002"/>${T(x + 6, 76, k, "", "middle", "gd")}`; }).join("")}`, l);
  window.PH = {circuit, graphe, ecran, anneaux, texte: T, figure: fig, coul: C};
})();

/* PH.dessin(largeur, hauteur, [éléments], légende) : croquis libre, en pixels, y vers le bas (mécanique, fluides, optique).
   Couleurs : b bleu, r rouge, v vert, o orange, m violet, g gris, n noir. Un indice s'écrit "P_1".
   ["l", x1, y1, x2, y2, coul, "-"]  trait (pointillé)      ["v", x1, y1, x2, y2, coul, "F_1", dx, dy]  vecteur, nom près de la pointe
   ["f", x1, y1, x2, y2, coul, "-"]  flèche simple           ["ray", x1, y1, x2, y2, coul, "-"]  rayon lumineux, flèche au milieu
   ["t", x, y, texte, coul, "start"|"end"]                   ["pt", x, y, nom, dx, dy]  point nommé
   ["c", x, y, r, fond, trait]  ["r", x, y, l, h, fond, trait, angle]  ["p", chemin, trait, fond, "-"]
   ["sol", x1, y1, x2, y2]  support, hachures dessous si x1 < x2     ["res", x1, y1, x2, y2]  ressort
   ["ang", cx, cy, r, a1, a2, nom, coul]  arc d'angle en degrés (sens direct)     ["eau", x, y, l, h] */
(() => {
  const C = {b: "#2f6fd6", r: "#d64545", v: "#1f8f79", o: "#c76a00", m: "#7c5cff", g: "#8b8fa8", n: "#2b2350"}, F = {b: "#dbe8fb", r: "#fbdcdc", v: "#d5efe8", o: "#fde6c8", m: "#e6dfff", g: "#e4e6ee", j: "#ffe58a", w: "#fff", e: "#c9e6fa"};
  const c = k => C[k] || k || C.n, fd = k => F[k] || k || "none", n = v => +v.toFixed(1), tir = d => d ? ' stroke-dasharray="6 5"' : "";
  const nom = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/_(\w+)/g, '<tspan dy="4" font-size="11">$1</tspan>');
  const trait = (x1, y1, x2, y2, k, d, e = 2.1) => `<path d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}" stroke="${c(k)}" stroke-width="${e}"${tir(d)} fill="none"/>`;
  const pointe = (x, y, a, k, t = 9) => `<path d="M${n(x)} ${n(y)}L${n(x - t * Math.cos(a - .42))} ${n(y - t * Math.sin(a - .42))}L${n(x - t * Math.cos(a + .42))} ${n(y - t * Math.sin(a + .42))}z" fill="${c(k)}"/>`;
  const texte = (x, y, s, k, a = "middle") => `<text x="${n(x)}" y="${n(y)}" class="nm" fill="${c(k)}" style="text-anchor:${a}">${nom(s)}</text>`;
  const fleche = (x1, y1, x2, y2, k, d) => { const a = Math.atan2(y2 - y1, x2 - x1); return trait(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), k, d, 2.4) + pointe(x2, y2, a, k); };
  const T = {
    l: ([x1, y1, x2, y2, k, d]) => trait(x1, y1, x2, y2, k, d), f: ([x1, y1, x2, y2, k, d]) => fleche(x1, y1, x2, y2, k, d),
    v: ([x1, y1, x2, y2, k = "r", s, dx = 16, dy = 5]) => { const X = x2 + dx, Y = y2 + dy; return fleche(x1, y1, x2, y2, k) + (s ? texte(X, Y, s, k) + trait(X - 8, Y - 15, X + 7, Y - 15, k, 0, 1.4) + pointe(X + 9, Y - 15, 0, k, 5) : ""); },
    ray: ([x1, y1, x2, y2, k = "r", d]) => { const a = Math.atan2(y2 - y1, x2 - x1); return trait(x1, y1, x2, y2, k, d) + pointe((x1 + x2) / 2 + 4 * Math.cos(a), (y1 + y2) / 2 + 4 * Math.sin(a), a, k); },
    t: ([x, y, s, k, a]) => texte(x, y, s, k, a), pt: ([x, y, s, dx = 0, dy = -9]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${C.n}"/>` + (s ? texte(x + dx, y + dy, s) : ""),
    c: ([x, y, r, f, k]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fd(f)}" stroke="${c(k)}" stroke-width="1.8"/>`,
    r: ([x, y, l, h, f, k, a]) => `<rect x="${x}" y="${y}" width="${l}" height="${h}" fill="${fd(f)}" stroke="${c(k)}" stroke-width="1.8"${a ? ` transform="rotate(${a} ${x + l / 2} ${y + h / 2})"` : ""}/>`,
    p: ([d, k, f, t]) => `<path d="${d}" stroke="${k === "0" ? "none" : c(k)}" stroke-width="2"${tir(t)} fill="${fd(f)}"/>`,
    eau: ([x, y, l, h]) => `<rect x="${x}" y="${y}" width="${l}" height="${h}" fill="${F.e}"/>${trait(x, y, x + l, y, "b", 0, 1.5)}`,
    sol: ([x1, y1, x2, y2]) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, w = (y2 - y1) / L; let s = trait(x1, y1, x2, y2); for (let i = 4; i < L; i += 11) s += trait(x1 + u * i, y1 + w * i, x1 + u * (i - 6) - w * 8, y1 + w * (i - 6) + u * 8, "g", 0, 1.2); return s; },
    res: ([x1, y1, x2, y2]) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, w = (y2 - y1) / L, N = 9; let d = `M${n(x1)} ${n(y1)}L${n(x1 + u * 6)} ${n(y1 + w * 6)}`; for (let i = 0; i < N; i++) { const t = 6 + (L - 12) * (i + .5) / N, q = i % 2 ? 7 : -7; d += `L${n(x1 + u * t - w * q)} ${n(y1 + w * t + u * q)}`; } return `<path d="${d}L${n(x2 - u * 6)} ${n(y2 - w * 6)}L${n(x2)} ${n(y2)}" stroke="${C.n}" stroke-width="1.8" fill="none"/>`; },
    ang: ([x, y, r, a1, a2, s, k = "m"]) => { const q = a => [x + r * Math.cos(a * Math.PI / 180), y - r * Math.sin(a * Math.PI / 180)], [A, B] = [q(a1), q(a2)], m = (a1 + a2) / 2 * Math.PI / 180; return `<path d="M${n(A[0])} ${n(A[1])}A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 0 : 1} ${n(B[0])} ${n(B[1])}" stroke="${c(k)}" stroke-width="1.6" fill="none"/>` + (s ? texte(x + (r + 14) * Math.cos(m), y - (r + 14) * Math.sin(m) + 5, s, k) : ""); }};
  window.PH.dessin = (w, h, items, l = "") => `<figure><svg viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="${l.replace(/[$"\\*]/g, "").replace(/\{|\}/g, "")}">${items.map(([k, ...a]) => { if (!T[k]) throw Error("dessin " + k); return T[k](a); }).join("")}</svg>${l ? `<figcaption>${l}</figcaption>` : ""}</figure>`;
})();
