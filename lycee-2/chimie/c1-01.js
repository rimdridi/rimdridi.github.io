(() => {
const nucl = (x, y, p) => `<circle cx="${x}" cy="${y}" r="9" fill="${p ? "#d64545" : "#8b8fa8"}" stroke="#fff"/>${TX(x, y + 4, p ? "+" : "", 'taille=13 style="fill:#fff"')}`;
const el = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#2f6fd6"/>${TX(x, y + 4, "−", "taille=12")}`;
const atome = SVG(420, 230, `<circle cx="140" cy="115" r="95" fill="#2f6fd6" opacity=".1"/><circle cx="140" cy="115" r="55" fill="#2f6fd6" opacity=".12"/>
${[[130, 108, 1], [148, 106, 0], [139, 121, 1], [154, 121, 0], [124, 122, 0], [140, 100, 1]].map(a => nucl(...a)).join("")}${el(72, 75)}${el(215, 160)}${el(160, 190)}
${LI(156, 108, 262, 62, "#5d557e", 1.2)}${LI(222, 160, 262, 170, "#5d557e", 1.2)}
<g transform="translate(75 0)">${TX(265, 48, "Noyau", "taille=16")}${TX(265, 68, "protons (rouge)", "taille=13")}${TX(265, 85, "neutrons (gris)", "taille=13")}${TX(265, 168, "Électrons", "taille=16")}${TX(265, 187, "en mouvement", "taille=13")}</g>`, "Un modèle simple d’un atome à 3 protons et 3 électrons. Le dessin n’est pas à l’échelle : en réalité, l’atome est presque vide.");
LY.page({id: "c1-01", cours: CH`
# L’essentiel d’abord
La matière est faite d’**atomes**. Un atome a deux parties : au centre, un **noyau** très petit et chargé positivement ; autour, des **électrons** chargés négativement, qui bougent sans arrêt. Deux nombres suffisent pour décrire un noyau : **Z** et **A**.

${atome}

# Les trois particules de l’atome

| Particule | Où ? | Charge | Masse |
| Proton | dans le noyau | $+e = +1,6\e{-19}\Cb$ | $1,67\e{-27}\kg$ |
| Neutron | dans le noyau | $0$ | $1,67\e{-27}\kg$ |
| Électron | autour du noyau | $-e = -1,6\e{-19}\Cb$ | $9,1\e{-31}\kg$ |

- Les protons et les neutrons s’appellent les **nucléons**, car ils sont dans le noyau (« nucleus » en latin).
- Le proton et le neutron ont presque la même masse. L’électron est environ 1836 fois plus léger : on **néglige** sa masse.
- La charge $e$ est la **charge élémentaire**. Toute charge électrique est un multiple entier de $e$.

! La masse de l’atome est presque entièrement dans le noyau, mais le noyau occupe une place minuscule. On dit que la matière a une structure **lacunaire** : elle est surtout faite de vide.

# L’atome est électriquement neutre

Un atome porte autant de charges positives que de charges négatives. Donc :

$$\text{nombre d'électrons} = \text{nombre de protons}$$

Exemple : l’atome de sodium a 11 protons, il a donc 11 électrons. Charge totale : $+11e - 11e = 0$.

# Les nombres Z et A

> - **Z**, nombre de charge ou numéro atomique : c’est le nombre de **protons**.
> - **A**, nombre de masse : c’est le nombre de **nucléons** (protons + neutrons).
> - Le nombre de neutrons est donc $N = A - Z$.

On écrit le noyau, ou l’atome, avec son symbole X : **A en haut à gauche, Z en bas à gauche**.

$$^{A}_{Z}\mathrm{X} \qquad \text{exemple : } @27/13Al@$$

L’aluminium @27/13Al@ a 13 protons, 13 électrons et $27 - 13 = 14$ neutrons.

? Pour trouver la composition d’un atome :
- je lis Z (en bas) : c’est le nombre de protons, et aussi le nombre d’électrons ;
- je lis A (en haut) : c’est le nombre de nucléons ;
- je calcule les neutrons : $N = A - Z$.

# Calculer la charge et la masse

- Charge du noyau : $q = Z \times e$.
- Charge de tous les électrons : $-Z \times e$.
- Masse approchée de l’atome : $m \approx A \times 1,67\e{-27}\kg$ (on néglige les électrons).
- Nombre d’atomes dans un échantillon : masse de l’échantillon divisée par la masse d’un atome, **dans la même unité**.

> La masse d’une mole d’atomes, en grammes, est à peu près égale à A. Exemple : 12 g pour le carbone 12, environ 56 g pour le fer 56.
`, ex: CH`
# = Vérifier ses acquis

# Questions A | 16 | Questions à choix multiples
- **1 : c.** L’électron porte la charge $-1,6\e{-19}\Cb$.
- **2 : b.** Le neutron n’est pas chargé.
- **3 : b.** Le proton et le neutron ont des masses voisines.
- **4 :** la bonne écriture est $^{A}_{Z}\mathrm{X}$ : A en haut à gauche, Z en bas à gauche.

# Questions B | 16 | Vrai ou faux
**1.**

- **a. Vrai.** C’est la définition de Z.
- **b. Faux.** Dans un atome neutre les deux nombres sont égaux, mais la définition de Z est le nombre de **protons**.
- **c. Faux.** Le nombre de masse se note A.
- **d. Vrai.**
- **e. Faux.** A est voisin de la masse d’**une mole** d’atomes en grammes, pas de la masse d’un seul atome.
- **f. Faux.** Exemple : @27/13Al@ a 13 protons et 14 neutrons.

**2.**

- **a. Vrai.** L’atome est neutre : 11 protons, donc 11 électrons.
- **b. Faux.** 11 est le nombre de protons. Il faut ajouter les neutrons.

**3.** Pour le noyau @28/14Si@ :

- **a. Vrai**, $Z = 14$.
- **b. Faux** : $28 - 14 = 14$ neutrons.
- **c. Faux** : il n’y a pas d’électrons **dans** le noyau.
- **d. Vrai**, $A = 28$.

# = Utiliser ses acquis

# 1 | 16 | Combien d’électrons dans 1 g ?
**1.** Je mets les masses dans la même unité : $1\gr = 10^{-3}\kg$.

$$n = \frac{10^{-3}}{9,1\e{-31}} \approx 1,1\e{27} \text{ électrons}$$

**2.** $\dfrac{1,1\e{27}}{10^{21}} \approx 1,1\e{6}$ : ce nombre est environ **un million de fois plus grand** que le nombre d’étoiles donné.

# 2 | 17 | Masse d’un atome de zinc
$$m \approx A \times 1,67\e{-27} = 65 \times 1,67\e{-27} \approx 1,09\e{-25}\kg$$

# 3 | 17 | L’atome de cuivre
**1.** Charge des électrons : $-29 \times 1,6\e{-19} = -4,64\e{-18}\Cb$.

**2.** L’atome est neutre, donc la charge du noyau est l’opposée : $+4,64\e{-18}\Cb$. Nombre de protons : $\dfrac{4,64\e{-18}}{1,6\e{-19}} = 29$.

**3.** Le nombre de charge est $Z = 29$.

**4.** $A = 63$, donc l’atome et son noyau s’écrivent @63/29Cu@.

# 4 | 17 | Calcium, oxygène, chlore
| Atome | Écriture | Électrons (= Z) | Neutrons (A − Z) |
| Calcium | @40/20Ca@ | 20 | 20 |
| Oxygène | @16/8O@ | 8 | 8 |
| Chlore | @37/17Cl@ | 17 | 20 |

# 5 | 17 | L’atome de fer
**1.** @56/26Fe@

**2.** $N = 56 - 26 = 30$ neutrons.

**3.** $m \approx 56 \times 1,67\e{-27} \approx 9,35\e{-26}\kg$.

**4.** Nombre d’atomes dans $1\gr = 10^{-3}\kg$ :

$$\frac{10^{-3}}{9,35\e{-26}} \approx 1,07\e{22} \text{ atomes}$$

# = Pour une synthèse

# Synthèse 1 | 17 | Tableau à compléter
| | Symbole | Protons | Électrons | Nucléons | Neutrons | Écriture |
| 1 | Ni | 28 | 28 | 59 | 31 | @59/28Ni@ |
| 2 | Ar | 18 | 18 | 40 | 22 | @40/18Ar@ |
| 3 | Mg | 12 | 12 | 24 | 12 | @24/12Mg@ |

Pour chaque ligne : protons = électrons, et neutrons = nucléons − protons.

# Synthèse 2 | 17 | L’atome d’iode
**1.** $Z = \dfrac{q}{e} = \dfrac{8,48\e{-18}}{1,6\e{-19}} = 53$.

**2.** $N = 127 - 53 = 74$ neutrons.

**3.** L’atome est neutre : 53 électrons.

**4.** @127/53I@

**5.** $m \approx 127 \times 1,67\e{-27} \approx 2,12\e{-25}\kg$.

**6.** $20\gr = 20\e{-3}\kg$. Nombre d’atomes : $\dfrac{20\e{-3}}{2,12\e{-25}} \approx 9,4\e{22}$.

**7.** Une mole contient $6,02\e{23}$ atomes : $2,12\e{-25} \times 6,02\e{23} \approx 0,1277\kg \approx 127,7\gr$. On retrouve une valeur proche de A = 127.

# Synthèse 3 | 18 | Titane et brome
**1.** @48/22Ti@ : 22 protons et 26 neutrons. @80/35Br@ : 35 protons et 45 neutrons.

**2.** Charge des noyaux :

- titane : $22 \times 1,6\e{-19} = 3,52\e{-18}\Cb$ ;
- brome : $35 \times 1,6\e{-19} = 5,6\e{-18}\Cb$.

**3.** Masse des atomes :

- titane : $48 \times 1,67\e{-27} \approx 8,02\e{-26}\kg$ ;
- brome : $80 \times 1,67\e{-27} \approx 1,34\e{-25}\kg$.

**4. a.** $\dfrac{r_{Ti}}{r_{Br}} = \dfrac{1,36\e{-10}}{1,14\e{-10}} \approx 1,19$.

**b.** Le titane est 1,19 fois plus grand que le brome. Le ballon du brome doit donc avoir un diamètre de $\dfrac{21}{1,19} \approx 17,6\ \mathrm{cm}$ : c’est le **ballon de handball** (17,5 cm).
`});
})();
