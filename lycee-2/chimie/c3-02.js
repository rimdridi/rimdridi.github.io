(() => {
const V = "#2e8b4f", R = "#d64545", B = "#2f6fd6";
const idee = SVG(560, 250,
  TX(280, 26, "Substitution : un atome prend la place d’un autre", "taille=16")
  + `<rect x="20" y="44" width="88" height="40" rx="8" fill="#ece3f3"/><rect x="108" y="44" width="38" height="40" rx="8" fill="#cfe0ff"/>` + TX(64, 70, "chaîne", "taille=15") + TX(127, 70, "H", "taille=17")
  + TX(170, 70, "+", "taille=20") + `<rect x="194" y="44" width="38" height="40" rx="8" fill="#cdeccf"/><rect x="232" y="44" width="38" height="40" rx="8" fill="#cdeccf"/>` + TX(213, 70, "Cl", "taille=17") + TX(251, 70, "Cl", "taille=17")
  + TX(300, 71, "→", "taille=24") + `<rect x="330" y="44" width="88" height="40" rx="8" fill="#ece3f3"/><rect x="418" y="44" width="38" height="40" rx="8" fill="#cdeccf"/>` + TX(374, 70, "chaîne", "taille=15") + TX(437, 70, "Cl", "taille=17")
  + TX(474, 70, "+", "taille=20") + `<rect x="488" y="44" width="34" height="40" rx="8" fill="#cfe0ff"/><rect x="522" y="44" width="34" height="40" rx="8" fill="#cdeccf"/>` + TX(505, 70, "H", "taille=17") + TX(539, 70, "Cl", "taille=17")
  + TX(280, 136, "Addition : la double liaison s’ouvre et tout se fixe", "taille=16")
  + TX(50, 191, "C", "taille=20") + TX(116, 191, "C", "taille=20") + LI(62, 180, 104, 180) + LI(62, 188, 104, 188, R, 3) + TX(170, 191, "+", "taille=20")
  + `<rect x="194" y="164" width="38" height="40" rx="8" fill="#cdeccf"/><rect x="232" y="164" width="38" height="40" rx="8" fill="#cdeccf"/>` + TX(213, 190, "Br", "taille=17") + TX(251, 190, "Br", "taille=17") + TX(300, 191, "→", "taille=24")
  + TX(390, 175, "C", "taille=20") + TX(460, 175, "C", "taille=20") + LI(402, 168, 448, 168) + LI(390, 182, 390, 198, V, 3) + LI(460, 182, 460, 198, V, 3) + `<rect x="371" y="200" width="38" height="36" rx="8" fill="#cdeccf"/><rect x="441" y="200" width="38" height="36" rx="8" fill="#cdeccf"/>` + TX(390, 224, "Br", "taille=17") + TX(460, 224, "Br", "taille=17"),
  "Dans une substitution il sort toujours un deuxième produit (HCl ou HBr). Dans une addition, il n’y a qu’un seul produit.");
const eprouvette = (d, eau, gaz, t, s) => `<path d="M${d + 15} 150H${d + 185}V205H${d + 15}z" fill="#d9e9f7"/><path d="M${d + 75} 30a25 15 0 0 1 50 0V175H${d + 75}z" fill="${gaz}"/><path d="M${d + 75} ${eau}H${d + 125}V175H${d + 75}z" fill="#d9e9f7"/><path d="M${d + 75} 178V30a25 15 0 0 1 50 0V178M${d + 14} 135V206H${d + 186}V135" fill="none" stroke="#2b2350" stroke-width="2"/>` + TX(d + 100, 228, t, "taille=15") + TX(d + 100, 247, s, "taille=13");
const exp = SVG(420, 256, eprouvette(0, 150, "#e6ec9a", "Avant", "gaz jaune-vert") + eprouvette(215, 85, "#fff", "Après, à la lumière", "l’eau est montée") + [[297, 62], [331, 50], [302, 74], [328, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#c9a227"/>`).join(""), "Dichlore et méthane au-dessus d’eau salée. À la fin : plus de couleur, des gouttes huileuses, et une eau devenue acide.");
LY.page({id: "c3-02", cours: CH`
# L’essentiel d’abord
Un hydrocarbure **saturé** n’a plus de place libre : pour y mettre un atome nouveau, il faut en enlever un. C’est la **substitution**. Un hydrocarbure **insaturé** a une double ou une triple liaison qui peut s’ouvrir : on y ajoute des atomes sans rien enlever. C’est l’**addition**.

${idee}

# La substitution sur les alcanes

On mélange du dichlore et du méthane.

${exp}

À l’obscurité, il ne se passe rien. À la **lumière**, les atomes H sont remplacés un par un :

- @CH4 + Cl2 -> CH3Cl + HCl@ (chlorométhane)
- @CH3Cl + Cl2 -> CH2Cl2 + HCl@ (dichlorométhane)
- @CH2Cl2 + Cl2 -> CHCl3 + HCl@ (trichlorométhane)
- @CHCl3 + Cl2 -> CCl4 + HCl@ (tétrachlorométhane)

On obtient donc un **mélange**. C’est @HCl@, dissous dans l’eau, qui la rend acide.

Le dibrome réagit de la même façon avec le propane : @C3H8 + Br2 -> C3H7Br + HBr@.

> - Substitution : un ou plusieurs H sont remplacés par Cl ou Br.
> - Il faut de la lumière.
> - La forme de la molécule est conservée : les angles restent proches de 109°.

# L’addition sur les éthènes

| On ajoute | Équation | Conditions |
| dibrome | @CH2=CH2 + Br2 -> CH2Br-CH2Br@ | aucune, même à l’obscurité |
| dichlore | @CH2=CH2 + Cl2 -> CH2Cl-CH2Cl@ | lumière diffuse |
| dihydrogène | @CH2=CH2 + H2 -> CH3-CH3@ | nickel, 180 °C |
| eau | @CH2=CH2 + H2O -> CH3-CH2OH@ | acide (catalyseur), 300 °C, forte pression |

Les produits sont le 1,2-dibromoéthane, le 1,2-dichloroéthane, l’éthane et l’éthanol.

> - Addition : une molécule entière se fixe sur la double liaison.
> - Il n’y a **qu’un seul produit**, sans @HCl@ ni @HBr@.
> - La forme change : la molécule était plane autour de la double liaison (120°), elle ne l’est plus (109°).

? Pour reconnaître un éthène au laboratoire, je le fais passer dans une solution de dibrome, à l’obscurité. La couleur jaune-brun **disparaît**. Avec un alcane, elle reste.

# L’eau sur le propène

Dans @CH2=CH-CH3@, les deux carbones de la double liaison sont différents. Le groupe @OH@ a donc deux places possibles, et on obtient deux alcools.

${SD(["CH3-CH(OH)-CH3 | propan-2-ol<br><b>majoritaire</b>", "CH2(OH)-CH2-CH3 | propan-1-ol<br>minoritaire"])}

> Le groupe @OH@ se fixe surtout sur le carbone qui porte **le moins d’hydrogène**.

# L’addition sur l’éthyne

Une triple liaison peut s’ouvrir une fois ou deux fois.

- Avec le **palladium**, peu actif, on s’arrête à l’éthène : @C2H2 + H2 -> C2H4@.
- Avec le **nickel**, très actif, on va jusqu’à l’éthane : @C2H2 + 2H2 -> C2H6@.

Avec l’**eau**, on obtient un aldéhyde, l’**éthanal** : @CH#CH + H2O -> CH3-CHO@. Il sent la pomme et il fait **rosir** le réactif de Schiff.

# Substitution ou addition ?

| | Substitution | Addition |
| Qui ? | alcanes | éthènes et éthynes |
| Que se passe-t-il ? | un H est remplacé | la liaison multiple s’ouvre |
| Autre produit | @HCl@ ou @HBr@ | aucun |
| Forme | conservée | modifiée |
`, ex: CH`
# = Vérifier ses acquis

# Questions A | 201 | Questions de cours
**1.**

- … un ou plusieurs **atomes** d’hydrogène sont **remplacés** par un ou plusieurs autres **atomes**.
- … il y a **conservation** de la structure.
- … exposé à la **lumière**.
- La réaction spécifique des éthènes est **l’addition**.
- L’eau sur l’éthyne donne **l’éthanal**.

**2.**

- **a. Faux.** Un alcane peut subir une réaction de **substitution**.
- **b. Faux.** La structure est **conservée**.
- **c. Faux.** On obtient le **1,2-dibromoéthane**.
- **d. Vrai.**
- **e. Vrai.**

# Questions B | 201 | Choix multiples
- **1 : b, c, d et e.** Le gaz qui se forme est @HCl@, pas le dihydrogène.
- **2 : c et d.**
- **3 : a et c.** Le mélange de deux alcools s’obtient quand l’éthène est dissymétrique, comme le propène. Avec @CH2=CH2@, il n’y a qu’un alcool.

# = Utiliser ses acquis

# 1 | 201 | Une seule substitution
**1.**

${SD(["CH3-C(CH3)(CH3)-CH3 | 2,2-diméthylpropane"])}

**2.** @C5H12 + Cl2 -> C5H11Cl + HCl@

**3.** Une mole de A réagit avec une mole de dichlore. Dans les mêmes conditions, les volumes de gaz sont donc égaux : **12 cm³** de dichlore. On suppose ici que A est un gaz.

**4.** $n = \dfrac{0,012}{24} = 5\e{-4}\mol$

$M(@C5H11Cl@) = 5 \times 12 + 11 + 35,5 = 106,5\gmol$

$$m = 5\e{-4} \times 106,5 \approx 0,053\gr$$

# 2 | 202 | Le dichloroéthane
**1.** @C2H4Cl2@

**2.** Deux H sont remplacés : @C2H6 + 2Cl2 -> C2H4Cl2 + 2HCl@

**3.** Les deux Cl sont sur le même carbone, ou chacun sur le sien.

- @CHCl2-CH3@ : **1,1-dichloroéthane**
- @CH2Cl-CH2Cl@ : **1,2-dichloroéthane**

# 3 | 202 | Équations à compléter
- **a.** @CH2=CH-CH3 + Br2 -> CH2Br-CHBr-CH3@ : **1,2-dibromopropane** (addition).
- **b.** @CH#CH + H2O -> CH3-CHO@ : **éthanal** (addition).
- **c.** @C2H6 + Br2 -> C2H5Br + HBr@ : **bromoéthane** et bromure d’hydrogène (substitution, à la lumière).

# 4 | 202 | Trois éthènes pour un alcane
**1.**

${SD(["CH3-CH(CH3)-CH2-CH3 | 2-méthylbutane"])}

**2.** L’hydrogénation ne change pas la chaîne. Il suffit de placer la double liaison aux trois endroits possibles.

${SD(["CH2=C(CH3)-CH2-CH3 | 2-méthylbut-1-ène", "CH3-C(CH3)=CH-CH3 | 2-méthylbut-2-ène", "CH3-CH(CH3)-CH=CH2 | 3-méthylbut-1-ène"])}

# = Pour une synthèse

# Synthèse 1 | 202 | Trouver un éthène grâce au dibrome
**1.** $\mathrm{C}_n\mathrm{H}_{2n} + @Br2@ \longrightarrow \mathrm{C}_n\mathrm{H}_{2n}@Br2@$

**2.** $14n + 2 \times 80 = 202$, donc $14n = 42$ et $n = 3$. L’alcène est @C3H6@.

**3. a.** A est le **propène** @CH2=CH-CH3@. B est le **1,2-dibromopropane** @CH2Br-CHBr-CH3@.

**b.** $n(@Br2@) = 0,2 \times 0,02 = 4\e{-3}\mol$. Il faut autant de propène :

$$V = 4\e{-3} \times 24 = 0,096\Li = 96\cm$$

# Synthèse 2 | 202 | Un mélange de propane et de propène
**1. a.** Seul B, @C3H6@, réagit. Il a une double liaison et l’addition se fait même à l’obscurité. Le propane A a besoin de lumière.

**b.** @CH2=CH-CH3 + Br2 -> CH2Br-CHBr-CH3@

**c.** $n = \dfrac{0,0144}{24} = 6\e{-4}\mol$ et $M(@C3H6Br2@) = 202\gmol$.

$$m = 6\e{-4} \times 202 \approx 0,12\gr$$

**2. a.** À la lumière, les deux réagissent : **addition** sur le propène, **substitution** sur le propane.

**b.**

- @C3H6 + Br2 -> C3H6Br2@
- @C3H8 + Br2 -> C3H7Br + HBr@, puis @C3H7Br + Br2 -> C3H6Br2 + HBr@, et ainsi de suite.
`});
})();
