LY.page({id: "t2-01", cours: LY.R`
# Qu'est-ce qu'une suite ?
Une suite est une liste de nombres **numérotés** : $U_0,\ U_1,\ U_2,\dots$ Le nombre $U_n$ est le terme de rang $n$ ; $n$ est son numéro, $U_n$ est sa valeur.

Il y a deux façons de définir une suite :
- **par son terme général** : on calcule directement. Exemple : $U_n=n^2+1$ donne $U_{10}=101$ ;
- **par récurrence** : on donne le premier terme et la façon de passer d'un terme au suivant. Exemple : $U_0=3$ et $U_{n+1}=2U_n-1$ donne $U_1=5$, $U_2=9$, $U_3=17$.

! $U_{n+1}$ est le terme suivant ; $U_n+1$ est le terme $U_n$ augmenté de $1$. Ce n'est pas la même chose.

# La suite arithmétique : on ajoute toujours le même nombre
> $(U_n)$ est arithmétique s'il existe un réel $r$, la **raison**, tel que pour tout $n$ : $$U_{n+1}=U_n+r$$

? Pour démontrer qu'une suite est arithmétique, calcule $U_{n+1}-U_n$ : tu dois trouver un nombre qui ne dépend pas de $n$. Pour démontrer qu'elle ne l'est pas, montre avec trois termes que $U_1-U_0\ne U_2-U_1$.

# Calculer directement un terme
Pour aller de $U_0$ à $U_n$, on ajoute $n$ fois la raison.

> $$U_n=U_0+nr\qquad\text{et}\qquad U_n=U_p+(n-p)r$$

Exemple : $U_3=10$ et $U_8=30$. On a fait $5$ pas pour monter de $20$ : $r=\frac{30-10}{8-3}=4$. Puis $U_0=10-3\times4=-2$.

# Représentation graphique
Les points $A_n(n\,;U_n)$ sont **alignés** sur la droite de pente $r$ et d'ordonnée à l'origine $U_0$. On ne relie pas les points : $n$ est un entier.

${LY.F({x: [-0.6, 6], y: [-0.6, 5], axes: 1, grille: 1, f: [["1+0.6*x", "g-"]], p: {A0: [0, 1, "d"], A1: [1, 1.6, "h"], A2: [2, 2.2, "h"], A3: [3, 2.8, "h"], A4: [4, 3.4, "h"], A5: [5, 4, "h"]}, l: "Suite arithmétique de premier terme 1 et de raison 0,6."})}

# Somme de termes consécutifs
L'idée : on écrit la somme à l'endroit puis à l'envers. Chaque colonne a le même total, premier $+$ dernier.

> $$S=\text{nombre de termes}\qquad{}\times\frac{\text{premier terme}+\text{dernier terme}}2$$
En particulier $1+2+\cdots+n=\frac{n(n+1)}2$.

! De $U_p$ à $U_n$, il y a $n-p+1$ termes. De $U_0$ à $U_{10}$, il y en a $11$.

Exemple : $4+7+10+\cdots+31$. La raison est $3$, le nombre de termes est $\frac{31-4}3+1=10$, donc $S=10\times\frac{4+31}2=175$.
`, ex: LY.R`
# = Assimiler

# 1 | 13 | Calculer des termes (terme général)
$U_1=2+1=3$ ; $U_5=32+5=37$ ; $U_{10}=1024+10=1034$.

# 2 | 13 | Une suite avec un quotient
a) $V_0=\frac{21}3=7$ ; $V_8=\frac{29}{11}$ ; $V_{1000}=\frac{1021}{1003}$.

b) $n+21=2(n+3)$ donne $n=15$.

# 3 | 13 | Calculer des termes (récurrence)
$t_1=\frac12\times2-3=-2$ ; $t_2=-1-3=-4$ ; $t_3=-2-3=-5$ ; $t_4=-\frac52-3=-\frac{11}2$ ; $t_5=-\frac{11}4-3=-\frac{23}4$.

# 4 | 13 | Des racines emboîtées
$W_1=1$ ; $W_2=\sqrt2\approx1,414$ ; $W_3=\sqrt{1+\sqrt2}\approx1,554$ ; $W_4=\sqrt{1+\sqrt{1+\sqrt2}}\approx1,598$.

# 5 | 13 | Démontrer qu'une suite est arithmétique
a) $U_{n+1}-U_n=\frac{-2(n+1)+1-(-2n+1)}8=-\frac14$. Raison $-\frac14$, premier terme $U_0=\frac18$.

b) $U_{n+1}-U_n=\frac{n+1}5-\frac n5=\frac15$. Raison $\frac15$, premier terme $U_0=-4$.

# 6 | 13 | Arithmétique ou non ?
- a) $U_{n+1}-U_n=n$ dépend de $n$ : **non** ($0,0,1,3,\dots$).
- b) $V_{n+1}=V_n+3$ : **oui**, raison $3$.
- c) $2n^2+4n+2=2(n+1)^2$, donc $a_n=2(n+1)$ : **oui**, raison $2$, $a_0=2$.
- d) $b_0=2$, $b_1=13$, $b_2=46$ : les écarts sont $11$ et $33$. **Non.**

# 7 | 13 | Calculer un terme lointain
a) $U_{23}=-1-3\times23=-70$. b) $U_{100}=\pi+50$. c) $U_{23}=-\frac16+46\sqrt3$.

# 8 | 14 | Trouver la raison
$-13=8+7r$, donc $r=-3$.

# 9 | 14 | Trouver le rang
$-2+\frac n4=24$, donc $n=104$.

# 10 | 14 | La raison à partir de deux termes
$U_{24}=U_{15}+9r$ : $15=-12+9r$, donc $r=3$.

# 11 | 14 | Partir d'un terme quelconque
$U_{20}=U_{30}-10\times0,5=\frac{11}2-5=\frac12$. $U_{50}=U_{30}+20\times0,5=\frac{31}2$.

# 12 | 14 | Représenter une suite
$U_n=-2+3n$ : on place $(0\,;-2)$, $(1\,;1)$, $(2\,;4)$, $(3\,;7)$…

${LY.F({x: [-1, 5], y: [-3, 8], u: 34, axes: 1, grille: 1, f: [["3*x-2", "g-"]], p: {A0: [0, -2, "d"], A1: [1, 1, "d"], A2: [2, 4, "d"], A3: [3, 7, "d"]}})}

# 13 | 14 | Lire une suite sur un graphique
La droite passe par $(-3\,;0)$ et $(1\,;2)$ : sa pente est $\frac{2-0}{1+3}=\frac12$, donc $r=\frac12$. Elle coupe l'axe des ordonnées à $\frac32$, donc $U_0=\frac32$.

# 14 | 14 | Trois sommes
- $S=\frac{n(n+1)}2$.
- $n$ termes, de $1$ à $2n-1$ : $S=n\times\frac{1+2n-1}2=n^2$. (La somme des premiers nombres impairs est un carré !)
- Raison $1,01$. Nombre de termes : $\frac{25,24-1}{1,01}+1=25$. $S=25\times\frac{26,24}2=328$.

# 15 | 14 | Une somme qui ne commence pas à U₀
$U_n=2+5n$ : $U_5=27$ et $U_{50}=252$. Il y a $50-5+1=46$ termes. $S=46\times\frac{27+252}2=6417$.

# 16 | 14 | Retrouver la suite
$S$ a $12$ termes : $12\times\frac{U_0+U_{11}}2=48$, donc $U_0+U_{11}=8$, soit $2U_0+11r=8$. De plus $U_0+5r=6$, soit $2U_0+10r=12$. Par différence $r=\mathbf{-4}$, puis $U_0=6+20=\mathbf{26}$.

# = Appliquer

# 1 | 18 | Des signes alternés
$U_0=1$ ; $U_1=-\frac12$ ; $U_2=\frac13$ ; $U_9=-\frac1{10}$ ; $U_{20}=\frac1{21}$ ; $U_{2005}=-\frac1{2006}$.

# 2 | 18 | Les cinq premiers termes
- a) $0,\ 1,\ 5,\ 19,\ 65$
- b) la suite commence à $t_3$ : $0,\ 1,\ \sqrt2,\ \sqrt3,\ 2$
- c) $2,\ \frac73,\ \frac83,\ 3,\ \frac{10}3$
- d) $2,\ 5,\ 26,\ 677,\ 458\,330$

# 3 | 18 | Exprimer d'autres termes
a) $U_0=0$ ; $U_{10}=70$ ; $U_{100}=9700$.

b) On remplace $n$ :
- $U_{n-1}=(n-1)^2-3(n-1)=n^2-5n+4$
- $U_{n+1}=(n+1)^2-3(n+1)=n^2-n-2$
- $U_{2n}=4n^2-6n$

# 4 | 18 | Repérer les suites arithmétiques
a) $U_{n+1}-U_n=3$ : **oui**. b) $U_0=2$, $U_1=-1$, $U_2=2$ : écarts $-3$ et $3$, **non**. c) **Oui**, raison $3$.

# 5 | 18 | Trois termes consécutifs
$4539562-3529461=1010101$ et $5549663-4539562=1010101$. Les écarts sont égaux : **oui**.

# 6 | 18 | Un terme à partir d'un autre
$U_{57}=U_8+49\times(-4)=-31-196=-227$.

# 7 | 18 | Raison et premier terme
$1606-1926=37r$, donc $r=-\frac{320}{37}$. $U_0=1926-20r=1926+\frac{6400}{37}=\frac{77662}{37}$.

# 8 | 18 | Calculer une somme
$26-2=8r$, donc $r=3$. $U_0=2-9=-7$ et $U_{15}=-7+45=38$. $S=16\times\frac{-7+38}2=248$.

# 9 | 18 | Terme général et sommes
a) $V_n=\frac12-n$.

b) $V_{23}=-22,5$ ; $V_{76}=-75,5$ ; $V_{100}=-99,5$.

c) $S=16\times\frac{0,5-14,5}2=-112$. $S'$ a $7$ termes : $7\times\frac{-8,5-14,5}2=-80,5$.

# = Maîtriser

# 10 | 18 | Les économies
L'économie du mois $n$ est $U_n=10+5(n-1)=5n+5$.

a) $U_8=45$ ; total : $8\times\frac{10+45}2=$ **220 dinars**.

b) Au bout de $7$ mois : $7\times\frac{10+40}2=175<205$. Au bout de $8$ mois : $220\ge205$. C'est possible à la fin du **8e mois**.

# 11 | 18 | Une somme connue
a) $20\times\frac{a+(a+57)}2=610$, donc $2a+57=61$ et $a=2$.

b) Le centième terme est $2+99\times3=299$ : $100\times\frac{2+299}2=15\,050$.

# 12 | 19 | Compter les termes puis additionner
$A$ : raison $5$, $\frac{108-3}5+1=22$ termes, $A=22\times\frac{111}2=1221$.

$B$ : raison $0,9$, $\frac{92,9-2,9}{0,9}+1=101$ termes, $B=101\times\frac{95,8}2=4837,9$.

# 13 | 19 | Comparer sans tout calculer
Le premier vaut $\frac{2005\times2006\times2007}2$, le second $\frac{2006\times2005\times2006}2$. Comme $2007>2006$, le **premier** est le plus grand.

# 14 | 19 | La moyenne arithmétique
a) $b=a+r$ et $c=b+r$, donc $b-a=c-b$, d'où $2b=a+c$ et $b=\frac{a+c}2$.

b) **Oui** : $2b=a+c$ donne $b-a=c-b$. En posant $r=b-a$, on a $b=a+r$ et $c=b+r$.

# 15 | 19 | Les multiples de 7
a) Le premier est $105=7\times15$, le dernier $994=7\times142$ : $142-15+1=$ **128 multiples**.

b) $128\times\frac{105+994}2=70\,336$.

# 16 | 19 | Un repérage particulier
a) La ligne numéro $k$ a $2k-1$ nombres et se termine par $1+3+\cdots+(2k-1)=k^2$. Or $44^2=1936<2005\le2025=45^2$ : $2005$ est dans la **45e ligne**.

b) Cette ligne commence par $1937$. $2005$ y occupe la place $2005-1937+1=69$. La colonne centrale est à la place $45$ : $2005$ est $24$ colonnes à droite du centre. En haut de cette colonne se trouve le dernier nombre de la ligne $25$, c'est-à-dire $25^2=625$. Le couple est **(1937, 625)**.

# 17 | 19 | L'homme et les mendiants
Avec $n$ mendiants, il a donné $1+2+\cdots+n=\frac{n(n+1)}2$ pièces. C'est aussi $8n$. Donc $\frac{n+1}2=8$ et $n=$ **15 mendiants**.

# 19 | 19 | La somme de la table de Pythagore
La ligne $k$ a pour somme $k(1+2+\cdots+n)$. En additionnant toutes les lignes :
$$S=(1+2+\cdots+n)(1+2+\cdots+n)=\left(\frac{n(n+1)}2\right)^2$$

a) $\frac{n(n+1)}2=10$ : $n=\mathbf4$. b) $\sqrt{2025}=45$ et $\frac{n(n+1)}2=45$ : $n=\mathbf9$.

# 20 | 19 | La somme des cubes
1) L'aire de la bande est $U_n^2-U_{n-1}^2=(U_n-U_{n-1})(U_n+U_{n-1})$. Or $U_n-U_{n-1}=n$, et $U_n+U_{n-1}=\frac{n(n+1)+n(n-1)}2=n^2$. L'aire vaut $n\times n^2=n^3$.

2) On additionne : $2^3+3^3+\cdots+n^3=(U_2^2-U_1^2)+(U_3^2-U_2^2)+\cdots+(U_n^2-U_{n-1}^2)=U_n^2-U_1^2$. Comme $U_1^2=1=1^3$ :
$$1^3+2^3+\cdots+n^3=U_n^2=(1+2+\cdots+n)^2$$
`});
