LY.page({id: "c04", cours: LY.R`
# Dipôles équivalents
Deux dipôles sont **équivalents** si, sous la même tension, ils laissent passer la même intensité, quelle que soit cette tension. Leurs caractéristiques sont alors superposées, et on peut remplacer l'un par l'autre.

On va remplacer plusieurs résistors par un seul, la **résistance équivalente**, pour simplifier un circuit.

# Résistors en série
Les résistors sont en **série** s'ils sont l'un à la suite de l'autre, sans nœud entre eux. Ils sont traversés par la **même intensité**, et leurs tensions s'ajoutent.

${PH.circuit({w: 6, h: 1.2, f: [[[0, 0.3], [6, 0.3]]], d: [["R", 1.6, 0.3, "h", "R_1"], ["R", 4.4, 0.3, "h", "R_2"]], n: [[0, 0.3, "A"], [3, 0.3, "C"], [6, 0.3, "B"]], i: [[0.6, 0.3, "h", "I"]], u: [[2.8, 1, 0.2, 1, "U_1"], [5.8, 1, 3.2, 1, "U_2"]], l: "En série : $U=U_1+U_2=R_1I+R_2I=(R_1+R_2)I$."})}

> En série : $$R=R_1+R_2+\dots+R_n$$
La résistance équivalente est **plus grande que la plus grande** des résistances.

La tension se partage : $U_1=\frac{R_1}{R_1+R_2}\times U$. C'est le **diviseur de tension**. Le plus gros résistor a la plus grande tension.

# Résistors en parallèle
Les résistors sont en **parallèle** s'ils ont les mêmes deux bornes. Ils sont soumis à la **même tension**, et leurs intensités s'ajoutent.

${PH.circuit({w: 6, h: 1.8, f: [[[0, 0.9], [1.6, 0.9]], [[4.4, 0.9], [6, 0.9]], [[1.6, 0.9], [1.6, 0], [4.4, 0], [4.4, 0.9]], [[1.6, 0.9], [1.6, 1.8], [4.4, 1.8], [4.4, 0.9]]], d: [["R", 3.2, 0, "h", "R_1"], ["R", 3.2, 1.8, "h", "R_2"]], n: [[1.6, 0.9, "A", "d"], [4.4, 0.9, "B", "g"]], i: [[0.8, 0.9, "h", "I"], [2.1, 0, "h", "I_1"], [2.1, 1.8, "h", "I_2"]], l: "En parallèle : $I=I_1+I_2=\\frac U{R_1}+\\frac U{R_2}$."})}

> En parallèle : $$\frac1R=\frac1{R_1}+\frac1{R_2}+\dots+\frac1{R_n}$$
La résistance équivalente est **plus petite que la plus petite** des résistances.

Raccourcis utiles :
- pour deux résistors, $R=\frac{R_1\times R_2}{R_1+R_2}$ (produit sur somme) ;
- pour $n$ résistors identiques $R_0$, $R=\frac{R_0}n$.

Exemple : 33 Ω et 67 Ω en parallèle donnent $\frac{33\times67}{100}\approx22\ \Omega$.

! La formule donne $\frac1R$. N'oublie pas de prendre l'inverse à la fin.

# Association mixte
? - **1.** Repère un petit groupe simple (série ou parallèle), le plus loin des bornes.
- **2.** Remplace-le par sa résistance équivalente et redessine le circuit.
- **3.** Recommence jusqu'à n'avoir qu'un seul résistor.
- **4.** Contrôle : plus grand en série, plus petit en parallèle.

Exemple : 10 Ω en série avec deux résistors de 20 Ω en parallèle. Le groupe parallèle vaut $\frac{20}2=10\ \Omega$, donc $R=10+10=20\ \Omega$.

# Puissance et loi de Joule
La puissance totale consommée par des résistors est la somme de leurs puissances. Elle est égale à celle du résistor équivalent : $P=\frac{U^2}R=R\times I^2$.

> **Loi de Joule** : l'énergie dégagée en chaleur est proportionnelle au **carré** de l'intensité et à la durée. $$E_{th}=R\times I^2\times\Delta t$$
$E_{th}$ en joules, $R$ en ohms, $I$ en ampères, $\Delta t$ en secondes.

! Le carré change tout : si l'intensité **double**, la chaleur dégagée est multipliée par **4**. C'est pourquoi des fils trop fins, donc trop résistants, peuvent provoquer un incendie.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 63 | Choisir la bonne réponse
- a) **Faux** : la résistance totale augmente, donc l'intensité diminue.
- b) $\frac R2$.
- c) Pente plus **grande** (>), car $R_1+R_2$ dépasse $R_1$ et $R_2$.
- d) Toujours **supérieure** à la plus **grande**.
- e) Toujours **inférieure** à la plus **petite**.
- f) En parallèle, très peu différente de la plus **petite**.
- g) En série, très peu différente de la plus **grande**.

# 2 | 64 | Ajouter un deuxième résistor entre A et B
Branché lui aussi entre A et B, le second résistor est en parallèle et reçoit la même tension $U$. Il consomme donc aussi 100 W. La puissance est **doublée** : 200 W.

# 3 | 64 | Deux résistors, deux fois moins longtemps
Les deux résistors ensemble consomment $2P$. La durée passe de 20 s à 10 s. $W'_e=2P\times10=P\times20=W_e$. Bonne réponse : $W'_e=W_e$.

# = Je sais appliquer le cours

# 4 | 64 | Deux méthodes pour la résistance équivalente
**Figure a, en série**, $I=1,5\ \text{A}$ partout : $R_1=\frac{18}{1,5}=12\ \Omega$ ; $R_2=\frac{15}{1,5}=10\ \Omega$ ; $R_3=\frac6{1,5}=4\ \Omega$.
- Méthode 1 : $R=12+10+4=26\ \Omega$.
- Méthode 2 : $U=18+15+6=39\ \text{V}$, donc $R=\frac{39}{1,5}=26\ \Omega$.

**Figure b, en parallèle**, $U=9\ \text{V}$ partout. Loi des nœuds : $I_3=0,6-0,2-0,3=0,1\ \text{A}$. Donc $R'_1=\frac9{0,2}=45\ \Omega$ ; $R'_2=\frac9{0,3}=30\ \Omega$ ; $R'_3=\frac9{0,1}=90\ \Omega$.
- Méthode 1 : $\frac1R=\frac1{45}+\frac1{30}+\frac1{90}=\frac{2+3+1}{90}=\frac6{90}$, donc $R=15\ \Omega$.
- Méthode 2 : $R=\frac9{0,6}=15\ \Omega$.

# 5 | 64 | Six associations avec 5 Ω et 15 Ω
- a) Série : $5+5=10\ \Omega$.
- b) Série : $5+15+5=25\ \Omega$.
- c) Parallèle : $\frac{5\times15}{5+15}=3,75\ \Omega$.
- d) $\frac1R=\frac15+\frac1{15}+\frac1{15}=\frac5{15}$, donc $R=3\ \Omega$.
- e) Les mêmes trois résistors en parallèle, dans un autre ordre : $R=3\ \Omega$.
- f) $5+15+3,75=23,75\ \Omega$.

# 6 | 64 | Trois résistors de 5 Ω
- Premier schéma, tout en série : $3R=15\ \Omega$.
- Deuxième, $R$ en série avec deux $R$ en parallèle : $R+\frac R2=7,5\ \Omega$.
- Troisième, $R$ en parallèle avec deux $R$ en série : $\frac{R\times2R}{3R}=\frac{2R}3\approx3,3\ \Omega$.

# 7 | 65 | Une association mixte
On part du groupe le plus éloigné de A.
- 30 Ω et 20 Ω en parallèle : $\frac{30\times20}{50}=12\ \Omega$.
- En série avec 28 Ω : $28+12=40\ \Omega$.
- En parallèle avec 60 Ω : $\frac{40\times60}{100}=24\ \Omega$.
- En série avec 20 Ω : $20+24=44\ \Omega$.

**$R_{AB}=44\ \Omega$.**

# 8 | 65 | Comparer sans calculer
**Montage 1** : les trois résistors sont en série, donc traversés par le même $I$. Comme $U=R\times I$, la plus grande tension est aux bornes de **2,2 kΩ**, la plus petite aux bornes de **100 Ω**.

**Montage 2** : ils sont en parallèle, donc soumis à la même $U$. Comme $I=\frac UR$, la plus grande intensité traverse **100 Ω**, la plus petite traverse **2,2 kΩ**.

# 9 | 65 | Résistor et rhéostat
a) L'intensité est $I=\frac{12}{100+r}$, où $r$ est la partie utilisée du rhéostat.
- $I$ **maximale** quand $r=0$ (curseur C au début, du côté de $R_1$) : $I=\frac{12}{100}=0,12\ \text{A}$.
- $I$ **minimale** quand $r=1000\ \Omega$ (curseur à l'autre bout) : $I=\frac{12}{1100}\approx0,011\ \text{A}$.

${PH.circuit({w: 6, h: 2.6, f: [[[0, 0], [3.3, 0], [3.3, 0.75], [6, 0.75]], [[3.3, 0], [4.6, 0]], [[0, 2], [5.3, 2], [5.3, 2.6], [6, 2.6]]], d: [["R", 1.6, 0, "h", "R_1"], ["R", 4.3, 0, "h", "R"], ["R", 1.6, 2, "h", "R_1"], ["R", 4.3, 2, "h", "R"]], n: [[0, 0, "A"], [6, 0.75, "B"], [3.3, 0, "C"], [0, 2, "A"], [6, 2.6, "B"], [5.3, 2, "C"]], l: "En haut : le courant évite le rhéostat, $I$ est maximale. En bas : il le traverse en entier, $I$ est minimale."})}

b) $I=\frac{12}{100+r}$ diminue quand $r$ augmente, mais ce n'est pas une droite.

| $r$ (Ω) | 0 | 100 | 200 | 400 | 700 | 1000 |
| $I$ (mA) | 120 | 60 | 40 | 24 | 15 | 10,9 |

${PH.graphe({x: [0, 1000, 200, "r (Ω)"], y: [0, 120, 20, "I (mA)"], f: [[r => 12000 / (100 + r), "r"]], p: [[0, 120, ""], [100, 60, ""], [200, 40, ""], [400, 24, ""], [700, 15, ""], [1000, 10.9, ""]]})}

# 10 | 65 | Intensités dans un circuit mixte
a) Groupe parallèle entre D et B : $\frac{25\times100}{125}=20\ \Omega$. Donc $R_{AB}=25+100+20=145\ \Omega$.

b) $I=\frac{29}{145}=0,2\ \text{A}$.

c) $U_{DB}=20\times0,2=4\ \text{V}$. Donc $I_1=\frac4{25}=0,16\ \text{A}$ et $I_2=\frac4{100}=0,04\ \text{A}$. Contrôle : $0,16+0,04=0,2\ \text{A}$.

# 11 | 66 | Mesurer une résistance avec un pont
a) $R_1$ et $R_2$ sont en série : $I=\frac U{R_1+R_2}$. Donc $U_{AC}=R_1\times I=\frac{R_1}{R_1+R_2}\,U$.

b) De même, dans la branche du bas, $U_{AD}=\frac R{R+R_3}\,U$. Le voltmètre mesure $U_{CD}=U_{AD}-U_{AC}$. Quand $R_3$ augmente à partir de 0, $U_{AD}$ diminue de façon continue de $U$ vers 0. Elle passe donc par la valeur $U_{AC}$ : à ce moment, le voltmètre indique **zéro**.

c) On a alors $\frac R{R+R_3}=\frac{R_1}{R_1+R_2}$. Les produits en croix donnent $R(R_1+R_2)=R_1(R+R_3)$, d'où $RR_2=R_1R_3$ et
$$R=\frac{R_1\times R_3}{R_2}$$
On connaît $R_1$, $R_2$ et $R_3$ : on en déduit la résistance inconnue $R$.

# 12 | 66 | Fabriquer une résistance
Plusieurs réponses sont possibles. Voici celles qui utilisent peu de résistors.
- a) 1 kΩ : $470+330+100+100=1000\ \Omega$, tous en série. (Avec trois résistors, $3\times330=990\ \Omega$, à 1 % près.)
- b) 150 Ω : 220 Ω et 470 Ω en parallèle, $\frac{220\times470}{690}\approx149,9\ \Omega$. Valeur exacte avec trois résistors : 100 Ω en série avec deux 100 Ω en parallèle, $100+50$.
- c) 66 Ω : 100 Ω, 330 Ω et 470 Ω en parallèle, soit $65,97\ \Omega$.
- d) 33 Ω : trois résistors de 100 Ω en parallèle, $\frac{100}3\approx33,3\ \Omega$.

# 13 | 66 | Doubler l'intensité
$P=R\times I^2$ : si $I$ est multipliée par 2, $P$ est multipliée par 4. La puissance devient $4\times250=1000\ \text{W}$.

$U=R\times I$ : la tension a **doublé**.

# 14 | 66 | Un résistor de 50 Ω
a) $I=\sqrt{\frac PR}=\sqrt{\frac{800}{50}}=\sqrt{16}=4\ \text{A}$.

b) $E=800\times3\times3600=8,64\times10^6\ \text{J}$, ou $0,8\times3=2,4\ \text{kWh}$.

c) $U=R\times I=50\times4=200\ \text{V}$.

# 15 | 66 | Intensité maximale
$I_{max}=\sqrt{\frac PR}=\sqrt{\frac1{47}}\approx0,146\ \text{A}$, soit 146 mA.

# 16 | 66 | Tension maximale
$U_{max}=\sqrt{P\times R}=\sqrt{0,25\times495}\approx11,1\ \text{V}$.
`});
