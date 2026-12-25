(() => {
const D = [[10, 35], [20, 45], [30, 60], [40, 80], [50, 110], [60, 180]], X = t => 50 + t * 6, Y = s => 260 - s * 1.2;
const courbe = SVG(450, 300, [0, 50, 100, 150, 200].map(s => LI(50, Y(s), 430, Y(s), "#dfe5f0", 1) + TX(30, Y(s) + 4, s, "taille=12")).join("") + [10, 20, 30, 40, 50, 60].map(t => LI(X(t), 260, X(t), 20, "#dfe5f0", 1) + TX(X(t), 277, t, "taille=12")).join("") + LI(50, 260, 435, 260) + LI(50, 260, 50, 14) + `<path d="M110 218C130 214 150 211 170 206S210 195 230 188S270 175 290 164S335 146 350 128S395 72 410 44" fill="none" stroke="#7a3ea8" stroke-width="2.5"/>` + D.map(([t, s]) => `<circle cx="${X(t)}" cy="${Y(s)}" r="4.5" fill="#d64545"/>`).join("") + `<path d="M50 128H350V260" fill="none" stroke="#c76a00" stroke-width="1.8" stroke-dasharray="6 5"/>` + TX(385, 296, "température (°C)", "taille=13") + TX(92, 12, "s (g/L)", "taille=13"), "Solubilité de l’hydroxyde de baryum. En pointillé : 110 g/L correspond à 50 °C.");
const verres = SVG(480, 175, [[80, "C < s", "non saturée", "tout est dissous", 0], [240, "C = s", "saturée", "limite atteinte", 0], [400, "C = s", "saturée", "avec solide en plus", 1]].map(([x, a, b, c, d]) => `<path d="M${x - 42} 35H${x + 42}V105H${x - 42}z" fill="${a === "C < s" ? "#dcebfa" : "#a9cdf0"}"/>${d ? `<path d="M${x - 40} 105Q${x} 78 ${x + 40} 105z" fill="#fff" stroke="#8b8fa8"/>` : ""}<path d="M${x - 42} 18V106H${x + 42}V18" fill="none" stroke="#2b2350" stroke-width="2"/>` + TX(x, 127, a) + TX(x, 146, b, "taille=14") + TX(x, 164, c, "taille=12")).join(""), "Une fois la solution saturée, le solide ajouté reste au fond.");
LY.page({id: "c2-02", cours: CH`
# L’essentiel d’abord
On ne peut pas dissoudre autant de sel qu’on veut. Quand le sel ne se dissout plus, la solution est **saturée**. Sa concentration à ce moment s’appelle la **solubilité**. À l’inverse, quand certains ions se rencontrent, ils forment un solide : c’est la **précipitation**.

# Solution saturée et solubilité

> La **solubilité** s d’un électrolyte, à une température donnée, est sa concentration dans la solution **saturée**. On l’exprime en g·L⁻¹ ou en mol·L⁻¹.

${verres}

? Pour savoir si une solution est saturée :
- je calcule la masse maximale qu’on peut dissoudre : $m_{max} = s \times V$ ;
- si la masse introduite est plus petite, tout se dissout : solution **non saturée** ;
- si elle est plus grande, la solution est **saturée** et il reste au fond : $m - m_{max}$.

Exemple : $s = 45\gL$ et $V = 0,5\Li$. On peut dissoudre au maximum $45 \times 0,5 = 22,5\gr$. Si je mets 30 g, il reste $30 - 22,5 = 7,5\gr$ de solide.

# De quoi dépend la solubilité ?

- De la **nature de l’électrolyte** : à température ambiante, on dissout beaucoup plus de sel @NaCl@ que de bichromate de potassium.
- De la **température** : en général, la solubilité **augmente** quand on chauffe (@KNO3@). Il y a des exceptions, comme @Ca(OH)2@, qui se dissout moins à chaud.
- Du **solvant** : le sel se dissout bien dans l’eau, très peu dans l’alcool.

! Ne pas confondre **solubilité** et **force**. @NH3@ est très soluble mais faible. @Ca(OH)2@ est peu soluble mais fort : le peu qui se dissout est totalement ionisé.

# La précipitation

> Une **réaction de précipitation** est la formation d’un solide, le **précipité**, à partir d’ions en solution.

Je mélange du nitrate d’argent et du chlorure de sodium. Quatre ions sont présents : @Ag+@, @NO3-@, @Na+@ et @Cl-@. Seuls @Ag+@ et @Cl-@ réagissent :

$$@Ag+ + Cl- -> AgCl(sd)@$$

@Na+@ et @NO3-@ ne font rien : ce sont des ions **spectateurs**. On ne les écrit pas dans l’équation simplifiée.

La précipitation dépend :

- de la **nature des ions** : @KCl@ et @NaCl@ donnent le même précipité avec @Ag+@, car c’est l’ion @Cl-@ qui compte ;
- des **concentrations** : avec des solutions très diluées, il peut ne rien se passer.

# Les précipités du cours

${TUB([{c: "#cfe0ee", p: "#ffffff", t: "AgCl", s: "blanc"}, {c: "#cfe0ee", p: "#ffffff", t: "PbCl₂", s: "blanc"}, {c: "#cfe0ee", p: "#ffffff", t: "PbSO₄", s: "blanc"}, {c: "#e4f1fb", p: "#3f8fe0", t: "Cu(OH)₂", s: "bleu"}, {c: "#eef7ee", p: "#3f8f5f", t: "Fe(OH)₂", s: "vert"}], "Couleur du solide formé au fond du tube.")}

? Pour les calculs de précipitation :
- j’écris l’équation simplifiée ;
- je calcule les moles de chaque ion : $n = C \cdot V$ ;
- j’utilise les coefficients pour trouver les moles de précipité ;
- je calcule la masse : $m = n \cdot M$.
`, ex: CH`
# = Vérifier ses acquis

# Questions A | 92 | Questions de cours
**1.**

- **a. Faux.** Elle peut être saturée, si le soluté est peu soluble.
- **b. Vrai.**
- **c. Faux.** Elle est saturée seulement quand elle ne peut plus dissoudre de soluté.

**2. a.** … définit la **solubilité** de **(A)**, elle est notée **s** et s’exprime soit en **mol·L⁻¹**, soit en **g·L⁻¹**.

**b.** Si $C < s$, la solution est **non saturée** ; si $C = s$, elle est **saturée**.

**c.** … l’électrolyte est dit **très peu soluble**.

**d.** … dépend de **sa nature** et de **la température**.

**e.** … dépend de **la concentration** des réactifs et des **ions présents** (leur nature).

**3.** La solution contient autant de charges positives que de charges négatives.

# Questions B | 92 | Choix multiples
- **1 : b et d.** L’eau est le solvant, le sel est le soluté. 180 g dans 0,5 L, cela fait $180 \div 0,5 = 360\gL$.
- **2 : c et d.**
- **3 : b.** Ce sont les ions qui réagissent.

# = Utiliser ses acquis

# 1 | 92 | Quatre précipités d’hydroxyde
**1. et 2.**

| Équation | Nom | Couleur |
| @Fe^2+ + 2OH- -> Fe(OH)2@ | hydroxyde de fer (II) | vert |
| @Fe^3+ + 3OH- -> Fe(OH)3@ | hydroxyde de fer (III) | rouille |
| @Cu^2+ + 2OH- -> Cu(OH)2@ | hydroxyde de cuivre (II) | bleu |
| @Hg^2+ + 2OH- -> Hg(OH)2@ | hydroxyde de mercure (II) | jaune |

Pour aller plus loin : l’hydroxyde de mercure perd aussitôt de l’eau. Le solide jaune que l’on voit est en réalité l’oxyde @HgO@.

# 2 | 93 | Le carbonate de lithium
**1. a.** Les solutions sont saturées, donc $s = \dfrac{m}{V}$ :

- à 15 °C : $s_1 = \dfrac{1,4}{0,1} = 14\gL$ ;
- à 20 °C : $s_2 = \dfrac{2,65}{0,2} = 13,25\gL$ ;
- à 40 °C : $s_3 = \dfrac{3,5}{0,3} \approx 11,7\gL$.

**b.** La solubilité **diminue** quand la température augmente. C’est une exception.

**2. a.** En chauffant S₂, la solubilité baisse : la quantité de solide **augmente**.

**b.** Il faut utiliser de l’eau **froide**.

# = Pour une synthèse

# Synthèse 1 | 93 | Doser le chlorure de cuivre par précipitation
**1. a.** @CuCl2 -> Cu^2+ + 2Cl-@

**b.** @NaOH -> Na+ + OH-@

**c.** @AgNO3 -> Ag+ + NO3-@

**2. a.** @Cu^2+ + 2OH- -> Cu(OH)2(sd)@

**b.** @Ag+ + Cl- -> AgCl(sd)@

**3. a.** Ions cuivre : $M(@Cu(OH)2@) = 63,5 + 2 \times 17 = 97,5\gmol$.

$n(@Cu^2+@) = \dfrac{0,975}{97,5} = 0,01\mol$ dans 50 cm³, donc $@[Cu^2+]@ = \dfrac{0,01}{0,05} = 0,2\molL$.

Ions chlorure : $M(@AgCl@) = 143,5\gmol$.

$n(@Cl-@) = \dfrac{2,87}{143,5} = 0,02\mol$ dans 50 cm³, donc $@[Cl-]@ = \dfrac{0,02}{0,05} = 0,4\molL$.

**b.** Charges + : $2 \times 0,2 = 0,4$. Charges − : $1 \times 0,4 = 0,4$. La solution est bien neutre.

**c.** Il faut 2 @OH-@ pour 1 @Cu^2+@ : $n(@OH-@) = 2 \times 0,01 = 0,02\mol$.

$$V = \frac{0,02}{0,1} = 0,2\Li = 200\cm$$

# Synthèse 2 | 94 | L’hydroxyde de baryum
**1. a.** @Ba(OH)2 -> Ba^2+ + 2OH-@

**b.** Je place les six points, puis je trace une courbe régulière.

${courbe}

**2. a.** Si tout était dissous, la concentration serait $\dfrac{55}{0,5} = 110\gL$.

- À 25 °C, la courbe donne $s \approx 52\gL$. Comme $110 > 52$, le soluté **ne se dissout pas totalement**.
- À 60 °C, $s = 180\gL$. Comme $110 < 180$, il se dissout **totalement**.

**b.** À 25 °C : solution **saturée**. À 60 °C : solution **non saturée**.

**3. a.** La dissolution est totale dès que $s = 110\gL$, c’est-à-dire à partir de **50 °C**.

**b.** À 20 °C, $s = 45\gL$. Il reste en solution $45 \times 0,5 = 22,5\gr$. Masse du dépôt :

$$55 - 22,5 = 32,5\gr$$

# Synthèse 3 | 94 | Nitrate d’argent et chlorure de sodium
**1. a.** @AgNO3 -> Ag+ + NO3-@

**b.** $@[NO3-]@ = @[Ag+]@ = 0,1\molL$.

**2. a.** $n(@Ag+@) = 0,1 \times 0,1 = 0,01\mol$. L’équation @Ag+ + Cl- -> AgCl@ montre qu’il faut autant de @Cl-@ : **0,01 mol**.

**b.** $V_2 = \dfrac{0,01}{0,2} = 0,05\Li = 50\cm$.

**c.** Il se forme 0,01 mol de @AgCl@, avec $M = 108 + 35,5 = 143,5\gmol$ : $m = 0,01 \times 143,5 \approx 1,44\gr$.

# Synthèse 4 | 94 | Précipiter les ions fer (III)
**1. a.** @NaOH -> Na+ + OH-@

**b.** $n = \dfrac{3}{40} = 0,075\mol$, donc $C_1 = \dfrac{0,075}{0,1} = 0,75\molL$.

**c.** $@[Na+]@ = @[OH-]@ = 0,75\molL$.

**2. a.** Le précipité est de couleur **rouille**.

**b.** @Fe^3+ + 3OH- -> Fe(OH)3(sd)@

**3. a.** Dans 50 mL de S₁ : $n(@OH-@) = 0,75 \times 0,05 = 0,0375\mol$.

Il faut 3 @OH-@ pour 1 @Fe^3+@ : $n(@Fe^3+@) = \dfrac{0,0375}{3} = 0,0125\mol$ dans 0,1 L, soit **0,125 mol par litre**.

**b.** @FeCl3 -> Fe^3+ + 3Cl-@, donc $C_2 = @[Fe^3+]@ = 0,125\molL$.

**c.** $M(@Fe(OH)3@) = 56 + 3 \times 17 = 107\gmol$, donc $m = 0,0125 \times 107 \approx 1,34\gr$.
`});
})();
