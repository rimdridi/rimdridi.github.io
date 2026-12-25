LY.page({id: "c22", cours: LY.R`
# L'air pousse sur tout
La Terre est entourée d'une couche d'air, l'**atmosphère**. L'air a un poids et il exerce des forces pressantes sur tout ce qu'il touche.

> L'air exerce sur toute surface des forces pressantes **perpendiculaires** à cette surface. La pression correspondante est la **pression atmosphérique** $p_{atm}$.

Trois preuves :
- **Le verre retourné** : je remplis un verre d'eau, je pose un carton dessus et je retourne le tout. L'eau ne tombe pas : l'air pousse le carton vers le haut.
- **La bouteille écrasée** : si on retire l'air d'une bouteille en plastique, l'air extérieur l'écrase.
- **Les hémisphères de Magdebourg** (1654) : après avoir fait le vide entre deux demi-sphères, seize chevaux ont eu du mal à les séparer.

! Pourquoi ne sommes-nous pas écrasés ? La pression est la même à l'intérieur et à l'extérieur du corps : les effets se compensent.

# L'expérience de Torricelli
En 1643, Torricelli remplit de mercure un long tube, le bouche, puis le retourne dans une cuvette de mercure. Le niveau descend et s'arrête à environ $76$ cm.

${PH.dessin(330, 250, [["p", "M60 190H240V235H60z", "0", "g"], ["p", "M60 170V235H240V170", "n"], ["l", 60, 190, 240, 190, "n"], ["r", 140, 62, 18, 150, "g", "0"], ["p", "M140 212V20Q149 10 158 20V212", "n"], ["l", 140, 62, 158, 62, "n"], ["f", 200, 190, 200, 62, "b"], ["f", 200, 62, 200, 190, "b"], ["t", 210, 130, "H = 76 cm", "b", "start"], ["l", 158, 62, 215, 62, "b", 1], ["t", 128, 45, "vide", "g", "end"], ["pt", 149, 62, "B", -20, 6], ["pt", 100, 190, "A", 0, 18], ["f", 82, 140, 82, 186, "r"], ["f", 116, 140, 116, 186, "r"], ["t", 98, 130, "air", "r"]], "L'air appuie sur la cuvette et soutient la colonne de mercure.")}

En haut du tube, il n'y a pas d'air : $p_B=0$. En $A$, à la surface de la cuvette, $p_A=p_{atm}$. La relation des liquides $p_A-p_B=\rho gH$ donne :

> $$p_{atm}=\rho\,g\,H$$
> avec $\rho=13\,600$ kg/m³ (mercure), $g=9,8$ N/kg et $H$ en **mètres**.

La hauteur $H$ ne dépend ni du diamètre du tube, ni de son inclinaison.

# Mesurer la pression atmosphérique
On la mesure avec un **baromètre** :
- à **mercure** (tube de Torricelli) : précis, mais fragile et toxique ;
- **anéroïde** : une boîte métallique vide d'air se déforme et fait tourner une aiguille ;
- **électronique** : un capteur de pression.

> **Pression normale** : $H=760$ mm de mercure $=1013$ hPa.
> $1$ hPa $=1$ mbar $=100$ Pa ; $1$ bar $=10^5$ Pa.

**Exemple.** $H=740$ mm : $p=13\,600\times9,8\times0,740\approx98\,600$ Pa $=986$ hPa.

# La pression change avec l'altitude
Quand on monte, il y a moins d'air au-dessus de soi : la pression **diminue**. À $5600$ m, elle n'est plus que la moitié de celle du niveau de la mer.

${PH.dessin(400, 235, [["f", 55, 200, 55, 12, "g"], ["f", 55, 200, 390, 200, "g"], ["t", 64, 20, "pression (hPa)", "g", "start"], ["t", 388, 224, "altitude (km)", "g", "end"], ["p", "M55 47.8C98 87.8 141 118 185 138C230 158 290 174 355 183.6", "r", "none"], ["l", 55, 125, 162, 125, "b", 1], ["l", 162, 125, 162, 200, "b", 1], ["t", 48, 52, "1013", "n", "end"], ["t", 48, 130, "506", "b", "end"], ["t", 162, 218, "5,6", "b"], ["t", 55, 218, "0", "n"]], "La pression baisse vite au début, puis plus lentement.")}

La courbe n'est pas une droite, car l'air devient de moins en moins dense. On ne peut donc pas utiliser $p_A-p_B=\rho gh$ sur de grandes hauteurs.

Applications : l'**altimètre** des avions est un baromètre gradué en mètres. La cabine d'un avion est **pressurisée** pour que les passagers puissent respirer.

# Pression et météo
Au même endroit, la pression change aussi d'un jour à l'autre.
- Une ligne **isobare** relie les points de même pression.
- Un **anticyclone** (A ou H) est une zone de haute pression : le temps y est souvent beau.
- Une **dépression** (D ou L) est une zone de basse pression : nuages, pluie, vent.
- Un **front** est la limite entre deux masses d'air différentes, l'une chaude, l'autre froide.

${PH.dessin(430, 190, [["c", 110, 90, 75, "w", "b"], ["c", 110, 90, 50, "w", "b"], ["c", 110, 90, 25, "b", "b"], ["t", 110, 96, "A", "b"], ["t", 110, 58, "1024", "b"], ["t", 110, 34, "1020", "b"], ["c", 320, 90, 75, "w", "r"], ["c", 320, 90, 50, "w", "r"], ["c", 320, 90, 25, "r", "r"], ["t", 320, 96, "D", "r"], ["t", 320, 58, "992", "r"], ["t", 320, 34, "996", "r"], ["f", 197, 66, 203, 112, "v"], ["f", 24, 114, 18, 68, "v"], ["f", 233, 66, 227, 112, "v"], ["f", 406, 114, 412, 68, "v"], ["t", 110, 184, "anticyclone", "n"], ["t", 320, 184, "dépression", "n"]], "Hémisphère Nord : le vent tourne dans le sens des aiguilles d'une montre autour de A, en sens inverse autour de D.")}

> Le vent va des hautes pressions vers les basses pressions, mais la rotation de la Terre le dévie. Plus les isobares sont **serrées**, plus le vent est fort.

# Lire une station météo
Autour du cercle qui représente la station :
- à gauche : la **température** (en haut), le **temps** (au milieu), le **point de rosée** (en bas) ;
- à droite : la **pression** en code et sa **variation** en 3 heures ;
- le cercle noirci indique la part de ciel couverte ;
- la hampe donne la direction **d'où vient** le vent. Une demi-barbule vaut $5$ nœuds, une barbule $10$, un triangle $50$. $1$ nœud $=1,85$ km/h.

? **Décoder la pression** : le nombre donne les dizaines, les unités et les dixièmes. Je mets $10$ ou $9$ devant pour être proche de $1000$ : $123$ donne $1012,3$ hPa et $967$ donne $996,7$ hPa.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 335 | Vrai ou faux, avec justification
- **Vrai.** Comme pour les liquides.
- **Faux.** La hauteur **verticale** reste la même, seule la longueur de mercure dans le tube change.
- **Vrai.** La règle graduée doit mesurer une hauteur verticale.
- **Faux.** Elle varie autour de $1013$ hPa selon le lieu et le moment.
- **Faux.** C'est le **pascal**.
- **Faux.** Elle ne dépend que de l'air. C'est la hauteur du liquide qui change.
- **Vrai.** $H=\frac{p_{atm}}{\rho g}$ : plus le liquide est dense, plus la colonne est courte.
- **Vrai.**

# 2 | 335 | Expliquer trois observations
**La bouteille retournée** : l'air appuie sur l'eau de l'assiette. Cette pression suffit pour soutenir l'eau de la bouteille (elle pourrait soutenir environ $10$ m d'eau).

**La paille** : en aspirant, on enlève de l'air dans la paille, donc la pression y diminue. La pression atmosphérique, plus grande, pousse le liquide vers le haut.

**La boîte de jus** : avec un seul trou, le jus qui sort n'est pas remplacé par de l'air. La pression intérieure baisse et l'air extérieur retient le jus. Le second trou laisse **entrer l'air**, et le jus coule.

# = Je sais appliquer le cours
Dans tous les corrigés, $g=9,8$ N/kg et $\rho=13\,600$ kg/m³ pour le mercure.

# 3 | 336 | La force de l'air sur un cylindre vide
$$p=\rho gH=13\,600\times9,8\times0,75=99\,960\ \text{Pa}$$

Surface de la base : $s=\pi\times0,05^2\approx7,85\times10^{-3}$ m².

$$F=p\,s\approx785\ \text{N}$$

C'est à peu près le poids d'une personne de $80$ kg.

# 4 | 336 | La pression au sommet d'une montagne
$$p=13\,600\times9,8\times0,465\approx61\,975\ \text{Pa}$$

Soit environ **620 hPa**, c'est-à-dire **620 mbar** : c'est la même unité.

# 5 | 336 | Torricelli avec de l'eau
La pression est la même : $\rho_e\,g\,H_e=\rho\,g\,H$.

$$H_e=\frac{13\,600}{1000}\times0,75=10,2\ \text{m}$$

Le tube devrait mesurer plus de $10$ m : c'est pour cela que l'on utilise du mercure.

# 6 | 336 | Le hublot de l'avion
Pression extérieure : $13\,600\times9,8\times0,200\approx26\,660$ Pa. Pression intérieure : $80\,000$ Pa.

Surface de la vitre : $0,30^2=0,09$ m².

$$F=(80\,000-26\,660)\times0,09\approx4800\ \text{N}$$

La force est dirigée vers l'**extérieur**.

# 7 | 336 | Lire une station météo
| Donnée | Lecture |
| température | $1$ °C |
| point de rosée | $-2$ °C |
| ciel | entièrement couvert |
| temps | neige faible et continue |
| vent | du nord-est, $50+10+5=65$ nœuds, soit environ $120$ km/h |
| pression | code $063$ : **1006,3 hPa** |
| évolution | baisse de $3,2$ hPa en 3 heures |

# = Activités du cours

# Situation | 326 | Les oreilles et l'avion
**La bouteille qui s'écrase** : l'air extérieur pousse plus fort que le peu d'air resté à l'intérieur.

**Le bouchon qui saute** : quand on aspire l'air sous la cloche, l'air enfermé dans le tube pousse plus fort que l'air autour. Il éjecte le bouchon.

**Les oreilles qui bourdonnent** : pendant la descente, la pression extérieure augmente vite. Le tympan est poussé vers l'intérieur, jusqu'à ce que les pressions s'égalisent. Avaler ou bâiller aide.

**Pressuriser une cabine** : on y envoie de l'air pour garder une pression d'environ $800$ hPa, suffisante pour bien respirer, alors que la pression extérieure est très faible.

# Activité | 328 | Calculer la pression normale
$$p_{atm}=13\,600\times9,8\times0,76\approx101\,300\ \text{Pa}$$

Soit **1013 hPa**, environ $1$ bar.

! Le manuel écrit « 0,76 cm » : il faut lire **0,76 m**, soit $76$ cm.
`});
