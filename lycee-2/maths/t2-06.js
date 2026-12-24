LY.page({id: "t2-06", cours: LY.R`
# Milieu et barycentre
Le plan est muni d'un repère. Les formules se calculent coordonnée par coordonnée.

> - Milieu de $[AB]$ : $I\left(\frac{x_A+x_B}2\,;\frac{y_A+y_B}2\right)$.
> - Barycentre de $(A,\alpha)$ et $(B,\beta)$ avec $\alpha+\beta\ne0$ : $x_G=\frac{\alpha x_A+\beta x_B}{\alpha+\beta}$, et de même pour $y_G$.
> - Avec trois points : $x_G=\frac{\alpha x_A+\beta x_B+\gamma x_C}{\alpha+\beta+\gamma}$.

Le centre de gravité d'un triangle correspond à trois coefficients égaux : on fait la moyenne des trois abscisses, puis des trois ordonnées.

# Équation cartésienne d'une droite
Toute droite a une équation de la forme $ax+by+c=0$ avec $(a\,;b)\ne(0\,;0)$. Un point est sur la droite si ses coordonnées vérifient l'équation.

> Pour $D:ax+by+c=0$, le vecteur $\v u\binom{-b}a$ est un **vecteur directeur** : il donne la direction de $D$.

? **Droite passant par $A$ et $B$.** Calculer $\v{AB}$, puis écrire que $\v{AM}\binom{x-x_A}{y-y_A}$ et $\v{AB}$ sont colinéaires, c'est-à-dire que leur déterminant est nul.

Exemple : $A(1\,;2)$, $\v u\binom31$. La condition $(x-1)\times1-(y-2)\times3=0$ donne $x-3y+5=0$.

# Droites parallèles
> $D:ax+by+c=0$ et $D':a'x+b'y+c'=0$ sont parallèles si et seulement si $ab'-a'b=0$.

Si $ab'-a'b\ne0$, elles sont sécantes : on trouve leur point commun en résolvant le système des deux équations.

# Vecteur normal et droites perpendiculaires
À partir d'ici, le repère est **orthonormé**.

> Pour $D:ax+by+c=0$, le vecteur $\v n\binom ab$ est **normal** à $D$ : il est orthogonal à sa direction.

> $D\perp D'$ si et seulement si $aa'+bb'=0$.

${LY.F({x: [-1.4, 5.6], y: [-0.8, 4.4], axes: 1, grille: 1, u: 48, f: [["0.5*x+1", "b"]], v: [[[2, 2], [4, 3], "v"], [[2, 2], [1, 4], "r"]], t: [[3.5, 2.3, "u", "v"], [1.1, 3, "n", "r"]], l: "D : x – 2y + 2 = 0, un vecteur directeur u(2 ; 1) et un vecteur normal n(–1 ; 2)."})}

# Équation réduite
Une droite non parallèle à l'axe des ordonnées s'écrit $y=mx+p$. Le nombre $m$ est son **coefficient directeur** et $p$ son ordonnée à l'origine.

> - $m=\frac{y_B-y_A}{x_B-x_A}$
> - $D\parallel D'$ si et seulement si $m=m'$
> - $D\perp D'$ si et seulement si $mm'=-1$ (repère orthonormé)

! Une droite parallèle à l'axe des ordonnées a pour équation $x=k$. Elle n'a pas de coefficient directeur : il faut souvent traiter ce cas à part.

# La fonction x ↦ |ax + b|
Sa courbe est formée de deux demi-droites en forme de V. La pointe est sur l'axe des abscisses, là où $ax+b=0$. On trace la droite $y=ax+b$, puis on remplace la partie située sous l'axe par sa symétrique.

# Distance d'un point à une droite
C'est la longueur $AH$, où $H$ est le projeté orthogonal de $A$ sur $D$.

> $$d(A,D)=\frac{|ax_A+by_A+c|}{\sqrt{a^2+b^2}}$$

! Il faut d'abord écrire l'équation sous la forme $ax+by+c=0$.

# Équation d'un cercle
> Le cercle de centre $I(a\,;b)$ et de rayon $R$ a pour équation $(x-a)^2+(y-b)^2=R^2$.

? **De la forme développée au centre et au rayon.** Regrouper les termes en $x$, les termes en $y$, et compléter les carrés. Exemple : $$x^2+y^2-6x+2y+1=0$$ s'écrit $$(x-3)^2-9+(y+1)^2-1+1=0$$ soit $(x-3)^2+(y+1)^2=9$ : centre $(3\,;-1)$, rayon $3$.

Si le second membre est nul, on obtient un seul point. S'il est négatif, l'ensemble est vide.

# Position d'une droite et d'un cercle
On compare la distance du centre à la droite avec le rayon.
- $d(I,D)<R$ : la droite et le cercle sont sécants (deux points communs).
- $d(I,D)=R$ : la droite est tangente au cercle.
- $d(I,D)>R$ : aucun point commun.
`, ex: LY.R`
# = Assimiler

# 1 | 106 | Coordonnées d'un milieu
a) $I\left(\frac{4-\sqrt3}2\,;-\frac23\right)$, car $\left(-2+\frac23\right)\div2=-\frac23$.

b) $I\left(0\,;\frac92\right)$.

c) $I\left(-\sqrt2\,;\frac12\right)$.

# 2 | 106 | Barycentre de deux points
a) $x_G=\frac{-2+4}3=\frac23$ et $y_G=\frac{-3-24}3=-9$ : $G\left(\frac23\,;-9\right)$.

b) $x_G=\frac{6-2}1=4$ et $y_G=\frac{9+12}1=21$ : $G(4\,;21)$.

c) $x_G=\frac{4+3}5=\frac75$ et $y_G=\frac{6-18}5=-\frac{12}5$ : $G\left(\frac75\,;-\frac{12}5\right)$.

# 3 | 106 | Barycentre de trois points
La somme des coefficients est $2$.

$x_G=\frac{-21-0+6}2=-\frac{15}2$ et $y_G=\frac{-\frac34-10+2}2=-\frac{35}8$. Donc $G\left(-\frac{15}2\,;-\frac{35}8\right)$.

# 4 | 106 | Centre de gravité
$x_G=\frac{2-1-3}3=-\frac23$ et $y_G=\frac{3+4-1}3=2$ : $G\left(-\frac23\,;2\right)$.

# 5 | 106 | Côtés et médianes d'un triangle
$I\left(2\,;\frac52\right)$ et $J\left(1\,;\frac32\right)$.

- $(AB)$ : $\v{AB}\binom22$, donc $x-y+3=0$.
- $(AC)$ : $\v{AC}\binom61$, donc $x-6y+8=0$.
- $(BC)$ : $\v{BC}\binom4{-1}$, donc $x+4y-12=0$.
- $(AI)$ : $\v{AI}\binom4{3/2}$, colinéaire à $\binom83$, donc $3x-8y+14=0$.
- $(BJ)$ : $\v{BJ}\binom1{-3/2}$, colinéaire à $\binom2{-3}$, donc $3x+2y-6=0$.

? On contrôle chaque réponse en remplaçant $x$ et $y$ par les coordonnées des deux points.

# 6 | 106 | Tracer trois droites
$D_1$ passe par $(0\,;-3)$ et $(-2\,;1)$. $D_2$ passe par $(0\,;1)$ et $(1\,;0)$. $D_3$ est la droite $x=-2$, parallèle à l'axe des ordonnées.

${LY.F({x: [-4.4, 4.4], y: [-4, 4.4], axes: 1, grille: 1, f: [["-2*x-3", "b"], ["1-x", "v"]], s: [[[-2, -4], [-2, 4.4], "r"]], l: "D₁ en bleu, D₂ en vert, D₃ en rouge."})}

# 7 | 106 | Vecteurs directeurs
On prend $\binom{-b}a$, ou tout vecteur colinéaire non nul.
- a) $\binom13$
- b) $\binom2{1+\sqrt2}$
- c) $\binom{-4}{5/2}$, ou plus simplement $\binom8{-5}$

# 8 | 106 | Droite donnée par un point et un vecteur
a) $(x-1)-y=0$, soit $x-y-1=0$.

b) Le vecteur est horizontal : $y+5=0$.

c) $x+y=0$.

# 9 | 106 | Parallèles ou sécantes ?
a) $6\times3-(-9)\times(-2)=0$ : parallèles. Leurs équations réduites sont $y=3x+2$ et $y=3x+\frac23$ : elles sont strictement parallèles.

b) Les coefficients directeurs $\sqrt2$ et $-5$ sont différents : sécantes. $\sqrt2x+1=-5x+6$ donne $x=\frac5{5+\sqrt2}=\frac{25-5\sqrt2}{23}$, puis $y=\frac{13+25\sqrt2}{23}$.

c) $D:y=x+1$ et $D':y=2x-5$ sont sécantes. $x+1=2x-5$ donne $x=6$ et $y=7$ : le point est $(6\,;7)$.

d) Même coefficient directeur $3$, ordonnées à l'origine différentes : strictement parallèles.

# 10 | 107 | Parallèle passant par un point
On garde les coefficients de $x$ et $y$, et on ajuste la constante avec le point $A$.

a) $2x-4y+c=0$ avec $10+12+c=0$ : $2x-4y-22=0$, soit $x-2y-11=0$.

b) $D$ est horizontale : $D':y=0$.

c) $y=4x+p$ avec $-1=\frac83+p$ : $y=4x-\frac{11}3$.

d) $D$ est la droite $x=-3$ : $D':x=0$.

# 11 | 107 | Vecteurs normaux
Dans l'équation $ax+by+c=0$ on lit $\binom ab$.
- a) $\binom54$
- b) $\binom{-1}{3/4}$, ou $\binom{-4}3$
- c) $\binom10$
- d) $\binom0{\sqrt2}$, ou $\binom01$
- e) $x-y-1=0$ : $\binom1{-1}$
- f) $\binom01$

# 12 | 107 | Droite donnée par un vecteur normal
a) $1\times(x-3)+0\times(y+2)=0$ : $x-3=0$.

b) $\sqrt5(x+1)-3(y-1)=0$ : $\sqrt5x-3y+\sqrt5+3=0$.

c) $(x-7)+y=0$ : $x+y-7=0$.

# 13 | 107 | Perpendiculaires ou non ?
a) $6\times5+(-5)\times6=0$ : perpendiculaires.

b) $1\times(-8)+(-2)\times4=-16\ne0$ : non.

# 14 | 107 | Perpendiculaire passant par un point
a) $D$ a pour coefficient directeur $4$, donc $D'$ a pour coefficient $-\frac14$ : $y=-\frac14x+2$, soit $x+4y-8=0$.

b) $\binom31$ est normal à $D$, donc directeur de $D'$ : $x-3y+c=0$ avec $1+6+c=0$. $D':x-3y-7=0$.

c) $D$ est horizontale, donc $D'$ est verticale : $x+1=0$.

# 15 | 107 | Équation réduite
On écrit $y=m(x-x_A)+y_A$.
- a) $y=\sqrt3x$
- b) $y=2(x+5)-\frac47=2x+\frac{66}7$
- c) $y=-6(x-1)-3=-6x+3$

# 16 | 108 | Produit des coefficients directeurs
a) $4\times\left(-\frac14\right)=-1$ : perpendiculaires.

b) $7\times(-\sqrt3)=-7\sqrt3\ne-1$ : non perpendiculaires.

c) $1\times(-1)=-1$ : perpendiculaires.

# 17 | 108 | Trois courbes en V
a) $f(x)=x+2$ si $x\ge-2$, et $-x-2$ sinon. Pointe en $(-2\,;0)$.

b) $f(x)=4x+2$ si $x\ge-\frac12$, et $-4x-2$ sinon. Pointe en $\left(-\frac12\,;0\right)$.

c) $f(x)=-3x+1$ si $x\le\frac13$, et $3x-1$ sinon. Pointe en $\left(\frac13\,;0\right)$.

${LY.F({x: [-5.4, 4.4], y: [-0.7, 5], axes: 1, grille: 1, f: [["Math.abs(x+2)", "b"], ["Math.abs(4*x+2)", "r"], ["Math.abs(1-3*x)", "v"]], l: "a) en bleu, b) en rouge, c) en vert."})}

# 18 | 108 | Distance d'un point à une droite
a) $d=\frac{|18-2-1|}{\sqrt{10}}=\frac{15}{\sqrt{10}}=\frac{3\sqrt{10}}2$.

b) $d=\frac{|-1-4\sqrt3+2|}{\sqrt{1+3}}=\frac{4\sqrt3-1}2\approx2,96$.

c) $D:x+y-5=0$, donc $d=\frac{|0+1-5|}{\sqrt2}=\frac4{\sqrt2}=2\sqrt2$.

# 19 | 108 | Écrire l'équation d'un cercle
- a) $x^2+(y-6)^2=\frac14$
- b) $(x-3)^2+(y+\sqrt5)^2=4$
- c) $x^2+y^2=1$

# 20 | 108 | Lire le centre et le rayon
- a) Centre $O(0\,;0)$, rayon $\sqrt{12}=2\sqrt3$.
- b) Centre $(7\,;8)$, rayon $\frac{\sqrt3}2$.
- c) Centre $\left(-4\,;\frac32\right)$, rayon $\sqrt5$.

# 21 | 108 | Reconnaître un ensemble
a) $(x-4)^2+(y+2)^2=16+4-5=15$ : cercle de centre $(4\,;-2)$ et de rayon $\sqrt{15}$.

b) $(x-2)^2+\left(y+\frac32\right)^2=4+\frac94=\frac{25}4$ : cercle de centre $\left(2\,;-\frac32\right)$ et de rayon $\frac52$.

c) $\left(x+\frac12\right)^2+\left(y+\frac12\right)^2=\frac12$ : cercle de centre $\left(-\frac12\,;-\frac12\right)$ et de rayon $\frac{\sqrt2}2$.

d) $\left(x-\frac23\right)^2+\left(y+\frac12\right)^2=\frac49+\frac14-2=-\frac{47}{36}$. Une somme de carrés n'est jamais négative : $E=\varnothing$.

# = Exercices et problèmes : appliquer

# 1 | 115 | Un parallélogramme et un milieu
**1)** $\v{AB}\binom2{-3}$ et $\v{DC}\binom2{-3}$ sont égaux : $ABCD$ est un parallélogramme.

**2) a)** $\v{CD}\binom{-2}3$, donc $E\left(4-\frac23\,;1+1\right)=\left(\frac{10}3\,;2\right)$. De même $F\left(-1+\frac23\,;3-1\right)=\left(-\frac13\,;2\right)$. Le milieu de $[EF]$ est $\left(\frac32\,;2\right)$.

**b)** Le milieu de $[AC]$ est $\left(\frac{-1+4}2\,;\frac{3+1}2\right)=\left(\frac32\,;2\right)$ : c'est le même point.

# 2 | 115 | Centre de gravité et médianes
a) $G\left(\frac{-1+2-2}3\,;\frac{3+1-2}3\right)=\left(-\frac13\,;\frac23\right)$.

b) Chaque médiane passe par un sommet et par $G$.
- Issue de $A$ : $7x+2y+1=0$
- Issue de $B$ : $x-7y+5=0$
- Issue de $C$ : $8x-5y+6=0$

Contrôle avec $G$ : $-\frac73+\frac43+1=0$, $-\frac13-\frac{14}3+5=0$, $-\frac83-\frac{10}3+6=0$.

# 3 | 115 | Médiatrice d'un segment
Le repère est supposé orthonormé. $M(x\,;y)$ est sur la médiatrice si $MA^2=MB^2$ : $$(x-3)^2+(y-5)^2=(x+2)^2+(y-1)^2$$ On développe : $-6x-10y+34=4x-2y+5$, soit $10x+8y-29=0$.

Contrôle : le milieu $\left(\frac12\,;3\right)$ vérifie $5+24-29=0$.

# 4 | 115 | Côtés et hauteurs
a) $m_{AB}=\frac5{-7}=-\frac57$, $m_{AC}=\frac{-1}{-5}=\frac15$, $m_{BC}=\frac{-6}2=-3$.

b) $(AB):y=-\frac57x+\frac{15}7$ ; $(AC):y=\frac15x-\frac35$ ; $(BC):y=-3x-7$.

c) Dans un repère orthonormé, le coefficient d'une hauteur est $-\frac1m$.
- Issue de $A$, coefficient $\frac13$ : $y=\frac13x-1$
- Issue de $B$, coefficient $-5$ : $y=-5x-15$
- Issue de $C$, coefficient $\frac75$ : $y=\frac75x+\frac95$

Les trois hauteurs se coupent en $\left(-\frac{21}8\,;-\frac{15}8\right)$, ce qui confirme les calculs.

# 5 | 115 | Points d'intersection
a)

${LY.F({x: [-5, 5.4], y: [-4, 5.4], axes: 1, grille: 1, f: [["1-x", "b"], ["2*x-3", "v"], ["4", "r"]], p: {A: [1.333, -0.333, "d"], B: [-3, 4, "h"], C: [3.5, 4, "g"]}, l: "D₁ en bleu, D₂ en vert, D₃ en rouge."})}

b)
- $D_1$ et $D_2$ : $1-x=2x-3$, donc $\left(\frac43\,;-\frac13\right)$.
- $D_1$ et $D_3$ : $1-x=4$, donc $(-3\,;4)$.
- $D_2$ et $D_3$ : $2x-3=4$, donc $\left(\frac72\,;4\right)$.

# 6 | 115 | Deux cercles
**1)** Centre $\left(-\frac12\,;\frac52\right)$, $R^2=\frac{AB^2}4=\frac{9+1}4=\frac52$ : $$\left(x+\frac12\right)^2+\left(y-\frac52\right)^2=\frac52$$ soit $x^2+y^2+x-5y+4=0$.

**2)** On cherche une équation $x^2+y^2+ax+by+c=0$ vérifiée par les trois points :
- $A$ : $a+2b+c=-5$
- $B$ : $-2a+3b+c=-13$
- $C$ : $-4a-2b+c=-20$

En soustrayant, $3a-b=8$ et $5a+4b=15$. On trouve $a=\frac{47}{17}$, $b=\frac5{17}$, puis $c=-\frac{142}{17}$ : $$17x^2+17y^2+47x+5y-142=0$$

# = Exercices et problèmes : maîtriser

# 7 | 115 | Question du Kangourou sur deux droites
Le point commun vérifie $x<0$ et $y<0$. Comme $y=ax$, on a $a=\frac yx>0$. Comme $y=-x+b$, on a $b=x+y<0$.

Réponse : $a>0$ et $b<0$.

# 8 | 115 | Un ensemble formé de deux droites
$4x^2-9y^2=(2x-3y)(2x+3y)=0$. L'ensemble est la réunion des droites $y=\frac23x$ et $y=-\frac23x$.

${LY.F({x: [-4.4, 4.4], y: [-3, 3], axes: 1, grille: 1, f: [["2*x/3", "b"], ["-2*x/3", "b"]]})}

# 9 | 115 | Deux équations de la même droite
Les coefficients doivent être proportionnels : $\frac3c=\frac b{-2}=\frac c{12}$ (ici $c\ne0$, sinon la première droite passerait par $O$ et pas la seconde).

$\frac3c=\frac c{12}$ donne $c^2=36$, donc $c=6$ ou $c=-6$. Puis $b=-\frac6c$ : $b=-1$ ou $b=1$.

Il y a donc **2** couples : $(-1\,;6)$ et $(1\,;-6)$.

# 10 | 116 | Aire d'un quadrilatère
$A(1\,;0)$, $B(0\,;1)$, $C(0\,;4)$ et $D(2\,;0)$. L'aire de $ABCD$ est celle du triangle $OCD$ moins celle du triangle $OAB$ : $$\frac{4\times2}2-\frac{1\times1}2=\frac72$$

${LY.F({x: [-1, 3.4], y: [-0.8, 4.8], axes: 1, grille: 1, u: 46, p: {A: [1, 0, "b"], B: [0, 1, "g"], C: [0, 4, "g"], D: [2, 0, "b"]}, poly: [["ABCD", "b"]]})}

# 11 | 116 | Cercle tangent à une droite
Le rayon est la distance de $A$ à $D$ : $R=\frac{|-2+6-1|}{\sqrt{13}}=\frac3{\sqrt{13}}$. Le cercle a pour équation $$(x+1)^2+(y-2)^2=\frac9{13}$$

# 12 | 116 | Tangentes parallèles à une droite
a) $\mathscr C$ a pour centre $I(3\,;4)$ et pour rayon $5$. Il passe par $O$.

b) Une parallèle à $D$ s'écrit $x-y+p=0$. Elle est tangente si $\frac{|3-4+p|}{\sqrt2}=5$, soit $p-1=5\sqrt2$ ou $p-1=-5\sqrt2$. $$D_1:y=x+1+5\sqrt2\qquad D_2:y=x+1-5\sqrt2$$

c)

${LY.F({x: [-4, 10], y: [-2.4, 10.4], axes: 1, grille: 1, u: 30, f: [["x+3", "b"], ["x+1+5*Math.SQRT2", "v"], ["x+1-5*Math.SQRT2", "v"]], c: [["I", 5, "r"]], p: {I: [3, 4, "b"]}, l: "D en bleu, les deux tangentes en vert."})}

# 13 | 116 | Intersection de deux cercles
a) $\mathscr C:(x-3)^2+y^2=13$, centre $(3\,;0)$, rayon $\sqrt{13}$. $\mathscr C':(x-2)^2+(y-4)^2=16$, centre $(2\,;4)$, rayon $4$.

b) On soustrait les deux équations : $-2x+8y-8=0$, soit $x=4y-4$. On reporte dans la première : $$(4y-4)^2+y^2-6(4y-4)-4=0\iff17y^2-56y+36=0$$ $\Delta'=28^2-17\times36=172=4\times43$, donc $y=\frac{28\pm2\sqrt{43}}{17}$ et $x=4y-4=\frac{44\pm8\sqrt{43}}{17}$.

Les deux points sont environ $(5,67\,;2,42)$ et $(-0,50\,;0,88)$.

# 14 | 116 | Cercle dont le centre est sur une droite
Le centre est $I(t\,;-t)$ avec $IA^2=IB^2$ : $$(3-t)^2+(2+t)^2=(-1-t)^2+(4+t)^2$$ On développe : $2t^2-2t+13=2t^2+10t+17$, donc $t=-\frac13$ et $I\left(-\frac13\,;\frac13\right)$.

$R^2=\left(\frac{10}3\right)^2+\left(\frac53\right)^2=\frac{125}9$. $$\mathscr C:\left(x+\frac13\right)^2+\left(y-\frac13\right)^2=\frac{125}9$$

# 15 | 116 | Tangentes perpendiculaires à une droite
$\mathscr C:(x-1)^2+(y+3)^2=4$ : centre $I(1\,;-3)$, rayon $2$.

Une perpendiculaire à $D$ a pour coefficient directeur $-3$ : elle s'écrit $3x+y+c=0$. Elle est tangente si $\frac{|3-3+c|}{\sqrt{10}}=2$, soit $c=2\sqrt{10}$ ou $c=-2\sqrt{10}$.

Les tangentes sont $3x+y+2\sqrt{10}=0$ et $3x+y-2\sqrt{10}=0$.

# 16 | 116 | Tangentes issues d'un point
a) $IA^2=(-4)^2+2^2=20>2$ : $A$ est à l'extérieur du cercle.

b) La droite $x=-2$ est à la distance $4$ de $I$ : elle n'est pas tangente. Les autres droites passant par $A$ s'écrivent $y=m(x+2)+3$, soit $mx-y+2m+3=0$. La condition de tangence est $$\frac{|2m-1+2m+3|}{\sqrt{m^2+1}}=\sqrt2\iff(4m+2)^2=2(m^2+1)$$ $14m^2+16m+2=0$, soit $7m^2+8m+1=0$ : $m=-1$ ou $m=-\frac17$.

Les tangentes sont $y=-x+1$ et $y=-\frac17x+\frac{19}7$.

${LY.F({x: [-3.4, 5], y: [-2, 4.4], axes: 1, grille: 1, u: 46, f: [["1-x", "v"], ["(19-x)/7", "v"]], c: [["I", 1.4142, "r"]], p: {I: [2, 1, "b"], A: [-2, 3, "h"]}})}
`});
