LY.page({id: "t1-06", cours: LY.R`
# L'idée : un point d'équilibre
Imagine une barre $[AB]$ avec une masse $\alpha$ accrochée en $A$ et une masse $\beta$ en $B$. Le point où la barre tient en équilibre est le **barycentre**. Il est plus proche de la masse la plus grande. En mathématiques, les « masses », appelées **coefficients**, peuvent aussi être négatives.

# Barycentre de deux points
> Si $\alpha+\beta\ne0$, le barycentre de $(A,\alpha)$ et $(B,\beta)$ est l'unique point $G$ tel que
$$\alpha\v{GA}+\beta\v{GB}=\vec0\qquad\text{soit}\qquad\v{AG}=\frac{\beta}{\alpha+\beta}\v{AB}$$

- $G$ est toujours sur la droite $(AB)$.
- $G$ est sur le segment $[AB]$ si $\alpha$ et $\beta$ sont de même signe.
- Si $\alpha=\beta$, $G$ est le milieu.
- On peut multiplier tous les coefficients par un même nombre non nul sans changer $G$.

Exemple : barycentre de $(A,1)$ et $(B,3)$ : $\v{AG}=\frac34\v{AB}$.

${LY.F({x: [-0.3, 4.4], y: [-0.5, 0.6], u: 90, p: {A: [0, 0, "h"], B: [4, 0, "h"], G: [3, 0, "h"]}, s: [["A", "B", "b"]], t: [[0, -0.35, "1", "r"], [4, -0.35, "3", "r"]]})}

! Dans la formule $\v{AG}=\frac\beta{\alpha+\beta}\v{AB}$, c'est le coefficient de $B$ qui est au numérateur.

# Réduire une somme de vecteurs
> Pour tout point $M$ : $$\alpha\v{MA}+\beta\v{MB}=(\alpha+\beta)\v{MG}$$

C'est l'outil des problèmes d'ensembles de points : on remplace plusieurs vecteurs par un seul.

Exemple : trouver les points $M$ tels que $\lVert\v{MA}+3\v{MB}\rVert=8$. Avec le barycentre $G$ de $(A,1)$, $(B,3)$, on obtient $4MG=8$, donc $MG=2$ : un cercle de centre $G$ et de rayon $2$.

! Si $\alpha+\beta=0$, il n'y a pas de barycentre. La somme est alors un vecteur constant : $\v{MA}-\v{MB}=\v{BA}$.

# Barycentre de trois points
> Si $\alpha+\beta+\gamma\ne0$, $G$ est défini par $\alpha\v{GA}+\beta\v{GB}+\gamma\v{GC}=\vec0$, et
$$\v{AG}=\frac{\beta\v{AB}+\gamma\v{AC}}{\alpha+\beta+\gamma}$$

Avec trois coefficients égaux, $G$ est l'**isobarycentre** : le centre de gravité du triangle.

# Le barycentre partiel
C'est la propriété la plus utile du chapitre.

> On peut remplacer deux points par leur barycentre, **affecté de la somme de leurs coefficients** (si cette somme n'est pas nulle).

Exemple : construire le barycentre de $(A,2)$, $(B,1)$, $(C,1)$. On remplace $(B,1)$ et $(C,1)$ par $(I,2)$ où $I$ est le milieu de $[BC]$. $G$ est alors le barycentre de $(A,2)$ et $(I,2)$ : le milieu de $[AI]$.

? Pour démontrer que **trois points sont alignés**, montre que l'un est barycentre des deux autres. Pour démontrer que **trois droites sont concourantes**, trouve un même barycentre $G$ qui est sur les trois droites, en regroupant les points de trois façons.
`, ex: LY.R`
# = Assimiler

# 1 | 101 | Écrire la relation et construire
a) $2\v{GA}-\v{GB}=\vec0$, donc $\v{AG}=\frac{-1}{1}\v{AB}=-\v{AB}$ : $G$ est le symétrique de $B$ par rapport à $A$.

b) $\v{IJ}+3\v{IK}=\vec0$, donc $\v{JI}=\frac34\v{JK}$ : $I$ est aux trois quarts de $[JK]$ à partir de $J$.

# 2 | 101 | La méthode des parallèles
**Méthode.** On trace par $A$ et $B$ deux droites parallèles, dirigées par un vecteur $\vec u$. On place $A'$ et $B'$ tels que $\v{AA'}=\beta\vec u$ et $\v{BB'}=-\alpha\vec u$. La droite $(A'B')$ coupe $(AB)$ en $G$ (théorème de Thalès).

a) $\alpha=3$, $\beta=-2$ : $\v{AA'}=-2\vec u$ et $\v{BB'}=-3\vec u$, du même côté. On doit trouver $\v{AG}=-2\v{AB}$.

b) $\alpha=4$, $\beta=3$ : $\v{AA'}=3\vec u$ et $\v{BB'}=-4\vec u$, de part et d'autre. On doit trouver $\v{AG}=\frac37\v{AB}$.

${LY.F({x: [-0.5, 7.5], y: [-4.4, 3.4], p: {A: [0, 0, "g"], B: [7, 0, "d"], "A'": [0, 3, "d"], "B'": [7, -4, "g"], G: [3, 0, "h"]}, s: [["A", "B", "b"], ["A'", "B'", "r"], ["A", "A'", "v"], ["B", "B'", "v"]], l: "Cas b) : AA' = 3 unités, BB' = 4 unités, de l'autre côté."})}

# 3 | 101 | La méthode du parallélogramme
**Méthode.** On choisit un point $M$ hors de la droite $(AB)$. On place $P$ et $Q$ tels que $\v{MP}=\alpha\v{MA}$ et $\v{MQ}=\beta\v{MB}$, puis $R$ tel que $MPRQ$ soit un parallélogramme. Alors $\v{MR}=(\alpha+\beta)\v{MG}$ : la droite $(MR)$ coupe $(AB)$ en $G$.

Résultats pour vérifier la construction :
- a) $\v{AG}=\frac13\v{AB}$
- b) $\v{IH}=\frac3{-2+3}\v{IJ}=3\v{IJ}$
- c) On multiplie par $6$ : coefficients $4$ et $3$, donc $\v{MO}=\frac37\v{MN}$.

# 4 | 101 | Barycentre de trois points
a) $4+1-3=2$. $\v{AG}=\frac12\v{AB}-\frac32\v{AC}$. Construction : avec $G'$ barycentre de $(A,4)$, $(B,1)$, soit $\v{AG'}=\frac15\v{AB}$, $G$ est le barycentre de $(G',5)$ et $(C,-3)$ : $\v{G'G}=-\frac32\v{G'C}$.

b) Dans le manuel, il faut lire $\beta=-\frac13$. On multiplie par $6$ : coefficients $3,\ -2,\ 4$, de somme $5$. $\v{AG}=\frac{-2\v{AB}+4\v{AC}}5$. Construction : le barycentre $G'$ de $(B,-2)$, $(C,4)$ vérifie $\v{BG'}=2\v{BC}$ ; puis $\v{AG}=\frac25\v{AG'}$.

# = Appliquer

# 1 | 106 | Construire G dans deux cas
a) $\v{AG}=\frac{-4}{3-4}\v{AB}=4\v{AB}$.

b) $\frac35+\frac25=1$, donc $\v{AG}=\frac25\v{AB}$.

# 2 | 106 | Retrouver les coefficients
On fait apparaître $G$ partout avec Chasles.

a) $\v{GB}-\v{GA}=\v{GC}$, donc $\v{GA}-\v{GB}+\v{GC}=\vec0$ : $(a,b,c)=(1,-1,1)$.

b) $2(\v{GB}-\v{GA})+(\v{GC}-\v{GA})=-\v{GA}$, donc $-2\v{GA}+2\v{GB}+\v{GC}=\vec0$ : $(-2,2,1)$.

c) $2(\v{GA}-\v{GB})+3(\v{GC}-\v{GB})-\v{GC}=\vec0$, donc $2\v{GA}-5\v{GB}+2\v{GC}=\vec0$ : $(2,-5,2)$.

Dans chaque cas la somme n'est pas nulle, et tout triplet proportionnel convient.

# 3 | 106 | Réduire des sommes dans un parallélogramme
On repère d'abord les points. $H$ est l'intersection des médianes $(CI)$ et $(BO)$ de $ABC$ : c'est le centre de gravité de $ABC$. De même $G$ est celui de $ACD$, $E$ celui de $ABD$ et $F$ celui de $BCD$. $O$ est le milieu de $[EF]$, et $AE=EF=FC$.
- a) $\v{MA}+\v{MB}=2\v{MI}$
- b) $\v{MA}+\v{MB}+\v{MC}=3\v{MH}$
- c) $\v{MA}+\v{MC}+\v{MD}=3\v{MG}$
- d) $2\v{MO}+2\v{MO}=4\v{MO}$
- e) $\v{ME}+\v{MF}=2\v{MO}$
- f) $E$ est le milieu de $[AF]$, donc $\v{MA}+\v{MF}=2\v{ME}$
- g) $\v{ME}+\v{MF}=2\v{MO}=\v{MA}+\v{MC}$ et $3\v{MH}=\v{MA}+\v{MB}+\v{MC}$. La différence est $-\v{MB}=\v{BM}$.

# 4 | 106 | Construire quatre barycentres
a) $I$ milieu de $[AB]$ : on a $(I,2)$ et $(C,2)$, donc $G$ est le milieu de $[IC]$.

b) $G'$ barycentre de $(B,2)$, $(C,3)$ : $\v{BG'}=\frac35\v{BC}$. Puis $(A,-1)$ et $(G',5)$ : $\v{AG}=\frac54\v{AG'}$.

c) On multiplie par $4$ : $2,\ -2,\ 1$, de somme $1$. $2\v{GA}-2\v{GB}+\v{GC}=\vec0$ donne $2\v{BA}=\v{CG}$ : on trace la parallèle à $(AB)$ passant par $C$ et on reporte $2\v{BA}$.

d) Somme $1$ : $\v{AG}=\v{AB}+2\v{AC}$.

# 5 | 106 | Un triangle équilatéral
$\v{OA}+\v{OB}+\v{OC}=\vec0$ : $O$ est le centre de gravité, donc la droite $(AO)$ est la médiane issue de $A$ ; elle passe par le milieu $I$ de $[BC]$. $OB=OC$ : $O$ est sur la médiatrice de $[BC]$, et $I$ aussi. La droite $(OI)$ est donc cette médiatrice, et comme $A\in(OI)$, $AB=AC$. En recommençant avec $B$, on obtient $BA=BC$. Le triangle est **équilatéral**.

# 6 | 106 | Ensembles de points
1) La somme des coefficients est $2-1-1=0$. $2\v{MA}-\v{MB}-\v{MC}=(\v{MA}-\v{MB})+(\v{MA}-\v{MC})=\v{BA}+\v{CA}$, qui ne dépend pas de $M$. Si $I$ est le milieu de $[BC]$, ce vecteur est $2\v{IA}$.

2) a) $3MG=2IA$, donc $MG=\frac23IA=GA$ : c'est le **cercle de centre $G$ passant par $A$**.

b) $3MG=3MG'$, donc $MG=MG'$ : c'est la **médiatrice de $[GG']$** (si $G\ne G'$).

# = Maîtriser

# 7 | 106 | La droite (AG) coupe (BC)
1) Supposons $\beta+\gamma=0$. Alors $\alpha\ne0$ et la relation devient $\alpha\v{GA}+\beta(\v{GB}-\v{GC})=\vec0$, soit $\alpha\v{GA}=-\beta\v{CB}$. La droite $(AG)$ serait parallèle à $(BC)$, et ne la couperait pas. Donc $\beta+\gamma\ne0$.

2) a) Par barycentre partiel, $G$ est le barycentre de $(A,\alpha)$ et $(I,\beta+\gamma)$ : $A,G,I$ sont alignés. b) $I$ est aussi sur $(BC)$. Il est donc le point commun de $(AG)$ et $(BC)$ : $I=A'$.

# 8 | 106 | Montrer que (JK) est parallèle à (BC)
$H$ est sur $(AI)$, distinct de $A$ et de $I$ : il existe $\alpha\ne0$ tel que $\alpha\v{HA}+\v{HI}=\vec0$. $H$ est donc le barycentre de $(A,2\alpha)$ et $(I,2)$, c'est-à-dire de $(A,2\alpha)$, $(B,1)$, $(C,1)$ car $I$ est le milieu de $[BC]$.

D'après l'exercice 7, $J=(BH)\cap(AC)$ est le barycentre de $(A,2\alpha)$, $(C,1)$ et $K=(CH)\cap(AB)$ celui de $(A,2\alpha)$, $(B,1)$. Donc
$$\v{AJ}=\frac1{2\alpha+1}\v{AC}\qquad\v{AK}=\frac1{2\alpha+1}\v{AB}\qquad\v{KJ}=\frac1{2\alpha+1}\v{BC}$$
Les droites $(JK)$ et $(BC)$ sont parallèles.

# 9 | 107 | Le centre du cercle inscrit
1) $I$ est sur la bissectrice, donc à la même distance $d$ des droites $(AB)$ et $(AC)$ : le rapport des aires est $\frac{\frac12cd}{\frac12bd}=\frac cb$. Mais les deux triangles ont aussi la même hauteur issue de $A$ : le rapport des aires est $\frac{IB}{IC}$. Donc $\frac{IB}{IC}=\frac cb$, soit $b\,IB=c\,IC$. Comme $I$ est entre $B$ et $C$, les vecteurs sont de sens contraires : $b\v{IB}+c\v{IC}=\vec0$. $I$ est le barycentre de $(B,b)$ et $(C,c)$.

2) Le même raisonnement avec les bissectrices issues de $B$ et de $C$ donne le résultat pour $J$ et $K$.

3) Soit $G$ le barycentre de $(A,a)$, $(B,b)$, $(C,c)$. En remplaçant $B$ et $C$ par $I$, on voit que $G\in(AI)$. En remplaçant $A$ et $C$ par $J$, $G\in(BJ)$. $G$ est donc le point commun des bissectrices, c'est-à-dire $D$.

# 10 | 107 | Le centre de gravité d'un quadrilatère
1) Avec $\v{GB}=\v{GA}+\v{AB}$, etc., la relation équivaut à $4\v{AG}=\v{AB}+\v{AC}+\v{AD}$ : ce vecteur est connu, donc $G$ existe et il est unique.

2) $\v{GA}+\v{GB}=2\v{GI}$ et $\v{GC}+\v{GD}=2\v{GK}$, donc $\v{GI}+\v{GK}=\vec0$ : $G$ est le milieu de $[IK]$. En groupant $(D,A)$ avec $(B,C)$, $G$ est le milieu de $[LJ]$. En groupant $(A,C)$ avec $(B,D)$, $G$ est le milieu de $[MN]$.

3) On place les milieux des quatre côtés et on joint les milieux des côtés opposés : $G$ est l'intersection de $[IK]$ et $[JL]$.

# 11 | 107 | Un losange et une droite partagée en trois
a) $\v{CF}=\frac13\v{CD}=-\frac13\v{AB}=-\v{AE}$, donc $\v{AE}=\v{FC}$ : $AECF$ est un parallélogramme. Ses diagonales ont le même milieu : $O$, milieu de $[AC]$, est celui de $[EF]$.

b) $(AE)\parallel(DF)$, avec $AE=\frac13AB$ et $DF=\frac23AB$. Thalès dans $MDF$ : $\frac{ME}{MF}=\frac{AE}{DF}=\frac12$, donc $E$ est le milieu de $[MF]$. De même $\frac{NF}{NE}=\frac{CF}{BE}=\frac12$, donc $F$ est le milieu de $[EN]$. Ainsi $ME=EF=FN$.

c) Le même Thalès donne $\frac{NC}{NB}=\frac12$ : $C$ est le milieu de $[BN]$. Or $CD=CB$ (losange), donc $CD=\frac12BN$. Dans $DBN$, la médiane issue de $D$ vaut la moitié du côté opposé : le triangle est **rectangle en $D$**. Enfin $F$ est sur la médiane $[DC]$ avec $DF=\frac23DC$ : c'est le **centre de gravité**.

${LY.F({x: [-2.6, 6.6], y: [-3.9, 3.9], p: {A: [0, 0, "g"], B: [2, 1.6, "h"], C: [4, 0, "d"], D: [2, -1.6, "b"], O: [2, 0, "h"], E: [0.667, 0.533, "h"], F: [3.333, -0.533, "b"], M: [-2, 1.6, "h"], N: [6, -1.6, "b"]}, poly: [["ABCD", "b"]], s: [["M", "N", "r"], ["D", "M", "g-"], ["B", "N", "g-"], ["D", "N", "g-"], ["B", "D", "g-"]]})}

# 12 | 107 | Trois points alignés
$3\v{DL}=\v{DC}$ signifie que $L$ est le barycentre de $(D,2)$ et $(C,1)$. $K$ est celui de $(A,1)$, $(B,2)$. $M$, milieu de $[KL]$, est le barycentre de $(K,3)$ et $(L,3)$, donc de $(A,1)$, $(B,2)$, $(C,1)$, $(D,2)$.

En regroupant autrement : $(A,1)$, $(C,1)$ donnent $(I,2)$ ; $(B,2)$, $(D,2)$ donnent $(J,4)$. $M$ est le barycentre de $(I,2)$ et $(J,4)$ : les points $I,J,M$ sont **alignés**.

# 13 | 107 | Trois droites concourantes
Avec les coefficients imprimés, le résultat est faux. On devrait trouver des coefficients communs pour $A,B,C$ : $K$ et $J$ imposent $A:3$, $B:4$, $C:2$. Pour $I$, il faut donc $(B,4)$ et $(C,2)$, c'est-à-dire $(B,2)$ et $(C,1)$ : le manuel a inversé les deux coefficients de $I$.

Avec cette correction, soit $G$ le barycentre de $(A,3)$, $(B,4)$, $(C,2)$.
- En regroupant $B$ et $C$ : $G\in(AI)$.
- En regroupant $A$ et $C$ : $G\in(BJ)$.
- En regroupant $A$ et $B$ : $G\in(CK)$.

Les trois droites passent par $G$ : elles sont **concourantes**.
`});
