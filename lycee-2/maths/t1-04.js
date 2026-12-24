LY.page({id: "t1-04", cours: LY.R`
# La division euclidienne
C'est la division « avec reste » de l'école primaire.

> Pour deux entiers naturels $a$ et $b$, avec $b\ne0$, il existe un **unique** couple $(q\,;r)$ d'entiers naturels tel que
$$a=b\,q+r\qquad\text{avec}\qquad0\le r<b$$

$a$ est le dividende, $b$ le diviseur, $q$ le quotient et $r$ le reste.

Exemple : $50=7\times7+1$, donc le reste de $50$ par $7$ est $1$.

! L'écriture $50=7\times6+8$ est juste, mais ce n'est pas la division euclidienne : le reste $8$ doit être plus petit que $7$.

# Diviseurs et multiples
$b$ divise $a$ si le reste est nul, c'est-à-dire si $a=b\,q$.

> Si $d$ divise $a$ et $d$ divise $b$, alors $d$ divise $a+b$, $a-b$, et plus généralement toute combinaison $ka+k'b$ avec $k$ et $k'$ entiers.

Cette propriété est la clé de beaucoup d'exercices. Exemple : pour quels entiers $n$ a-t-on $n$ qui divise $n+6$ ? $n$ divise $n$, donc $n$ divise la différence $6$ : $n\in\{1,2,3,6\}$.

# Nombres premiers
Un nombre **premier** a exactement deux diviseurs : $1$ et lui-même ($2,3,5,7,11,13,\dots$). Tout entier supérieur à $1$ se décompose en produit de facteurs premiers, par exemple $360=2^3\times3^2\times5$.

Deux entiers sont **premiers entre eux** si leur seul diviseur commun est $1$ : par exemple $8=2^3$ et $15=3\times5$.

? Avec les décompositions, le **PGCD** se calcule avec les facteurs communs (plus petits exposants), et le **PPCM** avec tous les facteurs (plus grands exposants).

# Les critères de divisibilité
| Par | Ce qu'on regarde | Exemple |
| $2$ ou $5$ | le dernier chiffre | $1\,235$ : divisible par $5$ |
| $4$ ou $25$ | le nombre formé par les deux derniers chiffres | $716$ : $16$ est divisible par $4$ |
| $8$ | le nombre formé par les trois derniers chiffres | $5\,120$ : $120$ est divisible par $8$ |
| $3$ ou $9$ | la somme des chiffres | $4\,572$ : $18$, divisible par $9$ |
| $11$ | la somme alternée des chiffres | $2\,739$ : $9-3+7-2=11$ |

> Ces critères donnent aussi le **reste**. Par exemple, le reste de $7\,346$ par $9$ est celui de $7+3+4+6=20$, c'est-à-dire $2$.

Pour $11$, on part de la **droite** : premier chiffre, moins le deuxième, plus le troisième… Si le résultat est négatif, on ajoute $11$ autant de fois qu'il faut.

? Être divisible par $6$, c'est l'être par $2$ et par $3$. Être divisible par $72$, c'est l'être par $8$ et par $9$. Cela marche car ces nombres sont premiers entre eux.

# Raisonner selon le reste
Tout entier $n$ s'écrit $3k$, $3k+1$ ou $3k+2$. Pour démontrer une propriété de divisibilité par $3$, il suffit d'examiner ces trois cas.

Exemple : le produit $n(n+1)(n+2)$ est toujours divisible par $3$, car parmi trois entiers consécutifs l'un est multiple de $3$.
`, ex: LY.R`
# = Assimiler

# 1 | 60 | 328 et 299 sont premiers entre eux
Si $d$ divise $328$ et $299$, il divise leur différence $328-299=29$. Or $29$ est premier : $d=1$ ou $d=29$. Mais $299=29\times10+9$, donc $29$ ne divise pas $299$. Le seul diviseur commun est $1$ : les nombres sont premiers entre eux.

# 2 | 60 | Décompositions en facteurs premiers
$343=7^3$. $118=2\times59$ et $225=3^2\times5^2$ n'ont aucun facteur premier commun : ils sont premiers entre eux.

# 3 | 60 | Combiner deux divisibilités
$3(2a+3b)-2(3a+2b)=5b$, donc $n$ divise $5b$.

$3(3a+2b)-2(2a+3b)=5a$, donc $n$ divise $5a$.

# 4 | 60 | n divise n + 15
$n$ divise $n$, donc $n$ divise $(n+15)-n=15$. Réciproquement, tout diviseur de $15$ convient. Réponse : $n\in\{1\,;3\,;5\,;15\}$.

# 5 | 60 | Divisible par 2, 4, 5, 8 ou 25 ?
| Nombre | par $2$ | par $4$ | par $5$ | par $8$ | par $25$ |
| $49$ | non | non | non | non | non |
| $316$ | oui | oui | non | non | non |
| $1050$ | oui | non | oui | non | oui |
| $27960$ | oui | oui | oui | oui | non |
| $131675$ | non | non | oui | non | oui |

# 6 | 60 | Restes par 2, 4, 5, 8 et 25
| Nombre | par $2$ | par $4$ | par $5$ | par $8$ | par $25$ |
| $619$ | $1$ | $3$ | $4$ | $3$ | $19$ |
| $1032$ | $0$ | $0$ | $2$ | $0$ | $7$ |
| $69137$ | $1$ | $1$ | $2$ | $1$ | $12$ |
| $234105$ | $1$ | $1$ | $0$ | $1$ | $5$ |

Exemple pour $69137$ : par $4$, on divise $37$ (reste $1$) ; par $8$, on divise $137$ (reste $1$) ; par $25$, on divise $37$ (reste $12$).

# 7 | 60 | Une somme de puissances de 2
$2^{721}+2^{723}=2^{721}(1+2^2)=5\times2^{721}$ : c'est un multiple de $5$.

# 8 | 60 | Divisibilité par 3 et par 9
Sommes des chiffres : $315\to9$ ; $745\to16$ ; $2325\to12$ ; $11111\to5$ ; $100035\to9$ ; $2734106\to23$.

Divisibles par $3$ : **315, 2325, 100035**. Divisibles par $9$ : **315 et 100035**.

# 9 | 60 | Restes par 3 et par 9
| Nombre | Somme des chiffres | Reste par $3$ | Reste par $9$ |
| $86$ | $14$ | $2$ | $5$ |
| $195$ | $15$ | $0$ | $6$ |
| $206$ | $8$ | $2$ | $8$ |
| $1359$ | $18$ | $0$ | $0$ |
| $7695$ | $27$ | $0$ | $0$ |
| $11111$ | $5$ | $2$ | $5$ |
| $2851961$ | $32$ | $2$ | $5$ |

# 10 | 60 | Restes par 11
On calcule la somme alternée à partir de la droite.
- $96$ : $6-9=-3$, et $-3+11=8$. Reste $8$.
- $704$ : $4-0+7=11$. Divisible, reste $0$.
- $1111$ : $1-1+1-1=0$. Divisible, reste $0$.
- $8190$ : $0-9+1-8=-16$, et $-16+22=6$. Reste $6$.
- $195674$ : $4-7+6-5+9-1=6$. Reste $6$.
- $541145$ : $5-4+1-1+4-5=0$. Divisible, reste $0$.

# 11 | 60 | Les nombres abcabc
$\overline{abcabc}=\overline{abc}\times1000+\overline{abc}=\overline{abc}\times1001$, et $1001=11\times91$ : le nombre est toujours divisible par $11$.

Pour $\overline{abceabce}=\overline{abce}\times10001$, on a $10001=11\times909+2$ : ce n'est pas un multiple de $11$. La propriété est **fausse** en général : par exemple $10001000$ a pour somme alternée $-1-1=-2$, donc il n'est pas divisible par $11$.

# = Appliquer

# 1 | 64 | Restes par 8
On divise le nombre formé par les trois derniers chiffres : $104\to0$ ; $613=8\times76+5\to5$ ; $765=8\times95+5\to5$ ; $264=8\times33\to0$.

# 2 | 64 | Restes par 25
On divise le nombre formé par les deux derniers chiffres : $392\to17$ ; $1006\to6$ ; $1963\to13$ ; $6150\to0$ ; $2548175\to0$.

# 3 | 64 | Trouver x dans 7x62
La somme des chiffres est $15+x$. Son reste par $9$ doit être $2$ : $15+x=20$, donc $x=\mathbf5$ (la valeur suivante, $29$, donnerait $x=14$).

# 4 | 64 | Trouver u dans 513u
Somme alternée : $u-3+1-5=u-7$. On veut un reste $4$ : $u-7=4$ donne $u=11$, impossible ; $u-7=4-11=-7$ donne $u=\mathbf0$. Vérification : $5130=11\times466+4$.

# 5 | 64 | Trouver a dans 73a2
$12+a$ doit être un multiple de $9$ : $a=\mathbf6$.

# 6 | 64 | 2a3b divisible par 4 et par 3
$\overline{3b}$ divisible par $4$ : $b=2$ ou $b=6$.
- $b=2$ : $7+a$ multiple de $3$, donc $a\in\{2,5,8\}$.
- $b=6$ : $11+a$ multiple de $3$, donc $a\in\{1,4,7\}$.

Les nombres sont $2232,\ 2532,\ 2832,\ 2136,\ 2436,\ 2736$.

# 7 | 64 | 513ab divisible par 3 et par 5
$b=0$ ou $b=5$. La somme $9+a+b$ doit être un multiple de $3$.
- $b=0$ : $a\in\{0,3,6,9\}$.
- $b=5$ : $a\in\{1,4,7\}$.

# 8 | 64 | Divisibilité par 6 et par 18
a) $a$ est pair, $b\ne0$, et $7+a+b$ est multiple de $3$.

| $a$ | $0$ | $2$ | $4$ | $6$ | $8$ |
| $b$ | $2,\,5,\,8$ | $3,\,6,\,9$ | $1,\,4,\,7$ | $2,\,5,\,8$ | $3,\,6,\,9$ |

b) $b$ est pair, $a\ne0$, et $9+a+b$ est multiple de $9$, donc $a+b=9$ ou $18$ ($18$ est exclu car $b=9$ est impair). $(a\,;b)\in\{(9;0),(7;2),(5;4),(3;6),(1;8)\}$.

# 9 | 64 | Restes par 11
- $175$ : $5-7+1=-1$, reste $10$.
- $249$ : $9-4+2=7$, reste $7$.
- $517$ : $7-1+5=11$, divisible, reste $0$.
- $8291$ : $1-9+2-8=-14$, reste $-14+22=8$.
- $20042005$ : $5-0+0-2+4-0+0-2=5$, reste $5$.
- $1234321$ : $1-2+3-4+3-2+1=0$, divisible, reste $0$.

# 10 | 64 | 4x73 divisible par 11
$3-7+x-4=x-8$ doit être un multiple de $11$ : $x=\mathbf8$. ($4873=11\times443$.)

# 11 | 64 | 13x45y divisible par 8 et par 9
$\overline{45y}$ divisible par $8$ : $456=8\times57$, donc $y=6$. La somme $1+3+x+4+5+6=19+x$ doit être multiple de $9$ : $x=8$. Le nombre est **138456**.

# 12 | 64 | 28xy5 divisible par 11 et par 25
Par $25$ : $\overline{y5}$ vaut $25$ ou $75$, donc $y=2$ ou $y=7$. Somme alternée : $5-y+x-8+2=x-y-1$.
- $y=2$ : $x-3$ multiple de $11$, donc $x=3$ : **28325**.
- $y=7$ : $x-8$ multiple de $11$, donc $x=8$ : **28875**.

# 13 | 64 | 9x23y divisible par 9 et par 11
Par $9$ : $14+x+y$ multiple de $9$, donc $x+y=4$ ou $x+y=13$. Par $11$ : $y-3+2-x+9=y-x+8$ multiple de $11$, donc $y-x=3$ ou $y-x=-8$.

$x+y$ et $y-x$ ont la même parité. Il reste $x+y=13$ et $y-x=3$, soit $x=5$, $y=8$ ; ou $x+y=4$ et $y-x=-8$, qui donne $y<0$, impossible. Le nombre est **95238**.

# = Maîtriser

# 14 | 64 | Quotient et reste liés
a) $n=5q+r$ avec $q=r$ et $r<5$ : $n=6r$, donc $n\in\{0\,;6\,;12\,;18\,;24\}$.

b) $n=4q+r$ avec $q=3r$ et $r<4$ : $n=13r$, donc $n\in\{0\,;13\,;26\,;39\}$.

# 15 | 64 | Un même diviseur
$n$ divise $2005-10=1995$ et $5002-32=4970$, et $n>32$. $1995=3\times5\times7\times19$ et $4970=2\times5\times7\times71$ : les diviseurs communs sont $1,5,7,35$. Donc $n=\mathbf{35}$.

# 16 | 64 | Le reste est le carré du quotient
$n=29q+q^2$ avec $q^2<29$, donc $q\le5$. $n\in\{0\,;30\,;62\,;96\,;132\,;170\}$.

# 17 | 64 | Différence, quotient et reste
$a=b+709$ et $a=16b+19$. Donc $15b=690$, $b=46$ et $a=755$. On vérifie que $19<46$.

# 18 | 64 | Le nombre 12345679
$9N=111111111$ ; $18N=222222222$ ; $27N=333333333$ ; $36N=444444444$.

Conjecture : pour un chiffre $k$ de $1$ à $9$, $9k\times N$ s'écrit avec neuf fois le chiffre $k$. Justification : $9kN=k\times9N=k\times111111111$.

# 19 | 64 | Une fraction entière
$\frac{n+25}{n+4}=1+\frac{21}{n+4}$. Il faut que $n+4$ divise $21$ avec $n+4\ge4$ : $n+4=7$ ou $n+4=21$. Donc $n=\mathbf3$ ou $n=\mathbf{17}$.

# 20 | 64 | p − 1 divise p + 11
$(p+11)-(p-1)=12$, donc $p-1$ divise $12$ : $p-1\in\{1,2,3,4,6,12\}$ et $p\in\{2\,;3\,;4\,;5\,;7\,;13\}$ (on prend $p\ge2$ pour que $p-1$ soit un diviseur naturel).

# 21 | 65 | Retrouver le diviseur
$a=93b+51$ avec $b>51$ et $a<5000$. Donc $93b<4949$, soit $b\le53$. Deux solutions :
- $b=52$ et $a=4887$ ;
- $b=53$ et $a=4980$.

# 22 | 65 | Diviser a et b par a − b
Soit $b=(a-b)q+r$ avec $0\le r<a-b$. Alors $a=b+(a-b)=(a-b)(q+1)+r$, avec le même $r$. Les **restes sont égaux** et le quotient de $a$ dépasse d'**une unité** celui de $b$.

# 23 | 65 | La combinaison du coffre
Premier chiffre pair, somme des deux premiers $15$ : c'est $6$ puis $9$, ou $8$ puis $7$.
- $8$ et $7$ : le troisième est $1$, et le quatrième serait $8$, déjà utilisé. Impossible.
- $6$ et $9$ : le troisième est $3$ et le quatrième $6\div3=2$. La somme $6+9+3+2=20$, il faut ajouter $7$ pour obtenir $27$.

La combinaison est **69327**.

# 24 | 65 | n(n² + 5) est divisible par 3
- Si $n=3k$, $A$ est multiple de $3$.
- Si $n=3k+1$, $n^2+5=9k^2+6k+6=3(3k^2+2k+2)$.
- Si $n=3k+2$, $n^2+5=9k^2+12k+9=3(3k^2+4k+3)$.

Dans tous les cas, $A$ est divisible par $3$.

# 25 | 65 | Reste d'un carré par 3
- $n=3k$ : $n^2=9k^2$, reste $0$.
- $n=3k+1$ : $n^2=3(3k^2+2k)+1$, reste $1$.
- $n=3k+2$ : $n^2=3(3k^2+4k+1)+1$, reste $1$.

Les restes possibles sont $0$ et $1$, et $0$ seulement si $n$ est multiple de $3$. La somme des chiffres de $59873120$ est $35$, qui n'est pas multiple de $3$ : le reste de son carré est donc $1$, et $59873120^2-1$ est divisible par $3$.

# 26 | 65 | Des groupes pour le musée
Avec $k$ groupes de $20$ à $24$ élèves, le nombre d'élèves est entre $20k$ et $24k$.

a) $20k\le158\le24k$ donne $6,58\le k\le7,9$ : **7 groupes**. Exemples : $4$ groupes de $23$ et $3$ groupes de $22$ ; ou $4$ groupes de $24$, $2$ de $21$ et $1$ de $20$.

b) $20k\le212\le24k$ donne $8,83\le k\le10,6$ : **9 ou 10 groupes**. Avec $9$ : $5$ groupes de $24$ et $4$ de $23$. Avec $10$ : $2$ groupes de $22$ et $8$ de $21$.

# 27 | 65 | Calculer un jour de la semaine
1) $123=7\times17+4$ : après $123$ jours, on avance de $4$ jours dans la semaine. Si aujourd'hui est lundi, ce sera vendredi.

2) On part d'une date connue : le 1er janvier 2007 était un lundi. Jusqu'au 1er janvier 2020, il y a $13$ années, dont $3$ bissextiles (2008, 2012, 2016) : $13\times365+3=4748=7\times678+2$ jours. On avance de $2$ jours : c'était un **mercredi**.

3) Même méthode avec ta date : le 1er janvier 1998 était un jeudi. Compte les jours entre le 1er janvier et ton anniversaire, puis prends le reste par $7$. Par exemple, le 10 février est $40$ jours plus tard, $40=7\times5+5$ : jeudi $+5$ jours $=$ mardi.

# 28 | 65 | Le même reste 3
$n-3$ est multiple de $20$, $21$ et $35$, donc de leur PPCM : $20=2^2\times5$, $21=3\times7$, $35=5\times7$, PPCM $=420$. Au sens strict, le plus petit entier est $3$ lui-même (quotients nuls). Le plus petit qui dépasse les diviseurs est $420+3=\mathbf{423}$.

# 29 | 65 | Il manque toujours 1
Dans les trois cas, le reste est le diviseur moins $1$ : $n+1$ est donc multiple de $20$, $21$ et $35$, donc de $420$. Le plus petit est $n=\mathbf{419}$.

# 30 | 65 | Des boîtes cubiques
$a$ doit diviser $120$, $200$ et $180$. Pour utiliser le moins de boîtes, on prend le plus grand : $120=2^3\times3\times5$, $200=2^3\times5^2$, $180=2^2\times3^2\times5$, donc le PGCD est $2^2\times5=20$. L'arête est **20 cm**, et il faut $6\times10\times9=540$ boîtes.

# 31 | 65 | Quatre chiffres consécutifs
Les chiffres sont $k,\ k+1,\ k+2,\ k+3$ avec $1\le k\le6$. Leur somme $4k+6$ doit être multiple de $9$ : les valeurs possibles sont $10,14,18,22,26,30$, donc $k=3$. Le nombre est $n=\mathbf{3456}$.
`});
