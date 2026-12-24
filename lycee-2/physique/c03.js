LY.page({id: "c03", cours: LY.R`
# Dipôles actifs et dipôles passifs
Un **dipôle** est un composant (ou un ensemble de composants) qui a **deux bornes**.

> Branche un voltmètre sur le dipôle tout seul.
- Le voltmètre indique une tension : le dipôle est **actif** (pile, batterie, pile solaire). Il peut produire un courant.
- Le voltmètre indique zéro : le dipôle est **passif** (lampe, résistor, diode).

# Tracer une caractéristique
On fait varier l'intensité $I$ dans le dipôle, et on mesure chaque fois la tension $U$ entre ses bornes. Chaque couple $(I\,;U)$ est un **point de fonctionnement**. La courbe qui joint ces points est la **caractéristique intensité-tension**, notée $U=f(I)$.

${PH.circuit({w: 6.4, h: 3.2, f: [[[0, 0], [6.4, 0], [6.4, 2], [0, 2], [0, 0]], [[3.6, 2], [3.6, 3.1], [5.6, 3.1], [5.6, 2]]], d: [["P", 0, 1, "v", "", "g"], ["RH", 2, 0, "h", ""], ["A", 4.4, 0, "h", ""], ["R", 4.6, 2, "h", "dipôle"], ["V", 4.6, 3.1]], n: [[3.6, 2, "B", "h"], [5.6, 2, "A", "h"]], i: [[0.8, 0, "h", "I"]], l: "Le rhéostat fait varier l'intensité ; on lit $I$ sur l'ampèremètre et $U$ sur le voltmètre."})}

${PH.graphe({x: [-300, 300, 100, "I (mA)"], y: [-6, 6, 2, "U (V)"], f: [[x => x / 60, "b"], [x => 3.6e-5 * x * Math.abs(x) + x * 0.003, "r"]], t: [[-165, -5, "résistor", "b"], [215, 1.2, "lampe", "r"]], l: "Résistor : une droite. Lampe : une courbe. Les deux sont symétriques par rapport à l'origine."})}

- **Dipôle symétrique** : sa caractéristique est symétrique par rapport à l'origine. On peut le retourner sans rien changer (lampe, résistor, varistance).
- **Dipôle non symétrique** : le sens de branchement compte. C'est le cas de la **diode**.

> La diode laisse passer le courant dans un seul sens. Dans le **sens passant**, elle se comporte comme un interrupteur fermé. Dans le **sens non passant**, elle se comporte comme un interrupteur ouvert.

# La loi d'Ohm
Un **résistor** (ou conducteur ohmique) est un dipôle dont la caractéristique est une **droite passant par l'origine** : $U$ et $I$ sont proportionnelles.

> **Loi d'Ohm** : $$U_{AB}=R\times I_{AB}$$
$U_{AB}$ en volts, $R$ en ohms, $I_{AB}$ en ampères, le courant allant de A vers B.

La résistance $R$ est la **pente** (coefficient directeur) de la droite $U=f(I)$. On en déduit $I=\frac UR$ et $R=\frac UI$.

! Attention au sens. Si le courant va de B vers A, on écrit $U_{BA}=R\times I$, donc $U_{AB}=-R\times I$. Et pense à convertir les mA en A.

Exemple : un résistor de 5 Ω est traversé par 2,5 A de B vers A. $U_{BA}=5\times2,5=12,5\ \text{V}$, donc $U_{AB}=-12,5\ \text{V}$.

# Le code des couleurs
Les petits résistors portent des anneaux de couleur. On commence du côté opposé à l'anneau doré ou argenté.

| Couleur | Chiffre | Couleur | Chiffre |
| Noir | 0 | Vert | 5 |
| Marron | 1 | Bleu | 6 |
| Rouge | 2 | Violet | 7 |
| Orange | 3 | Gris | 8 |
| Jaune | 4 | Blanc | 9 |

> Avec 4 anneaux : les deux premiers donnent deux **chiffres**, le troisième le **nombre de zéros**, le dernier la **tolérance** (doré 5 %, argenté 10 %).

${PH.anneaux(["jaune", "violet", "rouge", "doré"], "Jaune 4, violet 7, rouge 2 zéros : $4700\\ \\Omega$ à 5 % près, donc entre 4465 Ω et 4935 Ω.")}

Avec 5 anneaux, il y a trois chiffres avant le multiplicateur.

# La puissance d'un résistor
Un résistor transforme toute l'énergie reçue en chaleur. En combinant $P=U\times I$ et la loi d'Ohm, on obtient trois formules équivalentes.

> $$P=U\times I=R\times I^2=\frac{U^2}R$$

Chaque résistor a une puissance maximale $P_{max}$ à ne pas dépasser. Donc :
$$I_{max}=\sqrt{\frac{P_{max}}R}\qquad U_{max}=\sqrt{R\times P_{max}}$$

? Choisis la formule qui utilise ce que tu connais déjà : $R$ et $I$, ou bien $R$ et $U$.

Exemple : pour 100 Ω et 1 W, $I_{max}=\sqrt{0,01}=0,1\ \text{A}$ et $U_{max}=\sqrt{100}=10\ \text{V}$.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 50 | Compléter le cours
- a) Entre les bornes d'un dipôle **actif**, on mesure une **tension** non nulle.
- b) Une lampe à incandescence est un dipôle **passif** (et symétrique) dont la caractéristique est une **courbe** passant par l'origine.
- c) La caractéristique d'un dipôle symétrique est **symétrique par rapport à l'origine** ; exemples : **résistor, lampe à filament**.
- d) Celle d'un conducteur ohmique est une **droite** passant par **l'origine** ; son symbole est un **rectangle**.
- e) La constante de proportionnalité est la **résistance** $R$.
- f) La relation est $U=R\times I$.
- g) Sur la figure 29, le courant va de B vers A. Donc $U_{BA}=R\times I$ et $U_{AB}=-R\times I$.

# 2 | 50 | Les écritures de la loi d'Ohm
Sont justes : $U=R\times I$ (la loi) et $R=\frac UI$ (qui en découle). On peut ajouter $I=\frac UR$. Les autres écritures sont fausses.

$U$ : tension en volts (V) ; $R$ : résistance en ohms (Ω) ; $I$ : intensité en ampères (A).

# 3 | 51 | Trois formes de la puissance
a) $P=U\times I$ ; b) $P=\frac{U^2}R$ ; c) $P=R\times I^2$.

# = Je sais appliquer le cours

# 4 | 51 | Tension aux bornes d'un résistor
$R=2200\ \Omega$ et $I=0,030\ \text{A}$. $U=R\times I=2200\times0,030=66\ \text{V}$.

# 5 | 51 | Calculer une résistance
Le courant va de A vers B, avec $I=50\ \text{mA}=0,050\ \text{A}$. $R=\frac{U_{AB}}I=\frac{7,2}{0,050}=144\ \Omega$.

# 6 | 51 | Lire une résistance sur un graphique
On lit au point indiqué : $I=250\ \text{mA}=0,25\ \text{A}$ et $U\approx8,3\ \text{V}$.

$R=\frac{8,3}{0,25}\approx33\ \Omega$.

$P=U\times I=8,3\times0,25\approx2,1\ \text{W}$.

# 7 | 51 | Zone de fonctionnement de deux résistors
On cherche les limites de chaque résistor.

| $R$ | $P_{max}$ | $I_{max}=\sqrt{P/R}$ | $U_{max}=\sqrt{P\times R}$ |
| 150 Ω | 2 W | 0,115 A | 17,3 V |
| 220 Ω | 1 W | 0,067 A | 14,8 V |

${PH.graphe({x: [0, 160, 20, "I (mA)"], y: [0, 24, 4, "U (V)"], z: [[[[0, 0], [115.5, 0], [115.5, 17.3], [0, 17.3]], "b"], [[[0, 0], [67.4, 0], [67.4, 14.8], [0, 14.8]], "r"]], f: [[x => 0.15 * x, "b-", 115.5], [x => 0.15 * x, "b", 0, 115.5], [x => 0.22 * x, "r-", 67.4], [x => 0.22 * x, "r", 0, 67.4]], p: [[115.5, 17.3, ""], [67.4, 14.8, ""]], t: [[138, 18.4, "150 Ω", "b"], [86, 21.6, "220 Ω", "r"]], l: "Fonctionnement normal : la partie de chaque droite en trait plein, dans sa zone coloriée."})}

# 8 | 51 | Reconnaître un conducteur ohmique
Il faut une droite **et** le passage par l'origine.
- a) C'est une courbe : non.
- b) Droite passant par l'origine : **oui**, avec $R=\frac{10}{0,4}=25\ \Omega$.
- c) Droite qui coupe l'axe des tensions à 4 V : non.

# 9 | 51 | L'anneau effacé
a) Rouge 2, violet 7 : la valeur s'écrit $27\times10^n$. Entre 2 et 4 kΩ, une seule possibilité : $2700\ \Omega=27\times10^2$. Le troisième anneau était **rouge**.

b) Doré : tolérance de 5 %, soit $2700\times0,05=135\ \Omega$. Le résistor est bon entre 2565 Ω et 2835 Ω. La mesure de 2650 Ω est dans cet intervalle : **inutile de le remplacer**.

# 10 | 52 | Protéger une diode LED
a)

${PH.circuit({w: 5.4, h: 2, f: [[[0, 0], [5.4, 0], [5.4, 2], [0, 2], [0, 0]]], d: [["P", 0, 1, "v", "6 V", "g"], ["R", 2.6, 0, "h", "R"], ["DL", 5.4, 1, "v-", "1,8 V"]], i: [[1.2, 0, "h", "20 mA"]]})}

Les tensions s'ajoutent en série : $U_R=6-1,8=4,2\ \text{V}$.

b) $R=\frac{4,2}{0,020}=210\ \Omega$. On prend **220 Ω**, la valeur la plus proche au-dessus : l'intensité est alors $\frac{4,2}{220}\approx19\ \text{mA}$, sans danger. Avec 180 Ω, on aurait 23 mA, trop pour la LED.

${PH.anneaux(["rouge", "rouge", "marron", "doré"], "220 Ω : 2, 2 et un zéro. Le dernier anneau donne la tolérance (ici 5 %).")}

# 11 | 52 | Limites de trois résistors
On lit les couleurs, puis $I_{max}=\sqrt{\frac{P}R}$ et $U_{max}=\sqrt{P\times R}$.

| Anneaux | $R$ | $P_{max}$ | $I_{max}$ | $U_{max}$ |
| rouge, rouge, rouge, doré | 2,2 kΩ | 0,25 W | 10,7 mA | 23,5 V |
| orange, blanc, rouge, doré | 3,9 kΩ | 0,5 W | 11,3 mA | 44,2 V |
| rouge, rouge, rouge, doré | 2,2 kΩ | 2 W | 30,2 mA | 66,3 V |

Sur la photo, on peut hésiter entre rouge et orange pour le troisième résistor. Si tu lis trois anneaux orange, $R=33\ \text{k}\Omega$, $I_{max}\approx7,8\ \text{mA}$ et $U_{max}\approx257\ \text{V}$ : la méthode est la même.
`});
