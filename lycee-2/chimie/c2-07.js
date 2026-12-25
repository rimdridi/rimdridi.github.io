(() => {
const C = ["#d8342b", "#e2552b", "#ea772c", "#f0982e", "#f3b631", "#efcf38", "#c9cf40", "#6fbf4f", "#45ad7c", "#3a98a8", "#3a7fc4", "#3f67c4", "#4a52b4", "#53429f", "#59358a"];
const ech = SVG(620, 160, C.map((c, i) => `<rect x="${10 + i * 40}" y="50" width="40" height="38" fill="${c}"/>` + TX(30 + i * 40, 75, i, "taille=16")).join("") + TX(150, 36, "ACIDE", "taille=16") + TX(310, 36, "neutre", "taille=14") + TX(470, 36, "BASIQUE", "taille=16") + [[2.2, "citron"], [3.5, "orange"], [6.6, "lait"], [10.6, "ammoniaque"], [13, "soude 0,1 M"]].map(([p, t]) => LI(30 + p * 40, 90, 30 + p * 40, 104) + TX(30 + p * 40, 120, t, "taille=13")).join("") + TX(120, 148, "← plus acide", "taille=14") + TX(500, 148, "plus basique →", "taille=14"), "L’échelle de pH à 25 °C, avec quelques produits courants.");
LY.page({id: "c2-07", cours: CH`
# L’essentiel d’abord
Écrire $10^{-3}$ ou $10^{-11}$ n’est pas pratique. On a donc inventé le **pH** : on garde seulement l’exposant, sans le signe moins. Si $@[H3O+]@ = 10^{-3}\molL$, le pH est **3**. En dessous de 7, c’est acide ; au-dessus, c’est basique (à 25 °C).

${ech}

# La définition

> $$@[H3O+]@ = 10^{-pH}$$

Cette relation s’utilise pour des solutions diluées, de concentration comprise entre $10^{-6}$ et $5\e{-2}\molL$.

| pH à 25 °C | $@[H3O+]@$ | Solution |
| $pH < 7$ | plus grande que $10^{-7}$ | acide |
| $pH = 7$ | égale à $10^{-7}$ | neutre |
| $pH > 7$ | plus petite que $10^{-7}$ | basique |

! Plus le pH est **petit**, plus la solution est **acide**. Et une unité de pH, c’est un facteur 10 : une solution de pH 3 contient dix fois plus de @H3O+@ qu’une solution de pH 4.

# Mesurer le pH

- Le **papier pH** : une goutte de solution, on compare la couleur obtenue à celles de la boîte. C’est rapide mais peu précis.
- Le **pH-mètre** : une sonde plongée dans la solution. C’est précis, à 0,1 ou 0,01 près. On l’étalonne d’abord, et on rince la sonde à l’eau distillée entre deux mesures.

# Passer du pH aux molarités

? Du pH vers les ions :
- $@[H3O+]@ = 10^{-pH}$ ;
- puis $@[OH-]@ = \dfrac{10^{-14}}{@[H3O+]@}$.

? Des ions vers le pH :
- je cherche d’abord $@[H3O+]@$, même si l’énoncé donne $@[OH-]@$ ;
- je l’écris sous la forme $10^{-pH}$ et je lis l’exposant.

Exemple avec un nombre devant : $@[H3O+]@ = 4\e{-4}$, sachant que $4 \approx 10^{0,6}$. Alors $@[H3O+]@ = 10^{0,6} \times 10^{-4} = 10^{-3,4}$, donc $pH = 3,4$.

# Diluer une solution

Ajouter de l’eau rapproche le pH de 7, dans tous les cas :

- solution **acide** : il y a moins de @H3O+@ par litre, le pH **augmente** ;
- solution **basique** : il y a moins de @OH-@ par litre, le pH **diminue**.

! Diluer un acide ne le rend jamais basique. Le pH s’approche de 7 sans le dépasser.
`, ex: CH`
# = Activité du cours

# Application | 140 | Tableau à compléter
| Solution à 25 °C | Eau pure | Acide chlorhydrique $10^{-2}$ M | Soude $10^{-2}$ M |
| $@[H3O+]@$ en mol·L⁻¹ | $10^{-7}$ | $10^{-2}$ | $10^{-12}$ |
| $@[OH-]@$ en mol·L⁻¹ | $10^{-7}$ | $10^{-12}$ | $10^{-2}$ |
| pH | 7 | 2 | 12 |

# = Vérifier ses acquis

# Questions A | 147 | Questions de cours
**1. a.** … une solution **acide**.

**b.** … une solution **neutre** a un pH = 7.

**c.** … une solution **basique**.

**2.**

- **a. Vrai.**
- **b. Vrai.**
- **c. Vrai.** La précision « à 25 °C » est importante.
- **d. Faux.** Plus le pH est grand, plus la solution est basique.

# Questions B | 147 | Choix multiples
- **1 : a.** L’affirmation b est fausse, car $10^{-pH}$ donne @[H3O+]@ et non @[OH-]@. Pour c, l’échelle utilisée à 25 °C commence à 0 et pas à −14 : $0 \leq pH \leq 14$.
- **2 : b.** Les ions métalliques précipitent avec @OH-@. Il y a moins de @OH-@, donc le pH **diminue**.

# = Utiliser ses acquis

# 1 | 147 | Du pH aux ions, et l’inverse
**1.** $@[H3O+]@ = 10^{-4}$, donc $pH = 4$ et $@[OH-]@ = \dfrac{10^{-14}}{10^{-4}} = 10^{-10}\molL$.

**2.** $@[H3O+]@ = \dfrac{10^{-14}}{10^{-4}} = 10^{-10}\molL$, donc $pH = 10$.

**3.** $@[H3O+]@ = 10^{-12}\molL$ et $@[OH-]@ = \dfrac{10^{-14}}{10^{-12}} = 10^{-2}\molL$.

# 2 | 147 | Mille fois plus d’ions
**a.** $@[H3O+]@ = 10^3 \times @[OH-]@$, donc $@[OH-]@ = @[H3O+]@ \times 10^{-3}$. Je remplace dans le produit :

$$@[H3O+]@^2 \times 10^{-3} = 10^{-14} \qquad @[H3O+]@^2 = 10^{-11} \qquad @[H3O+]@ = 10^{-5,5}$$

Donc $pH = 5,5$ : solution acide.

**b.** $@[OH-]@ = 10^3 \times @[H3O+]@$, donc $@[H3O+]@^2 = 10^{-17}$ et $@[H3O+]@ = 10^{-8,5}$. Le pH est **8,5** : solution basique.

# 3 | 148 | Diluer une soude
À pH 11 : $@[OH-]@ = 10^{-3}\molL$. À pH 10 : $@[OH-]@ = 10^{-4}\molL$. Il faut diluer **10 fois**.

Je prélève $\dfrac{1\Li}{10} = 100\mL$ de S₁ avec une pipette jaugée, je les verse dans une fiole jaugée de 1 L, je complète avec de l’eau distillée jusqu’au trait et j’agite.

# 4 | 148 | Classer quatre solutions
**1.** Acidité croissante, c’est pH décroissant : **D (12), C (9,5), A (8), B (3)**.

**2.**

| Solution | pH | $@[H3O+]@$ en mol·L⁻¹ | $@[OH-]@$ en mol·L⁻¹ |
| A | 8 | $10^{-8}$ | $10^{-6}$ |
| B | 3 | $10^{-3}$ | $10^{-11}$ |
| C | 9,5 | $10^{-9,5} \approx 3,2\e{-10}$ | $10^{-4,5} \approx 3,2\e{-5}$ |
| D | 12 | $10^{-12}$ | $10^{-2}$ |

# = Pour une synthèse

# Synthèse 1 | 148 | L’eau pure à 60 °C
**1.** Dans l’eau pure, les deux molarités sont égales : $@[H3O+]@^2 = 10^{-13}$, donc $@[H3O+]@ = @[OH-]@ = 10^{-6,5} \approx 3,2\e{-7}\molL$.

**2.** $pH = 6,5$. L’eau est pourtant **neutre**, car il y a autant de @H3O+@ que de @OH-@. Le pH neutre vaut 7 seulement à 25 °C.

# Synthèse 2 | 148 | Mélange de deux soudes
**1. a.** $n(@OH-@) = 10^{-3} \times 0,1 + 10^{-4} \times 0,2 = 1,2\e{-4}\mol$.

**b.** Volume total 0,3 L : $@[OH-]@ = \dfrac{1,2\e{-4}}{0,3} = 4\e{-4}\molL$.

**c.** $@[H3O+]@ = \dfrac{10^{-14}}{4\e{-4}} = 0,25\e{-10} = 2,5\e{-11}\molL$.

**2. a.** S₁ : $@[H3O+]@ = \dfrac{10^{-14}}{10^{-3}} = 10^{-11}$, pH = 11. S₂ : $@[H3O+]@ = 10^{-10}$, pH = 10.

S : $0,25 = 10^{-0,6}$, donc $@[H3O+]@ = 10^{-0,6} \times 10^{-10} = 10^{-10,6}$ et pH = 10,6.

**b.** Basicité croissante, c’est pH croissant : **S₂ (10), S (10,6), S₁ (11)**.

# Synthèse 3 | 148 | L’ammoniac
**1.** $@[H3O+]@ = 10^{-11}\molL$.

**2.** $@[OH-]@ = \dfrac{10^{-14}}{10^{-11}} = 10^{-3}\molL$.

**3.** $n = \dfrac{2,4}{24} = 0,1\mol$ dans 1 L : $C = 0,1\molL$. On remarque que $@[OH-]@ < C$ : l’ammoniac est peu ionisé.

**4.** La solution basique est diluée : le pH **diminue** et se rapproche de 7.

# Synthèse 4 | 149 | HCl, dilution et mélange
**1. a.** @HCl(g) + H2O -> H3O+ + Cl-@

**b.** $@[H3O+]@ = 10^{-2}\molL$ et $@[OH-]@ = 10^{-12}\molL$.

**c.** @HCl@ est fort, donc $C = @[H3O+]@ = 10^{-2}\molL$.

**2. a.** $n = 10^{-2} \times 0,4 = 4\e{-3}\mol$. L’énoncé ne rappelle pas le volume molaire. Avec $V_M = 24\Lmol$, comme dans l’exercice précédent : $V = 4\e{-3} \times 24 = 0,096\Li = 96\cm$.

**b.** Le pH **augmente** et se rapproche de 7.

**3. a.** @HNO3 + H2O -> H3O+ + NO3-@

**b.** Volume total : 50 cm³ = 0,05 L.

- @HCl@ : $10^{-2} \times 0,03 = 3\e{-4}\mol$. @HNO3@ : $10^{-3} \times 0,02 = 2\e{-5}\mol$.
- $@[H3O+]@ = \dfrac{3\e{-4} + 2\e{-5}}{0,05} = 6,4\e{-3}\molL$
- $@[Cl-]@ = \dfrac{3\e{-4}}{0,05} = 6\e{-3}\molL$
- $@[NO3-]@ = \dfrac{2\e{-5}}{0,05} = 4\e{-4}\molL$
- $@[OH-]@ = \dfrac{10^{-14}}{6,4\e{-3}} \approx 1,6\e{-12}\molL$

**c.** $6,4 \approx 10^{0,8}$, donc $@[H3O+]@ = 10^{0,8} \times 10^{-3} = 10^{-2,2}$ et **pH = 2,2**.
`});
})();
