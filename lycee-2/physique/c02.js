LY.page({id: "c02", cours: LY.R`
# Conducteurs et isolants
Plaçons un échantillon entre deux points A et B d'un circuit qui contient une lampe. Si la lampe brille, l'échantillon est un **conducteur**. Sinon, c'est un **isolant**.

${PH.circuit({w: 6, h: 2.2, f: [[[0, 0], [6, 0], [6, 2.2], [4.2, 2.2]], [[1.8, 2.2], [0, 2.2], [0, 0]]], d: [["P", 0, 1.1, "v", "", "g"], ["L", 3, 0], ["A", 6, 1.1]], n: [[1.8, 2.2, "A"], [4.2, 2.2, "B"]], t: [[3, 2.33, "échantillon", "o"]], l: "La lampe et l'ampèremètre montrent si l'échantillon laisse passer le courant."})}

- Conducteurs : métaux, graphite, eau salée, corps humain.
- Isolants : verre, bois sec, matières plastiques, air sec.

> La **conductibilité** est la facilité avec laquelle un matériau se laisse traverser par le courant. Elle est grande pour un bon conducteur, très faible pour un isolant.

Tous les métaux sont de bons conducteurs, mais pas au même degré : l'argent puis le cuivre sont les meilleurs.

! Un isolant n'est jamais parfait. Sous une tension de plusieurs milliers de volts, il laisse passer un très faible courant.

# La résistance électrique
Dans un métal, le courant est un déplacement d'**électrons libres**. Dans une solution, ce sont des **ions** qui se déplacent. En avançant, ces porteurs de charge heurtent les atomes : ils sont freinés, et le conducteur chauffe (effet Joule).

> La **résistance** $R$ mesure ce freinage. Elle s'exprime en **ohms** ($\Omega$). Plus $R$ est grande, plus l'intensité est faible.
- $1\ \text{k}\Omega=10^3\ \Omega$ et $1\ \text{M}\Omega=10^6\ \Omega$.

On la mesure directement avec un **ohmmètre** branché aux bornes du conducteur.

! Mesure toujours une résistance **hors circuit**, sans aucun courant dans le conducteur. Sinon, la mesure est fausse et l'appareil peut être abîmé.

# Résistance d'un fil et résistivité
Trois choses fixent la résistance d'un fil : sa longueur, sa section et sa matière.

> $$R=\rho\,\frac{\ell}{S}$$
- $\ell$ : longueur en mètres ; $S$ : section en m² ; $\rho$ : **résistivité** du matériau, en $\Omega\cdot\text{m}$.
- Fil 2 fois plus long : $R$ est multipliée par 2.
- Section 2 fois plus grande : $R$ est divisée par 2.
- Petite résistivité = bon conducteur.

? La section est $S=\pi\frac{d^2}4$. Si le **diamètre** double, la section est multipliée par **4**, donc la résistance est divisée par 4.

| Matériau (à 20 °C) | Résistivité $\rho$ ($\Omega\cdot\text{m}$) |
| Argent | $1,63\times10^{-8}$ |
| Cuivre | $1,72\times10^{-8}$ |
| Aluminium | $2,83\times10^{-8}$ |
| Fer | $10,06\times10^{-8}$ |
| Nichrome | $110\times10^{-8}$ |
| Semi-conducteurs | de $10^{-1}$ à $10^5$ |
| Isolants industriels | de $10^{10}$ à $10^{16}$ |

Exemple : un fil de nichrome de 1 m et de 1 mm² ($10^{-6}$ m²) a une résistance $R=110\times10^{-8}\times\frac1{10^{-6}}=1,1\ \Omega$.

# Le rhéostat
C'est un long fil résistant muni d'un **curseur** C. En déplaçant C, on change la longueur de fil traversée par le courant, donc la résistance.

${PH.circuit({w: 6, h: 2, f: [[[0, 0], [6, 0], [6, 2], [0, 2], [0, 0]]], d: [["P", 0, 1, "v", "", "g"], ["RH", 3, 0, "h", "rhéostat"], ["L", 6, 1]], l: "Rhéostat en série : si on augmente sa résistance, l'intensité diminue et la lampe brille moins."})}

# L'effet de la température
| Quand la température augmente | La résistivité |
| Métaux purs (cuivre, fer…) | **augmente** |
| Alliages (nichrome, constantan…) | augmente très peu |
| Carbone, semi-conducteurs | **diminue** |
| Solutions conductrices, isolants | **diminue** |

Exemple : le filament d'une lampe à incandescence a, en fonctionnement (2500 °C), une résistance 10 à 12 fois plus grande qu'à froid.

> **Supraconductivité** : au-dessous d'une température critique $\theta_c$, très basse, la résistance de certains matériaux devient **nulle**. Le courant y circule sans perte par effet Joule. Pour le mercure, $\theta_c\approx-269$ °C.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 33 | Compléter les phrases
- Dans un métal : un déplacement d'**électrons libres**.
- Dans une solution : ce sont les **ions**.
- Un bon conducteur a une **conductibilité** élevée et une faible **résistivité**.
- La résistance se mesure avec un **ohmmètre** ; son unité est l'**ohm** ($\Omega$).

# 2 | 33 | Vrai ou faux
- Les plastiques sont des isolants : **vrai**.
- Tous les métaux conduisent de la même façon : **faux**, leurs résistivités sont différentes.
- Tout conducteur possède une résistance : **vrai** (sauf un supraconducteur au-dessous de sa température critique).
- Pour augmenter l'intensité, il faut augmenter $R$ : **faux**, il faut la diminuer.
- La résistivité d'un métal diminue quand il chauffe : **faux**, elle augmente.
- La plus forte résistivité donne le meilleur conducteur : **faux**, c'est le contraire.
- Certains métaux ou alliages ont parfois une résistance nulle : **vrai**, à très basse température.
- Tous les matériaux peuvent devenir supraconducteurs : **faux**, seulement certains.

# = Je sais appliquer le cours

# 3 | 34 | Fils de cuivre et d'aluminium
3.1 **Vrai.** Mêmes dimensions, mais la résistivité de l'aluminium est plus grande.

3.2 **Faux.** À section égale, le fil le plus long a la plus **grande** résistance.

3.3 On veut la même valeur de $\rho\frac\ell S$, et $\rho$ est plus grande pour l'aluminium.
- Même longueur : le fil de plus grande section est en **aluminium** (la grosse section compense sa résistivité).
- Même section : le fil le plus long est en **cuivre**.

# 4 | 34 | Pourquoi pas des fils de fer ?
La résistivité du fer est environ 6 fois celle du cuivre ($\frac{10,06}{1,72}\approx5,8$). À dimensions égales, les fils de fer chaufferaient 6 fois plus : perte d'énergie et risque d'incendie. De plus, le fer rouille. L'économie à l'achat serait vite perdue.

# 5 | 34 | Lampe à filament de carbone
Si l'intensité augmente, l'effet Joule augmente et le filament devient plus chaud. Or la résistivité du carbone **décroît** quand la température s'élève. La résistance du filament a donc **diminué**.

# 6 | 34 | Fils de nichrome de même section
À section égale, $R$ est proportionnelle à la longueur. Pour 1 m : $\frac{0,83}{0,75}\approx1,107\ \Omega$.

| Longueur (m) | 0,25 | 0,75 | 1 | 1,25 |
| Résistance ($\Omega$) | 0,28 | 0,83 | 1,11 | 1,38 |

# 7 | 34 | Choisir la bonne résistance
7.1 Longueur 10 fois plus petite : $R=\frac{35,8}{10}=3,58\ \Omega$.

7.2 Diamètre 2 fois plus grand, section 4 fois plus grande : $R=\frac{35,8}4=8,95\ \Omega$.

7.3 Pour 50 m de **cuivre** de 0,4 mm, on aurait $\frac{8,95}2\approx4,5\ \Omega$. L'aluminium conduit moins bien, donc sa résistance est plus grande : **7,36 Ω**.

# 8 | 34 | Classer des alliages
8.1 Ferronickel (10,7) < maillechort (15,2) < constantan (24,9) < nichrome (28,2) < manganine (42,8).

? Pour comparer les **matériaux**, il faut les mêmes dimensions. On ramène tout à une longueur de 10 m et un diamètre de 0,5 mm.

8.2 Même diamètre. Pour 10 m, le ferronickel aurait $2\times10,7=21,4\ \Omega$, moins que les 28,2 Ω du nichrome. La résistivité du ferronickel est **plus petite**.

8.3 Même diamètre. Pour 10 m, la manganine aurait $\frac{42,8}2=21,4\ \Omega$, moins que les 24,9 Ω du constantan. La résistivité du constantan est **plus grande**.

8.4 On ramène le ferronickel à 10 m et 0,5 mm. Passer de 0,7 mm à 0,5 mm multiplie la résistance par $\left(\frac{0,7}{0,5}\right)^2=1,96$ : $21,4\times1,96\approx41,9\ \Omega$. C'est plus que 24,9 Ω : le ferronickel est **moins bon conducteur** que le constantan.

8.5 Pour le nichrome : $28,2\times1,96\approx55,3\ \Omega$.

| Pour 10 m et 0,5 mm | Résistance ($\Omega$) |
| Maillechort (meilleur) | 15,2 |
| Manganine | 21,4 |
| Constantan | 24,9 |
| Ferronickel | 41,9 |
| Nichrome (plus mauvais) | 55,3 |
`});
