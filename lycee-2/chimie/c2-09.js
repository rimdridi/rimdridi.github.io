(() => {
const montage = SVG(430, 270, `<path d="M70 15V245M35 250H215" stroke="#5d557e" stroke-width="6"/><path d="M70 55H125" stroke="#5d557e" stroke-width="4"/><rect x="120" y="12" width="18" height="125" fill="#fff" stroke="#2b2350" stroke-width="2"/><rect x="121" y="40" width="16" height="96" fill="#cfe0ff"/>${[30, 50, 70, 90, 110].map(y => LI(120, y, 128, y, "#2b2350", 1.2)).join("")}<path d="M126 137V160H132V137" fill="#cfe0ff" stroke="#2b2350" stroke-width="1.5"/>${LI(116, 146, 143, 146, "#2b2350", 4)}<circle cx="129" cy="172" r="3.5" fill="#5b8def"/><path d="M96 200H162V240H96z" fill="#f6dc3b"/><path d="M95 180V241H163V180" fill="none" stroke="#2b2350" stroke-width="2"/>${LI(142, 80, 200, 60, "#5d557e", 1.2)}${LI(160, 220, 200, 205, "#5d557e", 1.2)}${TX(305, 56, "Burette : solution de soude", "taille=14")}${TX(305, 75, "concentration connue", "taille=13")}${TX(305, 202, "Bécher : acide à doser", "taille=14")}${TX(305, 221, "avec 2 ou 3 gouttes de BBT", "taille=13")}`, "Le montage d’un dosage. On s’arrête quand le BBT passe du jaune au vert.");
const pH = V => V < 9.9999 ? -Math.log10(.01 * (10 - V) / (10 + V)) : V > 10.0001 ? 14 + Math.log10(.01 * (V - 10) / (10 + V)) : 7;
const courbe = LY.F({x: [-.6, 21], y: [-.8, 14], u: 20, pas: 2, axes: 1, p: {E: [10, 7, "d"]}, s: [[[0, 7], "E", "o-"], [[10, 0], "E", "o-"]], f: [[pH, "m", 0, 20]], t: [[19, -1.1 + 2.1, "V (cm³)"], [1.6, 13.3, "pH"]], l: "10 cm³ d’acide chlorhydrique 0,01 M, dosés par la soude 0,01 M. E est le point d’équivalence."});
LY.page({id: "c2-09", cours: CH`
# L’essentiel d’abord
Quand on mélange un acide fort et une base forte, les ions @H3O+@ et @OH-@ se transforment en **eau**. Au moment où ils se sont exactement compensés, on est à l’**équivalence** : le pH vaut 7. Cette idée permet de trouver une concentration inconnue : c’est le **dosage**.

# La réaction

$$@H3O+ + OH- -> 2H2O@$$

- Elle est **totale** : elle continue jusqu’à ce qu’un des deux ions soit épuisé.
- Elle est **exothermique** : la température monte.
- Elle donne un **sel** et de l’eau. Avec @HCl@ et @NaOH@, le sel est @NaCl@. Les ions @Na+@ et @Cl-@ sont spectateurs.

# Que devient le pH ?

On verse la soude dans l’acide, peu à peu.

${courbe}

- Au début, le pH augmente **lentement**. L’acide est en excès, le BBT est jaune.
- Près de l’équivalence, le pH fait un **saut** brusque : de 3,3 à 10,7 entre 9 et 11 cm³.
- Après, la soude est en excès. Le BBT est bleu et le pH ne change presque plus.

# L’équivalence

> À l’**équivalence**, la quantité de @H3O+@ apportée par l’acide est égale à la quantité de @OH-@ apportée par la base :
> $$C_A \cdot V_A = C_B \cdot V_{BE}$$

Pour un acide fort et une base forte, le mélange est alors **neutre** : pH = 7 à 25 °C, et le BBT est **vert**.

! Cette relation est valable pour un **mono**acide et une **mono**base, comme @HCl@ et @NaOH@.

# Faire un dosage

${montage}

? - Je prélève un volume $V_A$ d’acide avec une pipette et je le verse dans le bécher.
- J’ajoute 2 ou 3 gouttes de BBT : la solution est jaune.
- Je remplis la burette de soude, de concentration $C_B$ connue.
- Je verse goutte à goutte en agitant, et je m’arrête au **vert**. Je lis $V_{BE}$.
- Je calcule $C_A = \dfrac{C_B \cdot V_{BE}}{V_A}$.

Exemple : $V_A = 20\cm$, $C_B = 0,1\molL$, $V_{BE} = 12\cm$. Alors $C_A = \dfrac{0,1 \times 12}{20} = 0,06\molL$.

Les deux volumes doivent être dans la même unité. Ici, on peut garder les cm³.

# Quand le mélange n’est pas à l’équivalence

? - Je calcule $n(@H3O+@) = C_A V_A$ et $n(@OH-@) = C_B V_B$.
- Le plus grand gagne : plus de @H3O+@, mélange acide ; plus de @OH-@, mélange basique.
- Je calcule ce qui reste (la différence), puis je divise par le volume **total**.
`, ex: CH`
# = Vérifier ses acquis

# Questions A | 171 | Questions de cours
**1. a.** … les ions **@H3O+@** de l’acide réagissent avec les **ions @OH-@** de la base.

**b.** … il se forme de **l’eau** et un **sel**.

**c.** À l’équivalence $C_A V_A = C_B V_B$, et la solution obtenue est **neutre**.

**d.** … le pH **augmente**.

**2.**

- **a. Vrai.**
- **b. Vrai.**
- **c. Faux.** Il est égal à 7 à 25 °C, pour un acide fort et une base forte.
- **d. Faux.** Elle a lieu entre @H3O+@ et @OH-@. L’anion de l’acide et le cation de la base sont spectateurs.
- **e. Faux.** Le pH varie, surtout près de l’équivalence.

# Questions B | 171 | Choix multiples
- **1 : d.** On peut aussi verser l’acide dans la base, et on peut suivre le dosage avec un pH-mètre au lieu d’un indicateur.
- **2 : a et e.**

# = Utiliser ses acquis

# 1 | 171 | Doser une soude par un acide
**1. a.** @H3O+ + OH- -> 2H2O@

**b.** On met quelques gouttes de BBT : il passe du **bleu au vert** à l’équivalence.

**c.** pH = 7 à 25 °C.

**2. a.** $C_B = \dfrac{C_A V_A}{V_B} = \dfrac{0,3 \times 10}{15} = 0,2\molL$.

**b.** On ajoute un acide dans une base : le pH **diminue**. Il part d’une valeur supérieure à 7 et arrive à 7 à l’équivalence.

# 2 | 172 | Deux acides puis une base
**1. a.** $n(@HCl@) = 0,1 \times 0,02 = 2\e{-3}\mol$ et $n(@HNO3@) = 0,15 \times 0,01 = 1,5\e{-3}\mol$. Volume : 0,03 L.

$$@[H3O+]@ = \frac{3,5\e{-3}}{0,03} \approx 0,117\molL$$

**b.** $@[Cl-]@ = \dfrac{2\e{-3}}{0,03} \approx 0,067\molL$ et $@[NO3-]@ = \dfrac{1,5\e{-3}}{0,03} = 0,05\molL$.

**2. a.** Une réaction **acido-basique**, entre un acide fort et une base forte.

**b.** @H3O+ + OH- -> 2H2O@

**c.** $n(@OH-@) = 0,05 \times 0,05 = 2,5\e{-3}\mol$, plus petit que $3,5\e{-3}\mol$ de @H3O+@. Il reste $10^{-3}\mol$ de @H3O+@ : le mélange est **acide**.

# 3 | 172 | Soude en excès
**1.** Une réaction **acido-basique** : @H3O+ + OH- -> 2H2O@.

**2.** $n(@OH-@) = 0,2 \times 0,05 = 0,01\mol$ et $n(@H3O+@) = 0,25 \times 0,02 = 0,005\mol$. Les ions @OH-@ sont en excès : le mélange est **basique**.

**3.** Volume total : 70 cm³ = 0,07 L.

- $@[OH-]@ = \dfrac{0,01 - 0,005}{0,07} \approx 0,071\molL$
- $@[Na+]@ = \dfrac{0,01}{0,07} \approx 0,143\molL$
- $@[Cl-]@ = \dfrac{0,005}{0,07} \approx 0,071\molL$
- $@[H3O+]@ = \dfrac{10^{-14}}{0,071} \approx 1,4\e{-13}\molL$

Vérification : $0,071 + 0,071 \approx 0,143$, le mélange est bien neutre électriquement.

**4.** Je comprends « cristaux de fer (II) » comme les cristaux d’un sel de fer (II) soluble.

**a.** Un précipité **vert** apparaît : @Fe^2+ + 2OH- -> Fe(OH)2(sd)@.

**b.** Des ions @OH-@ sont consommés, donc le pH **diminue**.

# 4 | 172 | HCl gaz dans la potasse
**1.** Une réaction **acido-basique** : @H3O+ + OH- -> 2H2O@.

**2.** La température **augmente** (réaction exothermique). Le pH **diminue** jusqu’à 7.

**3.** À pH 7, on est à l’équivalence : $n(@HCl@) = n(@OH-@) = 1 \times 0,1 = 0,1\mol$.

$$V = 0,1 \times 24 = 2,4\Li$$

# 5 | 172 | Ammoniac dans l’acide nitrique
**1.** Une réaction **acido-basique** : @H3O+ + NH3 -> NH4+ + H2O@.

**2.** La température **augmente**.

**3.** On ajoute une base à un acide : le pH **augmente**.

**4.** Le BBT est vert : le mélange est à peu près **neutre**. Il contient surtout du nitrate d’ammonium, formé de @NH4+@ et @NO3-@.

**5.** $n(@NH3@) = n(@H3O+@) = 0,1 \times 0,01 = 10^{-3}\mol$, donc $V = 10^{-3} \times 24 = 0,024\Li = 24\cm$.

# = Pour une synthèse

# Synthèse 1 | 173 | Doser une soude diluée
**1.** La solution est basique : BBT **bleu**.

**2. a.** @H3O+ + OH- -> 2H2O@

**b.** $C_B = \dfrac{C_A V_{AE}}{V_B} = \dfrac{0,1 \times 20}{10} = 0,2\molL$.

**c.** De 50 à 250 cm³, la solution a été diluée 5 fois : $C_1 = 5 \times 0,2 = 1\molL$.

**3. a.** $@[OH-]@ = 0,2\molL$, donc $@[H3O+]@ = \dfrac{10^{-14}}{0,2} = 5\e{-14}$. Comme $5 \approx 10^{0,7}$, $@[H3O+]@ \approx 10^{-13,3}$ et **pH ≈ 13,3**.

**b.** On ajoute un acide : le pH **diminue**.

**c.** L’eau ajoutée ne change pas le nombre de moles de @OH-@. Donc $V_{AE} = 20\cm$, comme avant, et le pH à l’équivalence reste **7**.

# Synthèse 2 | 173 | Doser un acide par la potasse
**1. a.** @H3O+ + OH- -> 2H2O@

**b.** pH = 7 à 25 °C : la solution est **neutre**.

**2. a.** $C_A = \dfrac{C_B V_{BE}}{V_A} = \dfrac{0,05 \times 20}{10} = 0,1\molL$.

**b.** $S_A$ : $@[H3O+]@ = 0,1 = 10^{-1}$, pH = **1**.

$S_B$ : $@[H3O+]@ = \dfrac{10^{-14}}{0,05} = 2\e{-13}$. Comme $2 \approx 10^{0,3}$, $@[H3O+]@ \approx 10^{-12,7}$ et pH ≈ **12,7**.

**c.** Le **chlorure de potassium** @KCl@.

**3.**

| Mélange | Observation | Équation |
| $S_A$ et @CaCO3@ | effervescence, dégagement de @CO2@ | @CaCO3 + 2H3O+ -> Ca^2+ + CO2 + 3H2O@ |
| $S_B$ et @ZnSO4@ | précipité blanc | @Zn^2+ + 2OH- -> Zn(OH)2@ |
| Solution de @KCl@ et @AgNO3@ | précipité blanc qui noircit à la lumière | @Ag+ + Cl- -> AgCl@ |
`});
})();
