LY.page({id: "c01", cours: LY.R`
# La puissance électrique
Sur chaque appareil, le fabricant écrit sa **tension nominale** (en volts, V) et sa **puissance nominale** (en watts, W). Ce sont les valeurs du fonctionnement normal.

> En courant continu, la puissance reçue par un appareil est $$P=U\times I$$
$P$ en watts (W), $U$ en volts (V), $I$ en ampères (A).

Exemple : une lampe marquée 6 V – 5 W est traversée par $I=\frac{5}{6}=0,83\ \text{A}$ quand elle brille normalement.

| Tension appliquée | Puissance reçue | Lampe |
| $U<U_n$ (sous-tension) | plus petite que $P_n$ | éclat pâle |
| $U=U_n$ | égale à $P_n$ | éclat normal |
| $U>U_n$ (surtension) | plus grande que $P_n$ | éclat très vif, l'appareil s'abîme |

! La puissance écrite sur l'appareil n'est vraie que sous sa tension nominale. Avec une autre tension, il faut la recalculer.

Avec le courant du secteur, $P=U\times I$ reste exacte pour les appareils de chauffage et les lampes à incandescence. Pour les moteurs, c'est une valeur approchée : le produit $U\times I$ s'exprime alors en voltampères (VA).

Multiples et sous-multiples : $1\ \text{kW}=10^3\ \text{W}$ ; $1\ \text{MW}=10^6\ \text{W}$ ; $1\ \text{mW}=10^{-3}\ \text{W}$.

# Mesurer une puissance
Le **wattmètre** mesure $U$ et $I$ en même temps et affiche leur produit. Il a donc 4 bornes : deux pour le circuit « intensité », branché **en série**, et deux pour le circuit « tension », branché **en parallèle**.

On peut aussi utiliser un ampèremètre (en série) et un voltmètre (en parallèle), puis calculer $U\times I$.

${PH.circuit({w: 6, h: 3.4, f: [[[0, 0], [6, 0], [6, 2], [0, 2], [0, 0]], [[3.4, 2], [3.4, 3.2], [5.2, 3.2], [5.2, 2]]], d: [["P", 0, 1, "v", "U", "g"], ["A", 3, 0, "h", "I"], ["L", 4.3, 2, "h", "lampe"], ["V", 4.3, 3.2]], n: [[3.4, 2, ""], [5.2, 2, ""]], i: [[1.3, 0, "h", "I"]], l: "L'ampèremètre est en série avec la lampe, le voltmètre est en parallèle. La puissance reçue par la lampe est $P=U\\times I$."})}

# L'énergie électrique
La puissance dit à quelle **vitesse** un appareil consomme. L'énergie dit **combien** il a consommé pendant toute la durée de marche.

> $$E_e=P\times\Delta t=U\times I\times\Delta t$$

| Puissance $P$ | Durée $\Delta t$ | Énergie $E_e$ |
| watt (W) | seconde (s) | joule (J), unité du Système International |
| watt (W) | heure (h) | wattheure (Wh) |
| kilowatt (kW) | heure (h) | kilowattheure (kWh), unité du compteur |

> $1\ \text{Wh}=3600\ \text{J}$ et $1\ \text{kWh}=1000\ \text{Wh}=3,6\times10^6\ \text{J}$.

Exemple : un four de 1500 W marche 32 minutes. $\Delta t=32\times60=1920\ \text{s}$, donc $E_e=1500\times1920=2,88\times10^6\ \text{J}$. En kWh : $1,5\times\frac{32}{60}=0,8\ \text{kWh}$.

? Pour ne pas te tromper, choisis d'abord l'unité de l'énergie demandée. En joules, mets la durée en **secondes**. En wattheures, mets la durée en **heures** ($1\ \text{h}\ 15\ \text{min}=1,25\ \text{h}$, et non $1,15\ \text{h}$).

Le compteur de la maison mesure l'énergie en kWh. Sur un compteur à disque, la constante $c$ (par exemple 2 Wh/tr) donne l'énergie pour un tour : après $n$ tours, $E_e=n\times c$. Le prix à payer est l'énergie en kWh multipliée par le prix d'un kWh.

# L'effet Joule
Un conducteur parcouru par un courant s'échauffe toujours. C'est l'**effet Joule** : l'énergie électrique devient de la chaleur.

> - **Récepteur passif** : toute l'énergie électrique reçue devient de la chaleur (et de la lumière si le filament est très chaud). Exemples : radiateur, fer à repasser, lampe à incandescence.
- **Récepteur actif** : une partie de l'énergie devient une autre forme d'énergie. Exemples : moteur (énergie mécanique), batterie en charge ou électrolyseur (énergie chimique).

L'effet Joule est **utile** pour chauffer. Il est **gênant** dans un moteur ou un ordinateur : c'est de l'énergie perdue, et il faut refroidir.

Le **fusible** utilise l'effet Joule pour protéger. C'est un fil calibré, placé en série, qui fond et coupe le circuit quand l'intensité dépasse une valeur connue.

${PH.circuit({w: 6, h: 2, f: [[[0, 0], [6, 0], [6, 2], [0, 2], [0, 0]]], d: [["G", 0, 1, "h", "220 V", "g"], ["F", 2.6, 0, "h", "fusible"], ["R", 6, 1, "v", "appareil", "g"]], i: [[1.2, 0, "h", "I"]], l: "Le fusible est toujours en série avec l'appareil à protéger."})}
`, ex: LY.R`
# = Activités du cours

# Activité 1 | 13 | Que devient l'énergie électrique ?
| Récepteur | Chaleur | Lumière | Mouvement | Autre |
| Lampe à incandescence | × | × |  |  |
| Tube néon | × | × |  |  |
| Sèche-cheveux | × |  | × |  |
| Lave-linge | × |  | × |  |
| Fer à souder, fer à repasser | × |  |  |  |
| Perceuse, moteur | × |  | × |  |
| Téléviseur | × | × |  | son |
| Chaîne stéréo | × |  | × | son |

La colonne « chaleur » est cochée partout : l'effet Joule existe dans tous les appareils. Toute l'énergie devient de la chaleur dans le fer à repasser, le fer à souder, le radiateur, la plaque chauffante ou le chauffe-eau.

# Activité 2 | 15 | Les lampes économiques
- Un tube néon éclaire sans filament porté à très haute température : c'est le gaz et la poudre du tube qui émettent la lumière. Il reste presque froid, d'où l'expression « lumière froide ».
- Une lampe économique perd beaucoup moins d'énergie en chaleur. Pour le même éclairage, elle consomme donc moins d'énergie.
- Une lampe ordinaire de 100 W transforme environ 20 % de son énergie en lumière, soit 20 W utiles, et le reste en chaleur. La lampe de 20 W donne à peu près autant de lumière parce que presque toute son énergie sert à éclairer.

# = Ai-je retenu l'essentiel ?

# 1 | 18 | Compléter les phrases
a) La puissance s'exprime en **watts**, de symbole **W**.

b) L'énergie s'exprime en **joules** (**J**) et en **wattheures** (**Wh**). L'unité du SI est le **joule**.

c) L'énergie est proportionnelle à la **puissance** et à la **durée** de fonctionnement.

# 2 | 18 | Relations entre P, U et I
La relation du cours est $P=U\times I$. On en tire $U=\frac PI$ et $I=\frac PU$.

Sont donc justes : $U=\frac PI$, $I=\frac PU$, $P=I\times U$ et $P=U\times I$. Sont fausses : $P=\frac UI$ et $I=P\times U$.

# 3 | 19 | Relations entre E, P et la durée
Sont justes : $P=\frac{E_e}{\Delta t}$, $\Delta t=\frac{E_e}P$ et $E_e=P\times\Delta t$.

Sont fausses : $E_e=\frac P{\Delta t}$ et $P=\frac{\Delta t}{E_e}$.

# 4 | 19 | Trois méthodes pour mesurer une énergie
- Avec un **compteur d'énergie** : on lit directement la différence entre les deux index.
- Avec un **wattmètre** et un chronomètre : $E_e=P\times\Delta t$.
- Avec un **voltmètre**, un **ampèremètre** et un chronomètre : $E_e=U\times I\times\Delta t$.

# 5 | 19 | Les bonnes unités
$U$ en **volts**, $I$ en **ampères** : on obtient $P$ en watts. Avec $\Delta t$ en **heures**, on obtient $E_e$ en wattheures.

# 6 | 19 | Définir l'effet Joule
C'est la transformation de l'énergie électrique en chaleur dans un conducteur parcouru par un courant.

# 7 | 19 | Le wattmètre
Un wattmètre mesure une **puissance** ; il possède **4** bornes. Un seul mode de branchement ne suffit pas : on le branche en série **et** en parallèle (réponse b).

# 8 | 19 | Schéma de branchement du wattmètre
${PH.circuit({w: 6, h: 2.2, f: [[[0, 0], [6, 0], [6, 2.2], [0, 2.2], [0, 0]], [[2.6, 0.32], [2.6, 2.2]], [[4, 0], [4, 0.9], [2.92, 0.9], [2.92, 0.25]]], d: [["P", 0, 1.1, "v", "", "g"], ["W", 2.6, 0], ["R", 6, 1.1, "v", "récepteur", "g"]], n: [[4, 0, ""], [2.6, 2.2, ""]], t: [[1.8, -0.25, "I", "r"], [3.35, -0.25, "I*", "r"], [2.35, 1.5, "U", "b", "end"], [3.45, 1.25, "U*", "b"]], l: "Entrées I et I* : en série avec le récepteur. Entrées U et U* : en parallèle sur le récepteur."})}

# = Je sais appliquer le cours

# 9 | 19 | Lampe code-phare
$I=\frac PU$.
- En phare : $I=\frac{60}{12}=5\ \text{A}$.
- En code : $I=\frac{55}{12}\approx4,6\ \text{A}$.

# 10 | 19 | Lampe torche
a) $P=U\times I=3\times0,6=1,8\ \text{W}$.

b) Non. La lampe reçoit 1,8 W, bien moins que sa puissance nominale de 5 W : elle est en sous-tension et son éclat est **pâle**.

# 11 | 19 | Réfrigérateur
a) $0,9\ \text{kWh}=900\ \text{Wh}$.

b) $\Delta t=\frac{E_e}P=\frac{900}{150}=6\ \text{h}$ de marche sur 24 h.

c) Chaque ouverture coûte $15\ \text{min}=0,25\ \text{h}$ de marche. Si le moteur ne tourne que pour cela, on a ouvert la porte $\frac6{0,25}=24$ fois.

# 12 | 20 | Puissance de petits appareils
On met d'abord les milliampères en ampères.

| Appareil | $U$ (V) | $I$ (A) | $P$ (W) |
| Lampe torche | 3,5 | 0,3 | 1,05 |
| Portable | 3,6 | 0,5 | 1,8 |
| Diode LED | 1,8 | 0,020 | 0,036 |
| Télécommande | 3 | 0,030 | 0,09 |
| Baladeur | 6 | 0,100 | 0,6 |

# 13 | 20 | Distillateur d'eau
a) $\Delta t=9\times60=540\ \text{s}$, donc $E_e=2500\times540=1,35\times10^6\ \text{J}$. En Wh : $\frac{1,35\times10^6}{3600}=375\ \text{Wh}$.

b) En une heure, l'appareil consomme 2,5 kWh et donne 3,5 L. Pour un litre : $\frac{2,5}{3,5}\approx0,714\ \text{kWh}$, soit $0,714\times116\approx83$ millimes.

Pour 15 L : $15\times0,714\approx10,7\ \text{kWh}$, soit environ **1243 millimes par jour** (1,243 dinar). Si on ajoute le premier chauffage de l'eau (0,375 kWh, 43,5 millimes), on arrive à environ 1,29 dinar.

# 14 | 20 | Lustre de salon
a) $\Delta t=3\ \text{h}\ 40\ \text{min}=3+\frac{40}{60}=3,67\ \text{h}$. b) Prix : 0,116 dinar le kWh.

| Lampes allumées | $P$ (W) | Énergie (kWh) | Coût (dinar) |
| Centrale seule | 60 | 0,22 | 0,026 |
| Les 5 périphériques | $5\times25=125$ | 0,458 | 0,053 |
| Les 6 lampes | 185 | 0,678 | 0,079 |

# 15 | 20 | Choisir les fusibles d'un atelier
? Le fusible doit laisser passer le courant normal $I_n$, mais fondre avant la limite permise.

a) $I_n=\frac PU$, et la limite est $2I_n$.

| Appareil | $I_n$ (A) | $2I_n$ (A) | Fusible |
| Lampe 60 W | 0,27 | 0,55 | 0,5 A |
| Lampe 100 W | 0,45 | 0,91 | 0,5 A |
| Projecteur 500 W | 2,27 | 4,55 | 5 A |

Pour le projecteur, aucun calibre de la liste n'est entre 2,27 A et 4,55 A. Le fusible de 1 A fondrait tout de suite ; on prend donc 5 A, le plus proche de la limite.

b) Puissance totale : $13\times60+6\times100+4\times500=3380\ \text{W}$. Intensité : $I=\frac{3380}{220}\approx15,4\ \text{A}$. Limite : $15,4\times1,3\approx20,0\ \text{A}$, en fait 19,97 A. On choisit le fusible de **16 A** : il laisse passer 15,4 A et fond avant la limite.

# 16 | 20 | Batterie de téléphone
a) Une intensité multipliée par une durée est une **quantité d'électricité** : $Q=I\times\Delta t$. Ici $Q=0,9\ \text{A}\times3600\ \text{s}=3240\ \text{C}$.

b) $E=U\times I\times\Delta t=U\times Q=3,6\times3240=11\,664\ \text{J}$.

c) $\Delta t=\frac EP$.
- En veille : $\frac{11\,664}{0,020}=583\,200\ \text{s}=162\ \text{h}$, presque 7 jours.
- En communication : $\frac{11\,664}1=11\,664\ \text{s}\approx3\ \text{h}\ 14\ \text{min}$.

# 17 | 21 | Lave-linge
a) En **chaleur** (l'eau est chauffée) et en **énergie mécanique** (le tambour tourne).

b) $75\ \text{min}=1,25\ \text{h}$, donc $E=3,2\times1,25=4\ \text{kWh}$.

c) La machine ne fonctionne pas toujours à sa puissance maximale. La résistance qui chauffe l'eau ne marche qu'au début ; ensuite, seul le moteur tourne et il consomme bien moins.

d) $I=\frac{3200}{220}\approx14,5\ \text{A}$ : il faut une prise de **15 A**.

# 18 | 21 | Alimentation d'ordinateur
a) On calcule $U\times I$ pour chaque sortie.

| Sortie | $I$ max (A) | $U\times I$ (W) | Valeur indiquée |
| 3,3 V et 5 V | 15 et 23,5 | $49,5+117,5=167$ | 165 W |
| 12 V | 9,5 | 114 | 114 W |
| −5 V | 0,5 | 2,5 | 2,5 W |
| −12 V | 0,5 | 6 | 6 W |
| 5 V veille | 1,5 | 7,5 | 7,5 W |

Les valeurs sont confirmées, à un petit arrondi près pour le premier groupe.

b) Total : $165+114+2,5+6+7,5=295\ \text{W}$, plus que les 250 W annoncés. **Conclusion** : on ne peut pas demander l'intensité maximale à toutes les sorties en même temps. La puissance totale ne doit pas dépasser 250 W.
`});
