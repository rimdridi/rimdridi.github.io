LY.page({id: "t1-03", cours: LY.R`
# Fonction, image et ensemble de définition
Une fonction $f$ associe à un réel $x$ **au plus une** image, notée $f(x)$. L'ensemble des réels qui ont une image s'appelle l'**ensemble de définition**, noté $D_f$.

? Deux interdictions à surveiller : un dénominateur ne doit pas être nul, et l'expression sous une racine carrée doit être positive ou nulle.

Exemple : $f(x)=\frac{\sqrt{x+2}}{x-1}$. Il faut $x\ge-2$ et $x\ne1$, donc $D_f=[-2\,;1[\,\cup\,]1\,;+\infty[$.

# Qu'est-ce qu'un polynôme ?
Un polynôme est une somme de termes de la forme $a\,x^k$, où $k$ est un entier naturel. Les nombres $a$ sont les **coefficients**.

- $x^3-\sqrt2x+1$ est un polynôme : un coefficient peut être une racine carrée.
- $\sqrt x$, $\frac1x$ et $|x|$ ne donnent pas de polynômes.

> Le **degré** est le plus grand exposant dont le coefficient n'est pas nul. Pour deux polynômes non nuls :
- $\deg(P\times Q)=\deg P+\deg Q$ ;
- $\deg(P+Q)$ est au plus égal au plus grand des deux degrés.

! Dans une somme, les termes de plus haut degré peuvent se simplifier : $(x^3+x)+(-x^3+2)=x+2$ est de degré $1$.

# Deux polynômes égaux
> Deux polynômes sont égaux si et seulement si ils ont **les mêmes coefficients**, degré par degré.

C'est la méthode d'identification. Exemple : pour trouver $a$ et $b$ tels que $x^2+5x+6=(x+2)(ax+b)$, on développe : $ax^2+(2a+b)x+2b$. On lit $a=1$ et $2b=6$, donc $b=3$ ; et $2a+b=5$ est bien vérifié.

# Racine et factorisation
Un réel $\alpha$ est une **racine** (ou un zéro) de $P$ si $P(\alpha)=0$.

> $\alpha$ est une racine de $P$ si et seulement si $P(x)=(x-\alpha)\,Q(x)$, où $Q$ est un polynôme de degré $\deg P-1$.

Un polynôme non nul de degré $n$ a donc au plus $n$ racines.

? Pour factoriser un polynôme de degré 3 :
1) chercher une racine simple en essayant $1$, $-1$, $2$, $-2$, … ;
2) écrire $P(x)=(x-\alpha)(ax^2+bx+c)$ et identifier les coefficients ;
3) factoriser le trinôme avec $\Delta$ si c'est possible.

Exemple : $P(x)=x^3-7x+6$. $P(1)=0$. On écrit $P(x)=(x-1)(x^2+bx-6)$ ; le terme en $x^2$ donne $b-1=0$, donc $b=1$. Enfin $x^2+x-6=(x-2)(x+3)$, et $P(x)=(x-1)(x-2)(x+3)$.

# Fonctions rationnelles
C'est un quotient de deux polynômes. On cherche **d'abord** l'ensemble de définition, **ensuite** on factorise et on simplifie.

Exemple : $f(x)=\frac{x^2-4}{x^2-2x}=\frac{(x-2)(x+2)}{x(x-2)}$. $D_f=\R\setminus\{0\,;2\}$ et, pour $x\in D_f$, $f(x)=\frac{x+2}x$.

! Même après simplification, $2$ reste interdit.

Pour une inéquation, on met tout du même côté, on réduit au même dénominateur, on factorise et on fait un tableau de signes. Une valeur qui annule le dénominateur est toujours exclue.
`, ex: LY.R`
# = Assimiler

# 1 | 47 | Reconnaître un polynôme
- a) **Oui**, de degré $2$ : coefficients $5$, $-\frac16$ et $0$ (terme constant).
- b) **Oui**, polynôme constant (degré $0$), de coefficient $3\sqrt2$.
- c) **Non**, à cause de $|x|$.
- d) **Non**, à cause du terme $\frac1{x^2+1}$.

# 2 | 47 | Identifier des coefficients
1) Un polynôme est nul pour tout $x$ si tous ses coefficients sont nuls : $a=1$, $b=2$, $c=-3$.

2) Non : pour $x=0$ on obtiendrait $4=0$.

3) On doit avoir $a^2=9$, $a^2+a=6$ et $a=-3$. La valeur $a=-3$ vérifie les trois égalités ($9-3=6$). **Oui**, $a=-3$.

# 3 | 47 | Degré et coefficient dominant
- a) $2x\times(-4x)=-8x^2$ : degré $2$, coefficient $-8$.
- b) Degré $1$, coefficient $\sqrt3$.
- c) Les termes en $x^3$ se simplifient ($6x^3-6x^3$) ; il reste $-4x^2+5x-2$ : degré $2$, coefficient $-4$.
- d) Constante non nulle : degré $0$, coefficient $\sqrt2-3$.
- e) $(\sqrt3x^4)^2=3x^8$ : degré $8$, coefficient $3$.
- f) $x^4\times x^2$ : degré $6$, coefficient $1$.

# 4 | 47 | Sommes et produits de polynômes
- a) $P(x)+Q(x)=3x^4-7x^3+3x-5$
- b) et e) $Q(x)\cdot R(x)=-5x^6+7x^4-28x^3-2x^2+13x-15$ (le manuel pose deux fois la même question)
- c) $5R(x)+Q(x)=-3x+22$
- d) $P(x)\cdot R(x)=3x^7-2x^6-3x^5+18x^4-12x^3-x^2+7x-10$

# 5 | 47 | Trouver le degré sans développer
- $A$ : $2+5=7$.
- $B$ : $2\times5=10$.
- $C$ : les termes en $x^5$ se simplifient ($x^5-x^5$). Le terme en $x^4$ vient de $x^4\times(-1)$ et $-2x^3\times x$ : son coefficient est $-3\ne0$. Le degré est $4$.

# 6 | 47 | Vérifier une racine
On remplace $x$ par $\alpha$.
- a) $f(10)=100-150+50=0$
- b) $f(1)=4+5-14-9+14=0$
- c) $f(2)=8-4-2-2=0$
- d) $(\sqrt3)^2=3$, $(\sqrt3)^4=9$, $(\sqrt3)^6=27$ : $f(\sqrt3)=54-45-18+9=0$

# 7 | 48 | Factoriser avec les identités
- $F(x)=(x-2)^2+2(x-2)=(x-2)(x-2+2)=x(x-2)$
- $G(x)=(x^2-8)(x^2+8)=(x-2\sqrt2)(x+2\sqrt2)(x^2+8)$
- $H(x)=[3(x+1)-2(2x-1)][3(x+1)+2(2x-1)]=(5-x)(7x+1)$

# 8 | 48 | Factoriser un polynôme de degré 3
a) $P(4)=64-64-8+8=0$.

b) $P(x)=x^2(x-4)-2(x-4)=(x-4)(x^2-2)=(x-4)(x-\sqrt2)(x+\sqrt2)$. Tableau de signes :

| $x$ | $-\infty$ | $-\sqrt2$ | | $\sqrt2$ | | $4$ | $+\infty$ |
| $P(x)$ | $-$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ |

# 9 | 48 | Un polynôme de degré 4
a) $Q(-2)=16+8-32-4+12=0$ et $Q(3)=81-27-72+6+12=0$.

b) $Q(x)=(x+2)(x-3)(x^2+bx+c)=(x^2-x-6)(x^2+bx+c)$. Terme constant : $-6c=12$, $c=-2$. Terme en $x^3$ : $b-1=-1$, $b=0$. Donc $Q(x)=(x+2)(x-3)(x^2-2)$ et $S=\{-2\,;-\sqrt2\,;\sqrt2\,;3\}$.

# 10 | 48 | Racine apparente
a) $1$ est racine : $x^3+x^2-2=(x-1)(x^2+2x+2)$. Le trinôme a $\Delta=-4<0$, donc $S=\{1\}$.

b) $1$ est racine : $3x^3-5x^2+3x-1=(x-1)(3x^2-2x+1)$, avec $\Delta=-8<0$, donc $S=\{1\}$.

# 11 | 48 | Inéquations de degré 3
a) $2x^3+3x^2-3x-2<0$. $1$ est racine : $(x-1)(2x^2+5x+2)=(x-1)(x+2)(2x+1)$. Tableau de signes :

| $x$ | $-\infty$ | $-2$ | | $-\frac12$ | | $1$ | $+\infty$ |
| signe | $-$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ |

$S=\,]-\infty\,;-2[\,\cup\,\left]-\frac12\,;1\right[$.

b) $x^3+2x^2+4x+3>0$. $-1$ est racine : $(x+1)(x^2+x+3)$ et le trinôme est toujours positif ($\Delta=-11$). $S=\,]-1\,;+\infty[$.

# 12 | 48 | Une fonction rationnelle à simplifier
a) $x^2+2x-8=(x-2)(x+4)$, donc $D=\R\setminus\{-4\,;2\}$.

b) $x^3-8=(x-2)(x^2+2x+4)$. Pour $x\in D$, $f(x)=\frac{x^2+2x+4}{x+4}$. Le numérateur est toujours positif ($\Delta=-12$), donc il faut $x+4>0$ : $S=\,]-4\,;2[\,\cup\,]2\,;+\infty[$.

# 13 | 48 | Tableau de signes d'une différence
a) $x^2+x-2=(x-1)(x+2)$ et $x^2+2x-3=(x-1)(x+3)$ : $D=\R\setminus\{-3\,;-2\,;1\}$.

b) $f(x)=\frac{(x+3)-3(x+2)}{(x-1)(x+2)(x+3)}=\frac{-(2x+3)}{(x-1)(x+2)(x+3)}$.

| $x$ | $-\infty$ | $-3$ | | $-2$ | | $-\frac32$ | | $1$ | $+\infty$ |
| $f(x)$ | $-$ | ‖ | $+$ | ‖ | $-$ | $0$ | $+$ | ‖ | $-$ |

La double barre ‖ marque une valeur interdite.

# = Appliquer

# 1 | 52 | Réduire et ordonner
- a) $f(x)-h(x)=x^4-x^2+2x+3$
- b) $2g(x)-5h(x)=10x^3-10x^2+37x+12$
- c) $f(x)+g(x)+h(x)=x^4+5x^3+3x^2-11x$
- d) $f(x)h(x)=2x^6-7x^5-17x^3+35x^2+3x-2$
- e) $f(x)g(x)=5x^7+6x^5-24x^4+6x^3-4x^2-4x+1$

# 2 | 52 | 1 − √3 est une racine
Soit $\alpha=1-\sqrt3$. $\alpha^2=4-2\sqrt3$ et $\alpha^3=\alpha\times\alpha^2=(1-\sqrt3)(4-2\sqrt3)=10-6\sqrt3$. Donc
$$f(\alpha)=(10-6\sqrt3)+(4-2\sqrt3)-8+8\sqrt3-6=0$$

# 3 | 52 | Un zéro pour tout n
$P(1)=n\times1-(n+1)\times1+1=n-n-1+1=0$ : $1$ est un zéro de $P$ pour tout entier $n$.

# 4 | 52 | Trois racines pour tout n
L'exposant $2n$ est pair, donc $(-a)^{2n}=a^{2n}$.
- $f(-1)=0-1+2-1=0$
- $f\left(-\frac12\right)=\left(\frac12\right)^{2n}-\left(\frac12\right)^{2n}+1-1=0$
- $f(0)=1-0-0-1=0$

# 5 | 52 | Vérifier des racines
$A(4)=64-64-8+8=0$ ; $B(-2)=16+8-32-4+12=0$ ; $B(3)=81-27-72+6+12=0$.

# 6 | 52 | Une fonction rationnelle et son signe
a) $P(2)=48-44+12-1=15$ : $2$ **n'est pas** un zéro de $P$, l'énoncé contient une erreur d'impression. En revanche $P(1)=6-11+6-1=0$ : on travaille avec le zéro $1$.

b) $P(x)=(x-1)(6x^2-5x+1)$, et $6x^2-5x+1$ a pour racines $\frac12$ et $\frac13$. Donc $P(x)=(x-1)(2x-1)(3x-1)$ et $D_f=\R\setminus\left\{\frac13\,;\frac12\,;1\right\}$.

c) $f(x)=\frac{(x-2)^2}{(x-1)(2x-1)(3x-1)}$ : il n'y a pas de facteur commun. Le numérateur est positif et nul en $2$ ; il faut donc un dénominateur négatif : $S=\left]-\infty\,;\frac13\right[\cup\left]\frac12\,;1\right[$.

# 7 | 52 | Domaine, simplification, inéquation
a) $x^2+x-2=(x-1)(x+2)$ : $D_f=\R\setminus\{-2\,;1\}$. $x^2+2x-3=(x-1)(x+3)$ : $D_g=\R\setminus\{-3\,;1\}$.

b) $f(x)=\frac{(x+2)(x+3)}{(x-1)(x+2)}=\frac{x+3}{x-1}$. $g(x)=\frac{(x+1)(x^2-x+1)}{(x-1)(x+3)}$ : aucun facteur commun, $g$ ne se simplifie pas.

c) $x^2-x+1$ est toujours positif. On étudie le signe de $\frac{x+1}{(x-1)(x+3)}$ : $S=\,]-3\,;-1[\,\cup\,]1\,;+\infty[$.

# 8 | 52 | Réduire une somme de trois fractions
a) $x^3+x^2-x-1=x^2(x+1)-(x+1)=(x^2-1)(x+1)$, donc $P(x)=x+1$.

b) Le dernier dénominateur est $(x-1)(x+1)^2$ : $D_g=\R\setminus\{-1\,;1\}$.

c) $g(x)=\frac{(x+1)^2+2(x-1)(x+1)+1}{(x-1)(x+1)^2}=\frac{3x^2+2x}{(x-1)(x+1)^2}=\frac{x(3x+2)}{(x-1)(x+1)^2}$.

d) $\frac1{1-x}=-\frac1{x-1}$, donc l'inéquation équivaut à $g(x)<0$. Comme $(x+1)^2>0$, on étudie $\frac{x(3x+2)}{x-1}<0$ : $S=\,]-\infty\,;-1[\,\cup\,\left]-1\,;-\frac23\right[\cup\,]0\,;1[$.

# 9 | 52 | Deux inéquations rationnelles
a) $x^3-7x-6=(x+1)(x+2)(x-3)$ et $x^2-5x-6=(x+1)(x-6)$. Pour $x\ne-1$ et $x\ne6$, il faut $\frac{(x+2)(x-3)}{x-6}>0$ : $S=\,]-2\,;-1[\,\cup\,]-1\,;3[\,\cup\,]6\,;+\infty[$.

b) On passe $1$ à gauche : $\frac{x^4+2x^3-x-2}{x+1}\le0$. Le numérateur vaut $x^3(x+2)-(x+2)=(x+2)(x-1)(x^2+x+1)$, et $x^2+x+1>0$. On étudie $\frac{(x+2)(x-1)}{x+1}\le0$ : $S=\,]-\infty\,;-2]\,\cup\,]-1\,;1]$.

# = Maîtriser

# 10 | 52 | Racines avec un paramètre
$f(a)=2^3-(a^3-a^3+8)=8-8=0$.

$f(-2)=(-a)^3-(-8-a^3+8)=-a^3+a^3=0$.

# 11 | 52 | Une équation de degré 3
a) $P(2)=8+24+24-56=0$ : $2$ est racine.

b) $P(x)=(x-2)(x^2+8x+28)$ et $\Delta=64-112<0$. $S=\{2\}$. (On peut aussi remarquer que $P(x)=(x+2)^3-64$.)

# 12 | 53 | Changer de variable avec X = x + 5
a) On développe : $(x+5)^3+a(x+5)^2+b(x+5)+c=x^3+(15+a)x^2+(75+10a+b)x+125+25a+5b+c$. On identifie : $15+a=16$, donc $a=1$ ; $85+b=86$, donc $b=1$ ; $155+c=156$, donc $c=1$.

b) Avec $X=x+5$ : $X^3+X^2+X+1=X^2(X+1)+(X+1)=(X+1)(X^2+1)$. Donc $f(x)=(x+6)(x^2+10x+26)$.

# 13 | 53 | Une racine commune
a) $f(3)=9+3-12=0$ et $g(3)=-27+36-12+3=0$ : $3$ est une racine commune.

b) $g(x)=(x-3)(-x^2+x-1)=-(x-3)(x^2-x+1)$.

c) $x^2-x+1>0$ pour tout $x$, donc $g(x)<0$ équivaut à $x>3$ : $S=\,]3\,;+\infty[$.

$f(x)=(x-3)(x+4)$, donc $g(x)-f(x)=-(x-3)(x^2-x+1+x+4)=-(x-3)(x^2+5)$. Cette différence est positive quand $x<3$ : $S=\,]-\infty\,;3[$.

# 14 | 53 | Racines et signes
a) $P(-1)=-2-5+11-4=0$. $P(x)=(x+1)(2x^2-7x-4)=(x+1)(x-4)(2x+1)$ : $S=\left\{-1\,;-\frac12\,;4\right\}$.

$Q(x)=x(2x^3-15x^2+36x-28)$, et $2$ annule la parenthèse : $Q(x)=x(x-2)(2x^2-11x+14)=x(x-2)^2(2x-7)$. $S=\left\{0\,;2\,;\frac72\right\}$.

b) Signes :

| $x$ | $-\infty$ | $-1$ | | $-\frac12$ | | $4$ | $+\infty$ |
| $P(x)$ | $-$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ |

| $x$ | $-\infty$ | $0$ | | $2$ | | $\frac72$ | $+\infty$ |
| $Q(x)$ | $+$ | $0$ | $-$ | $0$ | $-$ | $0$ | $+$ |

En $2$, le facteur est au carré : $Q$ s'annule sans changer de signe.

# 15 | 53 | Comparer deux polynômes
1) a) $f(-3)=27-27-6+9=3$ et $g(-3)=-27+27+3=3$. b) Donc $h(-3)=0$ : $-3$ est une racine de $h$.

2) a) $h(x)=-2x^3-6x^2+3x+9=-2x^2(x+3)+3(x+3)=(x+3)(3-2x^2)$. b) $f(x)=g(x)$ pour $x=-3$ ou $x=\pm\frac{\sqrt6}2$.

3) $(x+3)(3-2x^2)\le0$ : $S=\left[-3\,;-\frac{\sqrt6}2\right]\cup\left[\frac{\sqrt6}2\,;+\infty\right[$.

# 16 | 53 | Le problème de Bhaskara
Le nombre $x$ vérifie $x^3+12x=6x^2+35$, soit $x^3-6x^2+12x-35=0$. On reconnaît le début de $(x-2)^3=x^3-6x^2+12x-8$. L'équation devient $(x-2)^3=27$, donc $x-2=3$ et $x=\mathbf5$. Vérification : $125+60=185=150+35$.

# 17 | 53 | Un polynôme surprenant
1) Dans $f(a)$, le premier terme est nul. Les deux autres valent $(c-a)(a-b)[(a+b)^2+(c+a)^2]$ et $(a-b)(a-c)[(a+c)^2+(a+b)^2]$ : ils sont opposés. Donc $f(a)=0$. De même $f(b)=f(c)=0$.

2) Le coefficient de $x^3$ est $(b-c)+(c-a)+(a-b)=0$ : le polynôme $f$ est donc de degré au plus $2$. Or il a trois racines distinctes. Un polynôme non nul de degré au plus $2$ n'en a pas autant, donc $f(x)=\mathbf0$ pour tout réel $x$.

# 18 | 53 | Du polynôme à la fonction rationnelle
1) a) $P(\sqrt2)=4-2\sqrt2-6+2\sqrt2+2=0$ et $P(-\sqrt2)=4+2\sqrt2-6-2\sqrt2+2=0$.

b) $P(x)=(x^2-2)(x^2+bx+c)$ : $-2c=2$ donne $c=-1$ ; le terme en $x^3$ donne $b=-1$. $Q(x)=x^2-x-1$.

2) a) $x^4-4=(x^2-2)(x^2+2)$, et $Q$ a pour racines $\frac{1\pm\sqrt5}2$. Donc $D_f=\R\setminus\left\{-\sqrt2\,;\sqrt2\,;\frac{1-\sqrt5}2\,;\frac{1+\sqrt5}2\right\}$.
$$f(x)=\frac{3x(x^2-x-1)+(x^2+2)}{(x^2-2)(x^2+2)(x^2-x-1)}=\frac{3x^3-2x^2-3x+2}{(x^4-4)(x^2-x-1)}$$

b) $3x^3-2x^2-3x+2=x^2(3x-2)-(3x-2)=(3x-2)(x-1)(x+1)$. Les trois valeurs sont dans $D_f$ : $S=\left\{-1\,;\frac23\,;1\right\}$.

# 19 | 53 | Simplifier puis comparer
a) $x^2+x-2=(x-1)(x+2)$ et $x^2-1=(x-1)(x+1)$ : $D_f=\R\setminus\{-2\,;-1\,;1\}$.
$$f(x)=\frac{3(x+1)-2x^2(x+2)}{(x-1)(x+1)(x+2)}=\frac{-(x-1)(2x^2+6x+3)}{(x-1)(x+1)(x+2)}=-\frac{2x^2+6x+3}{(x+1)(x+2)}$$

b) L'inéquation équivaut à $f(x)\ge0$, soit $\frac{2x^2+6x+3}{(x+1)(x+2)}\le0$. Racines du numérateur : $\frac{-3\pm\sqrt3}2$ (environ $-2,37$ et $-0,63$).
$$S=\left[\frac{-3-\sqrt3}2\,;-2\right[\,\cup\,\left]-1\,;\frac{-3+\sqrt3}2\right]$$
`});
