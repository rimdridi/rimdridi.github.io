LY.page({id: "t2-05", cours: LY.R`
# Sinus et cosinus d'un angle de 0 à 180°
On se place dans un repère orthonormé, sur le **demi-cercle** de centre $O$ et de rayon $1$ situé au-dessus de l'axe des abscisses. À chaque réel $x$ de $[0\,;\pi]$ correspond un point $M$ tel que $\widehat{IOM}=x$ radians.

> $\cos x$ est l'abscisse de $M$ et $\sin x$ est son ordonnée.

${LY.F({x: [-1.4, 1.5], y: [-0.25, 1.25], axes: 1, u: 130, f: [["Math.sqrt(Math.max(0,1-x*x))", "b", -1, 1]], p: {O: [0, 0, "b"], I: [1, 0, "b"], M: [-0.6, 0.8, "h"]}, s: [["O", "M", "r"], ["M", [-0.6, 0], "v-"], ["M", [0, 0.8], "v-"]], t: [[-0.6, -0.12, "cos x", "v"], [0.22, 0.8, "sin x", "v"]], l: "Ici l'angle est obtus : le cosinus est négatif, le sinus reste positif."})}

- Pour tout $x$ de $[0\,;\pi]$ : $0\le\sin x\le1$ et $-1\le\cos x\le1$.
- Angle aigu : cosinus positif. Angle obtus : cosinus négatif.

On définit aussi $\tan x=\frac{\sin x}{\cos x}$ si $x\ne\frac\pi2$, et $\cot x=\frac{\cos x}{\sin x}$ si $x\ne0$ et $x\ne\pi$.

# Les valeurs à connaître
| $x$ | $0$ | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ | $\pi$ |
| $\sin x$ | $0$ | $\frac12$ | $\frac{\sqrt2}2$ | $\frac{\sqrt3}2$ | $1$ | $0$ |
| $\cos x$ | $1$ | $\frac{\sqrt3}2$ | $\frac{\sqrt2}2$ | $\frac12$ | $0$ | $-1$ |
| $\tan x$ | $0$ | $\frac{\sqrt3}3$ | $1$ | $\sqrt3$ | non définie | $0$ |
| $\cot x$ | non définie | $\sqrt3$ | $1$ | $\frac{\sqrt3}3$ | $0$ | non définie |

? Pour retenir la ligne des sinus : $\frac{\sqrt0}2,\ \frac{\sqrt1}2,\ \frac{\sqrt2}2,\ \frac{\sqrt3}2,\ \frac{\sqrt4}2$. Celle des cosinus se lit à l'envers.

# Les relations entre sin, cos, tan et cot
> $$\cos^2x+\sin^2x=1$$ $$1+\tan^2x=\frac1{\cos^2x}\qquad 1+\cot^2x=\frac1{\sin^2x}$$

La première est le théorème de Pythagore dans le demi-cercle. Les deux autres s'obtiennent en la divisant par $\cos^2x$, puis par $\sin^2x$.

? Pour calculer $\cos x$ connaissant $\sin x$ : trouver $\cos^2x=1-\sin^2x$, puis choisir le signe selon que l'angle est aigu ou obtus.

# Angles complémentaires, angles supplémentaires
> **Complémentaires** (somme $\frac\pi2$) : sinus et cosinus s'échangent. $$\cos\left(\frac\pi2-x\right)=\sin x\qquad\sin\left(\frac\pi2-x\right)=\cos x\qquad\tan\left(\frac\pi2-x\right)=\cot x$$

> **Supplémentaires** (somme $\pi$) : même sinus, le reste change de signe. $$\sin(\pi-x)=\sin x\qquad\cos(\pi-x)=-\cos x\qquad\tan(\pi-x)=-\tan x$$

Exemple : $\frac{5\pi}6=\pi-\frac\pi6$, donc $\sin\frac{5\pi}6=\frac12$ et $\cos\frac{5\pi}6=-\frac{\sqrt3}2$.

! Dans $[0\,;\pi]$, l'équation $\sin x=k$ avec $0\le k<1$ a **deux** solutions, $\alpha$ et $\pi-\alpha$. L'équation $\cos x=k$ n'en a qu'une.

# Aire d'un triangle et loi des sinus
Dans un triangle $ABC$ on note $a=BC$, $b=AC$, $c=AB$ : chaque côté porte la lettre du sommet opposé. $S$ est l'aire et $R$ le rayon du cercle circonscrit.

> $$S=\frac12\,bc\sin\widehat A=\frac12\,ac\sin\widehat B=\frac12\,ab\sin\widehat C$$

> **Loi des sinus** : $$\frac a{\sin\widehat A}=\frac b{\sin\widehat B}=\frac c{\sin\widehat C}=2R=\frac{abc}{2S}$$

# Le théorème d'El-Kashi
> $$a^2=b^2+c^2-2bc\cos\widehat A$$ et de même $b^2=a^2+c^2-2ac\cos\widehat B$, $c^2=a^2+b^2-2ab\cos\widehat C$.

Si $\widehat A=\frac\pi2$, le cosinus est nul et on retrouve Pythagore.

? **Que choisir ?**
- Deux côtés et l'angle entre eux, ou les trois côtés : El-Kashi.
- Un côté et deux angles : loi des sinus.

Exemple : avec $b=5$, $c=8$ et $\widehat A=60°$, on a $a^2=25+64-80\times\frac12=49$, donc $a=7$.

# Triangles isométriques
Deux triangles sont **isométriques** si leurs côtés sont deux à deux égaux. Il suffit de l'un de ces trois cas :
- un côté égal, compris entre deux angles respectivement égaux ;
- un angle égal, compris entre deux côtés respectivement égaux ;
- trois côtés respectivement égaux.

! Trois angles égaux ne suffisent pas : les triangles ont alors la même forme, mais pas forcément la même taille.

# Relations métriques dans le triangle rectangle
$ABC$ est rectangle en $A$ et $H$ est le pied de la hauteur issue de $A$.

${LY.F({x: [-0.6, 5.6], y: [-0.6, 3], u: 60, p: {B: [0, 0, "b"], C: [5, 0, "b"], A: [1.8, 2.4, "h"], H: [1.8, 0, "b"]}, s: [["A", "H", "r"]], poly: [["ABC", "b"]]})}

> - $BC^2=AB^2+AC^2$
> - $AH\times BC=AB\times AC$ (deux façons d'écrire le double de l'aire)
> - $AH^2=HB\times HC$
> - $AB^2=BH\times BC$ et $AC^2=CH\times CB$
`, ex: LY.R`
# = Assimiler

# 1 | 83 | Retrouver un angle
a) $\cos x=-\frac12$ : comme $\cos\frac\pi3=\frac12$, on prend le supplémentaire. $x=\pi-\frac\pi3=\frac{2\pi}3$.

b) $\sin x=\frac{\sqrt3}2$ : $x=\frac\pi3$ ou $x=\pi-\frac\pi3=\frac{2\pi}3$.

c) $\cos^2x=\frac34$ donne $\cos x=\frac{\sqrt3}2$ ou $\cos x=-\frac{\sqrt3}2$ : $x=\frac\pi6$ ou $x=\frac{5\pi}6$.

# 2 | 83 | Sommes de cosinus et de sinus
On remarque que $\frac{11\pi}{12}=\pi-\frac\pi{12}$ et $\frac{7\pi}{12}=\pi-\frac{5\pi}{12}$.

a) $\cos\frac{11\pi}{12}=-\cos\frac\pi{12}$ et $\cos\frac{7\pi}{12}=-\cos\frac{5\pi}{12}$. La somme vaut $0$.

b) $\sin\frac{11\pi}{12}=\sin\frac\pi{12}$ et $\sin\frac{7\pi}{12}=\sin\frac{5\pi}{12}$. L'expression vaut $0$.

# 3 | 83 | Angles complémentaires
$\frac\pi{12}+\frac{5\pi}{12}=\frac\pi2$, donc $\cos\frac\pi{12}=\sin\frac{5\pi}{12}$ et $\cos\frac{5\pi}{12}=\sin\frac\pi{12}$. Tout se simplifie : l'expression vaut $0$.

# 4 | 83 | Équations avec tan et cot
a) $\tan x=-\frac1{\sqrt3}=-\frac{\sqrt3}3$. Comme $\tan\frac\pi6=\frac{\sqrt3}3$, on a $x=\pi-\frac\pi6=\frac{5\pi}6$.

b) $\cot^2x=1$, donc $\cot x=1$ ou $\cot x=-1$ : $x=\frac\pi4$ ou $x=\frac{3\pi}4$.

# 5 | 83 | Deux égalités
a) $(\cos x+\sin x)^2=\cos^2x+2\cos x\sin x+\sin^2x=1+2\cos x\sin x$.

b) De même $(\cos x-\sin x)^2=1-2\cos x\sin x$. La somme des deux carrés est $1+1=2$.

# 6 | 83 | Tangentes
a) $\tan\frac{11\pi}{12}=-\tan\frac\pi{12}$ et $\tan\frac{7\pi}{12}=-\tan\frac{5\pi}{12}$. La somme vaut $0$.

b) $\frac\pi{10}+\frac{2\pi}5=\frac\pi2$, donc $\tan\frac{2\pi}5=\cot\frac\pi{10}$. Le produit vaut $\tan\frac\pi{10}\times\cot\frac\pi{10}=1$.

# 7 | 83 | Calculer les autres lignes
a) $\cos^2x=1-\frac{25}{169}=\frac{144}{169}$ et l'angle est aigu, donc $\cos x=\frac{12}{13}$. Puis $\tan x=\frac5{12}$ et $\cot x=\frac{12}5$.

b) $\tan a<0$ : l'angle est obtus, son cosinus est négatif. $\frac1{\cos^2a}=1+5=6$, donc $\cos a=-\frac1{\sqrt6}=-\frac{\sqrt6}6$. Puis $\sin a=\tan a\times\cos a=\frac{\sqrt5}{\sqrt6}=\frac{\sqrt{30}}6$.

c) $\frac1{\sin^2\alpha}=1+\frac9{16}=\frac{25}{16}$, donc $\sin\alpha=\frac45$ (un sinus est positif sur $[0\,;\pi]$). Puis $\cos\alpha=\cot\alpha\times\sin\alpha=\frac34\times\frac45=\frac35$.

# 8 | 83 | Valeurs exactes pour π/12
**1)** On trace $[BC]$ de longueur $8$ et le demi-cercle de diamètre $[BC]$. La demi-droite issue de $B$ qui fait un angle de $15°$ avec $[BC)$ recoupe le demi-cercle en $A$ : le triangle est bien rectangle en $A$.

${LY.F({x: [-0.7, 8.7], y: [-0.9, 4.3], u: 48, p: {B: [0, 0, "b"], C: [8, 0, "b"], O: [4, 0, "b"], H: [7.464, 0, "b"], A: [7.464, 2, "d"]}, f: [["Math.sqrt(Math.max(0,16-(x-4)*(x-4)))", "g-", 0, 8]], s: [["O", "A", "v"], ["A", "H", "r"]], poly: [["ABC", "b"]]})}

**2) a)** $O$ est le centre du cercle circonscrit, donc $OA=OB=4$. Le triangle $AOB$ est isocèle, d'où $\widehat{AOH}=2\times\frac\pi{12}=\frac\pi6$. Comme $\widehat{AHO}=\frac\pi2$, il reste $\widehat{OAH}=\frac\pi3$.

**b)** $OH=4\cos\frac\pi6=2\sqrt3$ et $AH=4\sin\frac\pi6=2$.

$BH=4+2\sqrt3$, donc $AB^2=BH\times BC=32+16\sqrt3$. Or $(2\sqrt6+2\sqrt2)^2=24+8+8\sqrt{12}=32+16\sqrt3$. Ainsi $AB=2\sqrt6+2\sqrt2$.

- $\cos\frac\pi{12}=\frac{AB}{BC}=\frac{\sqrt6+\sqrt2}4$
- $\sin\frac\pi{12}=\frac{AH}{AB}=\frac1{\sqrt6+\sqrt2}=\frac{\sqrt6-\sqrt2}4$
- $\tan\frac\pi{12}=\frac{AH}{BH}=\frac1{2+\sqrt3}=2-\sqrt3$

**3) a)** $\frac{5\pi}{12}$ est le complémentaire : $\cos\frac{5\pi}{12}=\frac{\sqrt6-\sqrt2}4$, $\sin\frac{5\pi}{12}=\frac{\sqrt6+\sqrt2}4$, $\tan\frac{5\pi}{12}=\frac1{2-\sqrt3}=2+\sqrt3$.

**b)** $\frac{11\pi}{12}$ est le supplémentaire : $\cos\frac{11\pi}{12}=-\frac{\sqrt6+\sqrt2}4$, $\sin\frac{11\pi}{12}=\frac{\sqrt6-\sqrt2}4$, $\tan\frac{11\pi}{12}=\sqrt3-2$.

# 9 | 83 | Construire un angle
a) On trace un angle droit de sommet $H$, on place $K$ sur un côté avec $HK=5$, puis on coupe l'autre côté par le cercle de centre $K$ et de rayon $13$ : on obtient $A$ avec $AK=13$. Alors $\sin\widehat{HAK}=\frac5{13}$. L'angle supplémentaire convient aussi : il y a deux réponses.

b) La tangente est négative, l'angle est obtus. On construit un triangle rectangle en $H$ avec $AH=1$ et $HK=5$, donc $\tan\widehat{HAK}=5$. On prolonge $[HA]$ au-delà de $A$ : l'angle supplémentaire de $\widehat{HAK}$ a pour tangente $-5$.

c) Triangle rectangle en $H$ avec $AH=1$ et $AK=3$ : $\cos\widehat{HAK}=\frac13$. L'angle est unique.

# 10 | 84 | Aire avec un angle de 60°
$S=\frac12\times7\times9\times\sin60°=\frac{63}2\times\frac{\sqrt3}2=\frac{63\sqrt3}4\approx27,28$.

# 11 | 84 | Côté et aire avec un angle de 120°
a) $BC^2=8^2+7^2-2\times8\times7\times\left(-\frac12\right)=64+49+56=169$, donc $BC=13$.

b) $S=\frac12\times8\times7\times\frac{\sqrt3}2=14\sqrt3\approx24,25$.

# 12 | 84 | Trois côtés connus
$81=25+36-60\cos\widehat A$, donc $\cos\widehat A=-\frac{20}{60}=-\frac13$. La calculatrice donne $\widehat A\approx109°$.

# 13 | 84 | Triangle rectangle 3, 4, 5
- $BC=\sqrt{9+16}=5$
- $AH=\frac{AB\times AC}{BC}=\frac{12}5=2,4$
- $BH=\frac{AB^2}{BC}=\frac95=1,8$
- $CH=\frac{AC^2}{BC}=\frac{16}5=3,2$ (et l'on vérifie $1,8+3,2=5$)

# 14 | 84 | Remonter aux côtés
$AH^2=HB\times HC$ donne $HC=\frac4{2,5}=1,6$, donc $BC=2,5+1,6=4,1$.

- $AB^2=BH\times BC=2,5\times4,1=10,25$ : $AB=\frac{\sqrt{41}}2\approx3,2$
- $AC^2=CH\times CB=1,6\times4,1=6,56$ : $AC=\frac{2\sqrt{41}}5\approx2,56$

Contrôle : $10,25+6,56=16,81=4,1^2$.

# = Exercices et problèmes : appliquer

# 1 | 89 | Équations avec sin et cos
a) Produit nul : $\cos x=-1$, donc $x=\pi$ ; ou $\sin^2x=\frac14$, donc $\sin x=\frac12$ (le sinus est positif) et $x=\frac\pi6$ ou $\frac{5\pi}6$. $$S=\left\{\frac\pi6\,;\frac{5\pi}6\,;\pi\right\}$$

b) On pose $X=\cos x$ : $4X^2-2(\sqrt3-1)X-\sqrt3=0$. $\Delta'=(\sqrt3-1)^2+4\sqrt3=(\sqrt3+1)^2$. Donc $X=\frac{\sqrt3-1+\sqrt3+1}4=\frac{\sqrt3}2$ ou $X=\frac{\sqrt3-1-\sqrt3-1}4=-\frac12$. $$S=\left\{\frac\pi6\,;\frac{2\pi}3\right\}$$

c) On pose $X=\sin x$ : $2X^2-3X+1=0$ a pour racines $1$ et $\frac12$. $$S=\left\{\frac\pi6\,;\frac\pi2\,;\frac{5\pi}6\right\}$$

# 2 | 89 | Équations avec cot et tan
a) L'équation a un sens pour $0<x<\pi$. $4+5\sin x=0$ est impossible car $\sin x>0$. Reste $\cot^2x=3$, soit $\cot x=\sqrt3$ ou $\cot x=-\sqrt3$. $$S=\left\{\frac\pi6\,;\frac{5\pi}6\right\}$$

b) L'équation a un sens pour $x\ne\frac\pi2$. On cherche deux nombres de somme $1+\sqrt3$ et de produit $\sqrt3$ : ce sont $1$ et $\sqrt3$. Donc $\tan x=1$ ou $\tan x=\sqrt3$. $$S=\left\{\frac\pi4\,;\frac\pi3\right\}$$

# 3 | 89 | Démontrer des identités
a) On reconnaît $(\cos^2x+\sin^2x)^2=1^2=1$.

b) $4\sin^2x+3\cos^2x=4(1-\cos^2x)+3\cos^2x=4-\cos^2x=(2-\cos x)(2+\cos x)$.

c) $4\cos^2x+3\sin^2x=\cos^2x+3(\cos^2x+\sin^2x)=3+\cos^2x$.

d) $\cos^8x-\sin^8x=(\cos^4x-\sin^4x)(\cos^4x+\sin^4x)$. Le quotient vaut donc $\cos^4x-\sin^4x=(\cos^2x-\sin^2x)(\cos^2x+\sin^2x)=\cos^2x-\sin^2x$.

e) Pour $x\ne\frac\pi2$ : le produit est $\frac1{\cos^2x}-\tan^2x=1+\tan^2x-\tan^2x=1$.

# 4 | 89 | Triangle rectangle
a) $AB^2=81-36=45$, donc $AB=3\sqrt5$.
- $\sin\widehat B=\frac{AC}{BC}=\frac23$ et $\cos\widehat B=\frac{AB}{BC}=\frac{\sqrt5}3$
- $\sin\widehat C=\frac{\sqrt5}3$ et $\cos\widehat C=\frac23$ (angles complémentaires)

b) $\widehat B\approx0,73$ rad et $\widehat C\approx0,84$ rad.

# 5 | 89 | Utiliser une hauteur
a) Dans $AHB$ : $AB=\frac3{\sin60°}=2\sqrt3$ et $BH=\frac3{\tan60°}=\sqrt3$. Dans $AHC$ : $AC=\frac3{\sin45°}=3\sqrt2$ et $CH=3$.

Les angles $\widehat B$ et $\widehat C$ sont aigus, donc $H$ est entre $B$ et $C$ : $BC=3+\sqrt3$.

${LY.F({x: [-0.6, 5.4], y: [-0.6, 3.5], u: 60, p: {B: [0, 0, "b"], C: [4.732, 0, "b"], A: [1.732, 3, "h"], H: [1.732, 0, "b"], P: [2.366, 2.366, "d"], Q: [1.183, 2.049, "g"]}, s: [["A", "H", "r"], ["B", "P", "v"], ["C", "Q", "o"]], poly: [["ABC", "b"]]})}

b) Dans $BPC$ rectangle en $P$ : $BP=BC\sin45°=\frac{(3+\sqrt3)\sqrt2}2=\frac{3\sqrt2+\sqrt6}2\approx3,35$.

Dans $BQC$ rectangle en $Q$ : $CQ=BC\sin60°=\frac{(3+\sqrt3)\sqrt3}2=\frac{3+3\sqrt3}2\approx4,1$.

# 6 | 89 | Angles de 45° et 105°
**1)** $\widehat A=105\times\frac\pi{180}=\frac{7\pi}{12}$ et $\widehat C=\pi-\frac\pi4-\frac{7\pi}{12}=\frac\pi6$.

**2) a)** Le point $H$ est entre $B$ et $C$, car $\widehat B$ et $\widehat C$ sont aigus. Comme $\widehat A$ est obtus, $K$ est à l'extérieur de $[AC]$.

${LY.F({x: [-0.8, 12.4], y: [-0.9, 6.2], u: 34, p: {B: [0, 0, "b"], C: [11.591, 0, "b"], A: [4.243, 4.243, "h"], H: [4.243, 0, "b"], K: [2.898, 5.019, "h"]}, s: [["A", "H", "r"], ["B", "K", "v"], ["A", "K", "g-"]], poly: [["ABC", "b"]]})}

**b)** $AH=6\sin45°=3\sqrt2$, puis $AC=\frac{AH}{\sin30°}=6\sqrt2$. $BH=6\cos45°=3\sqrt2$ et $HC=AC\cos30°=3\sqrt6$, donc $BC=3\sqrt2+3\sqrt6$.

**3)** $BK=BC\sin\widehat C=\frac{3\sqrt2+3\sqrt6}2\approx5,8$.

# 7 | 89 | L'échelle contre le mur
**1)** $BC=AB\cos65°=6\cos65°\approx2,54$ m.

**2)** $AC=6\sin65°\approx5,44$ m, donc $AD=7-5,44=1,56$ m environ.

# 8 | 89 | Reconnaître un triangle
$NH^2=MN^2-MH^2=12-9=3$, donc $NH=\sqrt3=HP$. Les points $N$ et $P$ sont distincts et à la même distance de $H$ sur la droite $(NP)$ : $H$ est le milieu de $[NP]$.

a) $\sin\widehat N=\frac{MH}{MN}=\frac3{2\sqrt3}=\frac{\sqrt3}2$, $\cos\widehat N=\frac{\sqrt3}{2\sqrt3}=\frac12$, $\tan\widehat N=\sqrt3$.

b) $MP^2=9+3=12$, donc $MP=2\sqrt3$. On trouve les mêmes valeurs : $\cos\widehat P=\frac12$, $\sin\widehat P=\frac{\sqrt3}2$, $\tan\widehat P=\sqrt3$.

c) $\widehat N=\widehat P=\frac\pi3$ : le triangle est **équilatéral**, de côté $2\sqrt3$.

# 9 | 89 | Un triangle isocèle et son cercle circonscrit
**1)** $\frac\pi6+\left(\widehat C+\frac\pi2\right)+\widehat C=\pi$ donne $2\widehat C=\frac\pi3$, donc $\widehat C=\frac\pi6$ et $\widehat B=\frac{2\pi}3$. Comme $\widehat A=\widehat C$, le triangle est isocèle en $B$.

**2)** $AB=BC$. Loi des sinus : $AC=BC\times\frac{\sin\frac{2\pi}3}{\sin\frac\pi6}=\sqrt3\,BC$. L'aire est $\frac12\,BA\times BC\times\sin\frac{2\pi}3=\frac{\sqrt3}4BC^2$.

**3)** $2R=\frac{BC}{\sin\frac\pi6}=2BC$, donc $R=BC$. Ainsi $OA=OC=BC=BA$.

${LY.F({x: [-2.4, 2.4], y: [-1.4, 1.5], u: 75, p: {A: [-1.732, 0, "g"], C: [1.732, 0, "d"], B: [0, 1, "h"], O: [0, -1, "b"]}, s: [["O", "A", "r"], ["O", "C", "r"], ["O", "B", "v-"]], poly: [["ABC", "b"]]})}

Les points $O$ et $B$ sont équidistants de $A$ et $C$. Le quadrilatère $OABC$ a quatre côtés égaux : c'est un losange. Ses diagonales $[AC]$ et $[OB]$ sont perpendiculaires et se coupent en leur milieu, donc $O$ et $B$ sont symétriques par rapport à $(AC)$.

# 10 | 89 | Angles proportionnels à 2, 3 et 4
La somme des parts est $9$, et une part vaut $\frac\pi9$ soit $20°$. Les angles sont $\frac{2\pi}9$, $\frac\pi3$ et $\frac{4\pi}9$, soit $40°$, $60°$ et $80°$.

# = Exercices et problèmes : maîtriser

# 11 | 90 | La formule sin(B + C)
**1)** Par la loi des sinus, $a=2R\sin\widehat A$, $b=2R\sin\widehat B$, $c=2R\sin\widehat C$. En notant $s_A,s_B,s_C$ les trois sinus, l'expression devient $$2R\,(s_As_B-s_As_C+s_Bs_C-s_Bs_A+s_Cs_A-s_Cs_B)=0$$

**2) a)** Si $\widehat B$ et $\widehat C$ sont aigus, $H\in[BC]$ et $BC=BH+HC$. Si $\widehat B$ est obtus, $BC=HC-BH$. Si $\widehat C$ est obtus, $BC=BH-HC$. (Si l'un des deux est droit, $H$ est ce sommet et la première formule reste vraie.)

**b)** Angles aigus : $BH=c\cos\widehat B$ et $HC=b\cos\widehat C$, donc $a=b\cos\widehat C+c\cos\widehat B$.

Si $\widehat B$ est obtus : $BH=c\cos(\pi-\widehat B)=-c\cos\widehat B$, et $a=HC-BH$ donne encore la même formule. Le cas $\widehat C$ obtus est identique.

**c)** On divise par $2R$ : $\sin\widehat A=\sin\widehat B\cos\widehat C+\sin\widehat C\cos\widehat B$. Or $\widehat A=\pi-(\widehat B+\widehat C)$, donc $\sin\widehat A=\sin(\widehat B+\widehat C)$.

# 12 | 90 | Côtés en progression arithmétique
**1)** $IJ=IK-r$ et $JK=IK+r$. Pythagore : $(IK+r)^2=IK^2+(IK-r)^2$, d'où $IK^2-4r\,IK=0$. Comme $IK\ne0$ : $IK=4r$, $IJ=3r$ et $JK=5r$.

**2)** $\sin\widehat K=\frac{IJ}{JK}=\frac35$, $\sin\widehat J=\frac{IK}{JK}=\frac45$ et $\sin\widehat I=1=\frac55$. Ce sont trois termes consécutifs d'une suite arithmétique de raison $a=\frac15$.

**3)** $\widehat J\approx53,1°$ et $\widehat K\approx36,9°$.

# 13 | 90 | Trouver l'hypoténuse
L'aire donne $AB\times AC=30,72$. De plus $\sin\widehat B+\sin\widehat C=\frac{AC+AB}{BC}=1,4$, donc $AB+AC=1,4\,BC$.

On élève au carré : $AB^2+AC^2+2AB\times AC=1,96\,BC^2$, c'est-à-dire $BC^2+61,44=1,96\,BC^2$. Donc $BC^2=\frac{61,44}{0,96}=64$ et $BC=8$.

# 14 | 90 | Trapèze rectangle
Soit $H$ le projeté orthogonal de $C$ sur $(AB)$. $AHCD$ est un rectangle, donc $HB=15-9=6$ et $CH=\sqrt{10^2-6^2}=8=AD$.

${LY.F({x: [-1, 16], y: [-1.3, 9.3], u: 30, p: {A: [0, 0, "b"], B: [15, 0, "b"], C: [9, 8, "h"], D: [0, 8, "h"], H: [9, 0, "b"]}, s: [["C", "H", "r-"], ["A", "C", "v"], ["B", "D", "o"]], poly: [["ABCD", "b"]]})}

a) $\cos\widehat B=\frac6{10}=0,6$, donc $\widehat B\approx53,1°$ et $\widehat C=180°-\widehat B\approx126,9°$.

b) $\tan\widehat{DAC}=\frac98$, donc $\widehat{DAC}\approx48°$. $\tan\widehat{ADB}=\frac{15}8$, donc $\widehat{ADB}\approx62°$.

$AC=\sqrt{8^2+9^2}=\sqrt{145}\approx12$ et $BD=\sqrt{8^2+15^2}=17$.

# 15 | 90 | Hauteurs d'un triangle isocèle
a) Les triangles $BHC$ et $CKB$ sont rectangles en $H$ et $K$. Donc $BH=BC\sin\widehat C$ et $CK=BC\sin\widehat B$. Or $\widehat B=\widehat C$, d'où $BH=CK$.

b) Dans un triangle isocèle, les hauteurs issues des deux sommets de la base ont la même longueur.

c) **Première façon** (Pythagore) : $CH^2=BC^2-BH^2=BC^2-CK^2=BK^2$, donc $CH=BK$.

**Deuxième façon** (triangles isométriques) : $BHC$ et $CKB$ ont le côté commun $[BC]$. Leurs angles en $C$ et $B$ sont égaux, leurs angles droits aussi, donc les troisièmes angles sont égaux. C'est le premier cas d'isométrie, d'où $CH=BK$.

# 16 | 90 | Rayon de la Lune et distance Terre-Lune
**1)** Le bord sombre sur la Lune est un arc du cercle d'ombre de la Terre. On place trois points sur cet arc : les médiatrices donnent son centre et son rayon $R'$. On fait de même avec le bord éclairé, qui donne le rayon $r'$ de la Lune sur la photo. En admettant que l'ombre a la taille de la Terre, le rayon de la Lune est environ $6366\times\frac{r'}{R'}$ km.

Le bord de l'ombre est flou, donc le résultat dépend beaucoup de la mesure. La valeur connue est environ $1737$ km, ce qui correspond à un rapport proche de $3,7$.

! **Question 2.** L'énoncé imprime $31,5°$, mais il s'agit de $31,5'$ (minutes d'angle), soit $\frac{31,5}{60}=0,525°$. Avec $31,5°$, la Lune serait à $6400$ km du centre de la Terre, ce qui est impossible.

Soit $d$ la distance de l'œil au centre de la Lune. Le rayon mené au point de tangence est perpendiculaire à la droite de visée, donc $\sin\left(\frac{0,525°}2\right)=\frac{1737}d$ et $$d=\frac{1737}{\sin0,2625°}\approx379\,000\text{ km}$$

# 17 | 90 | Triangle équilatéral inscrit
Comme $AB=BC=CA$ et $AM=BN=CP$, on a aussi $BM=CN=AP$. Les triangles $AMP$, $BNM$ et $CPN$ ont un angle de $60°$ compris entre deux côtés respectivement égaux : ils sont isométriques (deuxième cas).

Donc $MP=NM=PN$, et $MNP$ est équilatéral.

${LY.F({x: [-0.6, 6.6], y: [-0.7, 5.8], u: 48, p: {A: [0, 0, "b"], B: [6, 0, "b"], C: [3, 5.196, "h"], M: [2, 0, "b"], N: [5, 1.732, "d"], P: [2, 3.464, "g"]}, poly: [["ABC", "b"], ["MNP", "r"]]})}

# 18 | 90 | Un angle qui ne dépend pas de a
El-Kashi : $\cos\widehat A=\frac{AB^2+AC^2-BC^2}{2\,AB\times AC}$.

- $AB^2+AC^2=(a^2-1)^2+(2a+1)^2=a^4+2a^2+4a+2$
- $BC^2=(a^2+a+1)^2=a^4+2a^3+3a^2+2a+1$

La différence est $-2a^3-a^2+2a+1=-(a^2-1)(2a+1)$, c'est-à-dire $-AB\times AC$. Donc $\cos\widehat A=-\frac12$ et $\widehat A=\frac{2\pi}3$.

# 19 | 90 | Trois cercles et la relation r r' = R²
**1) a)** Le cercle est tangent à $(NP)$ en $P$ : son centre est sur la perpendiculaire à $(NP)$ passant par $P$. Il passe par $M$ et $P$ : son centre est sur la médiatrice de $[MP]$. L'intersection de ces deux droites est le centre.

**b)** De même, le centre de $\mathscr C'$ est l'intersection de la perpendiculaire à $(NP)$ en $N$ et de la médiatrice de $[MN]$.

${LY.F({x: [-2.2, 7.4], y: [-0.7, 6.4], u: 44, p: {N: [0, 0, "b"], P: [5, 0, "b"], M: [1.6, 3, "h"], E: [5, 3.4267, "d"], F: [0, 1.9267, "g"]}, c: [["E", 3.4267, "r"], ["F", 1.9267, "v"]], poly: [["MNP", "b"]], l: "E est le centre de 𝒞 (rouge), F celui de 𝒞′ (vert)."})}

! **Question 2.** Dans le livre, les rayons $r$ et $r'$ sont échangés dans les questions a) et b). Voici les bonnes relations.

**a)** Soit $E$ le centre de $\mathscr C$ et $I$ le milieu de $[MP]$. Dans le triangle $EIP$, rectangle en $I$, l'angle $\widehat{PEI}$ est égal à $\widehat P$ ou à son supplémentaire, car $(EP)\perp(NP)$ et $(EI)\perp(MP)$. Donc $\frac{MP}2=r\sin\widehat P$, soit $$MP=2r\sin\widehat P$$ Or, dans le triangle $MNP$, $\sin\widehat P=\frac{MN}{2R}$. Donc $MP=\frac rR\,MN$.

**b)** De la même façon, $MN=2r'\sin\widehat N=\frac{r'}R\,MP$.

**c)** On multiplie : $MP\times MN=\frac{r\,r'}{R^2}\,MN\times MP$, donc $r\,r'=R^2$.
`});
