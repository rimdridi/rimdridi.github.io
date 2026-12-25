(() => {
const mol = (x, y, n, c) => `<circle cx="${x}" cy="${y}" r="20" fill="${c}"/>` + [[-22, 12], [22, 12], [0, -26]].slice(0, n).map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="11" fill="#fff" stroke="#2b2350" stroke-width="1.5"/>` + TX(x + a, y + b + 4, "H", "taille=12")).join("") + TX(x, y + 5, "O", 'taille=15 style="fill:#fff"');
const f = SVG(520, 120, mol(50, 50, 2, "#d64545") + TX(100, 56, "+") + mol(150, 50, 2, "#d64545") + LI(205, 48, 262, 48) + LI(262, 48, 254, 42) + LI(262, 57, 205, 57) + LI(205, 57, 213, 63) + mol(320, 50, 3, "#d64545") + TX(375, 56, "+") + mol(430, 50, 1, "#d64545") + TX(50, 104, "eau") + TX(150, 104, "eau") + TX(320, 104, "H₃O⁺") + TX(430, 104, "OH⁻"), "Une molécule d’eau donne un H⁺ à une autre. Celle qui le reçoit devient H₃O⁺, celle qui le perd devient OH⁻.");
LY.page({id: "c2-06", cours: CH`
# L’essentiel d’abord
Même l’eau la plus pure contient un tout petit peu d’ions @H3O+@ et @OH-@, en quantités égales. Dans toute solution aqueuse, ces deux ions sont liés par une règle simple : à 25 °C, leur produit vaut toujours $10^{-14}$.

# L’eau pure conduit un peu le courant

L’ampèremètre indique un courant très faible, mais pas nul. Il y a donc quelques ions. Ils viennent de l’eau elle-même :

$$@H2O + H2O <-> H3O+ + OH-@$$

${f}

Dans cette réaction, une molécule d’eau joue le rôle d’**acide** et l’autre celui de **base**. On dit que l’eau est un **ampholyte**, ou amphotère.

# Un équilibre dynamique

La réaction se fait dans les deux sens à la fois : des molécules se séparent en ions, des ions se rejoignent en molécules. Quand les deux vont à la même vitesse, les concentrations ne changent plus : c’est un **équilibre dynamique**. On l’écrit avec une double flèche.

L’ionisation est très faible : environ une molécule sur 500 millions.

# La règle à connaître

> Dans **toute** solution aqueuse, à 25 °C :
> $$@[H3O+]@ \times @[OH-]@ = 10^{-14}$$

Dans l’eau pure, les deux molarités sont égales, donc chacune vaut $10^{-7}\molL$.

? Si je connais une molarité, je trouve l’autre par une division :
$$@[OH-]@ = \frac{10^{-14}}{@[H3O+]@} \qquad @[H3O+]@ = \frac{10^{-14}}{@[OH-]@}$$

Exemple : $@[H3O+]@ = 10^{-3}\molL$. Alors $@[OH-]@ = \dfrac{10^{-14}}{10^{-3}} = 10^{-11}\molL$.

! Pour diviser des puissances de 10, on **soustrait** les exposants : $-14 - (-3) = -14 + 3 = -11$.

# Acide, neutre ou basique ?

C’est comme une balance : quand un ion augmente, l’autre diminue.

| Milieu | Comparaison | À 25 °C |
| Acide | $@[H3O+]@ > @[OH-]@$ | $@[H3O+]@ > 10^{-7}\molL$ |
| Neutre | $@[H3O+]@ = @[OH-]@$ | $@[H3O+]@ = 10^{-7}\molL$ |
| Basique | $@[H3O+]@ < @[OH-]@$ | $@[H3O+]@ < 10^{-7}\molL$ |

! $10^{-11}$ est **plus petit** que $10^{-7}$. Avec les exposants négatifs, plus le chiffre est grand, plus le nombre est petit.
`, ex: CH`
# = Vérifier ses acquis

# Questions A | 136 | Questions de cours
**1. a.** Ils viennent de l’ionisation des molécules d’eau elles-mêmes.

**b.** Non, ils sont très rares. Un litre d’eau contient $\dfrac{1000}{18} \approx 55,6\mol$ de molécules et seulement $10^{-7}\mol$ de @H3O+@.

**c.** @H2O + H2O <-> H3O+ + OH-@. Cette réaction est **partielle**.

**d.** Oui : elle contient autant de @H3O+@ que de @OH-@, donc autant de charges + que de charges −.

**2. a.** L’eau pure **conduit** faiblement le **courant électrique**. Elle contient des ions **@H3O+@** et des ions **@OH-@** en plus des molécules **@H2O@**.

**b.** Le produit est **constant** à température donnée. Il est égal à **$10^{-14}$** à 25 °C.

**3.**

- **a. Faux.** Les deux sont toujours égales, mais la valeur $10^{-7}$ n’est vraie qu’à 25 °C.
- **b. Vrai.**
- **c. Faux.** Elle le conduit très faiblement.
- **d. Vrai.**
- **e. Vrai.**

# Questions B | 136 | Choix multiples
- **1 : c.**
- **2 : a.** $10^{-5} > 10^{-7}$ : solution acide.
- **3 : b et e.** $@[H3O+]@ = \dfrac{10^{-14}}{10^{-9}} = 10^{-5}\molL$ : solution acide.

# = Utiliser ses acquis

# 1 | 137 | Trois solutions
**1. a.** S₁ : $@[H3O+]@ = \dfrac{10^{-14}}{10^{-4}} = 10^{-10}\molL$.

**b.** S₂ : $@[OH-]@ = \dfrac{10^{-14}}{10^{-5}} = 10^{-9}\molL$.

**c.** S₃ : les deux sont égales et leur produit vaut $10^{-14}$, donc chacune vaut $10^{-7}\molL$.

**2.**

| Solution | Nature | Couleur du BBT |
| S₁ | basique | bleu |
| S₂ | acide | jaune |
| S₃ | neutre | vert |

# 2 | 137 | L’iodure d’hydrogène
**1.** L’acide s’ionise : @HI + H2O -> H3O+ + I-@. L’eau s’ionise aussi un peu : @H2O + H2O <-> H3O+ + OH-@. Les ions @I-@ viennent de l’acide, les ions @OH-@ de l’eau, et les ions @H3O+@ des deux, surtout de l’acide.

**2. a.** $@[OH-]@ = \dfrac{10^{-14}}{10^{-2}} = 10^{-12}\molL$.

**b.** $@[H3O+]@ > @[OH-]@$ : la solution est **acide**.

**c.** $@[H3O+]@ = 10^{-2} = C$ : l’ionisation est **totale**, @HI@ est un électrolyte fort.

**d.** $@[I-]@ = C = 10^{-2}\molL$.

# = Pour une synthèse

# Synthèse 1 | 137 | La soude
**1. a.** $n = \dfrac{0,04}{40} = 10^{-3}\mol$ dans 1 L : $C = 10^{-3}\molL$.

**b.** $@[Na+]@ = C = 10^{-3}\molL$.

**2. a.** $@[OH-]@ = \dfrac{10^{-14}}{10^{-11}} = 10^{-3}\molL$.

**b.** @NaOH -> Na+ + OH-@

**c.** $@[OH-]@ = C$ : la dissociation est totale, @NaOH@ est un électrolyte **fort**.

**3. a.** @Fe^3+ + 3OH- -> Fe(OH)3(sd)@

**b.** $n(@OH-@) = 10^{-3} \times 45\e{-3} = 4,5\e{-5}\mol$. Il en faut 3 pour 1 mole de précipité : $n = 1,5\e{-5}\mol$.

$m = 1,5\e{-5} \times 107 \approx 1,6\e{-3}\gr$, soit environ **1,6 mg**.

# Synthèse 2 | 138 | L’acide chlorhydrique
**1. a.** @Cl-@ vient de l’ionisation de @HCl@. @OH-@ vient de l’ionisation de l’eau. @H3O+@ vient surtout de @HCl@, et très peu de l’eau.

**b.** $@[Cl-]@ = C = 10^{-3}\molL$.

**2. a.** $@[OH-]@ = \dfrac{10^{-14}}{10^{-3}} = 10^{-11}\molL$.

**b.** $@[H3O+]@ > @[OH-]@$ : la solution est **acide**.

**c.** $@[H3O+]@ = C$ : l’ionisation est **totale**.

**3. a.** Le BBT vire au **jaune**.

**b.** @CaCO3(sd) + 2H3O+ -> Ca^2+ + CO2(g) + 3H2O@
`});
})();
