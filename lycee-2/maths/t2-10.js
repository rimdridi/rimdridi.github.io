/* graphiques statistiques construits avec LY.F */
const G10 = {
  // courbe : noms en abscisse, graduations y, séries [couleur, valeurs]
  ligne(noms, [y0, y1, pas], series, l) {
    const h = y => (y - y0) / (y1 - y0) * 5, n = noms.length, gr = [];
    for (let y = y0; y <= y1; y += pas) gr.push(y);
    return LY.F({x: [-0.8, n], y: [-0.6, 5.3], u: 40, l,
      s: [[[0, 0], [n - 0.6, 0], "n"], [[0, 0], [0, 5.2], "n"], ...gr.slice(1).map(y => [[0, h(y)], [n - 0.6, h(y)], "g", "gr"]), ...series.flatMap(([c, v]) => v.slice(1).map((y, i) => [[i + 0.3, h(v[i])], [i + 1.3, h(y)], c]))],
      c: series.flatMap(([c, v]) => v.map((y, i) => [[i + 0.3, h(y)], 0.06, c])),
      t: [...noms.map((a, i) => [i + 0.3, -0.42, a, "n", "gd"]), ...gr.map(y => [-0.45, h(y) - 0.1, y, "n", "gd"])]});
  },
  // bâtons : séries [couleur, effectifs] côte à côte
  batons(noms, series, l) {
    const m = Math.max(...series.flatMap(s => s[1])), k = 4 / m, n = noms.length, p = m > 8 ? 5 : 1, gr = [];
    for (let y = 0; y <= m; y += p) gr.push(y);
    return LY.F({x: [-0.8, n], y: [-0.6, 4.3], u: Math.min(46, 520 / n), l,
      s: [[[0, 0], [n - 0.4, 0], "n"], [[0, 0], [0, 4.2], "n"]],
      poly: series.flatMap(([c, v], j) => v.flatMap((y, i) => { const x = i + 0.4 + 0.2 * (j - (series.length - 1) / 2); return y ? [[[[x - 0.05, 0], [x + 0.05, 0], [x + 0.05, y * k], [x - 0.05, y * k]], c]] : []; })),
      t: [...noms.map((a, i) => [i + 0.4, -0.45, a, "n", "gd"]), ...gr.map(y => [-0.4, y * k - 0.1, y, "n", "gd"])]});
  },
  // histogramme : bornes et hauteurs (densités)
  histo(b, h, ux, noms, l) {
    const k = 4 / Math.max(...h);
    return LY.F({x: [-0.5, b[b.length - 1] * ux + 0.5], y: [-0.6, 4.4], u: 44, l, poly: h.map((y, i) => [[[b[i] * ux, 0], [b[i + 1] * ux, 0], [b[i + 1] * ux, y * k], [b[i] * ux, y * k]], "b"]), t: noms.map(x => [x * ux, -0.42, x, "n", "gd"])});
  },
  // boîtes : [nom, min, Q1, médiane, Q3, max, couleur]
  boites(series, [x0, x1, pas], l) {
    const n = series.length, e = 8 / (x1 - x0), X = x => (x - x0) * e, gr = [];
    for (let x = x0; x <= x1; x += pas) gr.push(x);
    return LY.F({x: [-1.9, 8.4], y: [-0.7, n * 1.1], u: 44, l,
      s: [[[0, 0], [8.2, 0], "n"], ...gr.map(x => [[X(x), 0], [X(x), n * 1.1], "g", "gr"]), ...series.flatMap(([, a, b, m, c, d, k], i) => { const y = (n - i) * 1.1 - 0.55; return [[[X(a), y], [X(b), y], k], [[X(c), y], [X(d), y], k], [[X(a), y - 0.18], [X(a), y + 0.18], k], [[X(d), y - 0.18], [X(d), y + 0.18], k], [[X(m), y - 0.32], [X(m), y + 0.32], k]]; })],
      poly: series.map(([, , b, , c, , k], i) => { const y = (n - i) * 1.1 - 0.55; return [[[X(b), y - 0.32], [X(c), y - 0.32], [X(c), y + 0.32], [X(b), y + 0.32]], k]; }),
      t: [...series.map(([a], i) => [-1.1, (n - i) * 1.1 - 0.65, a, "n", "gd"]), ...gr.map(x => [X(x), -0.45, x, "n", "gd"])]});
  },
  // diagramme circulaire : [nom, part en %, couleur]
  secteurs(parts, l) {
    let a = 90; const at = (d, r = 2) => [r * Math.cos(d * Math.PI / 180), r * Math.sin(d * Math.PI / 180)], poly = [], t = [];
    for (const [nom, p, k] of parts) { const w = p * 3.6, q = [[0, 0]]; for (let i = 0; i <= 24; i++) q.push(at(a - w * i / 24)); poly.push([q, k]); const m = at(a - w / 2, 2.25); t.push([m[0] * (1 + 0.035 * nom.length), m[1] * 1.1 - 0.1, nom, "n", "gd"]); a -= w; }
    return LY.F({x: [-4, 4], y: [-2.8, 2.7], u: 48, l, poly, t});
  }
};

