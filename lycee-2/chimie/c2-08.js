(() => {
const bec = (x, n, t, s) => { let g = ""; for (let i = 0; i < 6; i++) { const X = x - 45 + (i % 3) * 45, Y = 62 + Math.floor(i / 3) * 38; g += i < n ? `<circle cx="${X - 9}" cy="${Y}" r="9" fill="#d64545"/>${TX(X - 9, Y + 5, "+", 'taille=14 style="fill:#fff"')}<circle cx="${X + 11}" cy="${Y + 8}" r="9" fill="#2f6fd6"/>${TX(X + 11, Y + 12, "−", 'taille=14 style="fill:#fff"')}` : `<rect x="${X - 15}" y="${Y - 6}" width="32" height="17" rx="8" fill="#8b8fa8"/>${TX(X + 1, Y + 7, "AH", 'taille=12 style="fill:#fff"')}`; } return `<path d="M${x - 78} 38H${x + 78}V130H${x - 78}z" fill="#dcebfa"/><path d="M${x - 78} 18V131H${x + 78}V18" fill="none" stroke="#2b2350" stroke-width="2"/>${g}${TX(x, 154, t)}${TX(x, 173, s, "taille=13")}`; };
const f = SVG(460, 182, bec(110, 6, "Acide fort", "tout est ionisé") + bec(340, 1, "Acide faible", "quelques molécules ionisées"), "Même concentration au départ : 6 molécules AH dans chaque bécher. En rouge H₃O⁺, en bleu A⁻.");
LY.page({id: "c2-08", cours: CH`
# L’essentiel d’abord
Deux acides de même concentration ne sont pas toujours aussi acides l’un que l’autre. Un acide **fort** s’ionise **totalement** ; un acide **faible** s’ionise **en partie** seulement. C’est la même idée pour les bases.

${f}

# Acide fort, acide faible

On compare deux solutions de même concentration $C = 10^{-2}\molL$ :

| | @HCl@ | @CH3COOH@ |
| pH mesuré | 2 | 3,4 |
| $@[H3O+]@$ | $10^{-2} = C$ | $4\e{-4} < C$ |
| Ionisation | totale | partielle |
| Conclusion | acide **fort** | acide **faible** |

> - Acide fort : $@[H3O+]@ = C$, donc $10^{-pH} = C$. On écrit une seule flèche.
> - Acide faible : $@[H3O+]@ < C$, donc $10^{-pH} < C$. On écrit une double flèche.

- @HCl + H2O -> H3O+ + Cl-@
- @CH3COOH + H2O <-> H3O+ + CH3COO-@

Acides forts : @HCl@, @HBr@, @HI@, @HNO3@, @H2SO4@. Acides faibles : @CH3COOH@, @H3PO4@.

# Base forte, base faible

| | @NaOH@ | @NH3@ |
| pH mesuré, pour $C = 10^{-2}$ | 12 | 10,4 |
| $@[OH-]@$ | $10^{-2} = C$ | $2,5\e{-4} < C$ |
| Conclusion | base **forte** | base **faible** |

> - Base forte : $@[OH-]@ = C$.
> - Base faible : $@[OH-]@ < C$.

- @NaOH -> Na+ + OH-@
- @NH3 + H2O <-> NH4+ + OH-@

# Fort ou faible ? La méthode

? - Je calcule $@[H3O+]@ = 10^{-pH}$.
- Pour une base, je calcule aussi $@[OH-]@ = \dfrac{10^{-14}}{@[H3O+]@}$.
- Je compare avec C : égal, c’est **fort** ; plus petit, c’est **faible**.

! Fort ne veut pas dire concentré. Fort ou faible parle de l’**ionisation** ; concentré ou dilué parle de la **quantité** dissoute.

# Comparer deux acides ou deux bases

À concentration égale et à la même température :

- l’acide le plus fort donne le pH le plus **petit** ;
- la base la plus forte donne le pH le plus **grand**.

# Diluer un acide fort ou une base forte

Si on dilue 10 fois, C est divisée par 10 :

- acide fort : le pH **augmente de 1** ;
- base forte : le pH **diminue de 1**.

Cette règle marche tant que le pH reste loin de 7. Il ne dépasse jamais 7.
`, ex: CH`
# = Vérifier ses acquis

# Questions A | 160 | Questions de cours
**1. a.** Un acide fort s’ionise **totalement** dans l’eau.

**b.** Un acide faible s’ionise **partiellement** dans l’eau.

**c.** Une base forte s’ionise **totalement** dans l’eau.

**d.** Une base faible s’ionise **partiellement** dans l’eau. L’ionisation d’un acide ou d’une base faible aboutit à un **équilibre dynamique**.

**e.** L’acide le plus fort a le pH le plus **petit**, la base la plus forte a le pH le plus **grand**.

**2.**

- **a. Vrai.**
- **b. Vrai.**
- **c. Faux.** Pour une base faible, $@[OH-]@ < C$.

# Questions B | 160 | Choix multiples
- **1 : b et c.** L’ionisation de la soude est totale.
- **2 : a et c.** Comme il est fort, $@[H3O+]@ = C$.
- **3 : b.** L’équation proposée en a est écrite avec une seule flèche. Pour une base faible il en faut deux : @NH3 + H2O <-> NH4+ + OH-@. Le pH est plus grand que 7.
- **4 : c.**

# = Utiliser ses acquis

# 1 | 161 | Diluer un acide fort
**1. a.** L’acide est fort : l’ionisation est **totale**.

**b.** @AH + H2O -> H3O+ + A-@

**2. a.** Au départ : 2 cm³ de pH 2.

| Solution | Volume final | Dilution | pH |
| S₁ | 20 cm³ | 10 fois | 3 |
| S₂ | 200 cm³ | 100 fois | 4 |
| S₃ | 2 L = 2000 cm³ | 1000 fois | 5 |

**b.** Le pH **augmente** de 1, de 2, puis de 3 unités.

# 2 | 161 | Diluer une base forte
**1. a.** La base est forte : l’ionisation est **totale**.

**b.** $@[OH-]@ = C = 10^{-2}\molL$ et $@[H3O+]@ = \dfrac{10^{-14}}{10^{-2}} = 10^{-12}\molL$.

**c.** pH = 12.

**2. a.** Au départ, 1 mL. En diluant 10 fois, $@[OH-]@$ est divisée par 10 et $@[H3O+]@$ multipliée par 10.

| Solution | Volume final | Dilution | $@[OH-]@$ | pH |
| S₁ | 10 mL | 10 fois | $10^{-3}$ | 11 |
| S₂ | 100 mL | 100 fois | $10^{-4}$ | 10 |
| S₃ | 1 L | 1000 fois | $10^{-5}$ | 9 |

**b.** Le pH **diminue** de 1, de 2, puis de 3 unités.

# 3 | 161 | Deux bases à comparer
**1.** S₁ : $@[H3O+]@ = 10^{-13}\molL$. S₂ : $@[H3O+]@ = 10^{-11,5} \approx 3,2\e{-12}\molL$.

**2.** S₁ : $@[OH-]@ = \dfrac{10^{-14}}{10^{-13}} = 0,1\molL = C_B$. B₁ est une base **forte**.

S₂ : $@[OH-]@ = 10^{-14 + 11,5} = 10^{-2,5} \approx 3,2\e{-3}\molL < C_B$. B₂ est une base **faible**.

**3.** @KOH -> K+ + OH-@ et @NH3 + H2O <-> NH4+ + OH-@

# 4 | 161 | Trois acides
**1.** Les concentrations sont égales : le plus fort a le pH le plus petit. C’est **A₁H** (pH 3).

**2.** Je compare $10^{-pH}$ avec $C = 10^{-3}$ :

- A₁H : $10^{-3} = C$, acide **fort** ;
- A₂H : $10^{-3,9} < C$, acide **faible** ;
- A₃H : $10^{-4,5} < C$, acide **faible**.

**3.** Le pH de chaque solution **augmente** et se rapproche de 7.

# = Pour une synthèse

# Synthèse 1 | 162 | Deux acides et le calcaire
**1. a.** S₁ : $@[H3O+]@ = 10^{-2}\molL$. S₂ : $@[H3O+]@ = 10^{-3,9} \approx 1,3\e{-4}\molL$.

**b.** A₁H : $@[H3O+]@ = C_A$, acide **fort**. A₂H : $@[H3O+]@ < C_A$, acide **faible**.

**c.** On note les deux acides A₁H et A₂H :

- acide fort, une seule flèche : A₁H + @H2O -> H3O+@ + A₁⁻
- acide faible, double flèche : A₂H + @H2O <-> H3O+@ + A₂⁻

**2. a.** @CaCO3(sd) + 2H3O+ -> Ca^2+ + CO2(g) + 3H2O@

**b.** $M(@CaCO3@) = 40 + 12 + 48 = 100\gmol$, $n = \dfrac{2}{100} = 0,02\mol$. Il se dégage 0,02 mol de @CO2@ : $V = 0,02 \times 24 = 0,48\Li$.

**c.** Il faut $2 \times 0,02 = 0,04\mol$ de @H3O+@ :

$$V_1 = \frac{0,04}{0,01} = 4\Li$$

# Synthèse 2 | 162 | Trois bases
**1. a, b et c.**

| | S₁ | S₂ | S₃ |
| pH | 12 | 11 | 10,5 |
| $@[H3O+]@$ | $10^{-12}$ | $10^{-11}$ | $10^{-10,5} \approx 3,2\e{-11}$ |
| $@[OH-]@$ | $10^{-2}$ | $10^{-3}$ | $10^{-3,5} \approx 3,2\e{-4}$ |
| Comparaison avec $C_B = 10^{-2}$ | égal | plus petit | plus petit |
| Base | **forte** | **faible** | **faible** |

**d.** À concentration égale, pH₂ > pH₃ : **B₂ est plus forte que B₃**.

**2. a.** Avec @Fe^2+@ : précipité **vert**. Avec @Cu^2+@ : précipité **bleu**. Avec @Zn^2+@ : précipité **blanc**.

**b.**

- @Fe^2+ + 2OH- -> Fe(OH)2(sd)@
- @Cu^2+ + 2OH- -> Cu(OH)2(sd)@
- @Zn^2+ + 2OH- -> Zn(OH)2(sd)@
`});
})();
