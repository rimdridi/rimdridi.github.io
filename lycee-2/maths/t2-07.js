/* vues d'un assemblage de cubes : liste de carrés */
const V7 = (vues, l) => ({x: [-0.3, 3.6 * vues.length], y: [-0.8, 3.2], u: 34, l,
  poly: vues.flatMap(([, c], i) => c.map(([a, b]) => [[[a + 3.6 * i, b], [a + 1 + 3.6 * i, b], [a + 1 + 3.6 * i, b + 1], [a + 3.6 * i, b + 1]], "b"])),
  t: vues.map(([n], i) => [1.2 + 3.6 * i, -0.45, n, "n"])});

LY.page({id: "t2-07", cours: LY.R`
# Voir un dessin en perspective
Un solide est dessiné sur une feuille plate. On respecte trois règles :
- des droites parallèles restent parallèles sur le dessin ;
- des points alignés restent alignés, et un milieu reste un milieu ;
- les arêtes cachées sont en pointillés.

! Deux droites qui se croisent **sur le dessin** ne se coupent pas forcément dans l'espace. Et un angle droit n'a pas toujours l'air droit.

# Les quatre règles de base
> - Par trois points **non alignés** passe un plan et un seul.
> - Si un plan contient deux points distincts, il contient toute la droite qui les joint.
> - Si deux plans distincts ont un point commun, ils se coupent suivant une **droite** passant par ce point.
> - Dans chaque plan de l'espace, on peut appliquer toute la géométrie plane (Thalès, Pythagore…).

# Déterminer un plan
Un plan est connu dès que l'on a :
- trois points non alignés, comme $(ABC)$ ;
- ou une droite et un point extérieur à cette droite ;
- ou deux droites sécantes ;
- ou deux droites strictement parallèles.

Des points ou des droites sont **coplanaires** s'ils sont contenus dans un même plan.

# Deux droites de l'espace
- **Coplanaires et sécantes** : un seul point commun.
- **Coplanaires et parallèles** : aucun point commun, ou confondues.
- **Non coplanaires** : aucun point commun, et aucun plan ne les contient toutes les deux.

${LY.F({x: [-0.7, 4.8], y: [-1.1, 4.4], u: 52, p: LY.cube().p, s: [...LY.cube().s.filter(a => a[0] + a[1] != "AB" && a[0] + a[1] != "CC′"), ["A", "B", "r"], ["C", "C′", "r"]], l: "Dans ce cube, (AB) et (CC′) ne sont pas coplanaires : elles ne se coupent pas et ne sont pas parallèles."})}

! « Elles n'ont pas de point commun » ne suffit donc pas pour dire « elles sont parallèles ».

# Une droite et un plan
- **Sécants** : un seul point commun. On dit que la droite perce le plan.
- **Strictement parallèles** : aucun point commun.
- **Droite contenue dans le plan** : tous ses points sont communs.

? **Trouver où la droite $(d)$ perce le plan $P$.** Chercher dans $P$ une droite $(d')$ qui est coplanaire avec $(d)$. Le point commun de $(d)$ et $(d')$ est le point cherché.

# Deux plans
- **Sécants** : ils ont une droite commune.
- **Strictement parallèles** : aucun point commun.
- **Confondus**.

? **Trouver l'intersection de deux plans.** Il suffit de trouver **deux points communs** aux deux plans : l'intersection est la droite qui passe par ces deux points.

? **Montrer que trois points sont alignés.** Montrer qu'ils appartiennent tous les trois à deux plans distincts : ils sont alors sur la droite d'intersection.
`, ex: LY.R`
# = Pour démarrer
Ce chapitre du livre n'a pas de page d'exercices. Voici donc le corrigé de toutes ses activités.

# Pour démarrer 1 | 118 | Reconnaître des solides
| Solide | Figures | Faces | Sommets |
| Cube | A | 6 | 8 |
| Parallélépipède rectangle | A et F | 6 | 8 |
| Tétraèdre | B | 4 | 4 |
| Prisme droit | A, D, F | 6 | 8 |
| Prisme droit à base triangulaire | C | 5 | 6 |
| Pyramide | B | 4 | 4 |
| Pyramide à base carrée | E | 5 | 5 |

Le solide C est aussi un prisme droit, et le tétraèdre est une pyramide à base triangulaire.

# Pour démarrer 2 | 118 | Faces d'un prisme droit
**1)** a) $ABCD$, $ABFE$ et $ADHE$. b) $ABCD$ et $ABFE$. c) $ABCD$ seulement.

**2)** La face $BCGF$.

**3)** La face $CGHD$.

**4)** Non : $A$ et $C$ sont dans le plan de la face, donc tout le segment $[AC]$ y est aussi.

**5)** Un seul point : $A$.

**6)** Le segment $[CD]$.

# = Mesures et règles de base

# Activité 1 | 119 | Longueurs, aires et volumes
**1)** Cube d'arête $a$.
- a) Diagonale d'une face : $\sqrt{a^2+a^2}=a\sqrt2$.
- b) Grande diagonale : $\sqrt{(a\sqrt2)^2+a^2}=a\sqrt3$.
- c) Aire latérale (quatre faces) : $4a^2$.
- d) Volume : $a^3$.

**2)** Parallélépipède de base $a\times b$ et de hauteur $c$.
- a) Aire latérale : $2(a+b)c$.
- b) Volume : $abc$.
- c) Diagonale : $\sqrt{a^2+b^2+c^2}$.

# Activité 2 | 119 | Une diagonale sans connaître les dimensions
On note $a,b,c$ les dimensions. L'aire donne $2(ab+bc+ca)=22$. Il y a $12$ arêtes, donc $4(a+b+c)=24$ et $a+b+c=6$.

$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$, donc $a^2+b^2+c^2=36-22=14$. La diagonale mesure $\sqrt{14}\approx3,74$ cm.

(Par exemple, les dimensions $1$, $2$ et $3$ conviennent.)

# Activité 3 | 119 | Trois points alignés
**1) a)**

${LY.F({x: [-2.4, 5.6], y: [-0.9, 5.3], u: 46, p: {D: [2.2, 4.8, "h"], A: [0, 1.5, "g"], B: [2, 0.3, "b"], C: [5, 1.3, "d"], I: [0.99, 2.985, "g"], J: [2.04, 1.2, "d"], K: [2.9, 3.925, "d"], L: [1.727, 0.209, "g"], M: [-1.875, 1.575, "h"], N: [2.88, -0.228, "b"]}, s: [["D", "A", "b"], ["D", "B", "b"], ["D", "C", "b"], ["A", "B", "b"], ["B", "C", "b"], ["A", "C", "b-"], ["K", "L", "v"], ["K", "M", "o"], ["I", "N", "m"], ["M", "A", "b-"], ["B", "N", "b-"], ["M", "N", "r"]], l: "Les points L, M et N sont sur une même droite (en rouge)."})}

**b)** $L\in(BC)$ et $M\in(CA)$ et $N\in(AB)$ : ces trois points sont dans le plan $(ABC)$. $L\in(JK)$, $M\in(KI)$ et $N\in(IJ)$ : ils sont aussi dans le plan $(IJK)$.

**2) a)** Les plans $(ABC)$ et $(IJK)$ sont distincts et ont des points communs : leur intersection est une droite. $L$, $M$ et $N$ sont tous sur cette droite, donc alignés.

**b)** $L$ est sur $(BC)$, sur $(KJ)$ et sur $(MN)$ : ces trois droites sont concourantes en $L$.

# = Déterminer un plan

# Activité 4 | 120 | Une droite et un point extérieur
**Existence.** On prend deux points distincts $B$ et $C$ sur $\Delta$. $A$, $B$, $C$ ne sont pas alignés, donc ils déterminent un plan. Ce plan contient $B$ et $C$, donc toute la droite $\Delta$, et il contient $A$.

**Unicité.** Un plan qui contient $\Delta$ et $A$ contient $A$, $B$ et $C$. Or il n'y a qu'un plan passant par ces trois points.

# Activité 5 | 120 | Coplanaires ou non dans une pyramide
$O$ est le point commun des diagonales $[AC]$ et $[BD]$.

**1)** a) Oui : $O\in(AC)$, donc les quatre points sont dans le plan $(SAC)$. b) Non : $A$, $O$, $D$ déterminent le plan de la base, et $S$ n'y est pas. c) $(SBO)=(SBD)$ ne contient pas $A$. En revanche $(SOC)=(SAC)$ contient $A$.

**2)** a) Oui, dans le plan de la base. b) Non : un plan contenant $(AD)$ et $C$ est le plan de la base, qui ne contient pas $S$. c) Non, pour la même raison avec $A$, $B$, $D$.

# Activité 6 | 120 | Points et droites d'un tétraèdre
a) $(IJ)$ et $(BC)$ : le seul plan contenant $B$, $C$ et $J$ est $(BCD)$. Or $I\notin(BCD)$. Elles ne sont pas coplanaires.

$(IJ)$ et $(CD)$ se coupent en $J$ : elles sont coplanaires.

b) $A$, $C$ et $I$ déterminent le plan $(ABC)$, qui ne contient pas $J$ : les points $I,J,A,C$ ne sont pas coplanaires. $I$ est sur $(AB)$, donc $I,A,B,D$ sont dans le plan $(ABD)$ : ils sont coplanaires.

# = Positions relatives de deux droites

# Activité 7 | 121 | Trois situations
- Figure I : non coplanaires, $D\cap D'=\varnothing$.
- Figure II : coplanaires et sécantes, $D\cap D'$ est un point.
- Figure III : coplanaires et parallèles, $D\cap D'=\varnothing$.

# Activité 8 | 121 | Deux droites sécantes déterminent un plan
**1)** Soit $O$ le point commun, $A$ un autre point de $D$ et $B$ un autre point de $D'$. $O$, $A$, $B$ ne sont pas alignés : ils déterminent un plan unique $P$. Ce plan contient $O$ et $A$, donc $D$, et il contient $O$ et $B$, donc $D'$. Tout plan contenant $D$ et $D'$ contient $O$, $A$, $B$ : c'est $P$.

**2)** Un plan est déterminé par trois points non alignés ; par une droite et un point extérieur ; par deux droites sécantes.

# Activité 9 | 121 | Nommer un plan de plusieurs façons
**1)** a) $A$, $B$, $C$. b) La droite $(AB)$ et le point $C$. c) Les droites $(AC)$ et $(BD)$, sécantes en $O$.

**2)** a) La droite $(SA)$ et le point $D$. b) Les droites $(SA)$ et $(SD)$, sécantes en $S$.

(D'autres réponses sont possibles.)

# Activité 10 | 122 | Droites d'un cube
**1)** a) $(AB)$ et $(A'B')$ sont deux côtés opposés du carré $ABB'A'$ : strictement parallèles. b) $(CD)$ et $(CD')$ sont sécantes en $C$.

**2)** Par exemple $(AB)$ et $(CC')$.

# Activité 11 | 122 | Droites d'un tétraèdre
**1)** Non : si elles étaient sécantes, elles seraient coplanaires, et $S$, $A$, $B$, $C$ seraient dans un même plan.

**2)** Oui, en $I$ (car $J\notin(SB)$).

**3)** a) Non : $S$, $C$ et $K$ déterminent le plan $(SAC)$, qui ne contient pas $I$. b) Elles sont toutes deux dans le plan $(ABC)$. Elles sont donc sécantes, sauf si $(JK)$ est parallèle à $(AB)$, c'est-à-dire si $\frac{CJ}{CB}=\frac{CK}{CA}$.

# = Une droite et un plan, deux plans

# Activité 12 | 122 | Droite et plan
- Figure I : $D\cap P=\{A\}$.
- Figure II : $D\cap P=\varnothing$.
- Figure III : $D\cap P=D$.

# Activité 13 | 123 | Où la droite (IG) perce-t-elle (BCD) ?
**1)**

${LY.F({x: [-0.6, 7.4], y: [-0.8, 5.2], ...LY.tetra("ABCD", {I: [1.1, 2.95, "g"], J: [3.4, 0.5, "b"], G: [3, 1.867, "d"], E: [6.8, -0.3, "h"]}, [["A", "J", "v"], ["B", "E", "o"], ["I", "E", "r"]], "J est le milieu de [BE].")})}

**2) a)** $G$ est sur la médiane $[AJ]$ de $ACD$. Donc $I$, $G$, $B$, $J$ sont dans le plan $(ABJ)$. On a $\frac{AI}{AB}=\frac12$ et $\frac{AG}{AJ}=\frac23$ : ces rapports sont différents, donc $(IG)$ et $(BJ)$ ne sont pas parallèles. Elles sont sécantes.

**b)** Soit $E$ leur point commun. $(BJ)$ est contenue dans $(BCD)$, donc $E\in(BCD)$. Comme $I\notin(BCD)$, la droite $(IG)$ perce ce plan en $E$. On construit $E$ en prolongeant $(IG)$ et $(BJ)$.

En calculant avec les vecteurs, on trouve $\v{AE}=2\v{AJ}-\v{AB}$ : $E$ est le symétrique de $B$ par rapport à $J$.

# Activité 14 | 123 | Intersection de deux plans
- Figure I : $P\cap Q=D$.
- Figure II : $P\cap Q=\varnothing$.
- Figure III : les plans sont confondus, $P\cap Q=P$.

# Activité 15 | 123 | Deux points communs suffisent
a) $B$ est dans $(BDJ)$ et dans $(ACI)$, car $B\in(CI)$. $J$ est dans les deux plans. L'intersection est $(BJ)$.

b) $(ABK)=(ABD)$ et $(CDJ)=(ACD)$. L'intersection est $(AD)$.

c) $K\in(AD)$ et $I\in(BC)$ : $K$ et $I$ sont communs. L'intersection est $(IK)$.

# Activité 16 | 123 | Construire une intersection
**1)** $(IJ)$ et $(AB)$ sont dans le plan $(ABD)$ et ne sont pas parallèles : on les prolonge et elles se coupent en $K$.

${LY.F({x: [-1.4, 5.6], y: [-0.7, 5.2], ...LY.tetra("ABCD", {I: [3.6, 2.8, "d"], J: [1, 1.24, "h"], K: [-0.733, 0.2, "g"]}, [["I", "K", "v"], ["B", "K", "b-"], ["C", "K", "r"]], "En rouge, l'intersection des plans (ABC) et (CIJ).")})}

**2)** $C$ est commun aux deux plans. $K$ est sur $(AB)$ et sur $(IJ)$, donc lui aussi est commun. L'intersection est la droite $(CK)$.

# Activité 17 | 123 | Le tétraèdre qui bascule
Après une étape, la face posée est forcément différente de la précédente, et les trois autres faces sont toutes possibles. On cherche donc $2006$ nombres à ajouter à $1$, deux nombres qui se suivent étant différents.

- **Maximum.** Deux nombres consécutifs ont une somme d'au plus $4+3=7$. Les $2006$ nombres forment $1003$ paires : $S\le1+1003\times7=7022$. On l'atteint avec $1,4,3,4,3,\dots$
- **Minimum.** Deux nombres consécutifs ont une somme d'au moins $1+2=3$ : $S\ge1+1003\times3=3010$. On l'atteint avec $1,2,1,2,1,\dots$

# = Constructions dans un tétraèdre

# Activité 18 | 124 | Plans (AID) et (JAB)
$A$ est commun aux deux plans. $M$ est sur $(DI)$, donc dans $(AID)$, et sur $(BJ)$, donc dans $(JAB)$. L'intersection est $(AM)$.

${LY.F({x: [-0.6, 5.6], y: [-0.7, 5.2], ...LY.tetra("ABCD", {I: [0.9, 0.65, "b"], J: [3.24, 0.45, "b"], M: [2.09, 0.752, "d"]}, [["D", "I", "v-"], ["B", "J", "v-"], ["A", "M", "r"]])})}

# Activité 19 | 124 | Plans (BCD) et (EFG)
Dans le plan $(ABC)$, $(EF)$ coupe $(BC)$ en $P$. Dans le plan $(ABD)$, $(EG)$ coupe $(BD)$ en $Q$. $P$ et $Q$ sont communs aux plans $(BCD)$ et $(EFG)$ : l'intersection est la droite $(PQ)$.

${LY.F({x: [-1.7, 5.6], y: [-0.7, 5.2], ...LY.tetra("ABCD", {E: [0.66, 2.29, "h"], F: [2, 2.3, "d"], G: [2.76, 3.88, "d"], P: [-1.35, 2.275, "h"], Q: [-0.6, 1.336, "b"]}, [["F", "P", "v"], ["G", "Q", "o-"], ["B", "P", "b-"], ["B", "Q", "b-"], ["P", "Q", "r"], ["E", "F", "v"], ["F", "G", "v"]], "La droite rouge (PQ) est l'intersection cherchée.")})}

Si l'une de ces droites est parallèle à l'arête, on utilise $(FG)$ et $(CD)$ à la place.

# Activité 20 | 124 | Autour du centre de gravité K
**1)**

${LY.F({x: [-0.6, 5.6], y: [-0.7, 5.2], ...LY.tetra("ABCD", {K: [2.267, 0.767, "b"], I: [2.5, 1.15, "h"], J: [3.4, 0.5, "b"]}, [["C", "I", "v-"], ["B", "J", "v-"], ["D", "K", "o-"], ["A", "J", "r"]], "I est le milieu de [BD], J celui de [CD].")})}

**2)** $(CK)$ est une médiane de $BCD$ : elle coupe $[BD]$ en son milieu $I$. Elle perce $(ABD)$ en $I$.

**3)** $I$ est sur $(CK)$, donc dans $(ACK)$ : $(BD)$ perce $(ACK)$ en $I$.

**4)** $(BK)$ coupe $[CD]$ en son milieu $J$. $A$ et $J$ sont communs aux plans $(ABK)$ et $(ACD)$ : l'intersection est $(AJ)$.

**5)** $D$ et $K$ sont communs : l'intersection est $(DK)$.

# Activité 21 | 124 | Construire le point où (CF) perce (ABD)
**1), 2), 3)**

${LY.F({x: [-0.6, 5.6], y: [-0.7, 5.2], ...LY.tetra("ABCD", {E: [3.72, 0.6, "b"], F: [1.526, 1.83, "b"], M: [3.051, 2.36, "d"], N: [3.412, 3.041, "d"], P: [1.491, 2.061, "h"]}, [["B", "E", "v-"], ["A", "E", "v"], ["B", "M", "o"], ["C", "N", "m"], ["B", "N", "r"], ["C", "P", "g"]], "P est le point où (CF) perce le plan (ABD).")})}

**4)** $F$ est sur $(BM)$ et $N$ est sur $(CM)$ : les points $B,C,F,M,N$ sont dans le plan $(BCM)$. Dans ce plan, $(CF)$ et $(BN)$ se coupent en un point $P$. Or $N\in(AD)$, donc $(BN)$ est dans le plan $(ABD)$. Ainsi $P\in(ABD)$ : c'est le point où $(CF)$ perce $(ABD)$, et il est sur $(BN)$.

# = Cubes et dénombrement

# Activité 22 | 125 | Les mouches dans la boîte
On partage la boîte en $8^3=512$ cubes d'arête $1$. S'il y avait au plus $4$ mouches dans chacun, il y en aurait au plus $4\times512=2048$. Or il y en a $2050$. Donc un des petits cubes contient au moins $5$ mouches.

# Activité 23 | 125 | Le cube peint
Le cube est découpé en $10\times10\times10$. Les petits cubes sans peinture forment le cube intérieur $8\times8\times8$, soit $512$. Il y en a donc $1000-512=488$ avec au moins une face peinte.

# Activité 24 | 125 | Un cube est une différence de deux carrés
**1)** $a^2-b^2=(a-b)(a+b)=125$. Avec $a-b=5$ et $a+b=25$ : $a=15$ et $b=10$. (Avec $1\times125$ : $a=63$ et $b=62$.)

**2)** $8^3=512$. Avec $a-b=8$ et $a+b=64$ : $a=36$ et $b=28$, donc $8^3=36^2-28^2$.

**3)** Les volumes sont $a^2$ et $b^2$ : on veut $a^2-b^2=13^3$. Avec $a-b=13$ et $a+b=169$ : $a=91$ et $b=78$. (Avec $1\times2197$ : $a=1099$ et $b=1098$.)

**4)** Oui. Pour tout entier naturel $n$, on prend $a-b=n$ et $a+b=n^2$ : $$n^3=\left(\frac{n(n+1)}2\right)^2-\left(\frac{n(n-1)}2\right)^2$$ Ce sont bien des entiers, car le produit de deux entiers consécutifs est pair.

# Activité 25 | 125 | Vues de trois solides
**Solide A** (4 cubes)

${LY.F(V7([["face", [[0, 0], [1, 0], [1, 1]]], ["droite", [[0, 0], [0, 1], [1, 1]]], ["gauche", [[1, 0], [0, 1], [1, 1]]]]))}

**Solide B** (4 cubes)

${LY.F(V7([["face", [[0, 1], [1, 1], [1, 0]]], ["droite", [[0, 1], [1, 1], [1, 0]]], ["gauche", [[0, 1], [1, 1], [0, 0]]]]))}

**Solide C** (on suppose qu'il n'y a pas de cube caché en moins sous les autres)

${LY.F(V7([["face", [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 0]]], ["droite", [[0, 0], [1, 0], [1, 1], [2, 0], [2, 1], [2, 2]]], ["gauche", [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 0]]]]))}

# Activité 26 | 126 | Le cube à points
Les trois faces marquées $1$, $2$ et $3$ se touchent en un sommet. Autour de ce sommet, dans l'ordre dessus, face avant, face droite, on lit :

| Cube | Dessus, avant, droite |
| A | 1, 3, 2 |
| 1 | 1, 2, 3 |
| 2 | 2, 1, 3 |
| 3 | 2, 3, 1 |
| 4 | 3, 2, 1 |

En tournant le cube, l'ordre $1,3,2$ peut devenir $3,2,1$ ou $2,1,3$, mais jamais $1,2,3$. Les cubes 1 et 3 sont donc impossibles. L'ordre des nombres convient pour les cubes **2 et 4**.

! Regardons aussi le sens des points. Sur le cube A, la ligne des $3$ points et celle des $2$ points se dirigent toutes les deux vers le sommet commun. Ce n'est pas le cas pour la face $2$ du dessin 2, ni pour la face $3$ du dessin 4. Si l'on tient compte de ce détail, aucun des quatre dessins ne convient exactement.
`});