LY.page({id: "t2-10", cours: LY.R`
# Le vocabulaire
On étudie un **caractère** (note, salaire, âge…) sur une population.
- L'**effectif** d'une valeur est le nombre de fois où elle apparaît. L'effectif total est noté $n$.
- La **fréquence** est l'effectif divisé par $n$. On l'écrit souvent en pourcentage.
- L'**effectif cumulé croissant** s'obtient en ajoutant les effectifs un par un.

Si les valeurs sont regroupées en intervalles, on parle de **classes** : la série est continue.

# Trois nombres pour situer une série
> - Le **mode** est la valeur (ou la classe) qui a le plus grand effectif. Il peut y en avoir plusieurs.
> - La **moyenne** est $\overline x=\dfrac{n_1x_1+n_2x_2+\dots+n_px_p}n$.
> - La **médiane** partage la série rangée en deux moitiés de même effectif.

? **Trouver la médiane.** Ranger les valeurs. Si $n$ est impair, prendre celle du milieu, de rang $\frac{n+1}2$. Si $n$ est pair, prendre la moyenne des deux valeurs du milieu.

! La moyenne est sensible aux valeurs extrêmes, pas la médiane. Un seul salaire énorme fait monter la moyenne, mais ne change presque pas la médiane.

# Séries continues
Pour la moyenne, on remplace chaque classe par son **centre**.

Pour la médiane, on cherche la classe où l'effectif cumulé atteint $\frac n2$. On suppose que la répartition est régulière dans cette classe et on calcule par proportionnalité.

Exemple : classe $[10\,;12[$ d'effectif $6$, avec $7$ valeurs avant elle et $n=20$. Il manque $3$ valeurs pour arriver à $10$ : $m\approx10+2\times\frac36=11$.

! Dans un histogramme, c'est l'**aire** du rectangle qui est proportionnelle à l'effectif. Si les classes n'ont pas la même largeur, la hauteur est l'effectif divisé par la largeur.

# Quartiles et diagramme en boîte
> - $Q_1$ est la plus petite valeur telle qu'au moins $25\,\%$ des données lui soient inférieures ou égales.
> - $Q_3$ : même définition avec $75\,\%$.
> - $Q_3-Q_1$ est l'**écart interquartile**. L'intervalle $[Q_1\,;Q_3]$ contient au moins la moitié des données.

${G10.boites([["", 4, 8, 10, 12, 18, "b"]], [4, 18, 2], "Un diagramme en boîte : minimum 4, Q₁ = 8, médiane 10, Q₃ = 12, maximum 18.")}

L'**étendue** est la différence entre la plus grande et la plus petite valeur.

# Propriétés de la moyenne
> - Deux groupes d'effectifs $p$ et $q$ et de moyennes $\overline x$ et $\overline y$ ont ensemble pour moyenne $\dfrac{p\overline x+q\overline y}{p+q}$.
> - Si on multiplie toutes les valeurs par $a$ puis qu'on ajoute $b$, la moyenne devient $a\overline x+b$.

# Variance et écart-type
L'écart-type mesure la **dispersion** : plus il est petit, plus les valeurs sont groupées autour de la moyenne.

> $$V=\frac{n_1x_1^2+n_2x_2^2+\dots+n_px_p^2}n-\overline x^2\qquad\sigma=\sqrt V$$

? Avec une calculatrice ou à la main : calculer $\overline x$, puis la **moyenne des carrés**, soustraire le **carré de la moyenne**, et prendre la racine carrée.

Ajouter $b$ à toutes les valeurs ne change pas $\sigma$. Les multiplier par $a$ multiplie $\sigma$ par $|a|$.

# Séries chronologiques et indices
Pour suivre une grandeur dans le temps, on choisit une année de base, à laquelle on donne l'indice $100$. Le **coefficient multiplicateur** est $\frac{\text{valeur}}{\text{valeur de base}}$ et l'indice est ce coefficient multiplié par $100$. Un indice de $87$ signifie une baisse de $13\,\%$ par rapport à l'année de base.
`, ex: LY.R`
# = Assimiler

# 1 | 187 | Réussite au baccalauréat
On place un point par année et on joint les points.

${G10.ligne(["96", "97", "98", "99", "00", "01", "02", "03", "04", "05"], [30, 60, 5], [["b", [35, 38, 32, 45, 52, 40, 55, 58, 53, 52]]], "Pourcentage de réussite de 1996 à 2005.")}

Le pourcentage augmente dans l'ensemble, avec deux baisses nettes en 1998 et en 2001. L'axe commence à $30$ et non à $0$.

# 2 | 187 | Étudiantes et étudiants
**1)** Nombre d'étudiantes : effectif global × part des filles. On obtient les garçons par différence. Les résultats sont arrondis à l'unité.

| Année | Étudiantes | Garçons |
| 93/94 | 40 555 | 55 546 |
| 94/95 | 44 256 | 58 426 |
| 95/96 | 49 221 | 63 413 |
| 96/97 | 54 317 | 67 470 |
| 97/98 | 62 894 | 74 130 |
| 98/99 | 74 923 | 80 197 |
| 99/00 | 90 742 | 89 302 |
| 00/01 | 107 634 | 99 754 |
| 01/02 | 121 869 | 104 233 |
| 02/03 | 144 639 | 117 863 |

**2)** Avec $1$ cm pour $1000$ étudiants, il faudrait plus de $140$ cm de hauteur. On prend plutôt $1$ cm pour $10\,000$ ou $20\,000$ étudiants.

${G10.ligne(["93", "94", "95", "96", "97", "98", "99", "00", "01", "02"], [40, 150, 10], [["r", [40.6, 44.3, 49.2, 54.3, 62.9, 74.9, 90.7, 107.6, 121.9, 144.6]], ["b", [55.5, 58.4, 63.4, 67.5, 74.1, 80.2, 89.3, 99.8, 104.2, 117.9]]], "En milliers : étudiantes en rouge, garçons en bleu. « 93 » signifie 1993/94.")}

Les étudiantes deviennent plus nombreuses que les garçons à partir de 1999/2000.

# 3 | 188 | Notes des filles et des garçons
! L'énoncé annonce $17$ garçons, mais les effectifs du tableau donnent $16$. On calcule avec le tableau.

a)

${G10.batons(["2", "5", "7", "8", "9", "10", "11", "12", "13", "14", "15", "17", "20"], [["r", [0, 0, 0, 1, 2, 3, 3, 3, 2, 1, 0, 0, 0]], ["b", [1, 2, 1, 2, 0, 1, 3, 1, 0, 2, 1, 1, 1]]], "Filles en rouge, garçons en bleu.")}

b)

| Série | Mode | Médiane | Étendue |
| Filles | 10, 11 et 12 | 11 (8e note sur 15) | 14 − 8 = 6 |
| Garçons | 11 | 11 (8e et 9e notes) | 20 − 2 = 18 |

c) Les deux groupes ont la même médiane. Les notes des filles sont regroupées autour de $11$. Celles des garçons sont beaucoup plus dispersées : on y trouve la plus faible et la plus forte note de la classe.

# 4 | 188 | Salaires d'une entreprise
**1) a)**

| Salaire inférieur à | Effectif cumulé |
| 250 | 23 |
| 300 | 59 |
| 350 | 104 |
| 400 | 173 |
| 450 | 301 |
| 500 | 413 |
| 550 | 530 |
| 600 | 554 |

**b)** $n=554$ et $\frac n2=277$. Comme $173<277\le301$, la médiane est dans $[400\,;450[$.

**c)** $\frac n4=138,5$ : $Q_1$ est dans $[350\,;400[$. $\frac{3n}4=415,5$ : $Q_3$ est dans $[500\,;550[$.

**2)**
- $m\approx400+50\times\frac{277-173}{128}\approx441$
- $Q_1\approx350+50\times\frac{138,5-104}{69}=375$
- $Q_3\approx500+50\times\frac{415,5-413}{117}\approx501$

**3)**

${G10.boites([["", 200, 375, 441, 501, 600, "b"]], [200, 600, 50])}

# 5 | 188 | Enquête auprès de 100 élèves
**1)** Erreurs de l'élève :
- les classes n'ont pas la même largeur, mais tous les rectangles sont aussi larges ;
- il a porté l'effectif en hauteur, alors que c'est l'aire qui doit représenter l'effectif ;
- l'axe horizontal n'est pas gradué en kilomètres ;
- la dernière classe ($3$ élèves) n'apparaît pas.

On corrige avec hauteur $=\frac{\text{effectif}}{\text{largeur}}$. La dernière classe n'a pas de borne supérieure : on convient de la fermer à $150$ km.

| Classe (km) | Effectif | Largeur | Hauteur |
| [0 ; 2[ | 40 | 2 | 20 |
| [2 ; 5[ | 20 | 3 | 6,67 |
| [5 ; 10[ | 15 | 5 | 3 |
| [10 ; 20[ | 10 | 10 | 1 |
| [20 ; 50[ | 10 | 30 | 0,33 |
| [50 ; 100[ | 2 | 50 | 0,04 |
| [100 ; 150[ | 3 | 50 | 0,06 |

${G10.histo([0, 2, 5, 10, 20, 50], [20, 6.67, 3, 1, 0.33], 0.18, [0, 5, 10, 20, 30, 40, 50], "Partie de l'histogramme entre 0 et 50 km. Au-delà, les rectangles sont trop bas pour être visibles.")}

**2)** Avec les centres $1$ ; $3,5$ ; $7,5$ ; $15$ ; $35$ ; $75$ ; $125$ : $$\overline d=\frac{40+70+112,5+150+350+150+375}{100}\approx12,5\text{ km}$$ Ce résultat dépend de la borne choisie pour la dernière classe.

**3)** $\frac{5\times1+8\times2+21\times3+54\times4+12\times5}{100}=\frac{360}{100}=3,6$ frères et sœurs en moyenne.

**4)** Un élève correspond à $3,6°$.

| Profession | Effectif | Angle |
| Ouvrier | 25 | 90° |
| Ouvrier à l'étranger | 15 | 54° |
| Cadre moyen | 35 | 126° |
| Cadre supérieur | 15 | 54° |
| Autres | 10 | 36° |

${G10.secteurs([["Ouvrier", 25, "b"], ["À l'étranger", 15, "r"], ["Cadre moyen", 35, "v"], ["Cadre sup.", 15, "o"], ["Autres", 10, "m"]])}

# 6 | 189 | Moyenne et écart-type
**Première série** ($n=11$) : $\overline x=\frac{-2+0+2+6+3}{11}=\frac9{11}\approx0,82$. Moyenne des carrés : $\frac{4+0+2+12+9}{11}=\frac{27}{11}$. $V=\frac{27}{11}-\frac{81}{121}=\frac{216}{121}\approx1,79$ et $\sigma\approx1,34$.

**Deuxième série** ($n=6$, centres $0,2,4,6$) : $\overline x=\frac{0+0+12+12}6=4$. $V=\frac{0+0+48+72}6-16=4$ et $\sigma=2$.

# = Exercices et problèmes : appliquer

# 1 | 196 | Mode, médiane, moyenne
**Première série** ($n=49$)
- Mode : $11$ (effectif $15$).
- Médiane : 25e valeur. Les effectifs cumulés sont $2,3,10,22,37,\dots$ : $m=11$.
- Moyenne : $\frac{526}{49}\approx10,7$.

**Deuxième série** ($n=85$)
- Modes : $2$ et $7$ (effectif $15$).
- Médiane : 43e valeur. Les effectifs cumulés sont $10,15,30,38,45,\dots$ : $m=4$.
- Moyenne : $\frac{359}{85}\approx4,2$.

# 2 | 196 | Nombre d'enfants par famille
a)

${G10.batons(["2", "3", "4", "5", "6"], [["b", [12, 15, 5, 2, 2]]], "Nombre de familles selon le nombre d'enfants.")}

b) Mode : $3$. Médiane : $n=36$, on prend les 18e et 19e valeurs. Les effectifs cumulés sont $12$ puis $27$ : elles valent toutes deux $3$, donc $m=3$.

# 3 | 196 | Moyennes en mathématiques
**1)** Les angles sont les pourcentages multipliés par $3,6$ : $72°$, $54°$, $108°$, $72°$ et $54°$.

${G10.secteurs([["[6 ; 8[", 20, "b"], ["[8 ; 10[", 15, "r"], ["[10 ; 12[", 30, "v"], ["[12 ; 14[", 20, "o"], ["[14 ; 16[", 15, "m"]])}

**2)** Les effectifs sont $4$, $3$, $6$, $4$ et $3$. La classe modale est $[10\,;12[$.

**3) a)**

| Note inférieure à | 8 | 10 | 12 | 14 | 16 |
| Effectif cumulé | 4 | 7 | 13 | 17 | 20 |
| Fréquence cumulée | 20 % | 35 % | 65 % | 85 % | 100 % |

**b)**

${LY.F({x: [-1.2, 6.2], y: [-0.6, 5.3], u: 46, s: [[[0, 0], [6, 0], "n"], [[0, 0], [0, 5.2], "n"], [[0, 0], [1, 1], "b"], [[1, 1], [2, 1.75], "b"], [[2, 1.75], [3, 3.25], "b"], [[3, 3.25], [4, 4.25], "b"], [[4, 4.25], [5, 5], "b"], [[0, 2.5], [2.5, 2.5], "r-"], [[2.5, 2.5], [2.5, 0], "r-"]], t: [...[6, 8, 10, 12, 14, 16].map((a, i) => [i, -0.4, a, "n", "gd"]), ...[20, 40, 60, 80, 100].map((a, i) => [-0.6, i + 0.9, a + " %", "n", "gd"]), [2.5, -0.4, "11", "r"]], l: "Courbe des fréquences cumulées croissantes. La médiane se lit à 50 %."})}

**c)** $m\approx10+2\times\frac{50-35}{30}=11$.

**4) a)** La somme des $20$ notes est $216,1$ : la moyenne est $10,805$, soit environ $10,8$. Rangées, la 10e et la 11e notes sont $10,8$ et $11$ : la médiane est $10,9$.

**b)** L'estimation par les classes ($11$) est très proche de la vraie médiane ($10,9$). Avec les centres des classes, on trouverait aussi une moyenne de $10,9$, proche de $10,8$. Le regroupement en classes fait perdre très peu de précision ici.

# = Exercices et problèmes : maîtriser

# 4 | 196 | Lire un histogramme de salaires
a) (La légende imprime « [400,4500[ » : il faut lire $[400\,;450[$.)

| Classe | Effectif | Effectif cumulé |
| [350 ; 400[ | 6 | 6 |
| [400 ; 450[ | 22 | 28 |
| [450 ; 500[ | 36 | 64 |
| [500 ; 550[ | 24 | 88 |
| [550 ; 600[ | 12 | 100 |
| [600 ; 650[ | 10 | 110 |

b) Avec les centres $375,425,475,525,575,625$ : $\overline x=\frac{54\,450}{110}=495$ dinars.

c) $\frac n2=55$, dans la classe $[450\,;500[$ : $m\approx450+50\times\frac{55-28}{36}=487,5$ dinars.

# 5 | 196 | Âge moyen d'un groupe
Il y a $36$ hommes et $24$ femmes : $\frac{36\times28+24\times22}{60}=\frac{1536}{60}=25,6$ ans.

# 6 | 197 | Ventes de téléviseurs
$\overline x=\frac{15+20+18+17+22+15}6=\frac{107}6\approx17,8$ postes par mois.

Moyenne des carrés : $\frac{225+400+324+289+484+225}6=\frac{1947}6=324,5$. $V=324,5-\left(\frac{107}6\right)^2\approx6,47$ et $\sigma\approx2,5$.

# 7 | 197 | Revenus pétroliers de deux pays
**1) a)** Algérie : $\frac{9600}{10497}\approx0,91$, donc l'indice de 1991 est $91$. Libye : $\frac{10000}{11500}\approx0,87$, donc l'indice est $87$.

**b)** Chaque coefficient est calculé par rapport à 1990 ; l'indice est ce coefficient multiplié par $100$.

| Année | Coef. Algérie | Indice | Coef. Libye | Indice |
| 1990 | 1 | 100 | 1 | 100 |
| 1991 | 0,91 | 91 | 0,87 | 87 |
| 1992 | 0,75 | 75 | 0,81 | 81 |
| 1993 | 0,66 | 66 | 0,67 | 67 |
| 1994 | 0,60 | 60 | 0,62 | 62 |
| 1995 | 0,66 | 66 | 0,68 | 68 |
| 1996 | 0,87 | 87 | 0,83 | 83 |
| 1997 | 0,84 | 84 | 0,77 | 77 |
| 1998 | 0,54 | 54 | 0,49 | 49 |
| 1999 | 0,72 | 72 | 0,67 | 67 |

**2)** Le tableau va jusqu'en 1999 : on trace la courbe de 1990 à 1999.

${G10.ligne(["90", "91", "92", "93", "94", "95", "96", "97", "98", "99"], [40, 100, 10], [["v", [100, 91, 75, 66, 60, 66, 87, 84, 54, 72]], ["r", [100, 87, 81, 67, 62, 68, 83, 77, 49, 67]]], "Indices, base 100 en 1990 : Algérie en vert, Libye en rouge.")}

Les deux pays suivent la même évolution : une baisse jusqu'en 1994, une remontée jusqu'en 1996, puis une chute en 1998.

# 8 | 197 | Production de pétrole de l'OPEP
**1)** Pour 1988 : $\frac{1065}{944}\approx1,13$, donc l'indice est $113$.

| Année | Coefficient | Indice |
| 1987 | 1 | 100 |
| 1988 | 1,13 | 113 |
| 1989 | 1,20 | 120 |
| 1990 | 1,31 | 131 |
| 1991 | 1,30 | 130 |
| 1992 | 1,37 | 137 |
| 1993 | 1,40 | 140 |
| 1994 | 1,41 | 141 |
| 1995 | 1,45 | 145 |
| 1996 | 1,49 | 149 |
| 1997 | 1,51 | 151 |

**2)** Diagramme de la production, en millions de tonnes :

${(() => { const v = [944, 1065, 1137, 1232, 1231, 1297, 1322, 1333, 1368, 1408, 1423]; return LY.F({x: [-0.9, 11], y: [-0.6, 4.6], u: 40, s: [[[0, 0], [10.8, 0], "n"], [[0, 0], [0, 4.5], "n"], ...[500, 1000, 1500].map(y => [[0, y / 350], [10.8, y / 350], "g", "gr"])], poly: v.map((y, i) => [[[i + 0.1, 0], [i + 0.6, 0], [i + 0.6, y / 350], [i + 0.1, y / 350]], "b"]), t: [...v.map((_, i) => [i + 0.35, -0.42, 87 + i, "n", "gd"]), ...[0, 500, 1000, 1500].map(y => [-0.5, y / 350 - 0.1, y, "n", "gd"])]}); })()}

**3)** Courbe des indices, base $100$ en 1987 :

${G10.ligne(["87", "88", "89", "90", "91", "92", "93", "94", "95", "96", "97"], [100, 160, 10], [["b", [100, 113, 120, 131, 130, 137, 140, 141, 145, 149, 151]]])}

La production a augmenté d'environ $51\,\%$ en dix ans.

# 9 | 197 | Loyer moyen
**1)** Il y a $55$ appartements : $\frac{5\times100+10\times120+30\times150+10\times200}{55}=\frac{8200}{55}\approx149,09$ dinars.

**2)** On utilise l'effet d'une transformation $ax+b$ sur la moyenne.
- a) $149,09+10=159,09$ dinars.
- b) $149,09\times1,05\approx156,55$ dinars.

# 10 | 197 | Âge moyen dans deux classes
a) On compte en mois au-dessus de $17$ ans : $\frac{24\times8+12\times2}{36}=\frac{216}{36}=6$. L'âge moyen est **17 ans et 6 mois**.

b) Soit $f$ le nombre de filles et $35-f$ celui des garçons : $$\frac{2f+7(35-f)}{35}=4\iff245-5f=140\iff f=21$$ Il y a **21 filles et 14 garçons**.

# 11 | 198 | Trois classes, un même devoir
Chaque classe a $30$ élèves. La médiane est la moyenne des 15e et 16e notes. $Q_1$ est la 8e note (il en faut au moins $7,5$) et $Q_3$ la 23e (au moins $22,5$).

**1)**

| Classe | Mode | Médiane | Q₁ | Q₃ | Écart interquartile |
| 2e SC₁ | 10 | 10,5 | 6 | 15 | 9 |
| 2e SC₂ | 10 | 10,5 | 8 | 15 | 7 |
| 2e SC₃ | 10 | 10,5 | 9 | 13 | 4 |

**2)**

${G10.boites([["2e SC₁", 4, 6, 10.5, 15, 18, "r"], ["2e SC₂", 4, 8, 10.5, 15, 18, "b"], ["2e SC₃", 4, 9, 10.5, 13, 18, "v"]], [4, 18, 2])}

Les trois classes ont les mêmes extrêmes et la même médiane, mais des boîtes différentes. La classe 3 est la plus homogène. La classe 1 est la plus dispersée : beaucoup de notes faibles et beaucoup de notes élevées.

**3)** Dans les trois classes, la somme des notes est $330$, donc $m=11$.

| Classe | m | σ | Intervalle | Élèves | Pourcentage |
| 2e SC₁ | 11 | 4,70 | [6,30 ; 15,70[ | 16 | 53,3 % |
| 2e SC₂ | 11 | 4,07 | [6,93 ; 15,07[ | 20 | 66,7 % |
| 2e SC₃ | 11 | 2,88 | [8,12 ; 13,88[ | 20 | 66,7 % |

L'écart-type confirme la lecture des boîtes : même moyenne, dispersion très différente.

# 12 | 198 | Comparer deux régimes
a) Centres des classes : $1,3,5,7,9,11$.
- Régime A : $\overline x=\frac{530}{100}=5,3$ kg, $V=33,96-28,09=5,87$ et $\sigma\approx2,42$ kg.
- Régime B : $\overline x=\frac{430}{100}=4,3$ kg, $V=28,52-18,49=10,03$ et $\sigma\approx3,17$ kg.

b) Le régime A fait perdre un kilo de plus en moyenne, et ses résultats sont plus réguliers. Avec le régime B, un tiers des personnes ont perdu moins de $2$ kg. Le régime A paraît donc plus efficace et plus fiable. Le régime B donne pourtant un peu plus de très fortes pertes : $17$ personnes à $8$ kg ou plus, contre $12$ pour A.

# 13 | 198 | Mathématiques et physique
Il y a $33$ notes dans chaque matière.

a) Mathématiques : somme $334$, $\overline x\approx10,12$ et $\sigma\approx1,55$. Physique : somme $335$, $\overline x\approx10,15$ et $\sigma\approx3,48$.

b) Mathématiques : l'intervalle est environ $[8,57\,;11,67]$. Il contient les notes $9$, $10$ et $11$, soit $21$ élèves : $63,6\,\%$.

Physique : l'intervalle est environ $[6,67\,;13,63]$. Il contient les notes de $7$ à $13$, soit $23$ élèves : $69,7\,\%$.

c) La médiane est la 17e note, $Q_1$ la 9e et $Q_3$ la 25e.

| Matière | Min | Q₁ | Médiane | Q₃ | Max |
| Mathématiques | 7 | 9 | 10 | 11 | 14 |
| Physique | 4 | 8 | 10 | 12 | 18 |

${G10.boites([["Maths", 7, 9, 10, 11, 14, "b"], ["Physique", 4, 8, 10, 12, 18, "r"]], [4, 18, 2])}

La classe a le même niveau moyen dans les deux matières. En mathématiques, les élèves sont très proches les uns des autres. En physique, les écarts sont plus grands : certains sont en difficulté, d'autres excellents.
`});
