(() => {
const trio = LEW([
  {a: [["C", 0, 0], ["H", 0, 1], ["H", -1, 0], ["H", 1, 0], ["H", 0, -1]], b: [[0, 1], [0, 2], [0, 3], [0, 4]], t: "<b>méthane</b> CH₄<br>angles de 109°"},
  {a: [["C", 0, 0], ["C", 1.1, 0], ["H", -.7, .85], ["H", -.7, -.85], ["H", 1.8, .85], ["H", 1.8, -.85]], b: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], t: "<b>éthène</b> C₂H₄<br>angles de 120°, molécule plane"},
  {a: [["H", -1, 0], ["C", 0, 0], ["C", 1.1, 0], ["H", 2.1, 0]], b: [[0, 1], [1, 2, 3], [2, 3]], t: "<b>éthyne</b> C₂H₂<br>angles de 180°, molécule linéaire"}
], "Le plus simple de chaque famille. Le méthane est en réalité un tétraèdre, il n’est pas plat.");
const ZE = SVG(560, 200, [[0, 1], [290, 0]].map(([d, z]) => {
  const X = x => x + d, g = (x, y, t, c) => TX(X(x), y, t, `taille=18 style="fill:${c}"`), R = "#d64545", N = "#2b2350";
  return LI(X(108), 80, X(152), 80) + LI(X(108), 87, X(152), 87) + LI(X(88), 72, X(66), 48) + LI(X(88), 95, X(66), 119) + LI(X(172), 72, X(194), 48) + LI(X(172), 95, X(194), 119)
    + TX(X(97), 90, "C", "taille=18") + TX(X(163), 90, "C", "taille=18") + g(52, 42, "CH₃", R) + g(56, 137, "H", N) + (z ? g(210, 42, "CH₃", R) + g(204, 137, "H", N) : g(204, 42, "H", N) + g(210, 137, "CH₃", R))
    + TX(X(130), 178, z ? "Z : du même côté" : "E : de côtés opposés", "taille=16");
}).join(""), "Les deux formes du but-2-ène. La double liaison ne tourne pas, donc elles sont différentes.");
const num = SVG(520, 190, [["CH₃", 6], ["CH₂", 5], ["CH", 4], ["CH", 3], ["CH", 2], ["CH₃", 1]].map(([t, n], i) => TX(50 + i * 84, 85, t, "taille=19") + `<circle cx="${50 + i * 84}" cy="46" r="13" fill="#7a3ea8"/>` + TX(50 + i * 84, 51, n, 'taille=15 style="fill:#fff"') + (i < 5 ? (i === 3 ? LI(320, 75, 368, 75, "#2f6fd6", 3) + LI(320, 83, 368, 83, "#2f6fd6", 3) : LI(72 + i * 84, 79, 112 + i * 84, 79)) : "")).join("")
  + LI(214, 95, 214, 122, "#d64545", 3) + TX(224, 143, "CH₃", 'taille=19 style="fill:#d64545"') + TX(224, 172, "méthyle, sur le carbone 4", 'taille=15 style="fill:#d64545"') + TX(430, 122, "double liaison", 'taille=15 style="fill:#2f6fd6"') + TX(430, 141, "à partir du carbone 2", 'taille=15 style="fill:#2f6fd6"'), "4-méthylhex-2-ène : 6 carbones (hex), une double liaison en 2 (2-ène), un méthyle en 4.");
LY.page({id: "c3-01", cours: CH`
# L’essentiel d’abord
Un **hydrocarbure** ne contient que du carbone et de l’hydrogène. Pour dessiner ces molécules, une seule règle suffit : le carbone fait toujours **4 liaisons**, l’hydrogène **une seule**. Pour les nommer, on compte les carbones de la plus longue chaîne et on repère ce qui est accroché dessus.

# Trois familles

| Famille | Liaison entre carbones | Formule | Chaîne |
| **Alcanes** | toutes simples | $\mathrm{C}_n\mathrm{H}_{2n+2}$ | saturée |
| **Éthènes** (alcènes) | une double | $\mathrm{C}_n\mathrm{H}_{2n}$ | insaturée |
| **Éthynes** (alcynes) | une triple | $\mathrm{C}_n\mathrm{H}_{2n-2}$ | insaturée |

${trio}

> - **Saturée** : il n’y a que des liaisons simples entre les carbones.
> - **Insaturée** : il y a au moins une liaison double ou triple.
> - **Aliphatique** : la chaîne est ouverte, elle ne forme pas de cycle.

Exemple avec $n = 3$ : l’alcane est @C3H8@, l’éthène @C3H6@, l’éthyne @C3H4@.

# Écrire une molécule

Prenons le butane, à 4 carbones.

- **Formule brute** : @C4H10@. On compte seulement les atomes.
- **Formule développée** : on dessine toutes les liaisons.
- **Formule semi-développée** : @CH3-CH2-CH2-CH3@. On dessine seulement les liaisons entre carbones.

? Pour placer les hydrogènes, je compte les liaisons déjà faites par chaque carbone, et je complète à 4 :
- 1 liaison avec un carbone : @CH3@
- 2 liaisons : @CH2@
- 3 liaisons : @CH@
- 4 liaisons : @C@

! Une double liaison compte pour **2**, une triple pour **3**. Dans @CH2=CH2@, chaque carbone a bien 4 liaisons.

# Les isomères

Deux **isomères** ont la même formule brute, mais des formules semi-développées différentes. Ce sont deux corps différents.

**Isomères de chaîne** : la chaîne est droite ou ramifiée.

${SD(["CH3-CH2-CH2-CH3 | butane", "CH3-CH(CH3)-CH3 | 2-méthylpropane"], "Deux isomères de chaîne de formule C₄H₁₀.")}

**Isomères de position** : la chaîne est la même, la double (ou triple) liaison change de place.

${SD(["CH2=CH-CH2-CH3 | but-1-ène", "CH3-CH=CH-CH3 | but-2-ène"], "Deux isomères de position de formule C₄H₈.")}

**Isomères Z et E** : la molécule tourne librement autour d’une liaison simple, mais pas autour d’une double.

${ZE}

! Il n’y a pas de Z et E si l’un des carbones de la double liaison porte deux groupes identiques. Par exemple @CH2=CH-CH3@ n’en a pas.

# Donner un nom

Il faut connaître par cœur les huit premiers alcanes :

| 1 carbone | 2 | 3 | 4 |
| **méth** | **éth** | **prop** | **but** |
| 5 carbones | 6 | 7 | 8 |
| **pent** | **hex** | **hept** | **oct** |

On ajoute **ane** pour un alcane, **ène** pour un éthène, **yne** pour un éthyne. Un groupe accroché à la chaîne finit par **yle** : @CH3@ est le méthyle, @CH2-CH3@ est l’éthyle.

? - Je cherche la chaîne **la plus longue**. S’il y a une liaison multiple, la chaîne doit la contenir.
- Je numérote à partir du bon bout. La liaison multiple doit avoir le plus **petit** numéro. Pour un alcane, ce sont les groupes.
- J’écris les groupes par ordre alphabétique, chacun avec son numéro.
- Je finis par le nom de la chaîne, avec le numéro de la liaison multiple.
- Si un groupe est répété, j’écris di, tri, tétra : 2,3-**di**méthyl.

${num}

! La chaîne la plus longue n’est pas toujours dessinée en ligne droite. Il faut aussi suivre les branches.

# Du nom à la formule

Je lis le nom **par la fin**. Pour 2,2-diméthylbutane :

- **butane** : je dessine 4 carbones reliés par des liaisons simples ;
- **2,2-diméthyl** : j’accroche deux @CH3@ sur le carbone 2 ;
- je complète avec des H pour avoir 4 liaisons par carbone.

${SD(["CH3-C(CH3)(CH3)-CH2-CH3 | 2,2-diméthylbutane"])}
`, ex: CH`
# = Vérifier ses acquis

# Questions A | 188 | Phrases à compléter
- … sont des **hydrocarbures**.
- Alcanes : **saturés**, de formule $\mathrm{C}_n\mathrm{H}_{2n+2}$.
- Éthènes : **insaturés**, $\mathrm{C}_n\mathrm{H}_{2n}$, au moins une liaison **double**.
- Éthynes : **insaturés**, $\mathrm{C}_n\mathrm{H}_{2n-2}$, au moins une liaison **triple**.
- La chaîne principale renferme toujours la liaison **double** ou la liaison **triple**.
- … l’indice le plus **petit**.
- … des formules **semi-développées** différentes sont des **isomères**.

# Questions B | 188 | Choix multiples
- **1 : b.** La chaîne peut être ramifiée, et on numérote du côté qui donne les plus petits indices.
- **2 : c.**
- **3 : b et c.** Autour de la triple liaison, les angles sont de 180°.

# = Utiliser ses acquis

# 1 | 188 | Trois hydrocarbures à 3 carbones
| | Famille | Chaîne | Formule | Nom |
| **A** : @C3H8@ | $\mathrm{C}_n\mathrm{H}_{2n+2}$ | saturé | @CH3-CH2-CH3@ | propane |
| **B** : @C3H6@ | $\mathrm{C}_n\mathrm{H}_{2n}$ | insaturé | @CH2=CH-CH3@ | propène |
| **C** : @C3H4@ | $\mathrm{C}_n\mathrm{H}_{2n-2}$ | insaturé | @CH#C-CH3@ | propyne |

# 2 | 189 | Nommer et dessiner des alcanes
**1.**

- @A1@ : 3 carbones en ligne, deux méthyles sur le carbone 2. **2,2-diméthylpropane**.
- @A2@ : 5 carbones en ligne, un méthyle en 2, un autre en 4. **2,4-diméthylpentane**.
- @A3@ : **propane**.
- @A4@ : la chaîne la plus longue passe par la branche @CH2-CH3@. Elle a 5 carbones : **2,3-diméthylpentane**.

**2.**

${SD(["CH3-CH(CH3)-CH2-CH3 | <b>a.</b> 2-méthylbutane", "CH3-CH2-CH(CH3)-CH2-CH3 | <b>b.</b> 3-méthylpentane", "CH3-CH(CH3)-CH2-CH(CH2-CH3)-CH2-CH3 | <b>c.</b> 4-éthyl-2-méthylhexane", "CH3-C(CH3)(CH3)-CH(CH3)-CH(CH3)-CH3 | <b>d.</b> 2,2,3,4-tétraméthylpentane"])}

# 3 | 189 | Nommer des éthènes et des éthynes
**1.** On numérote du côté le plus proche de la double liaison.

- **a. 3-méthylbut-1-ène**
- **b. 4-méthylpent-2-ène**
- **c. but-2-ène**
- **d. 3-éthylhex-1-ène.** La chaîne principale doit contenir la double liaison, qui est dans la branche.

**2.** Même règle avec la triple liaison.

- **a. 4-méthylhex-2-yne.** La chaîne la plus longue passe par la branche @CH2-CH3@.
- **b. pent-1-yne**
- **c. 3,3-diméthylbut-1-yne**
- **d. 4,4-diméthylpent-2-yne**

# 4 | 189 | Du nom à la formule
${SD(["CH2=CH-CH2-CH3 | <b>1.</b> but-1-ène", "CH3-C#C-CH2-CH2-CH3 | <b>2.</b> hex-2-yne", "CH3-CH2-CH=CH-CH2-CH2-CH2-CH3 | <b>3.</b> oct-3-ène", "CH2=CH-CH(CH3)-CH3 | <b>4.</b> 3-méthylbut-1-ène"])}

# = Pour une synthèse

# Synthèse 1 | 190 | Trouver la formule par la masse molaire
**1.** On écrit la masse molaire avec $n$ carbones.

- **A** : $12n + 2n + 2 = 72$, donc $14n = 70$ et $n = 5$ : @C5H12@.
- **B** : $14n = 56$, donc $n = 4$ : @C4H8@.
- **C** : $14n - 2 = 68$, donc $14n = 70$ et $n = 5$ : @C5H8@.

**2. a.** Trois isomères pour A :

${SD(["CH3-CH2-CH2-CH2-CH3 | pentane", "CH3-CH(CH3)-CH2-CH3 | 2-méthylbutane", "CH3-C(CH3)(CH3)-CH3 | 2,2-diméthylpropane"])}

**b.** Trois formules pour B. Le but-2-ène existe en plus sous deux formes, Z et E.

${SD(["CH2=CH-CH2-CH3 | but-1-ène", "CH3-CH=CH-CH3 | but-2-ène", "CH2=C(CH3)-CH3 | 2-méthylpropène"])}

Le manuel écrit aussi 2-méthylprop-1-ène : c’est le même corps.

**c.** Trois isomères pour C :

${SD(["CH#C-CH2-CH2-CH3 | pent-1-yne", "CH3-C#C-CH2-CH3 | pent-2-yne", "CH#C-CH(CH3)-CH3 | 3-méthylbut-1-yne"])}

# Synthèse 2 | 190 | Noms, familles et isomères linéaires
**1.** et **2.**

| | Nom | Formule brute | Famille |
| **a** | 2-méthylhept-2-ène | @C8H16@ | éthène |
| **b** | 2,4-diméthylhex-2-ène | @C8H16@ | éthène |
| **c** | 2,5-diméthylhex-3-yne | @C8H14@ | éthyne |
| **d** | 4-méthylhept-2-yne | @C8H14@ | éthyne |

**3.** a et b ont la même formule brute, donc les mêmes isomères linéaires :

${SD(["CH2=CH-CH2-CH2-CH2-CH2-CH2-CH3 | oct-1-ène", "CH3-CH=CH-CH2-CH2-CH2-CH2-CH3 | oct-2-ène", "CH3-CH2-CH=CH-CH2-CH2-CH2-CH3 | oct-3-ène", "CH3-CH2-CH2-CH=CH-CH2-CH2-CH3 | oct-4-ène"])}

Les oct-2, 3 et 4-ènes existent sous les formes Z et E.

De même pour c et d :

${SD(["CH#C-CH2-CH2-CH2-CH2-CH2-CH3 | oct-1-yne", "CH3-C#C-CH2-CH2-CH2-CH2-CH3 | oct-2-yne", "CH3-CH2-C#C-CH2-CH2-CH2-CH3 | oct-3-yne", "CH3-CH2-CH2-C#C-CH2-CH2-CH3 | oct-4-yne"])}
`});
})();
