LY.page({id: "t1-01", cours: LY.R`
# Les ensembles de nombres
On range les nombres dans des boîtes de plus en plus grandes : chaque ensemble contient le précédent.

> $$\N\subset\Z\subset\D\subset\Q\subset\R$$

- $\N$ : les entiers naturels ($0$, $1$, $2$, …).
- $\Z$ : les entiers relatifs, positifs ou négatifs.
- $\D$ : les décimaux, qui s'écrivent avec un nombre **fini** de chiffres après la virgule, comme $2,5$ ou $\frac58=0,625$.
- $\Q$ : les rationnels, quotients de deux entiers, comme $\frac23$.
- $\R$ : tous les nombres de la droite graduée. Ceux qui ne sont pas rationnels, comme $\sqrt2$, $\sqrt5$ ou $\pi$, sont dits **irrationnels**.

? Pour savoir si une fraction est décimale, simplifie-la, puis regarde le dénominateur : il ne doit contenir que des facteurs $2$ et $5$. Ainsi $\frac{5}{8}$ est décimal, mais $\frac29$ ne l'est pas.

# Pourcentages : penser « coefficient »
Augmenter de $t\,\%$, c'est multiplier par $1+\frac{t}{100}$. Diminuer de $t\,\%$, c'est multiplier par $1-\frac{t}{100}$.

Exemple : un prix qui monte de $10\,\%$ puis de $10\,\%$ est multiplié par $1,1\times1,1=1,21$. Il a donc augmenté de $21\,\%$, et non de $20\,\%$.

! On n'additionne jamais deux pourcentages successifs : on multiplie les coefficients.

# Les identités remarquables
> Pour tous réels $a$ et $b$ :
- $(a+b)^2=a^2+2ab+b^2$ et $(a-b)^2=a^2-2ab+b^2$
- $a^2-b^2=(a-b)(a+b)$
- $(a+b)^3=a^3+3a^2b+3ab^2+b^3$ et $(a-b)^3=a^3-3a^2b+3ab^2-b^3$
- $a^3-b^3=(a-b)(a^2+ab+b^2)$ et $a^3+b^3=(a+b)(a^2-ab+b^2)$

De gauche à droite on **développe**, de droite à gauche on **factorise**.

? Pour factoriser : cherche d'abord un facteur commun, puis une identité remarquable.

# Comparer des réels et encadrer
Pour comparer $a$ et $b$, on étudie le signe de $a-b$. On peut aussi comparer à un nombre intermédiaire (souvent $1$).

> Pour un réel $a$ strictement positif :
- si $0<a<1$, alors $a^2<a<\sqrt a$ et $\frac1a>1$ ;
- si $a>1$, alors $\sqrt a<a<a^2$ et $\frac1a<1$.

Règles des inégalités : on peut ajouter un même nombre aux deux membres, ou multiplier par un nombre **positif**. Deux nombres positifs sont rangés comme leurs carrés.

! Multiplier par un nombre négatif **change le sens** de l'inégalité. Prendre l'inverse de deux nombres strictement positifs aussi.

Exemple : si $1\le x\le4$, alors $-8\le-2x\le-2$, donc $-5\le3-2x\le1$.

# Les racines carrées
Pour $a\ge0$, $\sqrt a$ est le réel **positif** dont le carré est $a$.

> - $\sqrt{ab}=\sqrt a\sqrt b$ et $\sqrt{\frac ab}=\frac{\sqrt a}{\sqrt b}$ (avec $a\ge0$, $b>0$)
- $\sqrt{a^2}=|a|$

! En général $\sqrt{a+b}\ne\sqrt a+\sqrt b$. Par exemple $\sqrt{9+16}=5$, alors que $3+4=7$.

? Pour enlever une racine du dénominateur, on multiplie en haut et en bas par l'**expression conjuguée** : $$\frac{1}{\sqrt5-\sqrt3}=\frac{\sqrt5+\sqrt3}{(\sqrt5)^2-(\sqrt3)^2}=\frac{\sqrt5+\sqrt3}{2}$$

# La valeur absolue est une distance
Sur la droite graduée, $|a-b|$ est la distance entre les points d'abscisses $a$ et $b$. En particulier, $|x|$ est la distance de $x$ à $0$ : $|x|=x$ si $x\ge0$ et $|x|=-x$ si $x\le0$.

> Pour $r>0$ :
- $|x-c|=r$ équivaut à $x=c-r$ ou $x=c+r$ ;
- $|x-c|<r$ équivaut à $x\in\,]c-r\,;\,c+r[$ ;
- $|x-c|>r$ équivaut à $x<c-r$ ou $x>c+r$.

Exemple : $|x-3|\le2$ se lit « $x$ est à une distance d'au plus $2$ du nombre $3$ », donc $x\in[1\,;5]$.

# Valeurs approchées et écriture scientifique
- $a$ est une valeur approchée de $b$ à $10^{n}$ près si $|b-a|\le10^{n}$ ; **par défaut** si $a<b$, **par excès** si $a>b$.
- L'**écriture scientifique** est $a\times10^n$ avec $1\le|a|<10$ : un seul chiffre non nul avant la virgule.
- L'**ordre de grandeur** s'obtient en arrondissant $a$ à l'unité.

Exemple : $0,00372=3,72\times10^{-3}$, dont l'ordre de grandeur est $4\times10^{-3}$.
`, ex: LY.R`
# = Ensembles de nombres
Ce chapitre du manuel est fait d'activités numérotées : les voici toutes corrigées.

# Activité 1 | 7 | À quels ensembles appartient chaque nombre ?
On cherche le plus petit ensemble ; le nombre appartient alors à tous les suivants.

| Nombre | $\N$ | $\Z$ | $\D$ | $\Q$ | $\R$ |
| $2,5$ | | | ✗ | ✗ | ✗ |
| $12$ | ✗ | ✗ | ✗ | ✗ | ✗ |
| $-\frac23$ | | | | ✗ | ✗ |
| $\sqrt5$ | | | | | ✗ |
| $-\frac{63}{7}=-9$ | | ✗ | ✗ | ✗ | ✗ |
| $\pi$ | | | | | ✗ |
| $\frac58=0,625$ | | | ✗ | ✗ | ✗ |
| $\frac{\sqrt3}{7}$ | | | | | ✗ |

# Activité 2 | 7 | Vrai ou faux
a)
- $\sqrt3\in\D$ : **faux** (irrationnel). $\frac58\in\D$ : **vrai** ($0,625$).
- $-23\in\Q$ : **vrai**. $-23\in\Z$ : **vrai**.
- $\sqrt{36}\notin\N$ : **faux**, car $\sqrt{36}=6$. $6,13\notin\D$ : **faux**.
- $1,98\in\Q$ : **vrai** ($\frac{198}{100}$). $\sqrt7\in\Q$ : **faux**.
- $\frac3{11}\in\Q$ : **vrai**. $\frac{27}3\notin\N$ : **faux**, car $\frac{27}3=9$. $\frac29\in\D$ : **faux** ($0,222…$ ne s'arrête pas).

b) $\N\subset\D$ : **vrai**. $\Z\subset\Q$ : **vrai**. $\Q\subset\D$ : **faux** ($\frac13$ est rationnel mais pas décimal). $\Q\subset\R$ : **vrai**.

# Activité 3 | 7 | Sommes d'inverses égales à 1
1) $\frac12+\frac13+\frac16=\frac{3+2+1}6=1$. Chaque terme de la seconde somme est la moitié d'un terme de la première, donc $\frac14+\frac16+\frac1{12}=\frac12$.

2) $1=\frac12+\frac12$, et on vient de voir que $\frac12=\frac14+\frac16+\frac1{12}$. Donc $\frac12+\frac14+\frac16+\frac1{12}=1$ : on prend $2,\ 4,\ 6,\ 12$.

3) On divise l'égalité précédente par $2$ : $\frac14+\frac18+\frac1{12}+\frac1{24}=\frac12$. On ajoute $\frac12$ : les entiers $2,\ 4,\ 8,\ 12,\ 24$ conviennent. (Il y a d'autres réponses.)

# Activité 4 | 7 | Termes à enlever pour obtenir 1
D'après l'activité 3, $\frac12+\frac14+\frac16+\frac1{12}=1$. Il faut donc enlever $\frac18$ et $\frac1{10}$.

# Activité 5 | 8 | Deux fractions presque égales
1) Si on avait $a=b$, les produits en croix seraient égaux : $4009275\times489451=847754\times2314756$. Regardons seulement le chiffre des unités : à gauche $5\times1=5$, à droite $4\times6=24$, donc $4$. Les produits sont différents, donc $a\ne b$.

2) Une calculatrice affiche environ $1,732050808$ pour les deux nombres : elle ne les distingue pas à l'écran.

3) Même méthode.
- $51044217\times61000183$ se termine par $1$ ($7\times3=21$), mais $48357083\times64389876$ se termine par $8$ ($3\times6=18$). Donc $a\ne b$.
- $8621961\times3721272$ se termine par $2$, mais $673970\times47605467$ se termine par $0$. Donc $a\ne b$.

Là encore, l'affichage est le même pour les deux nombres. Moralité : une calculatrice ne prouve pas une égalité.

# Activité 6 | 8 | L'âge du vieillard
Numérateur : $\frac{6}{11}+3=\frac{39}{11}$, donc
$$2\times\left(\frac{-6}{11}\right)+\frac{39}{44}=\frac{-48+39}{44}=-\frac9{44}$$

Dénominateur : $\frac6{11}+2=\frac{28}{11}$, donc
$$\frac{-60}{816\times11}+\frac{28}{544\times11}=\frac{-120+84}{17952}=-\frac{36}{17952}$$

Quotient : $\frac{9}{44}\times\frac{17952}{36}=\frac{17952}{176}=102$. Le vieillard a **102 ans**.

# Activité 7 | 8 | Un produit télescopique
Chaque facteur s'écrit $1+\frac1k=\frac{k+1}k$. Le produit devient
$$\frac32\times\frac43\times\frac54\times\cdots\times\frac{2003}{2002}\times\frac{2004}{2003}=\frac{2004}2=1002$$
Tout se simplifie sauf le premier dénominateur et le dernier numérateur. Réponse : **1002**.

# = Proportionnalité et pourcentages

# Activité 8 | 8 | L'allongement d'un ressort
Coefficient de proportionnalité : $\frac9{15}=0,6$ mm par gramme. On multiplie la masse par $0,6$, ou on divise l'allongement par $0,6$.

| Masse (g) | $15$ | $50$ | $70$ | $80$ | $55$ | $145$ |
| Allongement (mm) | $9$ | $30$ | $42$ | $48$ | $33$ | $87$ |

# Activité 9 | 8 | Soldes et augmentations
1) Réduction : $32-20,4=11,6$ dinars. $\frac{11,6}{32}=0,3625$, soit **36,25 %**.

2) $\frac{10,5}{150}=0,07$, soit **7 %**.

3) $1,1\times1,2=1,32$ : l'augmentation globale est de **32 %** (l'article passe de 10 à 13,2 dinars).

4) Le prix est multiplié par $1,1$, puis par $1-t$, et on revient au départ : $1,1(1-t)=1$, d'où $t=1-\frac1{1,1}=\frac1{11}\approx0,0909$. La réduction est d'environ **9,1 %**.

# Activité 10 | 9 | Prix hors taxes et prix TTC
1) $58\times1,17=67,86$ dinars TTC.

2) $\frac{35,1}{1,17}=30$ dinars hors taxes.

# = Identités remarquables

# Activité 11 | 9 | Carrés et cubes avec des racines
a)
- $(3-\sqrt5)^2=9-6\sqrt5+5=14-6\sqrt5$
- $(2+a\sqrt3)^2=4+4a\sqrt3+3a^2$
- $(3\sqrt2-5\sqrt6)^2=18-30\sqrt{12}+150=168-60\sqrt3$
- $(2+a)^3=8+12a+6a^2+a^3$
- $(1-\sqrt5)^3=1-3\sqrt5+15-5\sqrt5=16-8\sqrt5$

b) On cherche à reconnaître un carré, puis on utilise $\sqrt{x^2}=|x|$.
- $\sqrt{14-6\sqrt5}=|3-\sqrt5|=3-\sqrt5$, car $3>\sqrt5$
- $\sqrt{3+2\sqrt2}=\sqrt{(1+\sqrt2)^2}=1+\sqrt2$
- $\sqrt{28+10\sqrt3}=\sqrt{(5+\sqrt3)^2}=5+\sqrt3$
- $\sqrt{21-8\sqrt5}=\sqrt{(4-\sqrt5)^2}=4-\sqrt5$, car $4>\sqrt5$

# Activité 12 | 9 | Calcul mental et conjecture
a) $11^2=(10+1)^2=121$ ; $19^2=(20-1)^2=361$ ; $29^2=(30-1)^2=841$.

b) Pour $n=1,2,3,4$, on trouve $x=25,\ 121,\ 361,\ 841$, c'est-à-dire $5^2,\ 11^2,\ 19^2,\ 29^2$.

c) Conjecture : $x$ est toujours un carré parfait. Démonstration : on regroupe $n(n+3)=n^2+3n$ et $(n+1)(n+2)=n^2+3n+2$. En posant $N=n^2+3n$ :
$$x=N(N+2)+1=N^2+2N+1=(N+1)^2=(n^2+3n+1)^2$$

# Activité 13 | 9 | Différences astucieuses
a) Posons $n=75895478$. L'expression vaut $n^2-(n-1)(n+1)=n^2-(n^2-1)=\mathbf{1}$.

b) $49+7=56=64-8$ ; $121+11=132=144-12$ ; $841+29=870=900-30$.

c) Oui. Pour tout $n$ : $(n+1)^2-(n+1)=(n+1)(n+1-1)=n(n+1)=n^2+n$.

# Activité 14 | 9 | Des nombres faits de 1
1) $9A=99\ldots9=10^n-1$ et $B=10^n+5$. Donc $B-9A=6$.

2) $B=9A+6$, d'où $A\times B+1=9A^2+6A+1=(3A+1)^2$ : c'est un carré parfait.

# = Comparaisons et encadrements

# Activité 15 | 9 | Comparer a, a² et √a
1) $(0,3)^2=0,09<0,3$.

2) a) $ABCD$ est un carré de côté $a$ : son aire est $a^2$. $ABEF$ est un rectangle de côtés $a$ et $1$ : son aire est $a$. b) Le carré est contenu dans le rectangle, donc $a^2<a$.

3) Si $0<a<1$, alors $a-a^2=a(1-a)>0$ (produit de deux positifs), donc $a>a^2$.

4) Si $a\ge1$, alors $1-a\le0$, donc $a-a^2\le0$ : $a\le a^2$, avec égalité pour $a=1$.

5) On applique ce qui précède à $\sqrt a$, dont le carré est $a$. Si $0<a<1$, alors $0<\sqrt a<1$ et $a<\sqrt a$. Si $a\ge1$, alors $\sqrt a\ge1$ et $a\ge\sqrt a$.

6)
- a) $0<\sqrt2-1<1$, donc $\sqrt2-1>(\sqrt2-1)^2$.
- b) $0<0,34<1$, donc $0,34<\sqrt{0,34}$.
- c) $\frac73>1$, donc $\sqrt{\frac73}<\frac73$.
- d) $0<\frac1{1+x^2}\le1$, donc $\sqrt{\frac1{1+x^2}}\ge\frac1{1+x^2}$, avec égalité seulement pour $x=0$.

# Activité 16 | 10 | La 100e décimale
On a $0<x<1$, donc $x<\sqrt x<1$. Le nombre $\sqrt x$ est compris entre $0,99\ldots9$ (cent fois le chiffre 9) et $1$ : ses cent premières décimales sont toutes des $9$. La centième est donc **9**.

# Activité 17 | 10 | Comparer a et 1/a
1) a) $B$ est sur $[OJ]$, donc $OB<OJ=1$. Comme $OA=a>1$, on a $OB<OA$. b) $(BI)\parallel(AJ)$, donc d'après Thalès $\frac{OB}{OJ}=\frac{OI}{OA}$, c'est-à-dire $OB=\frac1a$. Conclusion : si $a>1$, alors $\frac1a<a$.

2) Dans la figure 2, $OP=a$, $OQ=1$, $OP'=1$ et $(PP')\parallel(QQ')$. Thalès donne $\frac{OQ'}{OP'}=\frac{OQ}{OP}$, donc $OQ'=\frac1a$. Comme $OQ'>OP'=1>a$, si $0<a<1$, alors $\frac1a>a$.

# Activité 18 | 10 | Comparer sans calculer
On compare chaque fraction à $1$.
- a) $\frac{23}{21}>1$ et $\frac{86}{88}<1$, donc $\frac{23}{21}>\frac{86}{88}$.
- b) $\frac{0,062}{0,07}<1$ et $\frac{5,34}{4,29}>1$, donc la première est la plus petite.
- c) $1+\sqrt3>1$ et $0<2-\sqrt2<1$, donc la première est supérieure à $1$. $3+\sqrt5<3+2\sqrt5$, donc la seconde est inférieure à $1$. La première est la plus grande.

# Activité 19 | 10 | Encadrer des expressions
De $-2\le a\le3$, on tire :
- $2\le a+4\le7$ et $-4\le2a\le6$ ;
- $-3\le-a\le2$ (on multiplie par $-1$ : le sens change) ;
- $-9\le-3a\le6$, donc $-4\le-3a+5\le11$.

# Activité 20 | 10 | La largeur d'une pièce
Largeur $=\frac{\text{aire}}{\text{longueur}}$. Pour avoir le plus petit quotient, on divise la petite aire par la grande longueur, et inversement :
$$\frac{16,12}{5,3}\le\ell\le\frac{16,96}{5,2}\qquad\text{donc}\qquad3,04\le\ell\le3,27\ \text{(en mètres)}$$

# Activité 21 | 11 | L'inégalité 2xy ≤ x² + y²
1) Le grand carré a pour côté $x+y$. Les quatre triangles rectangles des coins ont chacun pour aire $\frac{xy}2$, soit $2xy$ en tout. Le carré bleu a pour aire $x^2+y^2$ (Pythagore). En repliant les quatre triangles vers l'intérieur, ils tiennent dans le carré bleu et laissent au centre un petit carré de côté $|x-y|$. Donc $x^2+y^2=2xy+(x-y)^2\ge2xy$.

2) a) Avec $y=\frac1x$ appliqué aux racines, ou directement : $x+\frac1x-2=\frac{x^2-2x+1}{x}=\frac{(x-1)^2}x\ge0$.

b) On remplace $x$ par $\frac xy$ dans le a) : $\frac xy+\frac yx\ge2$.

c) $(x+y)\left(\frac1x+\frac1y\right)=1+\frac xy+\frac yx+1\ge2+2=4$.

d) En développant : $3+\left(\frac ab+\frac ba\right)+\left(\frac ac+\frac ca\right)+\left(\frac bc+\frac cb\right)\ge3+2+2+2=9$.

# Activité 22 | 11 | Deux inégalités strictes
$a+b>a>0$, donc $\frac1{a+b}<\frac1a<\frac1a+\frac1b$.

Pour la seconde, on compare les carrés de deux nombres positifs : $(\sqrt a+\sqrt b)^2=a+b+2\sqrt{ab}>a+b=(\sqrt{a+b})^2$. Donc $\sqrt{a+b}<\sqrt a+\sqrt b$.

# Activité 23 | 11 | √2003 + √2005 et 2√2004
On compare les carrés. $(\sqrt{2003}+\sqrt{2005})^2=4008+2\sqrt{2003\times2005}$. Or $2003\times2005=2004^2-1<2004^2$, donc ce carré est inférieur à $4008+2\times2004=4\times2004=(2\sqrt{2004})^2$. Les deux nombres étant positifs, $\sqrt{2003}+\sqrt{2005}<2\sqrt{2004}$.

# Activité 24 | 11 | Moyenne arithmétique et moyenne géométrique
1) a) $AB=a+b$. $O$ est le centre du demi-cercle, donc $OC=\frac{a+b}2$.

b) $OH=|AO-AH|=\left|\frac{a+b}2-a\right|=\frac{|b-a|}2$.

c) Dans $OHC$ rectangle en $H$ : $CH^2=OC^2-OH^2=\frac{(a+b)^2-(b-a)^2}4=\frac{4ab}4=ab$, donc $CH=\sqrt{ab}$.

d) L'hypoténuse est le plus grand côté : $OC\ge CH$, donc $\frac{a+b}2\ge\sqrt{ab}$. Par le calcul : $\frac{a+b}2-\sqrt{ab}=\frac{(\sqrt a-\sqrt b)^2}2\ge0$.

2) $a+b\ge2\sqrt{ab}$, $b+c\ge2\sqrt{bc}$ et $c+a\ge2\sqrt{ca}$. On multiplie ces inégalités entre nombres positifs :
$$(a+b)(b+c)(c+a)\ge8\sqrt{a^2b^2c^2}=8abc$$

# Activité 25 | 11 | Un point à l'intérieur d'un triangle
1) a) $M$ est sur $[BI]$, donc $BM+MI=BI$. Dans le triangle $ABI$ : $BI\le AB+AI$. Dans le triangle $MIC$ : $MC\le MI+IC$.

b) On additionne : $BM+MI+MC\le AB+AI+MI+IC$. On retire $MI$, et $AI+IC=AC$ car $I\in[AC]$ : $MB+MC\le AB+AC$.

2) Le raisonnement est le même en changeant de sommet : avec le point d'intersection de $(AM)$ et $(BC)$, on obtient $MA+MB\le CA+CB$ ; avec celui de $(CM)$ et $(AB)$, on obtient $MA+MC\le BA+BC$.

# Activité 26 | 12 | Diagonales et périmètre d'un quadrilatère
$O$ est l'intersection des diagonales.

a) $AB\le AO+OB$ et $DC\le DO+OC$. En additionnant : $AB+DC\le(AO+OC)+(BO+OD)=AC+BD$.

b) De même avec les triangles $AOD$ et $BOC$ : $AD+BC\le AC+BD$.

c) On additionne a) et b) : $2(AC+BD)\ge2p$, donc $AC+BD\ge p$. D'autre part $AC\le AB+BC$ et $AC\le AD+DC$, donc $2AC\le2p$ et $AC\le p$. De même $BD\le p$. Ainsi $p\le AC+BD\le2p$.

# = Les radicaux

# Activité 27 | 12 | Supprimer les racines du dénominateur
- $\frac1{3+\sqrt2}=\frac{3-\sqrt2}{9-2}=\frac{3-\sqrt2}7$
- $\frac1{\sqrt7+\sqrt2}=\frac{\sqrt7-\sqrt2}{5}$
- $\frac{\sqrt7+2}{\sqrt5}=\frac{\sqrt{35}+2\sqrt5}5$
- $\frac{-\sqrt3}{\sqrt6-\sqrt2}=\frac{-\sqrt3(\sqrt6+\sqrt2)}4=-\frac{3\sqrt2+\sqrt6}4$
- $\frac{2+\sqrt{11}}{\sqrt{13}-2\sqrt5}=\frac{(2+\sqrt{11})(\sqrt{13}+2\sqrt5)}{13-20}=-\frac{(2+\sqrt{11})(\sqrt{13}+2\sqrt5)}7$

# Activité 28 | 12 | Élever au carré pour simplifier
a) $A^2=(9-4\sqrt5)+(9+4\sqrt5)+2\sqrt{(9-4\sqrt5)(9+4\sqrt5)}=18+2\sqrt{81-80}=20$. Comme $A>0$, $A=\sqrt{20}=2\sqrt5$.

b) $B^2=14+2\sqrt{49-48}=16$ et $B>0$, donc $B=4$.

# Activité 29 | 12 | Retrouver l'entier caché
- $7+\sqrt a=9$, donc $\sqrt a=2$ et $a=4$.
- $b+\sqrt{36}=49$, donc $b=43$.
- $\sqrt{11+\sqrt{25}}=\sqrt{16}=4$ et $c=\sqrt{77+4}=9$.

# Activité 30 | 12 | Un entier qui se cache
$4-2\sqrt3=(\sqrt3-1)^2$ et $97-56\sqrt3=(7-4\sqrt3)^2$. Comme $\sqrt3>1$ et $7>4\sqrt3$ (car $49>48$), le nombre vaut $4(\sqrt3-1)+(7-4\sqrt3)=3$. **Oui**, c'est l'entier $3$.

# Activité 31 | 12 | Points alignés
$AB=4\sqrt3$, $BC=9\sqrt3$ et $AC=5\sqrt3$. On constate que $AB+AC=9\sqrt3=BC$, donc $A$ appartient au segment $[BC]$ : les trois points sont alignés.

# Activité 32 | 12 | Aire d'un triangle dans un rectangle
1) Avec Pythagore : $MN=\sqrt{3^2+5^2}=\sqrt{34}$ ; $MC=\sqrt{7^2+7^2}=7\sqrt2$ (car $MB=7$) ; $NC=\sqrt{2^2+10^2}=2\sqrt{26}$ (car $ND=2$).

Périmètre : $\sqrt{34}+7\sqrt2+2\sqrt{26}\approx25,9$.

Aire : on retire du rectangle les trois triangles rectangles : $70-\frac{3\times5}2-\frac{7\times7}2-\frac{2\times10}2=70-7,5-24,5-10=28$.

2) On place le triangle dans un rectangle, comme avant. On remarque que $13=2^2+3^2$, $74=7^2+5^2$ et $85=9^2+2^2$. Dans un rectangle de $9$ sur $5$, les trois triangles rectangles à retirer ont pour côtés $(2\,;3)$, $(7\,;5)$ et $(9\,;2)$ :
$$45-3-17,5-9=15,5$$

${LY.F({x: [0, 9], y: [0, 5], grille: 1, p: {P: [2, 0, "b"], Q: [0, 3, "g"], R: [9, 5, "d"]}, poly: [["PQR", "b"]], s: [[[0, 0], [9, 0], "g"], [[9, 0], [9, 5], "g"], [[9, 5], [0, 5], "g"], [[0, 5], [0, 0], "g"]], l: "PQ² = 13, PR² = 74, QR² = 85"})}

# Activité 33 | 13 | Une somme télescopique de racines
a) $(\sqrt{a+1}-\sqrt a)(\sqrt{a+1}+\sqrt a)=(a+1)-a=1$ : les deux nombres sont inverses.

b) Chaque terme $\frac1{\sqrt k+\sqrt{k+1}}$ vaut donc $\sqrt{k+1}-\sqrt k$. La somme est
$(\sqrt2-1)+(\sqrt3-\sqrt2)+\cdots+(\sqrt{100}-\sqrt{99})=\sqrt{100}-1=9$.

c) La somme vaut $\sqrt{n+1}-1$. On veut $\sqrt{n+1}\ge101$, soit $n+1\ge10201$. Le plus petit entier est $n=10200$.

# Activité 34 | 13 | La formule de Héron
1) $18^2+24^2=324+576=900=30^2$ : le triangle est rectangle. Son aire est $\frac{18\times24}2=216\ \text{cm}^2$.

2) a) $p=36$ et $\sqrt{36\times18\times12\times6}=\sqrt{46656}=216$. On retrouve le même résultat.

b) $p=\frac{14+15+27}2=28$ et l'aire vaut $\sqrt{28\times14\times13\times1}=\sqrt{5096}=14\sqrt{26}\approx71,4\ \text{cm}^2$.

# = Développer et factoriser

# Activité 35 | 13 | Développer et réduire (1)
- $A=x^2+x-2$
- $B=4x^2-12ax+9a^2-12ax=4x^2-24ax+9a^2$
- $C=a^2\sqrt5+5ab-ab-b^2\sqrt5=\sqrt5(a^2-b^2)+4ab$
- $D=ab-ac+bc-ab+ac-bc=0$
- $E=a^2+b^2+c^2$ (tous les produits se simplifient)
- $F=xy+yz+zx-x^2-y^2-z^2$
- $G=(-2x^2+7x-6)-5x+4x^2=2x^2+2x-6$

# Activité 36 | 13 | Développer et réduire (2)
- $A=x^3-3x^2+3x-1-3x^2-3x=x^3-6x^2-1$
- $B=4x^2+12x+9+9x^2-12x+4=13x^2+13$
- $C=2\left(3\times(2x)^2\times3y+(3y)^3\right)=72x^2y+54y^3$
- $D=4a^2-8ab+4b^2-3b^2+18ab-27a^2=-23a^2+10ab+b^2$

# Activité 37 | 13 | Factoriser
- $A=(5x-3)(5x+3)$
- $B=3(x-2)+(x-2)^2=(x-2)(x+1)$
- $C=[(2x-1)-(1-x)][(2x-1)+(1-x)]=x(3x-2)$
- $D=(5x-3)^2$
- $E=x^3-4^3=(x-4)(x^2+4x+16)$
- $F=2^3+(3x)^3=(2+3x)(4-6x+9x^2)$
- $G=(2x-1)(2x+1)-(2x-1)(3x+7)=(2x-1)(-x-6)=-(2x-1)(x+6)$

# Activité 38 | 13 | Deux façons d'écrire A − B
1) $A=(4x-1)[(4x-1)-(3x-6)]=(4x-1)(x+5)$.

$B=(1-3x)(1+3x)+2(x-2)(3x-1)=(3x-1)[-(1+3x)+2x-4]=-(3x-1)(x+5)$.

$A-B=(x+5)[(4x-1)+(3x-1)]=(x+5)(7x-2)$.

2) $A=4x^2+19x-5$ ; $B=-3x^2-14x+5$ ; $A-B=7x^2+33x-10$.

3) On reconnaît $A-B$ : $7x^2+33x-10=(x+5)(7x-2)$.

# Activité 39 | 14 | Démontrer des égalités
1) a) On reconnaît $(X+Y)(X-Y)$ avec $X=a^2+1$ et $Y=a\sqrt2$ : $(a^2+1)^2-2a^2=a^4+1$.

b) $(t-3)(t-5)=t^2-5t-3t+15=t^2-8t+15$.

c) $4y^2+16-16y+4y^2=8y^2-16y+16$ et $8(y-1)^2+8=8y^2-16y+8+8$ : c'est la même chose.

2) a) $2+\frac4{x+1}=\frac{2(x+1)+4}{x+1}=\frac{2x+6}{x+1}$.

b) $(1+\sqrt x)^2=1+2\sqrt x+x$ et $1+\sqrt x>0$, donc $\sqrt{1+x+2\sqrt x}=1+\sqrt x$.

# Activité 40 | 14 | Trois essais ne font pas une preuve
1) a) $A(0)=B(0)=C(0)=2$ ; $A(1)=B(1)=C(1)=4$ ; $A(-1)=B(-1)=C(-1)=0$.

b) Non. Par exemple $A(2)=8-4+4+2=10$ alors que $B(2)=3\times4=12$.

2) a) $B(x)=x^3-x^2+2x+x^2-x+2=x^3+x+2$. Donc $A(x)-B(x)=-x|x|+x=x(1-|x|)$.

b) Ce produit est nul si et seulement si $x=0$ ou $|x|=1$, c'est-à-dire $x\in\{-1\,;0\,;1\}$.

3) Le développement du 2) a) donne exactement $B(x)=x^3+x+2=C(x)$ pour tout réel $x$.

# = Valeur absolue

# Activité 41 | 14 | Écrire sans valeur absolue
1) a) $\sqrt5>2$, donc $|\sqrt5-2|=\sqrt5-2$. b) $\sqrt3<2$, donc $|\sqrt3-2|=2-\sqrt3$. c) $(1+\sqrt3)^2=4+2\sqrt3<8=(2\sqrt2)^2$, donc $1+\sqrt3<2\sqrt2$ et la valeur absolue vaut $2\sqrt2-1-\sqrt3$.

2) a) $x+2=3$ ou $x+2=-3$ : $x=1$ ou $x=-5$.

b) $1-\sqrt2<0$, et une valeur absolue n'est jamais négative : **aucune solution**.

c) $2x+1=3-x$ donne $x=\frac23$ ; $2x+1=-(3-x)$ donne $x=-4$.

# Activité 42 | 14 | Inéquations avec valeur absolue
1) $a-2\ge0$ et $a-3\le0$, donc l'expression vaut $(a-2)+(3-a)=1$.

2) a) $-1<x-1<1$, donc $x\in\,]0\,;2[$.

b) $3-2x\ge\frac12$ ou $3-2x\le-\frac12$, donc $x\le\frac54$ ou $x\ge\frac74$ : $\left]-\infty\,;\frac54\right]\cup\left[\frac74\,;+\infty\right[$.

c) $x\sqrt2+1>1+\sqrt2$ donne $x>1$. $x\sqrt2+1<-1-\sqrt2$ donne $x\sqrt2<-2-\sqrt2$, soit $x<-\sqrt2-1$. Ensemble : $]-\infty\,;-1-\sqrt2[\,\cup\,]1\,;+\infty[$.

# Activité 43 | 14 | Distances sur une droite graduée
1) Valeurs utiles pour placer les points : $\sqrt2\approx1,41$ ; $3+\sqrt2\approx4,41$ ; $1-\sqrt2\approx-0,41$.

${LY.F({x: [-4, 6], y: [-0.6, 0.8], p: {B: [-3, 0], E: [-0.41, 0], O: [0, 0, "b"], I: [1, 0, "b"], C: [1.414, 0], A: [2, 0], D: [4.414, 0]}, s: [[[-4, 0], [6, 0], "g"]]})}

2) $AB=|-3-2|=5$ ; $AC=2-\sqrt2$ ; $CD=3$ ; $IC=\sqrt2-1$ ; $IE=|1-\sqrt2-1|=\sqrt2$.

3) $|x-2|=5$ donne $x=7$ ou $x=-3$. Il y a deux points : le point d'abscisse $7$ et le point $B$.

# = Valeurs approchées et ordres de grandeur

# Activité 44 | 15 | Tableau de valeurs approchées
$\sqrt5\approx2,236067977$ ; $\sin85°\approx0,996194698$ ; $\pi\approx3,141592654$.

| Valeur approchée | $\sqrt5$ | $\sin85°$ | $\pi$ |
| à $10^{-2}$ par défaut | $2,23$ | $0,99$ | $3,14$ |
| à $10^{-2}$ par excès | $2,24$ | $1,00$ | $3,15$ |
| arrondi à $10^{-2}$ | $2,24$ | $1,00$ | $3,14$ |
| à $10^{-3}$ par défaut | $2,236$ | $0,996$ | $3,141$ |
| à $10^{-3}$ par excès | $2,237$ | $0,997$ | $3,142$ |
| arrondi à $10^{-3}$ | $2,236$ | $0,996$ | $3,142$ |

# Activité 45 | 15 | Valeurs approchées à 10⁻⁵ près
| Nombre | par défaut | par excès | arrondi |
| $10,419484076$ | $10,41948$ | $10,41949$ | $10,41948$ |
| $\sqrt6\approx2,4494897$ | $2,44948$ | $2,44949$ | $2,44949$ |
| $\cos23°\approx0,9205049$ | $0,92050$ | $0,92051$ | $0,92050$ |
| $\frac{2006}{2005}\approx1,0004988$ | $1,00049$ | $1,00050$ | $1,00050$ |

# Activité 46 | 15 | Une bonne approximation
$(1+10^{-3})^2=1+2\times10^{-3}+10^{-6}$. L'écart avec $1+2\times10^{-3}$ est exactement $10^{-6}$ : c'est bien une valeur approchée à $10^{-6}$ près (par défaut).

# Activité 47 | 15 | Écriture scientifique
| Nombre | Écriture scientifique | Ordre de grandeur |
| $78,3548$ | $7,83548\times10$ | $8\times10$ |
| $0,5423100$ | $5,4231\times10^{-1}$ | $5\times10^{-1}$ |
| $-425462,12$ | $-4,2546212\times10^{5}$ | $-4\times10^{5}$ |
| $0,0007845$ | $7,845\times10^{-4}$ | $8\times10^{-4}$ |

# Activité 48 | 16 | Les grains de sable du Sahara
$8$ millions de km² $=8\times10^6\times10^6\ \text{m}^2=8\times10^{12}\ \text{m}^2$. Nombre de grains : $8\times10^{12}\times2\times10^9=1,6\times10^{22}$. Ordre de grandeur : $2\times10^{22}$.

# Activité 49 | 16 | Combien de fois la Tunisie ?
$\frac{5,10\times10^8}{1,62\times10^5}\approx3,148\times10^3$ : il en faudrait environ **3 150**.

# Activité 50 | 16 | La lumière du Soleil
a) $\frac{150\times10^6}{3\times10^5}=500$ secondes, soit **8 minutes 20 secondes**.

b) Une année compte $365\times24\times3600=31\,536\,000$ s. Distance : $3\times10^5\times3,1536\times10^7\approx9,46\times10^{12}$ km, soit environ $9,5\times10^{12}$ km.

# Activité 51 | 16 | Les globules rouges
1) $6$ litres $=6\times10^6\ \text{mm}^3$. Nombre de globules : $6\times10^6\times4,5\times10^6=2,7\times10^{13}$.

2) $2,7\times10^{13}\times3\times10^{-6}\ \text{m}=8,1\times10^7\ \text{m}=81\,000$ km : environ deux fois le tour de la Terre !

3) a) Cylindre de rayon $3,5\,\mu$ et de hauteur $3\,\mu$. Aire totale : $2\pi r^2+2\pi rh=2\times\frac{22}7\times3,5\times(3,5+3)=143\ \mu^2$, soit $1,43\times10^{-10}\ \text{m}^2$.

b) $1,43\times10^{-10}\times2,7\times10^{13}=3\,861\ \text{m}^2$.
`});
