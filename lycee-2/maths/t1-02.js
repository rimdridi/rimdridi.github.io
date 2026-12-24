LY.page({id: "t1-02", cours: LY.R`
# Équations et inéquations du premier degré
L'équation $ax+b=0$ (avec $a\ne0$) a une seule solution : $x=-\frac ba$. L'expression $ax+b$ change de signe en ce point : elle a le signe de $a$ **à droite** de la racine, et le signe contraire à gauche.

? Pour résoudre un problème : 1) choisir l'inconnue, 2) écrire l'équation, 3) résoudre, 4) vérifier que la solution a un sens dans le problème.

Un produit est nul si et seulement si l'un des facteurs est nul. Un quotient $\frac{A}{B}=0$ impose $A=0$ **et** $B\ne0$.

# La forme canonique
Tout trinôme $f(x)=ax^2+bx+c$ ($a\ne0$) peut s'écrire avec un seul $x$ : on fait apparaître le début d'un carré.

Exemple : $x^2+6x+2=(x+3)^2-9+2=(x+3)^2-7$.

> $$ax^2+bx+c\qquad{}=a\left[\left(x+\frac b{2a}\right)^2-\frac{b^2-4ac}{4a^2}\right]$$

Cette écriture sert à résoudre une équation, mais aussi à trouver la plus petite ou la plus grande valeur d'une expression.

# Le discriminant
Le nombre $\Delta=b^2-4ac$ décide de tout.

> | | Solutions de $f(x)=0$ | Factorisation | Signe de $f(x)$ |
| $\Delta<0$ | aucune | impossible | toujours le signe de $a$ |
| $\Delta=0$ | $x_0=-\frac b{2a}$ | $a(x-x_0)^2$ | signe de $a$, nul en $x_0$ |
| $\Delta>0$ | $x_1,x_2=\frac{-b\pm\sqrt\Delta}{2a}$ | $a(x-x_1)(x-x_2)$ | signe de $a$ à l'extérieur des racines, signe contraire entre elles |

Exemple : $2x^2+x-6=0$. $\Delta=1+48=49=7^2$, donc $x_1=\frac{-1-7}4=-2$ et $x_2=\frac{-1+7}4=\frac32$. On en déduit $2x^2+x-6=2(x+2)\left(x-\frac32\right)=(x+2)(2x-3)$.

Quand $b$ est pair, on peut utiliser le discriminant réduit : avec $b'=\frac b2$, $\Delta'=b'^2-ac$ et $x=\frac{-b'\pm\sqrt{\Delta'}}a$.

# Somme et produit des racines
> Si $x_1$ et $x_2$ sont les racines, alors $x_1+x_2=-\frac ba$ et $x_1x_2=\frac ca$.

Trois utilisations très pratiques :
- **Racine évidente** : si $a+b+c=0$, les racines sont $1$ et $\frac ca$. Si $a-b+c=0$, ce sont $-1$ et $-\frac ca$.
- **Trouver deux nombres** de somme $S$ et de produit $P$ : ce sont les solutions de $t^2-St+P=0$.
- **Signe des racines** : si $\frac ca<0$, les deux racines sont de signes contraires.

# Résoudre une inéquation du second degré
? 1) Tout passer d'un côté. 2) Chercher les racines. 3) Appliquer la règle du signe. 4) Lire les intervalles.

Exemple : $x^2-x\le6$ équivaut à $x^2-x-6\le0$. Les racines sont $-2$ et $3$, et $a=1>0$ : l'expression est négative entre les racines. Donc $S=[-2\,;3]$.

! On ne simplifie jamais une inéquation par une expression dont on ne connaît pas le signe : on passe tout du même côté et on fait un tableau de signes.

# Changer d'inconnue
Certaines équations se ramènent au second degré :
- $x^4-5x^2+4=0$ : on pose $X=x^2$, avec $X\ge0$ ;
- $x-3\sqrt x+2=0$ : on pose $X=\sqrt x$, avec $X\ge0$ ;
- avec $|x|$ : on pose $X=|x|$, car $x^2=|x|^2$.

! Il faut toujours revenir à $x$ à la fin, et rejeter les valeurs de $X$ interdites.

Pour une équation $\sqrt{A}=B$ : il faut $B\ge0$, puis on résout $A=B^2$.
`, ex: LY.R`
# = Assimiler

# 1 | 27 | Écrire sous forme canonique
a) $2x^2-6x+5=2\left(x^2-3x\right)+5=2\left[\left(x-\frac32\right)^2-\frac94\right]+5=2\left(x-\frac32\right)^2+\frac12$

b) $-3x^2+5x=-3\left(x^2-\frac53x\right)=-3\left(x-\frac56\right)^2+\frac{25}{12}$

c) $\frac12x^2+4$ est déjà sous forme canonique (le carré est $(x-0)^2$).

# 2 | 27 | Équations à résoudre par factorisation
a) $x^2=\frac32$, donc $x=\pm\frac{\sqrt6}2$.

b) $(2x+3)^2=0$, donc $x=-\frac32$.

c) $x^2+2x+1=2x^2-2\sqrt2x+1$ devient $x^2-(2+2\sqrt2)x=0$, donc $x=0$ ou $x=2+2\sqrt2$.

d) $x=-1$ ou $x=\frac25$.

e) $(x-2)[(2x-1)+(x+2)]=(x-2)(3x+1)=0$, donc $x=2$ ou $x=-\frac13$.

f) $(x+1)[3(x+1)-(x-1)]=(x+1)(2x+4)=0$, donc $x=-1$ ou $x=-2$.

# 3 | 27 | Équations avec le discriminant
a) $\Delta=2+16=18$, $\sqrt\Delta=3\sqrt2$ : $x=\frac{-\sqrt2\pm3\sqrt2}2$, soit $x=\sqrt2$ ou $x=-2\sqrt2$.

b) $2x^2-4x-1=0$, $\Delta'=4+2=6$ : $x=\frac{2\pm\sqrt6}2=1\pm\frac{\sqrt6}2$.

c) $8x^2-14x-1=0$, $\Delta'=49+8=57$ : $x=\frac{7\pm\sqrt{57}}8$.

# 4 | 27 | Résoudre sans discriminant
a) $7-8+1=0$, donc $-1$ est racine et l'autre est $-\frac17$.

b) $1-7+6=0$, donc $1$ est racine et l'autre est $6$.

c) La somme des racines est $5+\pi$ et leur produit $5\pi$ : ce sont $5$ et $\pi$.

# 5 | 27 | Trouver deux réels
On utilise $t^2-St+P=0$.

a) $t^2-2t-2=0$, $\Delta'=3$ : $\{a,b\}=\{1-\sqrt3\,;1+\sqrt3\}$.

b) $t^2+2t+1=0$ : $a=b=-1$.

c) $t^2-5t+7=0$, $\Delta=-3<0$ : il n'existe pas de tels réels.

d) $a=b+2\sqrt2$, donc $b^2+2\sqrt2\,b-6=0$, $\Delta'=2+6=8$ : $b=\sqrt2$ ou $b=-3\sqrt2$. Solutions : $(3\sqrt2\,;\sqrt2)$ et $(-\sqrt2\,;-3\sqrt2)$.

# 6 | 27 | Somme et somme des inverses
$\frac1a+\frac1b=\frac{a+b}{ab}$, donc $\frac{11}{ab}=\frac{11}{30}$ et $ab=30$. On résout $t^2-11t+30=0$ : les deux nombres sont **5 et 6**.

# 7 | 27 | Équations qui se ramènent au second degré
a) $x^4-(x+2)^2=(x^2-x-2)(x^2+x+2)$. Le second facteur n'a pas de racine ($\Delta=-7$). Le premier donne $x=-1$ ou $x=2$.

b) Il faut $x\ne1$. $3x^2-2x-1=(x-1)(3x+1)$, donc l'équation devient $3x+1=3$, d'où $x=\frac23$.

# 8 | 27 | Écrire une équation de racines données
On utilise $x^2-Sx+P=0$.
- a) $x^2-2x-3=0$
- b) $x^2-(5+\sqrt2)x+5\sqrt2=0$
- c) $x^2+4x=0$
- d) $x^2-\frac52x+\frac32=0$, ou $2x^2-5x+3=0$

# 9 | 28 | Factoriser quand c'est possible
- a) $\Delta=81+40=121$, racines $-2$ et $\frac15$ : $A(x)=5(x+2)\left(x-\frac15\right)=(x+2)(5x-1)$.
- b) $-2+3-1=0$, racines $1$ et $\frac12$ : $B(x)=-2(x-1)\left(x-\frac12\right)=-(x-1)(2x-1)$.
- c) $\Delta=4-4=0$ : $C(x)=5\left(x-\frac15\right)^2$.
- d) $\Delta=1-12<0$ : pas de factorisation.

# 10 | 28 | Signe d'un trinôme, puis inéquations
1) On étudie le signe de chaque expression.
- a) $x(x+5)$ : positif à l'extérieur de $[-5\,;0]$, négatif entre $-5$ et $0$.
- b) $2x^2-5x+3$, racines $1$ et $\frac32$ : positif à l'extérieur, négatif entre les deux.
- c) $\Delta=4-12<0$ : $3x^2-2x+1$ est toujours strictement positif.

2) a) $S=[-5\,;0]$. b) $S=\,]-\infty\,;1[\,\cup\,\left]\frac32\,;+\infty\right[$. c) $S=\varnothing$.

# 11 | 28 | Lire un tableau de signes
a) $-5<-2$, donc $P(-5)<0$. $-2<-\sqrt3<3$, donc $P(-\sqrt3)>0$. $8>3$, donc $P(8)<0$.

b) $S=\,]-\infty\,;-2]\cup[3\,;+\infty[$.

# 12 | 28 | Inéquations du second degré
- a) $x(x-4)\ge0$ : $S=\,]-\infty\,;0]\cup[4\,;+\infty[$.
- b) Racines $2$ et $3$ : $S=\,]2\,;3[$.
- c) $x^2-7x\le0$ : $S=[0\,;7]$.
- d) $2x^2+3x-4\ge0$ (on multiplie par $4$), $\Delta=41$ : $S=\left]-\infty\,;\frac{-3-\sqrt{41}}4\right]\cup\left[\frac{-3+\sqrt{41}}4\,;+\infty\right[$.
- e) $\Delta'=18-6=12$, racines $\frac{3\sqrt2\pm2\sqrt3}3=\sqrt2\pm\frac{2\sqrt3}3$ : $S=\left]-\infty\,;\sqrt2-\frac{2\sqrt3}3\right]\cup\left[\sqrt2+\frac{2\sqrt3}3\,;+\infty\right[$.
- f) $\Delta=\frac9{16}-4<0$ et $a=-1$ : l'expression est toujours négative, $S=\varnothing$.

# = Appliquer

# 1 | 33 | Équations simples
a) $x=\frac17$ ou $x=10$.

b) $y(y-2)-(y-2)(y+3)=-3(y-2)=0$, donc $y=2$.

c) $(t-3)^2=0$, donc $t=3$.

d) $m^2=\frac{100}9$, donc $m=\pm\frac{10}3$.

# 2 | 33 | Équations avec dénominateurs
a) $t\ne1$ : $6t+8=3-3t$, donc $t=-\frac59$.

b) $x\ne0$ : $x^2=12$, donc $x=\pm2\sqrt3$.

c) $m\ne\frac32$ : $m^2-6m+9=0$, donc $m=3$.

d) $y\ne0$ et $y\ne-1$ : $(y+1)+y=0$, donc $y=-\frac12$.

# 3 | 33 | Équations du second degré et apparentées
a) $4-3-1=0$, donc $-1$ est racine, et l'autre est $\frac14$.

b) $6x^2-2x+1=0$, $\Delta=4-24<0$ : aucune solution. (Une somme de deux carrés n'est nulle que si les deux le sont.)

c) $x^2+(\sqrt2-\sqrt5)x-\sqrt{10}=0$. Somme des racines $\sqrt5-\sqrt2$, produit $-\sqrt{10}$ : ce sont $\sqrt5$ et $-\sqrt2$.

d) $x\ne0$ et $x\ne1$ : $2x+3(x-1)=6x(x-1)$, soit $6x^2-11x+3=0$, $\Delta=49$ : $x=\frac32$ ou $x=\frac13$.

e) $|A|=|B|$ équivaut à $A=B$ ou $A=-B$.
- $x^2-2x=3x^2-x-10$ donne $2x^2+x-10=0$ : $x=2$ ou $x=-\frac52$.
- $x^2-2x=-3x^2+x+10$ donne $4x^2-3x-10=0$ : $x=2$ ou $x=-\frac54$.

$S=\left\{-\frac52\,;-\frac54\,;2\right\}$.

f) Il faut $x\ge1$. Puis $2x+6=x^2-2x+1$, soit $x^2-4x-5=0$ : $x=5$ ou $x=-1$. Seul $x=5$ convient.

# 4 | 33 | Changement d'inconnue
a) $X=|x|\ge0$ : $4X^2-X-14=0$, $\Delta=225$, $X=2$ (l'autre racine $-\frac74$ est rejetée). Donc $x=2$ ou $x=-2$.

b) $X=\sqrt x\ge0$ : $X^2-X-2=0$, $X=2$ ($-1$ rejeté). Donc $x=4$.

c) $X=x^2>0$ : $X-\frac{10}X=3$ donne $X^2-3X-10=0$, $X=5$ ($-2$ rejeté). Donc $x=\pm\sqrt5$.

# 5 | 33 | Un carré qui diminue
Soit $c>3$ le côté. $(c-3)^2=c^2-12$ donne $-6c+9=-12$, donc $c=3,5$ cm. **Oui**, ce carré existe. Vérification : $3,5^2-0,5^2=12,25-0,25=12$.

# 6 | 33 | La hauteur du trapèze
L'angle de $45°$ montre que la grande base dépasse la petite d'une longueur $h$ : la petite base mesure $3-h$, avec $0<h<3$. L'aire donne
$$\frac{(3+3-h)\,h}2=4\quad\text{soit}\quad h^2-6h+8=0$$
Les racines sont $2$ et $4$ ; seule $h=\mathbf 2$ convient.

# 7 | 33 | Inéquations variées
a) Tableau de signes de $(1-x^2)\,x(x-3)$, qui s'annule en $-1,0,1,3$ : $S=\,]-\infty\,;-1]\cup[0\,;1]\cup[3\,;+\infty[$.

b) $x^4-(x-2)^2=(x^2+x-2)(x^2-x+2)$. Le second facteur est toujours positif ; le premier a pour racines $-2$ et $1$. $S=\,]-\infty\,;-2[\,\cup\,]1\,;+\infty[$.

c) $\frac{x^2-x-1}x\le0$. Racines du numérateur : $\frac{1\pm\sqrt5}2$. $S=\left]-\infty\,;\frac{1-\sqrt5}2\right]\cup\left]0\,;\frac{1+\sqrt5}2\right]$.

d) $|A|<|B|$ équivaut à $A^2-B^2<0$, soit $(A-B)(A+B)<0$. Avec l'exercice 3 e) : $A-B=-(2x+5)(x-2)$ et $A+B=(4x+5)(x-2)$. Il faut donc $(x-2)^2(2x+5)(4x+5)>0$ : $S=\left]-\infty\,;-\frac52\right[\cup\left]-\frac54\,;2\right[\cup\,]2\,;+\infty[$.

e) Il faut $x\ge-3$. Si $x<1$, le second membre est négatif : c'est toujours vrai. Si $x\ge1$, on élève au carré : $x^2-4x-5<0$, donc $1\le x<5$. $S=[-3\,;5[$.

f) $X=|x|$ : $4X^2-X-14\ge0$ avec $X\ge0$ donne $X\ge2$. $S=\,]-\infty\,;-2]\cup[2\,;+\infty[$.

g) $X=\sqrt x$ : $X^2-X-2<0$ avec $X\ge0$ donne $0\le X<2$. $S=[0\,;4[$.

# = Maîtriser

# 8 | 33 | Quelle heure est-il ?
Soit $h$ l'heure cherchée. Temps écoulé depuis minuit : $h$ ; temps restant : $24-h$.
$$\frac h4+\frac{24-h}2=h\quad\text{donc}\quad12=\frac54h\quad\text{et}\quad h=9,6$$
$0,6$ heure $=36$ minutes : il était **9 h 36**.

# 9 | 33 | Cinq entiers consécutifs
Soit $m$ l'entier du milieu : la somme est $(m-2)+(m-1)+m+(m+1)+(m+2)=5m$. Le seul multiple de $5$ entre $2004$ et $2009$ est $2005$, donc $m=401$. Les entiers sont **399, 400, 401, 402, 403**.

# 10 | 33 | Le pourcentage d'admis
Soit $p$ la proportion d'admis. $13p+7(1-p)=10,6$, donc $6p=3,6$ et $p=0,6$ : il y a **60 %** d'admis.

# 11 | 33 | Une hauteur qui ne dépend pas de la base
1) Dans $ABC$, $(OH)\parallel(BC)$ : $\frac{AH}{AB}=\frac{OH}{BC}$, soit $\frac ba=\frac x2$ et $b=\frac{ax}2$.

2) Dans $ABD$, $(OH)\parallel(AD)$ : $\frac{BH}{BA}=\frac{OH}{AD}$, soit $\frac{a-b}a=\frac x6$ et $b=a-\frac{ax}6$.

3) On égalise : $\frac{ax}2=a-\frac{ax}6$. On divise par $a\ne0$ : $\frac{2x}3=1$, donc $x=\frac32$. La distance $OH=1,5$ ne dépend pas de $AB$.

# 12 | 34 | Carrés de cinq entiers consécutifs
Soit $n$ le plus petit : $(n+3)^2+(n+4)^2=n^2+(n+1)^2+(n+2)^2$. On développe : $2n^2+14n+25=3n^2+6n+5$, soit $n^2-8n-20=0$. Racines $10$ et $-2$ ; seule $n=10$ est un entier naturel. Réponse : **10, 11, 12, 13, 14**. (Vérification : $169+196=365=100+121+144$.)

# 13 | 34 | Partager un trapèze en deux aires égales
1) Dans le triangle $BJK$, $(IH)\parallel(JK)$ : d'après Thalès, $\frac{BH}{BK}=\frac{BI}{BJ}$.

2) $AB=DJ=1$ et $(AB)\parallel(DJ)$, donc $ABJD$ est un parallélogramme et $MI=1$. Ainsi $IN=x-1$ et $JC=7-1=6$. Dans $BJC$, $(IN)\parallel(JC)$ : $\frac{BI}{BJ}=\frac{IN}{JC}=\frac{x-1}6$.

3) Le petit trapèze a pour bases $AB=1$, $MN=x$ et pour hauteur $BH$ : aire $\frac{(x+1)BH}2$. Le grand trapèze a pour aire $\frac{(1+7)BK}2$ ; par différence, aire$(MNCD)=\frac{8BK-(x+1)BH}2$.

4) Égalité des aires : $(x+1)BH=8BK-(x+1)BH$, donc $2(x+1)BH=8BK$ et $\frac{BH}{BK}=\frac4{x+1}$.

5) Avec 1), 2) et 4) : $\frac{x-1}6=\frac4{x+1}$, donc $x^2-1=24$ et $x=\mathbf5$ (longueur positive).

# 14 | 34 | Systèmes à deux inconnues
a) $\frac{u+v}{uv}=\frac76$ et $uv=3$ donnent $u+v=\frac72$. $2t^2-7t+6=0$ : $\{u,v\}=\left\{2\,;\frac32\right\}$.

b) $2uv=(u+v)^2-(u^2+v^2)=4-8$, donc $uv=-2$. $t^2-2t-2=0$ : $\{u,v\}=\{1-\sqrt3\,;1+\sqrt3\}$.

c) $|u||v|=2$ et $|u|+|v|=\frac92$ : $2t^2-9t+4=0$ donne $4$ et $\frac12$. Comme $uv<0$, les signes sont contraires : $\left(4;-\frac12\right)$, $\left(-4;\frac12\right)$, $\left(\frac12;-4\right)$, $\left(-\frac12;4\right)$.

d) $u^2$ et $-v^2$ ont pour somme $-6$ et pour produit $-16$ : $t^2+6t-16=0$ donne $2$ et $-8$. Donc $u^2=2$ et $v^2=8$. Comme $uv>0$ : $(\sqrt2\,;2\sqrt2)$ ou $(-\sqrt2\,;-2\sqrt2)$.

# 15 | 34 | Le cycliste
Soit $v$ la vitesse au retour, en km/h. Le temps total est $5$ h $15$ min $=\frac{21}4$ h :
$$\frac{90}{v+10}+\frac{90}v=\frac{21}4$$
On multiplie par $4v(v+10)$ et on simplifie : $7v^2-170v-1200=0$. $\Delta'=85^2+8400=15625=125^2$, donc $v=\frac{85+125}7=30$ (l'autre racine est négative). À l'aller : **40 km/h**.

# 16 | 34 | Côtés d'un triangle rectangle
Soient $a$ et $b$ les côtés de l'angle droit.

a) $ab=420$ et $a^2+b^2=841$, donc $(a+b)^2=841+840=1681$ et $a+b=41$. $t^2-41t+420=0$ : les côtés sont **20, 21 et 29**.

b) $a+b=31$ et $a^2+b^2=625$, donc $2ab=961-625=336$ et $ab=168$. $t^2-31t+168=0$, $\Delta=289$ : les côtés sont **7, 24 et 25**.

# 17 | 34 | La pierre dans le puits
Soit $t$ la durée de la chute. La profondeur est $5t^2$ et le son met $\frac{5t^2}{340}=\frac{t^2}{68}$ seconde pour remonter :
$$t+\frac{t^2}{68}=3\quad\text{soit}\quad t^2+68t-204=0$$
$\Delta'=34^2+204=1360$, donc $t=-34+\sqrt{1360}\approx2,878$ s. Profondeur : $5t^2\approx$ **41,4 m**.

# 18 | 34 | Deux triangles équilatéraux
1) $MI=x$, $MJ=a-x$ et $\widehat{IMJ}=180°-60°-60°=60°$. La hauteur issue de $J$ mesure $MJ\sin60°$, donc $A(x)=\frac12x(a-x)\times\frac{\sqrt3}2=\frac{\sqrt3}4x(a-x)$.

2) Aire de $AMI$ : $\frac{\sqrt3}4x^2$. On veut $x(a-x)=\frac{x^2}2$ ; pour $x\ne0$, $a-x=\frac x2$ et $x=\frac{2a}3$.

3) $x(a-x)=\frac{a^2}4-\left(x-\frac a2\right)^2$ : c'est maximal pour $x=\frac a2$, c'est-à-dire quand $M$ est le **milieu** de $[AB]$.

# 19 | 35 | Factoriser pour résoudre
a) $1$ est racine du trinôme : $x^2+3x-4=(x-1)(x+4)$, et $x^3-1=(x-1)(x^2+x+1)$. Donc $x^3-1-(x^2+3x-4)=(x-1)(x^2-3)$. $S=\{1\,;\sqrt3\,;-\sqrt3\}$.

b) Il faut $(x-1)(x^2-3)>0$. Tableau de signes :

| $x$ | $-\infty$ | $-\sqrt3$ | | $1$ | | $\sqrt3$ | $+\infty$ |
| $x-1$ | $-$ | $-$ | $-$ | $0$ | $+$ | $+$ | $+$ |
| $x^2-3$ | $+$ | $0$ | $-$ | $-$ | $-$ | $0$ | $+$ |
| produit | $-$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ |

$S=\,]-\sqrt3\,;1[\,\cup\,]\sqrt3\,;+\infty[$.

# 20 | 35 | Poser X = x + 1/x
1) $X^2+2X-3=0$ donne $X=1$ ou $X=-3$ ($x\ne0$).
- $x+\frac1x=1$ : $x^2-x+1=0$, $\Delta<0$, pas de solution.
- $x+\frac1x=-3$ : $x^2+3x+1=0$, donc $x=\frac{-3\pm\sqrt5}2$.

2) $f(x)=(X-1)(X+3)=\frac{(x^2-x+1)(x^2+3x+1)}{x^2}$. Le signe est celui de $x^2+3x+1$, donc $S=\left]\frac{-3-\sqrt5}2\,;\frac{-3+\sqrt5}2\right[$ (les deux bornes sont négatives : $0$ n'y est pas).

# 21 | 35 | Étudier des racines sans les calculer
1) $\Delta=49+4\sqrt3>0$ : deux racines distinctes.

2) Leur produit vaut $\frac ca=-\sqrt3<0$ : elles sont de signes opposés.

3) $A(1)=8-\sqrt3>0$, du signe de $a$ : $1$ est à l'extérieur des racines. Avec $x_1<0<x_2$, le nombre positif $1$ est forcément à droite : $x_1<x_2<1$.

# 22 | 35 | Un carré dans un carré
1) Les triangles $AMQ$, $BNM$, $CPN$ et $DQP$ sont rectangles, de côtés $x$ et $7-x$ : ils sont isométriques, donc $MN=NP=PQ=QM$. De plus $\widehat{AMQ}+\widehat{BMN}=90°$, donc $\widehat{QMN}=90°$. $MNPQ$ est un losange avec un angle droit : c'est un carré.

2) a) $S(x)=x^2+(7-x)^2=2x^2-14x+49$. $S(x)=25$ donne $x^2-7x+12=0$ : $x=3$ ou $x=4$.

b) $x^2-7x+12\ge0$ avec $0\le x\le7$ : $x\in[0\,;3]\cup[4\,;7]$.

# 23 | 35 | Distance minimale à l'origine
1) a) $M(a\,;2a+3)$, donc $OM^2=a^2+(2a+3)^2=5a^2+12a+9$. Et $5\left(a+\frac65\right)^2+\frac95=5a^2+12a+\frac{36}5+\frac95=5a^2+12a+9$. ✓

b) Le carré est positif ou nul : $OM$ est minimale pour $a=-\frac65$, et alors $OM=\frac3{\sqrt5}$.

2) $M_0\left(-\frac65\,;\frac35\right)$ : c'est le pied de la perpendiculaire à $D$ menée par $O$.

${LY.F({x: [-4, 3], y: [-1, 5], axes: 1, grille: 1, f: [["2*x+3", "b"]], p: {M0: [-1.2, 0.6, "g"], O: [0, 0, "x"]}, s: [["O", "M0", "r"]]})}

# 24 | 35 | Le cube découpé
Soit $c$ l'arête du cube découpé. La figure montre qu'il reste $3$ cm : le grand cube a pour arête $c+3$.
$$(c+3)^3-c^3=279\quad\text{soit}\quad9c^2+27c+27=279\quad\text{donc}\quad c^2+3c-28=0$$
Racines $4$ et $-7$ : l'arête du cube découpé est **4 cm** (vérification : $343-64=279$).

# 25 | 35 | Une équation de degré 4
On pose $X=x^2-x$ : $X^2-7X+10=0$ donne $X=2$ ou $X=5$.
- $x^2-x-2=0$ : $x=-1$ ou $x=2$.
- $x^2-x-5=0$ : $x=\frac{1\pm\sqrt{21}}2$.

# 26 | 35 | Le plus grand rectangle de périmètre 36
Le demi-périmètre est $18$ ; si $x$ est une dimension, l'autre est $18-x$. L'aire est $x(18-x)=81-(x-9)^2\le81$. Elle vaut $81\ \text{cm}^2$ quand $x=9$ : le rectangle est alors un **carré** de côté 9 cm.
`});
