LY.page({id: "t1-07", cours: LY.R`
# Application du plan, image et antécédent
Une **application** $f$ du plan associe à chaque point $M$ un seul point $M'$, noté $f(M)$. $M'$ est l'**image** de $M$, et $M$ est un **antécédent** de $M'$. Un point $M$ tel que $f(M)=M$ est **invariant**.

Exemples déjà connus : symétrie centrale, symétrie axiale, projection orthogonale sur une droite.

# La translation : un glissement
> La translation de vecteur $\vec u$, notée $t_{\vec u}$, associe à $M$ le point $M'$ tel que $$\v{MM'}=\vec u$$

Chaque point se déplace de la même façon : même direction, même sens, même longueur. Si $\vec u=\v{AB}$ et si $M$ n'est pas sur $(AB)$, alors $ABM'M$ est un parallélogramme.

${LY.F({x: [-0.4, 7.4], y: [-0.4, 3.6], p: {A: [0.5, 0.4, "b"], B: [2.4, 0.4, "b"], C: [1.2, 2.2, "h"], "A'": [4.5, 1.2, "b"], "B'": [6.4, 1.2, "b"], "C'": [5.2, 3, "h"]}, poly: [["ABC", "b"], [["A'", "B'", "C'"], "v"]], v: [["A", "A'", "r"], ["B", "B'", "r"], ["C", "C'", "r"]], l: "Les trois flèches représentent le même vecteur."})}

> **Propriété caractéristique.** $f$ est une translation si et seulement si, pour tous points $M$ et $N$ d'images $M'$ et $N'$, on a $\v{M'N'}=\v{MN}$.

? Pour montrer qu'une application est une translation, calcule $\v{MM'}$ avec Chasles : il faut trouver un vecteur **constant**, qui ne dépend pas de $M$.

# Ce que la translation conserve
> Une translation conserve les distances, les angles, l'alignement, le milieu, le barycentre, le parallélisme, l'orthogonalité et le contact.

| Figure | Son image |
| une droite | une droite **parallèle** |
| un segment | un segment de même longueur |
| un cercle de centre $O$, rayon $R$ | le cercle de centre $O'$, de **même rayon** |

Une droite dirigée par $\vec u$ est globalement invariante : elle est sa propre image.

# Trouver l'image d'un point d'intersection
Si $M$ est l'intersection de deux lignes, alors $M'$ est l'intersection de leurs images. C'est la méthode la plus utile du chapitre.

Exemple : dans un parallélogramme $ABCD$, la translation de vecteur $\v{AB}$ transforme la droite $(AD)$ en la parallèle passant par $B$, c'est-à-dire $(BC)$.

# Problèmes de lieu et de construction
? **Lieu.** Si $M$ décrit une ligne connue et si $\v{MN}$ est constant, alors $N$ décrit l'image de cette ligne par la translation.

? **Construction.** Pour construire $M$ et $N$ sur deux lignes, avec $\v{MN}=\vec u$ imposé : trace l'image de la première ligne par $t_{\vec u}$. $N$ est à l'intersection avec la seconde.
`, ex: LY.R`
# = Assimiler

# 1 | 121 | Isobarycentre de trois points
Soit $I$ le milieu de $[AB]$.

1) a) $C'$ est défini par $\v{IC'}=\frac13\v{IC}$ (centre de gravité). b) De même $\v{ID'}=\frac13\v{ID}$.

2) a) La somme des coefficients $1+1+1=3$ n'est pas nulle : le barycentre existe et il est unique. b) $\v{M'A}+\v{M'B}=2\v{M'I}$, donc $2\v{M'I}+\v{M'M}=\vec0$, soit $\v{IM'}=\frac13\v{IM}$ : on place $M'$ au tiers de $[IM]$ à partir de $I$.

# 2 | 121 | Reconnaître une translation
$\v{MN}=\v{AN}-\v{AM}=2\v{AM}-2\v{BM}=2(\v{AM}+\v{MB})=2\v{AB}$. Ce vecteur est constant : $f$ est la **translation de vecteur $2\v{AB}$**.

# 3 | 121 | Images de deux points
a) $D$ et $N$ sont tels que $ABDC$ et $AMNC$ soient des parallélogrammes ($\v{BD}=\v{MN}=\v{AC}$).

b) $A$, $B$, $M$ sont alignés. Leurs images par $t$ sont $C$, $D$, $N$. La translation conserve l'alignement : $C,D,N$ sont alignés.

# 4 | 121 | Trouver le vecteur d'une translation
$A$ est l'intersection de $(AB)$ et $(AD)$. Son image est donc l'intersection de $(CD)$ et $(BC)$ : c'est $C$. Le vecteur est $\v{AC}$.

# 5 | 121 | Image d'une médiatrice
$t(A)=O$. Comme $O$ est le milieu de $[AB]$, $\v{OB}=\v{AO}$, donc $t(O)=B$. Le segment $[OA]$ a pour image $[BO]$. $D$ passe par le milieu de $[OA]$ et lui est perpendiculaire ; la translation conserve le milieu et l'orthogonalité, donc l'image de $D$ est la perpendiculaire à $[OB]$ en son milieu : c'est $\Delta$.

# 6 | 121 | Image d'un cercle
a) On construit $O'$ avec $\v{OO'}=\v{AB}$, puis le cercle de centre $O'$ et de même rayon ; il passe par $B$, image de $A$.

b) $\v{MA}-\v{MB}=\v{BM}+\v{MA}=\v{BA}$. Avec l'énoncé imprimé, $N$ est donc l'image de $M$ par la translation de vecteur $\v{BA}$, et non $\v{AB}$. Pour que $N$ soit sur $C'$, il faut lire $\v{MN}=\v{MB}-\v{MA}=\v{AB}$ : alors $N=t(M)$ et, comme $M\in C$, $N\in C'$.

# 7 | 121 | Conservation du contact
a) $\v{OO'}=\v{AB}$, même rayon.

b) $\v{AB}$ dirige $\Delta$, donc $t(\Delta)=\Delta$, et $t(A)=B$. $C$ est tangent à $\Delta$ en $A$, donc $C'$ est tangent à $t(\Delta)=\Delta$ en $B$.

# = Appliquer

# 1 | 126 | Deux applications du plan
1) a) Par un point $M$, il passe une seule perpendiculaire à $D$, qui coupe $D$ en un seul point : chaque $M$ a une image et une seule. b) $f(I)=I$. c) $J'$ lui-même est un antécédent. L'ensemble des antécédents de $J'$ est la **perpendiculaire à $D$ en $J'$**.

2) a) On trace la perpendiculaire à $D$ passant par $M$, elle coupe $D$ en $M_1$, et on prend le milieu de $[MM_1]$. b) $E_1=E$, donc $g(E)=E$. c) $N$ et $N'$ ont le même projeté $N_1$ sur $D$. $N$ est le symétrique de $N_1$ par rapport à $N'$ ($\v{N_1N}=2\v{N_1N'}$).

# 2 | 126 | Une application définie par un barycentre
La somme des coefficients est $1$. La relation $\v{M'A}-\v{M'B}+\v{M'M}=\vec0$ s'écrit $\v{BA}+\v{M'M}=\vec0$, soit $\v{MM'}=\v{BA}$.

1) $\v{AA'}=\v{BA}$ : $A'$ est le symétrique de $B$ par rapport à $A$. $\v{BB'}=\v{BA}$ : $B'=A$. On a bien $\v{AA'}=\v{BB'}$.

2) $\v{MM'}=\v{BA}=-\v{AB}$ pour tout $M$ : $f$ est la **translation de vecteur $\v{BA}$**.

# 3 | 126 | Une parallèle à la diagonale
1) $M$ est l'intersection de $(AB)$ et $\Delta$. $t$ transforme $(AB)$ en la parallèle passant par $C$ : $(CD)$. $\Delta$ est parallèle à $(AC)$, donc $t(\Delta)=\Delta$. Ainsi $t(M)$ est l'intersection de $(CD)$ et $\Delta$ : $t(M)=K$.

2) De même $N=(AD)\cap\Delta$ et $t((AD))=(CB)$, donc $t(N)=H$. La translation conserve les distances : $MN=KH$.

# 4 | 126 | Montrer une égalité de vecteurs
Soit $t$ la translation de vecteur $\v{BA}$. $t(B)=A$ et, comme $\v{CD}=\v{BA}$, $t(C)=D$. L'image de $(BE)$ est la parallèle passant par $A$ ; l'image de $(CE)$ est la parallèle passant par $D$. Leur intersection $F$ est donc l'image de $E$ : $\v{EF}=\v{BA}$.

# 5 | 126 | Le quadrilatère DEKH
Soit $t$ la translation de vecteur $\v{AD}$. $t(D)=E$ car $D$ est le milieu de $[AE]$, et $t$ transforme $(AB)$ en $(DC)$. $H$ est le projeté de $D$ sur $(AB)$ ; comme $t$ conserve l'orthogonalité, $t(H)$ est le projeté de $E$ sur $(DC)$, c'est-à-dire $K$. Donc $\v{HK}=\v{AD}=\v{DE}$ : $DEKH$ est un **parallélogramme**.

# = Maîtriser

# 6 | 126 | Un parallélogramme inscrit dans un cercle
1) $A\in\mathcal C$ et $t(A)=B$, donc $B\in\mathcal C'$. $D\in\mathcal C$ et $\v{DC}=\v{AB}$, donc $t(D)=C\in\mathcal C'$.

2) $OB=OC$ et $O'B=O'C$ : $O$ et $O'$ sont sur la médiatrice de $[BC]$. Donc $(OO')\perp(BC)$.

3) $\v{OO'}=\v{AB}$, donc $(AB)\perp(BC)$ : $ABCD$ est un **rectangle**.

# 7 | 127 | Trois façons de passer d'un cercle à l'autre
1) a) Symétrie de centre le milieu de $[OO']$. b) Symétrie d'axe la médiatrice de $[OO']$. c) Translation de vecteur $\v{OO'}$.

2) $I$ est le milieu de $[OO']$. La symétrie de centre $I$ transforme $\mathcal C$ en $\mathcal C'$, donc $A'$ est le symétrique de $M$ par rapport à $I$. Dans le triangle $MAA'$, $O$ est le milieu de $[MA]$ et $I$ celui de $[MA']$ : $\v{AA'}=2\v{OI}=\v{OO'}$. De même $\v{BB'}=\v{OO'}$. Donc $\v{AA'}=\v{BB'}$ : $AA'B'B$ est un **parallélogramme**.

# 8 | 127 | Un lieu : la droite image
$\v{AN}=\v{OM}$ équivaut à $\v{MN}=\v{OA}$ (règle du parallélogramme). $N$ est l'image de $M$ par la translation de vecteur $\v{OA}$. Quand $M$ décrit $\Delta$, $N$ décrit l'image de $\Delta$ : la **parallèle à $\Delta$ passant par $A$**.

# 9 | 127 | Un lieu : le cercle image
$O$ est le milieu du diamètre $[IM]$. Dans le triangle $IMN$, la parallèle à $(MN)$ passant par $O$ est $(OA)$ : elle coupe $[IN]$ en son milieu $A$, et $\v{MN}=2\v{OA}$. Ce vecteur est constant : $N$ est l'image de $M$ par la translation de vecteur $2\v{OA}$.

Le lieu est le cercle de rayon $OA$ et de centre $O_1$ tel que $\v{OO_1}=2\v{OA}$. On enlève les images de $A$ et du point diamétralement opposé, car pour ces deux positions les droites sont confondues et $N$ n'est pas défini.

${LY.F({x: [-1.3, 3.4], y: [-1.3, 1.4], u: 90, p: {O: [0, 0, "b"], A: [1, 0, "b"], O1: [2, 0, "b"], M: [0.5, 0.866, "h"], I: [-0.5, -0.866, "g"], N: [2.5, 0.866, "h"]}, c: [["O", 1, "b"], ["O1", 1, "r"]], s: [["I", "M", "g"], ["I", "N", "g"], ["M", "N", "v"], ["O", "O1", "g-"]]})}

# 10 | 127 | Les points de contact
Soit $\vec n$ un vecteur orthogonal à $D$, de norme $R$. Les tangentes à $C_M$ parallèles à $D$ touchent le cercle aux points $P$ et $Q$ tels que $\v{MP}=\vec n$ et $\v{MQ}=-\vec n$. Ce sont les images de $M$ par deux translations fixes. L'ensemble est donc la réunion des **deux cercles de rayon $R$** dont les centres $O_1$ et $O_2$ vérifient $\v{OO_1}=\vec n$ et $\v{OO_2}=-\vec n$.

# 11 | 127 | Construire un trapèze inscrit
On veut $\v{NM}=\frac12\v{AB}$. Soit $t$ la translation de vecteur $\frac12\v{AB}$. $N\in\mathcal C$, donc $M=t(N)$ est sur $\mathcal C'=t(\mathcal C)$, et aussi sur $\mathcal C$.

**Construction.** On place $O'$ tel que $\v{OO'}=\frac12\v{AB}$ et on trace $\mathcal C'$, de centre $O'$ et de même rayon. $M$ est un point d'intersection de $\mathcal C$ et $\mathcal C'$, puis on place $N$ avec $\v{MN}=-\frac12\v{AB}$. Comme $OO'=\frac{AB}2\le R$, les cercles se coupent en deux points : il y a **deux solutions**, de part et d'autre de $(AB)$.
`});
