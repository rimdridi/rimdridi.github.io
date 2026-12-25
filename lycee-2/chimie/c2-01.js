(() => {
const circuit = (x, l, on) => `<g transform="translate(${x} 0)"><path d="M65 105V30H95M135 30H185V105M185 105M65 105" stroke="#2b2350" stroke-width="2" fill="none"/><circle cx="115" cy="30" r="17" fill="${on ? "#ffd84d" : "#fff"}" stroke="#2b2350" stroke-width="2"/>${LI(103, 18, 127, 42)}${LI(127, 18, 103, 42)}<path d="M45 80V165H205V80" fill="none" stroke="#2b2350" stroke-width="2"/><path d="M46 100H204V164H46z" fill="#cfe6f7"/>${LI(75, 90, 75, 150, "#5d557e", 7)}${LI(175, 90, 175, 150, "#5d557e", 7)}<path d="M65 100L75 92M185 100L175 92" stroke="#2b2350" stroke-width="2"/>${on ? ["+", "−", "+", "−", "+"].map((s, i) => `<circle cx="${95 + i * 15}" cy="${120 + (i % 2) * 22}" r="8" fill="${s === "+" ? "#d64545" : "#2f6fd6"}"/>` + TX(95 + i * 15, 125 + (i % 2) * 22, s, 'taille=13 style="fill:#fff"')).join("") : ""}${TX(125, 188, l)}</g>`;
const fig = SVG(500, 200, circuit(0, "Eau + sucre : pas d’ions", 0) + circuit(245, "Eau + sel : des ions", 1), "La lampe s’allume seulement si la solution contient assez d’ions (en rouge et en bleu) pour transporter le courant.");
LY.page({id: "c2-01", cours: CH`
# L’essentiel d’abord
L’eau pure conduit très mal le courant. Si on y met du sel, elle conduit bien ; si on y met du sucre, non. La différence : le sel donne des **ions** dans l’eau, le sucre n’en donne pas. Le sel est un **électrolyte**.

${fig}

# Rappel : solvant, soluté, solution

- Le **solvant** est le liquide qui dissout : l’eau.
- Le **soluté** est le corps dissous : le sel, le sucre.
- Le mélange obtenu est une **solution**. Si le solvant est l’eau, elle est **aqueuse**.

Une solution est toujours électriquement **neutre** : elle a autant de charges + que de charges −.

# Qu’est-ce qu’un électrolyte ?

> Un **électrolyte** est un corps composé dont la solution aqueuse conduit **mieux** le courant que l’eau pure.

- Électrolytes : @NaCl@, @KCl@, @CuCl2@, @CuSO4@, @KMnO4@.
- Non électrolytes : le sucre, l’éthanol.

# Le courant dans une solution : un déplacement d’ions

- Les ions positifs, ou **cations**, vont vers la **cathode**, reliée au pôle − du générateur.
- Les ions négatifs, ou **anions**, vont vers l’**anode**, reliée au pôle +.

On peut le voir : la couleur bleue de @Cu^2+@ avance vers le pôle −, la couleur orangée de @Cr2O7^2-@ avance vers le pôle +.

# Deux façons de dire la concentration

$$C = \frac{m}{V}\ \text{(concentration massique, en g·L⁻¹)} \qquad C = \frac{n}{V}\ \text{(concentration molaire, en mol·L⁻¹)}$$

Et on se rappelle que $n = \dfrac{m}{M}$, donc $C = \dfrac{m}{M \cdot V}$.

! Le volume V se met toujours en **litres** : $200\mL = 200\cm = 0,2\Li$.

# La concentration du soluté et celle des ions

Le crochet @[Na+]@ désigne la **molarité de l’ion** @Na+@. Elle n’est pas toujours égale à C.

? Exemple : sulfate de sodium, $C = 0,1\molL$.
- J’écris l’équation : @Na2SO4 -> 2Na+ + SO4^2-@.
- Je lis les coefficients : 1 mole de soluté donne 2 moles de @Na+@ et 1 mole de @SO4^2-@.
- J’en déduis : $@[Na+]@ = 2C = 0,2\molL$ et $@[SO4^2-]@ = C = 0,1\molL$.

# Électrolyte fort, électrolyte faible

À concentration égale, une solution de @NaCl@ conduit beaucoup mieux qu’une solution d’acide éthanoïque (l’acide du vinaigre). La deuxième contient donc moins d’ions.

| | Électrolyte **fort** | Électrolyte **faible** |
| Ionisation dans l’eau | totale | partielle |
| Écriture | une seule flèche | double flèche |
| Exemple | @NaCl -> Na+ + Cl-@ | @CH3COOH + H2O <-> CH3COO- + H3O+@ |
| Reste-t-il du soluté non ionisé ? | non | oui |

! La relation simple entre C et les ions (C, 2C, 3C…) ne marche que pour un électrolyte **fort**.
`, ex: CH`
# = Vérifier ses acquis

# Questions A | 79 | Questions de cours
**1. a.** L’eau est le **solvant** ; le chlorure de sodium est le **soluté** ; le mélange est une **solution aqueuse**.

**b.** Le chlorure de sodium est un **électrolyte**.

**c.** Le chlorure de sodium est un électrolyte **fort**.

**2.**

- **a. Faux.** L’électrolyte est le corps composé que l’on dissout, pas la solution.
- **b. Faux.** Un électrolyte est fort si son ionisation est totale : sa solution conduit bien.
- **c. Faux.** Il est faible si son ionisation est partielle.
- **d. Vrai.** Il faut la même concentration pour comparer.

# Questions B | 79 | Choix multiples
- **1 : c.**
- **2 : a.** L’électrolyte est le soluté.
- **3 : b et c.** Si B était totalement ionisé, aucun électrolyte ne serait plus fort que lui : B est donc faible. À même concentration, A donne plus d’ions et conduit mieux. L’affirmation a n’est pas certaine, car A pourrait être faible aussi, mais moins que B.

# = Utiliser ses acquis

# 1 | 79 | Le chlorure de cuivre (II)
**1.** L’ionisation est totale : électrolyte **fort**.

**2.** $C = \dfrac{n}{V}$ et $n = \dfrac{m}{M}$, donc $C = \dfrac{m}{M \cdot V}$.

**3.** D’après l’équation : $@[Cu^2+]@ = C$ et $@[Cl-]@ = 2C$.

# 2 | 80 | Le nitrate de potassium
**1.** $C = \dfrac{0,05}{0,1} = 0,5\molL$.

**2. a.** @KNO3 -> K+ + NO3-@

**b.** $@[K+]@ = @[NO3-]@ = C = 0,5\molL$.

**3.** $M = \dfrac{m}{n} = \dfrac{5,05}{0,05} = 101\gmol$.

# 3 | 80 | Préparer du chlorure de calcium
**1.** @CaCl2 -> Ca^2+ + 2Cl-@

**2.** $n = C \cdot V = 0,01 \times 0,2 = 0,002\mol$.

$M = 40 + 2 \times 35,5 = 111\gmol$, donc $m = 0,002 \times 111 = 0,222\gr$.

**3.** $@[Ca^2+]@ = C = 0,01\molL$ et $@[Cl-]@ = 2C = 0,02\molL$.

# 4 | 80 | Équations à compléter
- **a.** @CuCl2 -> Cu^2+ + 2Cl-@
- **b.** @Na2SO4 -> 2Na+ + SO4^2-@
- **c.** @KNO3 -> K+ + NO3-@
- **d.** @KMnO4 -> K+ + MnO4-@
- **e.** @MgCl2 -> Mg^2+ + 2Cl-@

Je vérifie toujours les atomes **et** les charges.

# 5 | 80 | Préparer du chlorure de cuivre (II)
**1.** Je pèse 20 g de @CuCl2@. Je les verse dans une fiole jaugée de 200 mL avec un peu d’eau distillée. J’agite jusqu’à dissolution complète. J’ajoute de l’eau jusqu’au trait de jauge, je bouche et j’agite.

**2.** @CuCl2 -> Cu^2+ + 2Cl-@

**3.** $M = 63,5 + 71 = 134,5\gmol$.

$$C = \frac{20}{134,5 \times 0,2} \approx 0,74\molL$$

$@[Cu^2+]@ = C \approx 0,74\molL$ et $@[Cl-]@ = 2C \approx 1,49\molL$.

# 6 | 80 | Le chlorure de fer (III)
**1. a.** @FeCl3 -> Fe^3+ + 3Cl-@

**b.** $M = 56 + 3 \times 35,5 = 162,5\gmol$, $n = \dfrac{6,5}{162,5} = 0,04\mol$, donc $C = \dfrac{0,04}{0,05} = 0,8\molL$.

**c.** $@[Fe^3+]@ = 0,8\molL$ et $@[Cl-]@ = 3 \times 0,8 = 2,4\molL$.

**2.** Partager une solution ne change pas sa concentration.

- **a.** Tube A : $@[Fe^3+]@ = 0,8\molL$.
- **b.** Tube B : $@[Cl-]@ = 2,4\molL$.

# 7 | 81 | Trouver les formules
Il faut autant de charges + que de charges −.

- **a.** 2 @Na+@ pour 1 @SO4^2-@ : @Na2SO4@
- **b.** 1 @Cu^2+@ pour 2 @NO3-@ : @Cu(NO3)2@
- **c.** 1 @Al^3+@ pour 3 @Cl-@ : @AlCl3@
- **d.** 2 @Al^3+@ (6 charges +) pour 3 @SO4^2-@ (6 charges −) : @Al2(SO4)3@

# = Pour une synthèse

# Synthèse 1 | 81 | Le sulfate de fer (III)
**1. a.** 2 @Fe^3+@ et 3 @SO4^2-@ : @Fe2(SO4)3@.

**b.** @Fe2(SO4)3 -> 2Fe^3+ + 3SO4^2-@

**2. a.** $n = 0,3 \times 0,3 = 0,09\mol$.

$M = 2 \times 56 + 3 \times (32 + 4 \times 16) = 400\gmol$, donc $m = 0,09 \times 400 = 36\gr$.

**b.** $@[Fe^3+]@ = 2C = 0,6\molL$ et $@[SO4^2-]@ = 3C = 0,9\molL$.

**3. a.** La quantité de soluté ne change pas, seul le volume change :

$$C' = \frac{0,09}{1,8} = 0,05\molL$$

**b.** $@[Fe^3+]@ = 2C' = 0,1\molL$ et $@[SO4^2-]@ = 3C' = 0,15\molL$.

# Synthèse 2 | 81 | Un sel hydraté
**1. a.** @MgCl2 -> Mg^2+ + 2Cl-@

**b.** $@[Mg^2+]@ = C_1$.

**c.** $C_1 = 0,1\molL$ et $@[Cl-]@ = 2C_1 = 0,2\molL$.

**2. a.** Dans 1 L, il y a 0,1 mol pour 16,7 g : $M = \dfrac{16,7}{0,1} = 167\gmol$.

**b.** $M = 24 + 2 \times 35,5 + x(2 + 16) = 95 + 18x$.

**c.** $95 + 18x = 167$ donne $x = 4$. La formule est **(MgCl₂, 4H₂O)**.

**3.** Les ions chlorure passent de 0,2 à 0,02 : la solution est diluée 10 fois. Le volume final est $10 \times 200 = 2000\cm$. Eau à ajouter :

$$V_2 = 2000 - 200 = 1800\cm$$

# Synthèse 3 | 82 | Mélange de deux solutions
**1. a.** @FeCl2 -> Fe^2+ + 2Cl-@ et @NaCl -> Na+ + Cl-@

**b.** @FeCl2@ : $M = 127\gmol$, $n_1 = \dfrac{6,35}{127} = 0,05\mol$, $C_1 = \dfrac{0,05}{0,3} \approx 0,167\molL$.

@NaCl@ : $M = 58,5\gmol$, $n_2 = \dfrac{23,4}{58,5} = 0,4\mol$, $C_2 = \dfrac{0,4}{0,2} = 2\molL$.

**c.** Dans S₁ : $@[Fe^2+]@ \approx 0,167\molL$ et $@[Cl-]@ \approx 0,333\molL$. Dans S₂ : $@[Na+]@ = @[Cl-]@ = 2\molL$.

**2. a.** Le volume total est 0,5 L. J’additionne les **moles**, puis je divise par 0,5.

- $@[Fe^2+]@ = \dfrac{0,05}{0,5} = 0,1\molL$
- $@[Na+]@ = \dfrac{0,4}{0,5} = 0,8\molL$
- $@[Cl-]@ = \dfrac{2 \times 0,05 + 0,4}{0,5} = 1\molL$

**b.** **Non.** La somme donnerait $0,333 + 2 = 2,333\molL$, alors qu’on trouve 1. On additionne les quantités de matière, **jamais les concentrations**.
`});
})();
