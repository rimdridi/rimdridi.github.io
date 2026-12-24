LY.page({id: "t2-04", cours: LY.R`
# La parabole y = ax²
La courbe de $f(x)=ax^2$ est une **parabole** de sommet $O$ et d'axe l'axe des ordonnées. La fonction est paire.

- Si $a>0$, elle est tournée vers le haut : $f$ est décroissante sur $]-\infty\,;0]$, puis croissante. Minimum $0$.
- Si $a<0$, elle est tournée vers le bas : $f$ est croissante, puis décroissante. Maximum $0$.
- Plus $|a|$ est grand, plus la parabole est resserrée.

${LY.F({x: [-3.4, 3.4], y: [-3, 4], axes: 1, grille: 1, f: [["x*x", "b"], ["0.4*x*x", "v"], ["-0.5*x*x", "r"]], l: "En bleu a = 1, en vert a = 0,4, en rouge a = –0,5."})}

# Déplacer la parabole
> La courbe de $f(x)=a(x-\alpha)^2+\beta$ est une parabole de **sommet $S(\alpha\,;\beta)$** et d'axe la droite $x=\alpha$. On l'obtient en faisant glisser la courbe de $ax^2$ par la translation de vecteur $\alpha\vec i+\beta\vec j$.

! Attention au signe : $(x+3)^2=(x-(-3))^2$, donc l'axe est $x=-3$.

# Le cas général y = ax² + bx + c
On met sous forme canonique, ou on retient directement :

> $$\alpha=-\frac b{2a}\qquad\beta=f(\alpha)$$

Exemple : $y=2x^2-4x+5$. $\alpha=\frac44=1$ et $\beta=2-4+5=3$ : sommet $S(1\,;3)$.

? Pour tracer : placer le sommet et l'axe, calculer deux ou trois points d'un côté, compléter par symétrie.

# La fonction racine carrée
$f(x)=\sqrt x$ est définie sur $[0\,;+\infty[$, et elle y est croissante. Sa courbe est une demi-parabole couchée. La courbe de $\sqrt{x-\alpha}$ s'obtient par translation : elle part du point $(\alpha\,;0)$.

# L'hyperbole y = a/x
La courbe de $f(x)=\frac ax$ est une **hyperbole** de centre $O$, formée de deux branches. Les axes sont ses **asymptotes** : la courbe s'en approche sans jamais les toucher. La fonction est impaire.

- Si $a>0$ : $f$ est décroissante sur $]-\infty\,;0[$ et décroissante sur $]0\,;+\infty[$.
- Si $a<0$ : $f$ est croissante sur chacun de ces intervalles.

! On ne dit pas « décroissante sur $\R\setminus\{0\}$ » : $-1<1$, et pourtant $\frac1{-1}<\frac11$.

# L'hyperbole déplacée
> La courbe de $f(x)=\beta+\frac{k}{x-\alpha}$ est une hyperbole de **centre $\Omega(\alpha\,;\beta)$** et d'asymptotes $x=\alpha$ et $y=\beta$.

Une fonction $\frac{ax+b}{cx+d}$ se ramène à cette forme.

? Fais apparaître le dénominateur au numérateur : $$\frac{2x+5}{x+1}=\frac{2(x+1)+3}{x+1}=2+\frac3{x+1}$$ Le centre est $\Omega(-1\,;2)$.

${LY.F({x: [-6, 4.4], y: [-3, 6.4], axes: 1, grille: 1, f: [["2+3/(x+1)", "b"], ["2", "r-"]], s: [[[-1, -3], [-1, 6.4], "r-"]], p: {Ω: [-1, 2, "g"]}, l: "L'hyperbole d'équation y = 2 + 3/(x + 1), son centre et ses asymptotes."})}
`, ex: LY.R`
# = Assimiler

# 1 | 63 | Paraboles de la forme y = (x − α)²
Toutes ont la même forme que $y=x^2$, déplacée horizontalement.
- $P_1$ : $S(-2\,;0)$, axe $x=-2$.
- $P_2$ : $S\left(\frac25\,;0\right)$, axe $x=\frac25$.
- $P_3$ : $S(3\,;0)$, axe $x=3$.
- $P_4$ : $y=(x+3)^2$, donc $S(-3\,;0)$, axe $x=-3$.

${LY.F({x: [-5.4, 5.4], y: [-0.6, 5], axes: 1, grille: 1, f: [["(x+2)*(x+2)", "b"], ["(x-0.4)*(x-0.4)", "r"], ["(x-3)*(x-3)", "v"], ["(x+3)*(x+3)", "o"]], l: "P₁ en bleu, P₂ en rouge, P₃ en vert, P₄ en orange."})}

# 2 | 63 | Sommet et axe
- a) $S(0\,;-4)$, axe $x=0$.
- b) $S(3\,;1)$, axe $x=3$.
- c) $y=-(x-2)^2+2$ : $S(2\,;2)$, axe $x=2$, tournée vers le bas.
- d) $\alpha=\frac56$, $\beta=2+\frac{25}{12}=\frac{49}{12}$ : $S\left(\frac56\,;\frac{49}{12}\right)$, axe $x=\frac56$, tournée vers le bas.
- e) $y=\left(x+\frac12\right)^2-\frac14$ : $S\left(-\frac12\,;-\frac14\right)$, axe $x=-\frac12$.

${LY.F({x: [-4, 6], y: [-4.6, 5], axes: 1, grille: 1, f: [["x*x-4", "b"], ["(x-3)*(x-3)+1", "v"], ["-x*x+4*x-2", "r"], ["-3*x*x+5*x+2", "o"], ["x*x+x", "m"]], l: "a) bleu, b) vert, c) rouge, d) orange, e) violet."})}

# 3 | 63 | Étudier x² − 2x − 1
a) $f(x)=(x-1)^2-2$. Pour $a<b$ : $f(b)-f(a)=(b-1)^2-(a-1)^2=(b-a)(a+b-2)$.
- Si $a<b\le1$, alors $a+b-2<0$ : $f(b)<f(a)$, $f$ est décroissante.
- Si $1\le a<b$, alors $a+b-2>0$ : $f$ est croissante.

b) $S(1\,;-2)$, axe $x=1$.

${LY.F({x: [-2.4, 4.4], y: [-2.6, 5], axes: 1, grille: 1, f: [["x*x-2*x-1", "b"]], s: [[[1, -2.6], [1, 5], "r-"]], p: {S: [1, -2, "d"]}})}

# 4 | 63 | La fonction √(x + 4)
a) $x+4\ge0$ : $D_f=[-4\,;+\infty[$.

b) Si $-4\le a<b$, alors $0\le a+4<b+4$, donc $\sqrt{a+4}<\sqrt{b+4}$ : $f$ est croissante.

c) C'est la courbe de $\sqrt x$ décalée de $4$ unités vers la gauche. Points : $(-4\,;0)$, $(-3\,;1)$, $(0\,;2)$, $(5\,;3)$.

${LY.F({x: [-5, 6], y: [-0.6, 3.6], axes: 1, grille: 1, f: [["Math.sqrt(x+4)", "b", -4, 6]]})}

# 5 | 63 | Trois hyperboles de centre O
$H_1$ passe par $(1;4)$, $(2;2)$, $(4;1)$ ; $H_2$ par $(1;-2)$, $(2;-1)$ ; $H_3$ par $\left(1;\frac32\right)$, $\left(\frac32;1\right)$. On complète par symétrie par rapport à $O$.

${LY.F({x: [-5, 5], y: [-4.4, 4.4], axes: 1, grille: 1, f: [["4/x", "b"], ["-2/x", "r"], ["1.5/x", "v"]], l: "H₁ en bleu, H₂ en rouge, H₃ en vert."})}

# 6 | 63 | Hyperboles déplacées verticalement
- a) Centre $(0\,;-1)$, asymptotes $x=0$ et $y=-1$.
- b) Centre $(0\,;3)$, asymptotes $x=0$ et $y=3$.
- c) Centre $(0\,;2)$, asymptotes $x=0$ et $y=2$.

# 7 | 63 | Hyperboles déplacées horizontalement
- a) Centre $(-2\,;0)$, asymptotes $x=-2$ et $y=0$.
- b) Centre $(-3\,;0)$, asymptotes $x=-3$ et $y=0$ ; numérateur négatif, donc $f$ est croissante sur chaque intervalle.
- c) Centre $(1\,;0)$, asymptotes $x=1$ et $y=0$.

# 8 | 63 | Se ramener à la forme réduite
- a) $\frac{x-1}{x+3}=\frac{(x+3)-4}{x+3}=1-\frac4{x+3}$. Centre $(-3\,;1)$, asymptotes $x=-3$ et $y=1$.
- b) $\frac{-2x+1}{x-2}=\frac{-2(x-2)-3}{x-2}=-2-\frac3{x-2}$. Centre $(2\,;-2)$, asymptotes $x=2$ et $y=-2$.
- c) $\frac{3x+1}{2x-4}=\frac{\frac32(2x-4)+7}{2x-4}=\frac32+\frac{7}{2(x-2)}$. Centre $\left(2\,;\frac32\right)$, asymptotes $x=2$ et $y=\frac32$.

${LY.F({x: [-9, 5], y: [-4.4, 6.4], axes: 1, grille: 1, f: [["(x-1)/(x+3)", "b"], ["1", "r-"]], s: [[[-3, -4.4], [-3, 6.4], "r-"]], p: {Ω: [-3, 1, "g"]}, l: "Cas a)"})}

# = Appliquer

# 1 | 69 | Inéquations avec la parabole y = x²
On compare la parabole aux droites horizontales.
- a) $S=\,]-2\,;2[$
- b) $S=\,]-\infty\,;-1]\cup[1\,;+\infty[$
- c) $S=\varnothing$ (la parabole n'est jamais sous l'axe des abscisses)
- d) $S=[-2\,;-1]\cup[1\,;2]$

${LY.F({x: [-3.4, 3.4], y: [-1.5, 5], axes: 1, grille: 1, f: [["x*x", "b"], ["4", "r-"], ["1", "v-"], ["-1", "o-"]]})}

# 2 | 69 | Sommet, axe et tracé
- a) $y=(x-1)^2-1$ : $S(1\,;-1)$, axe $x=1$.
- b) $y=\frac12(x+3)^2-\frac92$ : $S\left(-3\,;-\frac92\right)$, axe $x=-3$.
- c) $y=-\left(x-\frac12\right)^2+\frac54$ : $S\left(\frac12\,;\frac54\right)$, axe $x=\frac12$.

${LY.F({x: [-7, 4], y: [-5, 4], axes: 1, grille: 1, f: [["x*x-2*x", "b"], ["0.5*x*x+3*x", "v"], ["-x*x+x+1", "r"]], l: "a) bleu, b) vert, c) rouge."})}

# 3 | 69 | De √(x + 1) à √(|x| + 1)
a) $D_f=[-1\,;+\infty[$ : c'est la courbe de $\sqrt x$ décalée d'une unité vers la gauche.

b) Si $x\ge0$, $|x|=x$, donc $g(x)=f(x)$ : les courbes coïncident sur $[0\,;+\infty[$.

c) $g$ est définie sur $\R$ et $g(-x)=\sqrt{|-x|+1}=g(x)$ : $g$ est paire.

d) On garde la partie $x\ge0$ de la courbe de $f$ et on ajoute sa symétrique par rapport à l'axe des ordonnées.

${LY.F({x: [-5, 5], y: [-0.6, 3], axes: 1, grille: 1, f: [["Math.sqrt(x+1)", "g-", -1, 0], ["Math.sqrt(Math.abs(x)+1)", "b"]], l: "g en bleu ; en pointillés, la partie de f qui n'est pas dans g."})}

# 4 | 69 | Inéquations avec l'hyperbole y = 1/x
Attention à bien regarder les deux branches.
- a) $S=\left]0\,;\frac12\right[$
- b) $S=\left[-\frac13\,;0\right[$
- c) $S=\,]-\infty\,;0[\,\cup\,]1\,;+\infty[$
- d) $S=\left[\frac12\,;1\right]$
- e) $S=\,]-\infty\,;-1]\cup\left[\frac12\,;+\infty\right[$

${LY.F({x: [-4, 4], y: [-4, 4], axes: 1, grille: 1, f: [["1/x", "b"], ["2", "r-"], ["1", "v-"], ["-1", "v-"], ["-3", "o-"]]})}

# 5 | 69 | Centre et asymptotes
- a) $\frac{x+4}x=1+\frac4x$ : centre $(0\,;1)$, asymptotes $x=0$, $y=1$.
- b) $\frac x{x-1}=1+\frac1{x-1}$ : centre $(1\,;1)$, asymptotes $x=1$, $y=1$.
- c) $\frac{x-1}{2x+2}=\frac12-\frac1{x+1}$ : centre $\left(-1\,;\frac12\right)$, asymptotes $x=-1$, $y=\frac12$.
- d) $\frac{-3x}{2x-1}=-\frac32-\frac{3}{2(2x-1)}$ : centre $\left(\frac12\,;-\frac32\right)$, asymptotes $x=\frac12$, $y=-\frac32$.

# = Maîtriser

# 6 | 69 | Un rectangle dans un triangle équilatéral
1) $MN=6-2x$, avec $0\le x\le3$. Dans $AMQ$ rectangle en $M$, $\widehat A=60°$ : $MQ=x\tan60°=x\sqrt3$.

2) a) $g(x)=x\sqrt3(6-2x)=-2\sqrt3x^2+6\sqrt3x$. b) C'est un arc de parabole de sommet $\left(\frac32\,;\frac{9\sqrt3}2\right)$, qui passe par $(0;0)$ et $(3;0)$.

${LY.F({x: [-0.6, 4], y: [-0.8, 9], u: 34, axes: 1, grille: 1, f: [["Math.sqrt(3)*x*(6-2*x)", "b", 0, 3]], p: {S: [1.5, 7.794, "h"]}})}

3) a) L'aire est maximale au sommet, pour $x=\frac32$ ; elle vaut $\frac{9\sqrt3}2\approx7,79$.

b) $x\sqrt3=6-2x$ donne $x=\frac6{2+\sqrt3}=6(2-\sqrt3)\approx1,61$. Le côté mesure $6-2x=12\sqrt3-18\approx2,78$ et l'aire $(12\sqrt3-18)^2=756-432\sqrt3\approx7,75$.

# 7 | 69 | Une parabole et une droite
a) $y=-(x-1)^2+2$ : sommet $(1\,;2)$.

${LY.F({x: [-2, 4.4], y: [-2.4, 4.4], axes: 1, grille: 1, f: [["-x*x+2*x+1", "b"], ["-x+3", "r"]], p: {A: [1, 2, "h"], B: [2, 1, "d"]}})}

b) On lit $A(1\,;2)$ et $B(2\,;1)$.

c) $-x^2+2x+1=-x+3$ équivaut à $x^2-3x+2=0$, donc $x=1$ (et $y=2$) ou $x=2$ (et $y=1$).

# 8 | 70 | La courbe de √(x + 2) et la droite y = x
1) et 2) a)

${LY.F({x: [-3, 5], y: [-2, 4], axes: 1, grille: 1, f: [["Math.sqrt(x+2)", "b", -2, 5], ["x", "r"]], p: {K: [2, 2, "h"]}})}

b) $\sqrt{x+2}=x$ : il faut $x\ge0$, puis $x^2-x-2=0$, donc $x=2$ ($-1$ est rejeté). Le point est $K(2\,;2)$.

c) La courbe est au-dessus de la droite pour $x\in[-2\,;2[$ : $S=[-2\,;2[$.

3) a) $\sqrt{x+2}=a$ avec $a\ge0$ donne $x=a^2-2$. b) $N$ a pour abscisse $a$, donc $MN=|a-(a^2-2)|=|-a^2+a+2|$. Sur $[0\,;2]$, $-a^2+a+2=(2-a)(a+1)\ge0$. On résout $-a^2+a+2=1$, soit $a^2-a-1=0$ : $a=\frac{1+\sqrt5}2\approx1,62$ (l'autre solution est négative).

# 9 | 70 | Une droite qui tourne autour de A
1) La droite $(AM)$ a pour pente $\frac{2-0}{1-x}$. Elle coupe l'axe des ordonnées en $y=2-\frac2{1-x}=2+\frac2{x-1}$.

2) a) $C$ est l'hyperbole de centre $(1\,;2)$ et d'asymptotes $x=1$ et $y=2$.

${LY.F({x: [-4, 6], y: [-5, 7], u: 36, axes: 1, grille: 1, f: [["2+2/(x-1)", "b"], ["4", "r-"], ["-4", "r-"]], s: [[[1, -5], [1, 7], "g-"]]})}

b) $ON=|f(x)|$, donc on veut $-4<f(x)<4$. $f(x)=4$ pour $x=2$ et $f(x)=-4$ pour $x=\frac23$. Sur le graphique : $x\in\left]-\infty\,;\frac23\right[\cup\,]2\,;+\infty[$.

# 10 | 70 | Résoudre x³ = (x + 1)² avec deux courbes
1) a) $(x+1)^2\ge0$, donc $x^3\ge0$ et $x\ge0$. De plus $0$ n'est pas solution ($0\ne1$). Donc $x>0$.

b) Pour $x>0$, les deux membres sont positifs : $x^3=(x+1)^2$ équivaut à $x\sqrt x=x+1$. On divise par $x$ : $\sqrt x=1+\frac1x$.

2) a)

${LY.F({x: [-0.4, 6], y: [-0.4, 5], axes: 1, grille: 1, f: [["Math.sqrt(x)", "b", 0, 6], ["1+1/x", "r", 0.1, 6]], l: "f en bleu, g en rouge."})}

b) $f$ est croissante et $g$ décroissante : les courbes se coupent en un seul point, donc (E) a une **unique solution**. $f(2)\approx1,41<g(2)=1,5$, et $f(2,25)=1,5>g(2,25)\approx1,44$. La solution est donc comprise entre **2 et 2,25** (elle vaut environ $2,15$).

# 11 | 70 | Une hyperbole et une droite
a) $D_f=\R\setminus\left\{\frac32\right\}$.

b) $\frac{-4x+1}{2x-3}=\frac{-2(2x-3)-5}{2x-3}=-2-\frac5{2x-3}$. Centre $\left(\frac32\,;-2\right)$, asymptotes $x=\frac32$ et $y=-2$.

${LY.F({x: [-4, 6], y: [-7, 4], u: 38, axes: 1, grille: 1, f: [["-2-5/(2*x-3)", "b"], ["-x", "v"], ["-2", "r-"]], s: [[[1.5, -7], [1.5, 4], "r-"]]})}

c) $\frac{-4x+1}{2x-3}=-x$ donne $-4x+1=-2x^2+3x$, soit $2x^2-7x+1=0$, $\Delta=41$. Les points communs ont pour coordonnées $\left(\frac{7-\sqrt{41}}4\,;\frac{\sqrt{41}-7}4\right)$ et $\left(\frac{7+\sqrt{41}}4\,;-\frac{7+\sqrt{41}}4\right)$.
`});
