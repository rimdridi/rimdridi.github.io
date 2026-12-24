LY.page({id: "t2-02", cours: LY.R`
# La suite géométrique : on multiplie toujours par le même nombre
> $(V_n)$ est géométrique s'il existe un réel $q$ non nul, la **raison**, tel que pour tout $n$ : $$V_{n+1}=q\,V_n$$

Exemple : $5,\ 15,\ 45,\ 135,\dots$ a pour raison $3$. Avec une raison négative, les signes alternent : $2,\ -6,\ 18,\ -54,\dots$ ($q=-3$).

? Si les termes ne sont pas nuls, calcule $\frac{V_{n+1}}{V_n}$ : tu dois trouver un nombre qui ne dépend pas de $n$. Pour montrer qu'une suite n'est **pas** géométrique, trois termes suffisent : $\frac{V_1}{V_0}\ne\frac{V_2}{V_1}$.

# Calculer directement un terme
Pour aller de $V_0$ à $V_n$, on multiplie $n$ fois par $q$.

> $$V_n=V_0\,q^n\qquad\text{et}\qquad V_n=V_p\,q^{\,n-p}$$

Exemple : $V_2=20$ et $V_5=160$. $q^3=\frac{160}{20}=8$, donc $q=2$ et $V_0=\frac{20}4=5$.

! Avec un exposant pair, il y a deux raisons possibles : $q^2=9$ donne $q=3$ **ou** $q=-3$.

# Somme de termes consécutifs
L'idée : on calcule $S-qS$. Presque tout se simplifie, il ne reste que le premier terme et un terme de trop.

> Si $q\ne1$ : $$S=\text{premier terme}\qquad{}\times\frac{1-q^{\,\text{nombre de termes}}}{1-q}$$
Si $q=1$, tous les termes sont égaux et $S=\text{nombre de termes}\times\text{premier terme}$.

Exemple : $1+3+9+27+81=\frac{1-3^5}{1-3}=\frac{242}2=121$.

# Arithmétique ou géométrique ?
| | Arithmétique | Géométrique |
| On passe au suivant | en ajoutant $r$ | en multipliant par $q$ |
| Terme général | $U_0+nr$ | $V_0\,q^n$ |
| Terme du milieu | $b=\frac{a+c}2$ | $b^2=ac$ |
| Situation typique | augmentation fixe | augmentation en pourcentage |

Placer un capital à $5\,\%$ par an, à intérêts composés, c'est le multiplier chaque année par $1,05$ : on obtient une suite géométrique.
`, ex: LY.R`
# = Assimiler

# 1 | 26 | Reconnaître une suite géométrique
- a) $\frac{U_{n+1}}{U_n}=3$ : **oui**, $U_0=2$, $q=3$.
- b) **Oui**, $U_0=6$, $q=\frac1{\sqrt2}$.
- c) Le nombre par lequel on multiplie est $n$ : il change à chaque étape. **Non** (la suite est $5,0,0,\dots$).
- d) $U_{n+1}=\frac23U_n$ : **oui**, $U_0=-1$, $q=\frac23$.

# 2 | 26 | Une suite avec une racine
$U_{n+1}=\sqrt{7^{n+1}}=\sqrt7\times\sqrt{7^n}=\sqrt7\,U_n$. Raison $\sqrt7$, premier terme $U_0=1$.

# 3 | 26 | Donner le terme général
$U_{n+1}=\sqrt3\,U_n$ et $U_0=1$, donc $U_n=(\sqrt3)^n$.

# 4 | 26 | Trouver la raison
$q^8=\frac{-1536}{-6}=256=2^8$, donc $q=2$ ou $q=-2$.

# 5 | 26 | Trouver le rang
$\frac5{3^n}=\frac5{59049}$ et $59049=3^{10}$, donc $n=10$.

# 6 | 26 | D'un terme à un autre
$U_{17}=U_9\times4^8=-\frac{65536}{32768}=-2$.

# 7 | 26 | La raison à partir de deux termes
$q^7=\frac{1953125}{25}=78125=5^7$, donc $q=5$.

# 8 | 26 | Deux sommes de termes
$S$ a $7$ termes : $S=5\times\frac{1-\left(-\frac12\right)^7}{1+\frac12}=5\times\frac{129}{128}\times\frac23=\frac{215}{64}$.

$S'$ a $10$ termes, le premier est $V_{11}=5\left(-\frac12\right)^{11}=-\frac5{2048}$ :
$$S'=-\frac5{2048}\times\frac{1-\frac1{1024}}{\frac32}=-\frac5{2048}\times\frac{341}{512}=-\frac{1705}{1\,048\,576}$$

# 9 | 26 | Reconnaître puis additionner
$A$ : raison $-\frac13$, et $2187=3^7$, donc $8$ termes. $A=\frac{1-\frac1{6561}}{\frac43}=\frac{6560}{6561}\times\frac34=\frac{1640}{2187}$.

$B$ : raison $2$, de $2^5$ à $2^{11}$, donc $7$ termes. $B=32\times\frac{2^7-1}{2-1}=32\times127=4064$.

# = Appliquer

# 1 | 30 | Géométrique ou non ?
- a) **Oui**, $q=2$.
- b) $3,\ 9,\ 81$ : rapports $3$ et $9$. **Non.**
- c) $U_{n+1}=\frac13U_n$ : **oui**, $q=\frac13$.
- d) $-4,\ 4,\ -4,\dots$ : **oui**, $q=-1$.
- e) $1,\ 4,\ 27$ : rapports $4$ et $\frac{27}4$. **Non.**
- f) $-2,\ -1,\ 2$ : rapports $\frac12$ et $-2$. **Non.**

# 2 | 30 | Calculer un terme
$2401=7^4$. $U_{10}=U_4\times(-7)^6=7^4\times7^6=7^{10}=282\,475\,249$.

# 3 | 30 | Deux raisons possibles
$q^2=\frac{36}{12}=3$, donc $q=\sqrt3$ ou $q=-\sqrt3$. Dans les deux cas $V_9=V_5\,q^4=36\times9=324$.

# 4 | 30 | Une suite qui commence à U₁
a) $U_8=-5\times\left(\frac12\right)^7=-\frac5{128}$ ; $U_{10}=-5\times\left(\frac12\right)^9=-\frac5{512}$.

b) $8$ termes : $S=-5\times\frac{1-\frac1{256}}{\frac12}=-10\times\frac{255}{256}=-\frac{1275}{128}$.

# 5 | 30 | Retrouver la suite à partir d'une somme
a) $15$ termes : $V_0(2^{15}-1)=32767\,V_0=98301$, donc $V_0=3$ et $V_n=3\times2^n$.

b) $3(2^n-1)=3145725$, donc $2^n=1048576=2^{20}$ et $n=\mathbf{20}$.

# 6 | 30 | Trois termes consécutifs
$\frac{4242}{428442}=\frac1{101}$ et $\frac{42}{4242}=\frac1{101}$ : **oui**, la raison est $\frac1{101}$.

# 7 | 30 | Deux sommes, deux méthodes
$A$ est une somme **arithmétique** de raison $5$, avec $22$ termes : $A=22\times\frac{3+108}2=1221$.

$B$ est géométrique de raison $-2$. $33554432=2^{25}$, donc il y a $25$ termes :
$$B=2\times\frac{1-(-2)^{25}}{1-(-2)}=\frac{2\times33\,554\,433}3=22\,369\,622$$

# = Maîtriser

# 8 | 30 | La moyenne géométrique
a) $b=aq$ et $c=bq$, donc $ac=a\times aq^2=(aq)^2=b^2$. Comme $b\ge0$, $b=\sqrt{ac}$.

b) Si $a>0$ et $b>0$ : posons $q=\frac ba$. Alors $b=aq$ et $c=\frac{b^2}a=bq$. **Oui**, ce sont trois termes consécutifs d'une suite géométrique. (Si l'un des nombres est nul, ce n'est plus vrai en général : $a=0$, $b=0$, $c=5$.)

# 9 | 30 | Moyennes et triangle rectangle
a) Les triangles $HBA$ et $HAC$ sont semblables, donc $\frac{AH}{BH}=\frac{HC}{AH}$ : $BH,\ AH,\ HC$ sont en progression géométrique.

$MB+MC=BC$ car $M\in[BC]$. Dans le triangle rectangle, la médiane vaut la moitié de l'hypoténuse : $BC=2\,OA$. Donc $OA=\frac{MB+MC}2$ : $MB,\ OA,\ MC$ sont en progression arithmétique.

b) On place $B,H,C$ alignés dans cet ordre avec $BH=x$ et $HC=z$. On trace le demi-cercle de diamètre $[BC]$ ; la perpendiculaire à $(BC)$ en $H$ le coupe en $A$. Alors $ABC$ est rectangle en $A$ et $y=AH$ convient.

${LY.F({x: [-0.3, 6.3], y: [-0.4, 3.4], f: [["Math.sqrt(Math.max(0,9-(x-3)*(x-3)))", "b", 0, 6]], p: {B: [0, 0, "b"], H: [1.5, 0, "b"], C: [6, 0, "b"], A: [1.5, 2.598, "h"]}, s: [["B", "C"], ["A", "H", "r"], ["A", "B", "g"], ["A", "C", "g"]], t: [[0.75, 0.15, "x", "v"], [3.75, 0.15, "z", "v"], [1.75, 1.1, "y", "r"]]})}

# 10 | 30 | D'une suite arithmétique à une géométrique
$V_{n+1}=2^{U_{n+1}}=2^{U_n+r}=2^{U_n}\times2^r=2^r\,V_n$. La suite est géométrique, de raison $q=2^r$ et de premier terme $V_0=2^{U_0}$.

# 11 | 30 | Bien placer son argent
Formule 1 : $6$ années à $4\,\%$ : $8000\times1,04^6\approx10\,122,55$ dinars.

Formule 2 : $12$ semestres à $2\,\%$ : $8000\times1,02^{12}\approx10\,145,93$ dinars.

Il vaut mieux choisir la **formule 2**. C'est logique : $1,02^2=1,0404>1,04$.
`});
