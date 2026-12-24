LY.page({id: "t1-05", cours: LY.R`
# Additionner des vecteurs
Un vecteur décrit un déplacement : une direction, un sens et une longueur. Additionner deux vecteurs, c'est enchaîner les deux déplacements.

> - **Relation de Chasles** : $\v{AB}+\v{BC}=\v{AC}$ (l'arrivée du premier est le départ du second).
- **Règle du parallélogramme** : $\v{AB}+\v{AC}=\v{AD}$ signifie que $ABDC$ est un parallélogramme.
- L'opposé de $\v{AB}$ est $\v{BA}$, et $\v{AB}-\v{AC}=\v{CB}$.

${LY.F({x: [-0.5, 6], y: [-0.5, 3.4], p: {A: [0, 0, "g"], B: [4, 0.6, "b"], C: [1.2, 2.4, "h"], D: [5.2, 3, "h"]}, v: [["A", "B", "b"], ["A", "C", "v"], ["A", "D", "r"]], s: [["B", "D", "g-"], ["C", "D", "g-"]], l: "La diagonale représente la somme des deux vecteurs."})}

? Pour démontrer une égalité vectorielle, introduis un point bien choisi avec Chasles : $\v{AB}=\v{AI}+\v{IB}$.

# Multiplier par un réel, colinéarité
$k\vec u$ a la direction de $\vec u$, sa longueur est $|k|\times\lVert\vec u\rVert$, et il change de sens si $k<0$.

> $\vec u$ et $\vec v$ sont **colinéaires** s'il existe un réel $k$ tel que $\vec v=k\vec u$ (ou $\vec u=k\vec v$).
- $(AB)\parallel(CD)$ équivaut à $\v{AB}$ et $\v{CD}$ colinéaires.
- $A,B,C$ alignés équivaut à $\v{AB}$ et $\v{AC}$ colinéaires.

Exemple : si $\v{AC}=2\vec u-6\vec v$ et $\v{AB}=\vec u-3\vec v$, alors $\v{AC}=2\v{AB}$ : les points $A,B,C$ sont alignés.

# Milieu et centre de gravité
> - $I$ milieu de $[AB]$ : $\v{IA}+\v{IB}=\vec0$, et pour tout point $M$, $\v{MA}+\v{MB}=2\v{MI}$.
- $G$ centre de gravité de $ABC$ : $\v{GA}+\v{GB}+\v{GC}=\vec0$, et $\v{AG}=\frac23\v{AI}$ où $I$ est le milieu de $[BC]$.

Forme vectorielle de Thalès : si $\v{AM}=x\v{AB}$ et $\v{AN}=x\v{AC}$, alors $\v{MN}=x\v{BC}$.

# Bases, repères et composantes
Deux vecteurs non colinéaires $\vec i$ et $\vec j$ forment une **base**. Tout vecteur s'écrit alors d'une seule façon $\vec u=x\vec i+y\vec j$ ; on note $\vec u\begin{pmatrix}x\\y\end{pmatrix}$.

> - On ajoute les composantes ; on multiplie chaque composante par $k$.
- $\v{AB}\begin{pmatrix}x_B-x_A\\y_B-y_A\end{pmatrix}$ : « arrivée moins départ ».
- $\vec u\begin{pmatrix}x\\y\end{pmatrix}$ et $\vec v\begin{pmatrix}x'\\y'\end{pmatrix}$ sont colinéaires si et seulement si le **déterminant** $xy'-x'y$ est nul.

Exemple : $\vec u\begin{pmatrix}2\\-3\end{pmatrix}$ et $\vec v\begin{pmatrix}-4\\6\end{pmatrix}$ : $2\times6-(-4)\times(-3)=0$, donc ils sont colinéaires.

# Distance et orthogonalité
Ces formules demandent une base **orthonormée** ($\vec i\perp\vec j$ et $\lVert\vec i\rVert=\lVert\vec j\rVert=1$).

> - Norme : $\lVert\vec u\rVert=\sqrt{x^2+y^2}$
- Distance : $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$
- $\vec u\perp\vec v$ équivaut à $xx'+yy'=0$

! Ne confonds pas les deux tests. **Colinéaires** : différence des produits en croix, $xy'-x'y=0$. **Orthogonaux** : somme des produits directs, $xx'+yy'=0$.
`, ex: LY.R`
# = Assimiler

# 1 | 82 | Simplifier des sommes
$\frac12\vec u+5\vec u=\frac{11}2\vec u$ ; $-2\vec u+4\vec u=2\vec u$ ; $(1-\sqrt2)\vec u+\vec u=(2-\sqrt2)\vec u$ ; $6\vec u-\frac25\vec u=\frac{28}5\vec u$ ; $\vec u+\sqrt3\vec u=(1+\sqrt3)\vec u$.

# 2 | 82 | Simplifier des produits
$\sqrt5(2\vec u)=2\sqrt5\,\vec u$ ; $-4\left(\frac32\vec u\right)=-6\vec u$ ; $-7(-6\vec u)=42\vec u$ ; $3\left(\frac56\vec u\right)=\frac52\vec u$.

# 3 | 82 | Réduire deux expressions
$\vec a=2\vec u-6\vec v-5\vec u+6\vec v=-3\vec u$.

$\vec b=3\vec u+\vec v-(7\vec u-4\vec u-\vec v)=3\vec u+\vec v-3\vec u+\vec v=2\vec v$.

# 4 | 82 | Lire des composantes
Dans l'ordre : $\begin{pmatrix}2\\3\end{pmatrix}$, $\begin{pmatrix}-1\\\frac12\end{pmatrix}$, $\begin{pmatrix}-4\\0\end{pmatrix}$, $\begin{pmatrix}1\\-3\sqrt2\end{pmatrix}$, $\begin{pmatrix}0\\-\frac35\end{pmatrix}$, $\begin{pmatrix}1\\\frac12\end{pmatrix}$. Attention au dernier : $\vec i$ est écrit en second.

# 5 | 82 | Calculer avec des composantes
- $2\vec u\begin{pmatrix}2\sqrt3\\0\end{pmatrix}$, $-3\vec v\begin{pmatrix}-3\\6\end{pmatrix}$, $4\vec w\begin{pmatrix}-4\\4\end{pmatrix}$
- $\vec u-5\vec v\begin{pmatrix}\sqrt3-5\\10\end{pmatrix}$
- $-\sqrt3\vec u+2\vec v\begin{pmatrix}-3+2\\0-4\end{pmatrix}=\begin{pmatrix}-1\\-4\end{pmatrix}$
- $5\vec v+\frac34\vec w\begin{pmatrix}5-\frac34\\-10+\frac34\end{pmatrix}=\begin{pmatrix}\frac{17}4\\-\frac{37}4\end{pmatrix}$
- $2\vec u-3\vec v+4\vec w\begin{pmatrix}2\sqrt3-7\\10\end{pmatrix}$

# 6 | 82 | Tester la colinéarité
1) On calcule $xy'-x'y$.
- a) $2\sqrt3\times3\sqrt3-6\times3=18-18=0$ : colinéaires.
- b) $14\times(-2)-1\times(-8)=-20\ne0$ : non colinéaires.
- c) $(-9)\times(-20)-15\times12=180-180=0$ : colinéaires.

2) a) $-3m-10=0$, donc $m=-\frac{10}3$. b) $m-6(m-1)=0$, donc $m=\frac65$.

# 7 | 82 | Composantes de AB et CD
a) $\v{AB}\begin{pmatrix}-4\\2\end{pmatrix}$, $\v{CD}\begin{pmatrix}2\\-3\end{pmatrix}$ : $12-4=8\ne0$, non colinéaires.

b) L'abscisse de $C$ manque dans le manuel ; notons-la $c$. $\v{AB}\begin{pmatrix}\sqrt2\\6\end{pmatrix}$ et $\v{CD}\begin{pmatrix}-1-c\\5\end{pmatrix}$. Le déterminant est $5\sqrt2+6(1+c)$ : les vecteurs ne sont colinéaires que si $c=-1-\frac{5\sqrt2}6$.

c) $\v{AB}\begin{pmatrix}-6\\4\end{pmatrix}$, $\v{CD}\begin{pmatrix}18\\-12\end{pmatrix}$ : $\v{CD}=-3\v{AB}$, colinéaires.

# 8 | 83 | Points alignés ou non
a) $\v{AB}\begin{pmatrix}1\\3\end{pmatrix}$, $\v{AC}\begin{pmatrix}2\\6\end{pmatrix}=2\v{AB}$ : **alignés**.

b) $\v{AB}\begin{pmatrix}-1\\2\end{pmatrix}$, $\v{AC}\begin{pmatrix}\sqrt2\\-1\end{pmatrix}$ : $1-2\sqrt2\ne0$, **non alignés**.

c) $\v{AB}\begin{pmatrix}\frac54\\2\end{pmatrix}$, $\v{AC}\begin{pmatrix}\frac14\\\frac25\end{pmatrix}$ : $\frac54\times\frac25-\frac14\times2=0$, **alignés**.

# 9 | 83 | Quand la norme d'une somme est la somme des normes
Soient $A,B,C$ tels que $\v{AB}=\vec u$ et $\v{BC}=\vec v$. Alors $AB=2$, $BC=3$ et $AC=\lVert\vec u+\vec v\rVert=5$. Comme $AB+BC=AC$, $B$ appartient au segment $[AC]$ : les points sont alignés, donc $\vec u$ et $\vec v$ sont colinéaires (et de même sens).

# 10 | 83 | Calculer une distance
Le repère est supposé orthonormé.
- a) $AB=\sqrt{5^2+9^2}=\sqrt{106}$
- b) $AB=\sqrt{(-1)^2+\left(-\frac34\right)^2}=\sqrt{\frac{25}{16}}=\frac54$
- c) $AB=\sqrt{(\sqrt3)^2+4^2}=\sqrt{19}$

# 11 | 83 | Calculer une norme
a) $\sqrt{9+4}=\sqrt{13}$ ; b) $\sqrt2$ ; c) $\sqrt{\frac34+\frac14}=1$ (vecteur unitaire) ; d) $4$.

# 12 | 83 | Orthogonaux ou non
- a) $3\times2+(-1)\times6=0$ : orthogonaux.
- b) $0\times4+\sqrt2\times5=5\sqrt2\ne0$ : non.
- c) $\frac23\times(-3)+(-2)\times\frac12=-3\ne0$ : non.

# 13 | 83 | Le quadrilatère AMEN
$\v{AM}+\v{AN}=2\v{AB}$. Comme $\v{BE}=\v{AB}$, on a $\v{AE}=2\v{AB}$. Donc $\v{AM}+\v{AN}=\v{AE}$ : $AMEN$ est un **parallélogramme** de centre $B$.

${LY.F({x: [-0.5, 6.6], y: [-2.6, 2.6], p: {A: [0, 0, "g"], B: [3, 0, "b"], C: [1, 2, "h"], M: [4, 2, "h"], N: [2, -2, "b"], E: [6, 0, "d"]}, poly: [["AMEN", "b"]], s: [["A", "E", "g-"], ["A", "C", "v"], ["C", "B", "v"]]})}

# 14 | 83 | Un milieu caché
$I$ est le milieu de $[AB]$, donc $\v{MA}+\v{MB}=2\v{MI}$. L'égalité devient $2\v{MI}+2\v{MC}=\vec0$, soit $\v{MI}+\v{MC}=\vec0$ : $M$ est le milieu de $[IC]$.

# 15 | 83 | Deux sommes nulles
a) $\v{AK}+\v{BI}+\v{CJ}=\frac12(\v{AB}+\v{BC}+\v{CA})=\frac12\vec0=\vec0$.

b) $\v{AI}=\frac12(\v{AB}+\v{AC})$, $\v{BJ}=\frac12(\v{BA}+\v{BC})$, $\v{CK}=\frac12(\v{CA}+\v{CB})$. Dans la somme, les vecteurs s'annulent deux à deux ($\v{AB}$ avec $\v{BA}$, etc.) : on obtient $\vec0$.

# 16 | 84 | Alignement avec deux vecteurs
$\v{AB}=\v{OB}-\v{OA}=\vec u-2\vec v$ et $\v{AC}=\v{OC}-\v{OA}=3\vec u-6\vec v=3\v{AB}$. Les points $A,B,C$ sont alignés.

# 17 | 84 | Le même centre de gravité
Les symétries donnent $\v{AI}=2\v{AB}$, $\v{BJ}=2\v{BC}$, $\v{CK}=2\v{CA}$. Soit $G$ le centre de gravité de $ABC$ :
$$\v{GI}+\v{GJ}+\v{GK}=\underbrace{\v{GA}+\v{GB}+\v{GC}}_{\vec0}+2\underbrace{(\v{AB}+\v{BC}+\v{CA})}_{\vec0}=\vec0$$
Donc $G$ est aussi le centre de gravité de $IJK$.

# = Appliquer

# 1 | 90 | Combiner deux vecteurs
Le manuel imprime $\vec a=\vec a-2\vec v$ ; il faut lire $\vec a=\vec u-2\vec v$.
- $\vec a+\vec b=\frac95\vec u-\vec v$
- $\vec a-\vec b=\frac15\vec u-3\vec v$
- $2\vec a+5\vec b=2\vec u-4\vec v+4\vec u+5\vec v=6\vec u+\vec v$

# 2 | 90 | Un système de vecteurs
On additionne les deux égalités : $3\vec u+2\vec w=\vec0$, donc $\vec u=-\frac23\vec w$. La première donne $\vec v=\vec w-2\vec u=\vec w+\frac43\vec w=\frac73\vec w$. Les vecteurs $\vec u$ et $\vec v$ sont tous deux colinéaires à $\vec w$ : ils sont colinéaires deux à deux.

# 3 | 90 | Deux segments de même milieu
Soit $I$ le milieu de $[MN]$ : $2\v{AI}=\v{AM}+\v{AN}=\frac53\v{AB}-\frac23\v{AB}=\v{AB}$. Donc $\v{AI}=\frac12\v{AB}$ : $I$ est aussi le milieu de $[AB]$.

# 4 | 90 | Placer E et F, puis un alignement
a) $\v{EB}=\v{EA}+\v{AB}$, donc $4\v{EA}+\v{AB}=\vec0$ et $\v{AE}=\frac14\v{AB}$. (Le manuel écrit $\v{EA}=\frac14\v{AB}$ : le sens est inversé, c'est une erreur d'impression.) $E$ est au quart de $[AB]$ à partir de $A$.

b) On trace la parallèle à $(BC)$ passant par $E$ et on reporte $\frac14\v{BC}$.

c) $\v{AF}=\v{AE}+\v{EF}=\frac14(\v{AB}+\v{BC})=\frac14\v{AC}$ : $A$, $C$, $F$ sont alignés.

# 5 | 90 | B, C et D alignés
$\v{BD}=\v{AD}-\v{AB}=\frac35\v{AB}+\frac25\v{AC}-\v{AB}=\frac25(\v{AC}-\v{AB})=\frac25\v{BC}$. Les points $B,C,D$ sont alignés.

# 6 | 90 | Deux droites parallèles
1) On place $E$ et $F$ avec la règle du parallélogramme.

${LY.F({x: [-0.4, 7.6], y: [-0.5, 5.4], p: {A: [0, 0, "g"], B: [2, 0, "b"], C: [1, 1.7, "g"], E: [7, 1.7, "b"], F: [5, 5.1, "g"]}, s: [["B", "C", "r"], ["E", "F", "r"], ["A", "E", "g-"], ["A", "F", "g-"], ["A", "B"], ["A", "C"]]})}

2) $\v{EF}=\v{AF}-\v{AE}=-2\v{AB}+2\v{AC}=2\v{BC}$. Les droites $(EF)$ et $(BC)$ sont parallèles.

# 7 | 90 | Milieux de deux côtés opposés
Par Chasles : $\v{IJ}=\v{IA}+\v{AB}+\v{BJ}$ et $\v{IJ}=\v{ID}+\v{DC}+\v{CJ}$. On additionne. Comme $\v{IA}+\v{ID}=\vec0$ et $\v{BJ}+\v{CJ}=\vec0$, il reste $2\v{IJ}=\v{AB}+\v{DC}$.

# 8 | 90 | Trouver m pour la colinéarité
a) $2m\times10-6\times\frac43=0$, donc $m=\frac25$.

b) $(m+1)\times0-(-3)\times(-1)=-3\ne0$ : **impossible**, quel que soit $m$.

c) $1\times(-1)-(m-2)(m+2)=0$, donc $m^2-4=-1$ et $m=\pm\sqrt3$.

# 9 | 90 | Le quatrième sommet
$ABCD$ est un parallélogramme si $\v{AD}=\v{BC}\begin{pmatrix}3\\5\end{pmatrix}$. Donc $x_D=-2+3=1$ et $y_D=\frac34+5=\frac{23}4$ : $D\left(1\,;\frac{23}4\right)$.

# 10 | 90 | Trouver a pour l'alignement
a) $\v{AB}\begin{pmatrix}1\\3\end{pmatrix}$, $\v{AC}\begin{pmatrix}4\\a-2\end{pmatrix}$ : $a-2-12=0$, donc $a=14$.

b) $\v{AB}\begin{pmatrix}-2a\\5\end{pmatrix}$, $\v{AC}\begin{pmatrix}-2a-2\\1\end{pmatrix}$ : $-2a-5(-2a-2)=8a+10=0$, donc $a=-\frac54$.

# = Maîtriser

# 11 | 91 | Deux points sur la diagonale
2) $\v{DE}=\v{DA}+\v{AE}=\v{DA}+\frac13\v{AC}$.

$\v{FB}=\v{FC}+\v{CB}=\frac13\v{AC}+\v{DA}$, car $\v{CB}=\v{DA}$ dans le parallélogramme.

Donc $\v{DE}=\v{FB}$ : les droites $(DE)$ et $(BF)$ sont parallèles. (La phrase du manuel sur les « variations de h » n'appartient pas à cet exercice.)

# 12 | 91 | Le quadrilatère AMIN
On exprime tout avec $\v{AB}$ et $\v{AC}$. $\v{AI}=\v{AN}+\v{NI}=5\v{AC}-\v{AB}$, donc
$$\v{MI}=\v{AI}-\v{AM}=4\v{AC}-2\v{AB}=2(2\v{AC}-\v{AB})=2\v{AN}$$
Les côtés $[MI]$ et $[AN]$ sont parallèles et $MI=2AN$. Les deux autres côtés, dirigés par $\v{AB}+\v{AC}$ et $\v{AC}$, ne sont pas parallèles : $AMIN$ est un **trapèze**.

# 13 | 91 | Deux triangles de même centre de gravité
Soit $O$ le centre du parallélogramme : c'est le milieu de $[AC]$ et de $[BD]$. Soit $G$ le centre de gravité de $ACM$ : $\v{GA}+\v{GC}+\v{GM}=\vec0$. Or $\v{GA}+\v{GC}=2\v{GO}=\v{GB}+\v{GD}$. Donc $\v{GB}+\v{GD}+\v{GM}=\vec0$ : $G$ est aussi le centre de gravité de $BDM$.

# 14 | 91 | Le même centre pour tout α
Soit $G$ le centre de gravité de $ABC$.
$$\v{GI}+\v{GJ}+\v{GK}=(\v{GA}+\v{GB}+\v{GC})+\alpha(\v{AB}+\v{BC}+\v{CA})=\vec0$$
$G$ est donc le centre de gravité de $IJK$, quel que soit $\alpha$.

# 15 | 91 | Deux points mobiles
1) Pour $x=-1$ : $\v{AM}=\v{AB}-\v{AC}=\v{CB}$ et $\v{AN}=\v{AC}-\v{AB}=\v{BC}$. $A$ est le milieu de $[MN]$, et $(MN)\parallel(BC)$.

2) $\v{MN}=\v{AN}-\v{AM}=(x-1)\v{AB}+(1-x)\v{AC}=(1-x)\v{BC}$ : colinéaires pour tout $x$.

3) a) $M=N$ si $1-x=0$, soit $x=1$. b) $BCMN$ est un parallélogramme si $\v{BC}=\v{NM}=(x-1)\v{BC}$, soit $x=2$.

# 16 | 91 | L'orthocentre et la droite d'Euler
1) a) $\v{CH}=\v{OH}-\v{OC}=\v{OA}+\v{OB}=2\v{OI}$. De même $\v{BH}=\v{OA}+\v{OC}=2\v{OJ}$.

b) $O$ est le centre du cercle circonscrit, donc $(OI)$ est la médiatrice de $[AB]$ : $\v{CH}$ est orthogonal à $\v{AB}$ et $H$ est sur la hauteur issue de $C$. De même $\v{BH}$ est orthogonal à $\v{AC}$ et $H$ est sur la hauteur issue de $B$. $H$ est donc l'**orthocentre**.

2) a) $\v{OA}+\v{OB}+\v{OC}=3\v{OG}+\v{GA}+\v{GB}+\v{GC}=3\v{OG}$. b) Donc $\v{OH}=3\v{OG}$ : $O,G,H$ sont alignés. (C'est la droite d'Euler.)

# 17 | 91 | Ensembles de points
a) $\lVert2\v{MI}\rVert=\lVert2\v{MJ}\rVert$ équivaut à $MI=MJ$ : l'ensemble est la **médiatrice de $[IJ]$**.

b) $2MJ=BC$, soit $MJ=\frac{BC}2$ : l'ensemble est le **cercle de centre $J$ et de rayon $\frac{BC}2$**.

# 18 | 91 | Démontrer qu'on a une base
$A,B,C$ ne sont pas alignés, donc $(\v{AB}\,;\v{AC})$ est une base. Dans cette base, $\vec u\begin{pmatrix}2\\1\end{pmatrix}$ et $\vec v\begin{pmatrix}-1\\3\end{pmatrix}$. Le déterminant vaut $2\times3-(-1)\times1=7\ne0$ : $\vec u$ et $\vec v$ ne sont pas colinéaires, ils forment une base.
`});
