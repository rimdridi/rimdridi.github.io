LY.page({id: "t1-09", cours: LY.R`
# Une nouvelle unité d'angle : le radian
Sur un cercle de rayon $1$, un angle au centre d'un **radian** découpe un arc de longueur $1$. Le demi-cercle a pour longueur $\pi$ : l'angle plat mesure donc $\pi$ radians.

> $$\pi\ \text{rad}=180°$$
Pour convertir, on utilise la proportionnalité : $\text{radians}=\text{degrés}\times\frac{\pi}{180}$.

| Degrés | $30°$ | $45°$ | $60°$ | $90°$ | $180°$ |
| Radians | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ | $\pi$ |

Exemple : $100°=100\times\frac\pi{180}=\frac{5\pi}9$.

# La rotation : tourner autour d'un point
Le **sens direct** est le sens contraire des aiguilles d'une montre. Le sens indirect est celui des aiguilles.

> La rotation de centre $O$ et d'angle $\alpha$ laisse $O$ invariant et associe à tout autre point $M$ le point $M'$ tel que
$$OM'=OM\qquad\text{et}\qquad\widehat{MOM'}=\alpha$$
en tournant dans le sens direct (rotation directe) ou dans l'autre sens (rotation indirecte).

${LY.F({x: [-2.6, 2.8], y: [-2.4, 2.5], u: 62, p: {O: [0, 0, "g"], M: [2, 0, "d"], "M'": [1, 1.732, "h"], "M''": [1, -1.732, "b"]}, s: [["O", "M"], ["O", "M'", "r"], ["O", "M''", "o"]], c: [["O", 2, "g-"]], t: [[0.75, 0.32, "60°", "r"], [0.75, -0.5, "60°", "o"]], l: "M' : rotation directe d'angle π/3. M'' : rotation indirecte de même angle."})}

- Angle $\frac\pi2$ : c'est un **quart de tour**. Angle $\pi$ : c'est la symétrie de centre $O$.
- Si $OA=OB$ (avec $O$, $A$, $B$ distincts), il existe une seule rotation de centre $O$ qui transforme $A$ en $B$.
- La rotation de sens contraire, de même centre et même angle, ramène $M'$ en $M$.

? **Figures à reconnaître.** Triangle équilatéral $ABC$ : une rotation de centre $A$ et d'angle $\frac\pi3$ échange $B$ et $C$. Carré $ABCD$ : le quart de tour de centre $A$ transforme $B$ en $D$ ; celui de centre $O$ fait tourner les quatre sommets.

# Ce que la rotation conserve
> Une rotation conserve les distances, les angles, l'alignement, le milieu, le barycentre, le parallélisme, l'orthogonalité et le contact.

- L'image d'un segment est un segment de même longueur.
- L'image d'un cercle de centre $I$ est le cercle de même rayon, de centre l'image de $I$.
- Une figure et son image sont superposables.

! En général, l'image d'une droite **n'est pas** parallèle à cette droite. Pour un quart de tour, elle lui est **perpendiculaire**.

# Démontrer avec une rotation
? **Deux longueurs égales.** Trouve une rotation avec $A\mapsto A'$ et $B\mapsto B'$ ; alors $AB=A'B'$. Si c'est un quart de tour, on a en plus $(AB)\perp(A'B')$.

? **Construire un triangle équilatéral** $ABC$ avec $B$ sur une ligne $D$ et $C$ sur une ligne $\Gamma$ : $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\frac\pi3$. $C$ est donc à l'intersection de $\Gamma$ et de l'image de $D$.

# Figures globalement invariantes
Une figure est globalement invariante par une application si elle est sa propre image. Un polygone régulier à $n$ côtés, de centre $O$, est invariant par la rotation de centre $O$ et d'angle $\frac{2\pi}n$, et il a $n$ axes de symétrie.
`, ex: LY.R`
# = Assimiler

# 1 | 157 | Tableau de conversion
| Degrés | $135°$ | $120°$ | $36°$ | $20°$ | $0°$ |
| Radians | $\frac{3\pi}4$ | $\frac{2\pi}3$ | $\frac\pi5$ | $\frac\pi9$ | $0$ |

# 2 | 157 | Des degrés aux radians
$18°=\frac{\pi}{10}$ ; $72°=\frac{2\pi}5$ ; $150°=\frac{5\pi}6$.

# 3 | 157 | Des radians aux degrés
On remplace $\pi$ par $180°$ : $\frac\pi8=22,5°$ ; $\frac{3\pi}{10}=54°$ ; $\frac{4\pi}5=144°$ ; $\frac{5\pi}6=150°$ ; $1\ \text{rad}=\frac{180°}\pi\approx57,3°$.

# 4 | 157 | Construire une image
On trace un arc de cercle de centre $O$ passant par $A$. Avec le rapporteur, on construit la demi-droite $[Ox)$ telle que $\widehat{AOx}=30°$, en tournant dans le sens des aiguilles d'une montre. $A'$ est le point d'intersection de l'arc et de $[Ox)$.

# 5 | 157 | Triangle rectangle isocèle
1) $\widehat{CBA}=\widehat{BCA}=\frac\pi4$.

a) En tournant de $\frac\pi4$ dans le sens direct autour de $B$, la demi-droite $[BC)$ vient sur $[BA)$. L'image de $C$ est le point $C'$ de $[BA)$ tel que $BC'=BC$.

b) De même, l'image de $B$ est le point $B'$ de $[CA)$ tel que $CB'=CB$.

2) $IA=IB$ (milieu de l'hypoténuse) et $(AI)\perp(BC)$ : $\widehat{AIB}=\frac\pi2$. En tournant dans le sens direct autour de $I$, $A$ vient sur **$B$**.

# 6 | 157 | Deux rotations de sens contraires
2) $OM'=OM=OM''$. Les points $M'$ et $M''$ sont de part et d'autre de $(OM)$, donc $\widehat{M'OM''}=\frac\pi6+\frac\pi3=\frac\pi2$. Le triangle est **rectangle et isocèle en $O$**.

# 7 | 157 | Dans un demi-triangle équilatéral
$I$ est le milieu de l'hypoténuse : $IA=IB=IC$. Avec $\widehat{ABI}=\frac\pi3$, le triangle $ABI$ est équilatéral.

a) $BA=BI$ et $\widehat{ABI}=\frac\pi3$, dans le sens indirect : l'image de $A$ est **$I$**.

b) $\widehat{CIA}=\pi-\widehat{AIB}=\pi-\frac\pi3=\frac{2\pi}3$ et $IC=IA$ : l'image de $C$ est **$A$**.

# 8 | 158 | Deux segments de même longueur
Soit $r$ la rotation de centre $A$ et d'angle $\frac\pi3$, dans le sens qui amène $C$ en $F$ (sens direct si $ABC$ est tourné dans le sens direct). Comme $E$ et $F$ sont construits à l'extérieur, la même rotation amène $E$ en $B$. Donc $r(E)=B$ et $r(C)=F$ : la rotation conserve les distances, $EC=BF$.

# 9 | 158 | Image du centre de gravité
$G$ est l'isobarycentre de $A,B,C$. La rotation conserve le barycentre, donc $G'$ est l'isobarycentre de $A',B',C'$ : c'est le centre de gravité de $A'B'C'$. (On peut aussi dire que les médianes ont pour images les médianes.)

# 10 | 158 | Existe-t-il une rotation ?
Figure 1 : les rayons sont différents, or une rotation conserve les distances. **Non.**

Figure 2 : les rayons sont égaux. **Oui** : tout point $\Omega$ de la médiatrice des deux centres $O$ et $O'$ convient, puisque $\Omega O=\Omega O'$. Par exemple un des points communs aux deux cercles.

# 11 | 158 | Rotations d'un triangle équilatéral
$OA=OB=OC$ et les angles au centre valent $\frac{2\pi}3$. Les deux rotations de centre $O$ et d'angle $\frac{2\pi}3$, l'une **directe** et l'autre **indirecte**, laissent le triangle globalement invariant. (La rotation indirecte revient à tourner de $\frac{4\pi}3$ dans le sens direct.)

# 12 | 158 | Éléments de symétrie
| Figure | Axes | Centre de symétrie | Rotations |
| 1. parallélogramme | aucun | oui | |
| 2. rectangle | 2 | oui | |
| 3. carré | 4 | oui | quart de tour |
| 4. trapèze isocèle | 1 | non | |
| 5. étoile à 8 branches | 8 | oui | $\frac\pi4,\ \frac\pi2,\ \frac{3\pi}4$ |
| 6. étoile à 5 branches | 5 | non | $\frac{2\pi}5,\ \frac{4\pi}5$ |
| 7. croix à branches égales | 4 | oui | quart de tour |
| 8. trois cercles égaux | 3 | non | $\frac{2\pi}3$ |

Les figures 5 à 8 sont un peu aplaties à l'impression ; on les suppose régulières.

# = Appliquer

# 1 | 162 | Un pavage triangulaire
Tous les angles des petits triangles valent $\frac\pi3$.
- a) Autour de $E$, un angle de $\frac\pi3$ dans le sens direct amène le triangle $2$ sur le triangle **3**.
- b) Autour de $A$, deux « crans » dans le sens indirect amènent le triangle $5$ sur le triangle **7**.
- c) Le symétrique du triangle $10$ par rapport à $A$ est le triangle **8**.
- d) Le vecteur $2\v{BA}$ est un déplacement de deux côtés dans la direction de $B$ vers $A$ : le triangle $4$ vient sur le triangle **12**.

# 2 | 162 | Un patron de cube
On place $A(0\,;0)$, $B(1\,;0)$, $C(1\,;1)$, $D(0\,;1)$ et on suit les sommets :
- a) le carré vient juste **en dessous** de $ABCD$ ;
- b) juste **à droite** ;
- c) juste **au-dessus** ;
- d) deux carrés plus haut ;
- e) juste **à gauche**.

${LY.F({x: [-1.2, 2.2], y: [-1.2, 3.2], u: 62, p: {A: [0, 0, "g"], B: [1, 0, "d"], C: [1, 1, "d"], D: [0, 1, "g"]}, poly: [["ABCD", "b"], [[[0, -1], [1, -1], [1, 0], [0, 0]], "v"], [[[1, 0], [2, 0], [2, 1], [1, 1]], "v"], [[[0, 1], [1, 1], [1, 2], [0, 2]], "v"], [[[0, 2], [1, 2], [1, 3], [0, 3]], "v"], [[[-1, 0], [0, 0], [0, 1], [-1, 1]], "v"]], t: [[0.5, -0.6, "a", "v"], [1.5, 0.4, "b", "v"], [0.5, 1.4, "c", "v"], [0.5, 2.4, "d", "v"], [-0.5, 0.4, "e", "v"]]})}

On obtient une croix : quatre carrés alignés, et un carré de chaque côté. **Oui**, c'est un patron du cube.

# 3 | 162 | Passer d'une figure à l'autre
**Figure 1.** Le carré 1 est en bas à gauche, le carré 2 en haut à droite ; soit $S$ leur sommet commun.
- a) Translation dont le vecteur joint le centre du carré 1 à celui du carré 2 ; symétrie de centre $S$ ; symétrie d'axe $(IJ)$.
- b) Quart de tour **direct de centre $I$** (ou quart de tour indirect de centre $J$).

**Figure 2.** Symétrie de centre $J$ ; symétrie d'axe $(JK)$ ; translation de deux côtés vers la droite. Rotations : quart de tour **direct de centre $K$** et quart de tour **indirect de centre $I$**.

**Figure 3.** Soit $O$ le centre de l'hexagone. Symétrie de centre $O$. Symétrie dont l'axe est la diagonale qui ne touche aucun des deux triangles ailleurs qu'en $O$ ; elle joint le sommet en haut à gauche $P$ au sommet en bas à droite $Q$. Rotations : rotation **indirecte de centre $P$** et rotation **directe de centre $Q$**, toutes deux d'angle $\frac\pi3$.

# = Maîtriser

# 4 | 162 | MA + MB = MC
$M$ est sur l'arc $AB$ qui ne contient pas $C$.

1) $\widehat{AMB}$ et $\widehat{ACB}$ interceptent des arcs complémentaires sur le cercle : ils sont supplémentaires. $\widehat{AMB}=\pi-\frac\pi3=\frac{2\pi}3$.

2) a) $r(A)=A$, $r(M)=I$, $r(B)=C$. La rotation conserve les angles : $\widehat{AIC}=\widehat{AMB}=\frac{2\pi}3$.

b) $AM=AI$ et $\widehat{MAI}=\frac\pi3$ : $AMI$ est équilatéral, donc $\widehat{AIM}=\frac\pi3$. Alors $\widehat{AIM}+\widehat{AIC}=\pi$. De plus $\widehat{AMI}=\frac\pi3=\widehat{ABC}=\widehat{AMC}$, donc $I$ est sur la demi-droite $[MC)$. Ainsi $M,I,C$ sont alignés et $I$ est entre $M$ et $C$.

c) $MI=MA$ (triangle équilatéral) et $IC=MB$ (image par $r$). Donc $MC=MI+IC=MA+MB$.

# 5 | 162 | Deux cercles sécants et une rotation
1) a) $\widehat{IAJ}$ et $\widehat{IMJ}$ sont inscrits dans $C$ et interceptent le même arc $IJ$ : ils sont égaux. Même raison dans $C'$ pour $\widehat{IBJ}$ et $\widehat{INJ}$.

b) Les triangles $IAB$ et $IMN$ ont donc deux angles égaux. Leurs troisièmes angles sont égaux : $\widehat{AIB}=\widehat{MIN}$.

2) Soient $O$ et $O'$ les centres de $C$ et $C'$. L'image de $C$ est un cercle de même rayon, qui passe par $I$ (point invariant), de centre $O_1=r(O)$.

L'angle inscrit $\widehat{IAJ}$ est la moitié de $\widehat{IOJ}$, donc $\widehat{IAB}=\widehat{IOO'}$ ; de même $\widehat{IBA}=\widehat{IO'O}$. Donc $\widehat{OIO'}=\widehat{AIB}$. **Construction** : $O_1$ est le point de la demi-droite $[IO')$ tel que $IO_1=IO$. On trace le cercle de centre $O_1$ passant par $I$.

# 6 | 163 | Triangle équilatéral sur deux parallèles
$B$ est l'image de $A$ par une rotation $r$ de centre $I$ et d'angle $\frac\pi3$. Comme $A\in D_1$, $B\in r(D_1)$.

**Construction.** On trace $D_1'=r(D_1)$ (image de deux points de $D_1$). $D_1'$ fait un angle de $60°$ avec $D_1$, donc elle coupe $D_2$ en un point : c'est $B$. On obtient $A$ par la rotation de sens contraire. Avec la rotation directe et la rotation indirecte, il y a **deux solutions**.

# 7 | 163 | Le quart de tour dans un carré
a) L'image de $(AM)$ est la perpendiculaire à $(AM)$ passant par $A$ : c'est $(AM')$. $r(B)=D$, donc l'image de $(BC)$ est la perpendiculaire à $(BC)$ passant par $D$ : c'est $(CD)$.

b) $M=(AM)\cap(BC)$, donc $r(M)=(AM')\cap(CD)=M'$. Le triangle $AMM'$ est **rectangle et isocèle en $A$**.

# 8 | 163 | Triangle équilatéral entre une droite et un cercle
$C$ est l'image de $B$ par une rotation $r$ de centre $A$ et d'angle $\frac\pi3$. $B\in D$, donc $C\in r(D)\cap\Gamma$.

**Construction.** On trace $D'=r(D)$. Chaque point commun à $D'$ et $\Gamma$ donne un point $C$ ; on place $B$ par la rotation de sens contraire. On recommence avec la rotation de l'autre sens. Selon la position de $D'$ par rapport au cercle, chaque sens donne $0$, $1$ ou $2$ solutions.

# 9 | 163 | Le lieu du sommet d'un carré
$AP=AM$ et $\widehat{MAP}=\frac\pi2$ : $P$ est l'image de $M$ par le quart de tour direct $r$ de centre $A$. Quand $M$ décrit $[BC]$, $P$ décrit le **segment $[B'C']$** où $B'=r(B)$ et $C'=r(C)$. Il est perpendiculaire à $(BC)$ et de même longueur.

# 10 | 163 | Un orthocentre dans un carré
Soit $r$ le quart de tour de centre $O$ qui transforme $A$ en $B$, $B$ en $C$, $C$ en $D$ et $D$ en $A$. $r([BC])=[CD]$, et $BP=CQ$, donc $r(P)=Q$.
- $r(A)=B$ et $r(P)=Q$ : $(BQ)\perp(AP)$. $(BQ)$ est la hauteur issue de $Q$ dans $APQ$.
- $r(D)=A$ et $r(P)=Q$ : $(AQ)\perp(DP)$. $(DP)$ est la hauteur issue de $P$.

$H$ est l'intersection de deux hauteurs : c'est l'**orthocentre** de $APQ$.

# 11 | 163 | Un carré cinq fois plus petit
Soit $r$ le quart de tour de centre $O$ avec $A\mapsto B\mapsto C\mapsto D\mapsto A$. Il conserve les milieux : $E\mapsto F\mapsto G\mapsto H\mapsto E$. Donc $(AF)\mapsto(BG)\mapsto(CH)\mapsto(DE)\mapsto(AF)$.

Les points d'intersection suivent : $L=(DE)\cap(AF)\mapsto K=(AF)\cap(BG)\mapsto J\mapsto I\mapsto L$. Les quatre points se déduisent l'un de l'autre par un quart de tour de centre $O$ : $IJKL$ est un **carré** de centre $O$.

**Aire.** Soit $c=KL$. $(DE)$ et $(BG)$ sont perpendiculaires à $(AF)$, donc parallèles. $E$ est le milieu de $[AB]$, donc $L$ est le milieu de $[AK]$ : $AL=LK=c$ et $AK=2c$. Par $r$, $BK=AL=c$. Dans $ABK$ rectangle en $K$ :
$$AB^2=AK^2+BK^2=4c^2+c^2=5c^2$$
L'aire de $IJKL$ est $c^2=\frac15AB^2$.
`});
