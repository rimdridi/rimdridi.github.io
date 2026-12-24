LY.page({id: "t2-03", cours: LY.R`
# La courbe d'une fonction
La courbe $C$ de $f$ est l'ensemble des points $M(x\,;f(x))$, où $x$ parcourt l'ensemble de définition.

> $M(x\,;y)\in C$ équivaut à : $x\in D_f$ **et** $y=f(x)$.

Une verticale coupe la courbe d'une fonction **au plus une fois**, car un réel a au plus une image. Un cercle entier n'est donc pas la courbe d'une fonction.

# Lire un graphique
${LY.F({x: [-3.6, 3.6], y: [-2.4, 3.4], axes: 1, grille: 1, f: [["0.5*x*x-1.5", "b", -3, 3], ["0.5", "r-"]], p: {A: [-2, 0.5, "g"], B: [2, 0.5, "d"], S: [0, -1.5, "b"]}, l: "Une fonction définie sur [–3 ; 3], et la droite d'équation y = 0,5."})}

- **Image de $a$** : on part de $a$ sur l'axe des abscisses, on rejoint la courbe, on lit l'ordonnée.
- **Antécédents de $b$** : on trace la droite $y=b$ et on lit les abscisses des points communs. Ici $0,5$ a deux antécédents, $-2$ et $2$.
- **$f(x)<b$** : on garde les abscisses des points de la courbe situés sous la droite $y=b$. Ici $]-2\,;2[$.
- **$f(x)=g(x)$** : ce sont les abscisses des points communs aux deux courbes.

# Sens de variation
> Sur un intervalle $I$ :
- $f$ est **croissante** si, pour tous $a<b$ de $I$, $f(a)\le f(b)$ : l'ordre est conservé ;
- $f$ est **décroissante** si, pour tous $a<b$ de $I$, $f(a)\ge f(b)$ : l'ordre est inversé.

? Méthode : prends $a<b$ dans $I$, puis étudie le signe de $f(b)-f(a)$ en factorisant par $(b-a)$.

Exemple : $f(x)=x^2$ sur $[0\,;+\infty[$. $f(b)-f(a)=(b-a)(b+a)\ge0$ : $f$ est croissante.

! Les variations se donnent sur un **intervalle**, pas sur une réunion d'intervalles.

# Maximum et minimum
$f(a)$ est le maximum de $f$ sur $I$ si $f(x)\le f(a)$ pour tout $x$ de $I$. C'est le minimum si $f(x)\ge f(a)$ pour tout $x$ de $I$.

Si $f$ est croissante puis décroissante, elle a un maximum au changement ; décroissante puis croissante, un minimum.

# Fonctions paires et impaires
On vérifie d'abord que $D_f$ est **symétrique par rapport à $0$** : si $x\in D_f$, alors $-x\in D_f$.

> | | Condition | Courbe |
| paire | $f(-x)=f(x)$ | symétrique par rapport à l'axe des ordonnées |
| impaire | $f(-x)=-f(x)$ | symétrique par rapport à l'origine |

Exemples : $x^2$ et $|x|$ sont paires ; $x^3$ et $\frac1x$ sont impaires ; $x+1$ n'est ni paire ni impaire.

! « Ni paire ni impaire » est une réponse possible, et même la plus fréquente. Un seul contre-exemple numérique suffit pour le prouver.
`, ex: LY.R`
# = Assimiler

# 1 | 40 | Domaine, images et antécédents
a) $4-x^2\ge0$ équivaut à $-2\le x\le2$ : $D_f=[-2\,;2]$.

b) $f(-2)=0$ ; $f(0)=2$ ; $f(\sqrt3)=\sqrt{4-3}=1$.

c) $\sqrt{4-x^2}=2$ donne $x^2=0$ : $2$ a un seul antécédent, $0$.

# 2 | 40 | Lecture graphique
1) a) $f(-2)=-1$ ; $f(0)=1$ ; $f(2)=3$. b) Les antécédents de $1$ sont $-4$ et $0$. c) La valeur minimale est $-1$, atteinte en $-2$.

2) La courbe est au-dessus de la droite $y=1$ pour $x>0$ : $S=\,]0\,;6]$. (En $-4$, elle la touche sans la dépasser.)

# 3 | 40 | Décrire les variations
- $f$ est décroissante sur $[-3\,;-1]$ et décroissante sur le second intervalle, à partir de $1$. (L'énoncé écrit $[1\,;4]$, la courbe imprimée s'arrête à $3$.)
- $g$ est croissante sur $[-3\,;-2]$, décroissante sur $[-2\,;0]$, croissante sur $[0\,;1]$.
- $h$ est croissante sur $[-3\,;1]$, puis constante sur $[1\,;3]$.

# 4 | 40 | Deux carrés de même centre
Quand $x$ augmente, le carré blanc grandit : son périmètre augmente et la région grise diminue. Donc $P$ est **croissante** et $A$ est **décroissante** sur $]0\,;4[$.

# 5 | 41 | La fonction |x| − 2
a) Sur $[-5\,;0]$, $f(x)=-x-2$. Si $a<b$, alors $-a>-b$ et $f(a)>f(b)$ : décroissante. Sur $[0\,;5]$, $f(x)=x-2$. Si $a<b$, $f(a)<f(b)$ : croissante.

b) Deux segments qui se rejoignent en $(0\,;-2)$ :

${LY.F({x: [-5.4, 5.4], y: [-2.5, 3.5], axes: 1, grille: 1, f: [["Math.abs(x)-2", "b", -5, 5]]})}

# 6 | 41 | Parité sur un graphique
- $f$ : son domaine $[-3\,;-1]\cup[0\,;2]$ n'est pas symétrique par rapport à $0$. **Ni paire ni impaire.**
- $g$ : courbe symétrique par rapport à l'axe des ordonnées. **Paire.**
- $h$ : courbe symétrique par rapport à $O$. **Impaire.**

# 7 | 41 | Compléter une courbe par symétrie
a) $|x|\ge1$ : $D_f=\,]-\infty\,;-1]\cup[1\,;+\infty[$.

b) $D_f$ est symétrique par rapport à $0$, et $f(-x)=\sqrt{|-x|-1}=\sqrt{|x|-1}=f(x)$ : $f$ est paire.

c) On complète par symétrie par rapport à l'axe des ordonnées :

${LY.F({x: [-6, 6], y: [-0.6, 3], axes: 1, grille: 1, f: [["Math.sqrt(x-1)", "b", 1, 6], ["Math.sqrt(-x-1)", "r", -6, -1]], l: "En rouge, la partie ajoutée."})}

# = Appliquer

# 1 | 45 | Ensembles de définition
- a) $|x|\le2$ : $D_f=[-2\,;2]$.
- b) $x(x+2)\ge0$ : $D_f=\,]-\infty\,;-2]\cup[0\,;+\infty[$.
- c) $x\ge0$ et $x\ne1$ : $D_f=[0\,;1[\,\cup\,]1\,;+\infty[$.
- d) $\frac{x^2-1}x\ge0$ : tableau de signes avec $-1,\ 0,\ 1$ : $D_f=[-1\,;0[\,\cup\,[1\,;+\infty[$.

# 2 | 45 | Chercher des antécédents
- De $0$ : $x=0$.
- De $1$ : $x=x^2+1$, soit $x^2-x+1=0$, $\Delta=-3$ : aucun.
- De $-2$ : $2x^2+x+2=0$, $\Delta=-15$ : aucun.

# 3 | 45 | Points d'une courbe
a) $x\ge2$ et $x\ne3$ : $D_f=[2\,;3[\,\cup\,]3\,;+\infty[$.

b) $f(2)=0$ : $A\in C$. $3\notin D_f$ : $B\notin C$. $0\notin D_f$ : l'autre point d'abscisse $0$ n'est pas sur $C$. $f(4)=\frac{\sqrt2}1=\sqrt2$ : le point $(4\,;\sqrt2)$ est sur $C$.

# 4 | 45 | Lecture sur une courbe
1) a) $f(-1)=0$ ; $f(0)=0$ ; $f\left(-\frac12\right)=1$. b) La valeur maximale est $1$. c) $-\frac12$ a **deux** antécédents.

2) a) $f(x)=1$ : $S=\left\{-\frac12\right\}$ ; $f(x)=0$ : $S=\{-1\,;0\}$. b) $f(x)<0$ : $S=[-3\,;-1[\,\cup\,]0\,;2]$.

# 5 | 45 | Variations de |x − 2|
Sur $[0\,;2]$, $f(x)=2-x$ : si $a<b$, alors $f(a)-f(b)=b-a>0$, donc $f$ est décroissante. Sur $[2\,;5[$, $f(x)=x-2$ : si $a<b$, $f(b)-f(a)=b-a>0$, donc $f$ est croissante.

# 6 | 45 | Vrai ou faux sur la parité
- a) **Faux** : $3$ est dans $[-2\,;3]$, mais pas $-3$.
- b) **Vrai** : le domaine est symétrique et $\frac1{-x}=-\frac1x$.
- c) **Faux** : $f(-x)=-x|-x|=-x|x|=-f(x)$, donc $f$ est impaire.

# = Maîtriser

# 7 | 45 | Résolutions graphiques avec deux courbes
- a) $f(x)=1$ : $S=\{0\,;4\}$
- b) $g(x)=-2$ : $S=\{-2\,;6\}$
- c) $f(x)=g(x)$ : $S=\{0\,;4\}$
- d) $f(x)<1$ : $S=\,]0\,;4[$
- e) $-2<g(x)<1$ : $S=\,]-2\,;0[\,\cup\,]4\,;6[$
- f) $f(x)\ge g(x)$ : $S=[-3\,;0]\cup[4\,;7]$

# 8 | 45 | Un demi-cercle
1) a) $9-x^2\ge0$ : $D_f=[-3\,;3]$. b) Ce domaine est symétrique et $f(-x)=\sqrt{9-x^2}=f(x)$ : $f$ est paire.

2) Soit $0\le a<b\le3$. Alors $a^2<b^2$, $9-a^2>9-b^2\ge0$, donc $f(a)>f(b)$ : $f$ est décroissante sur $[0\,;3]$.

3) a) $OM^2=x^2+f(x)^2=x^2+9-x^2=9$, donc $OM=3$. b) $C$ est le **demi-cercle** de centre $O$ et de rayon $3$ situé au-dessus de l'axe des abscisses (car $f(x)\ge0$).

${LY.F({x: [-3.6, 3.6], y: [-0.6, 3.5], axes: 1, grille: 1, f: [["Math.sqrt(9-x*x)", "b", -3, 3]]})}

# 9 | 46 | Comparer avec les variations
a) $4<5$ et $f$ est croissante sur $[3\,;7]$ : $f(4)\le f(5)$.

b) $f$ croissante sur $[3\,;7]$ : $f(4)\ge f(3)=1$. $f$ décroissante sur $[7\,;10]$ : $f(10)\le f(8)=0$. Donc $f(10)\le0<1\le f(4)$ : $f(4)>f(10)$.

# 10 | 46 | Transformer une fonction croissante
Soit $a<b$ dans $[-1\,;5]$ ; on a $f(a)\le f(b)$.

a) $f(a)+1\le f(b)+1$, donc $g(a)\le g(b)$ : $g$ est croissante.

b) $-f(a)\ge-f(b)$, donc $h(a)\ge h(b)$ : $h$ est **décroissante**.

# 11 | 46 | Étudier la parité
- $f(1)=2$ et $f(-1)=0$ : ni $f(-1)=f(1)$, ni $f(-1)=-f(1)$. **Ni paire ni impaire.**
- $D_g=\R\setminus\{-2\,;2\}$ est symétrique et $g(-x)=\frac{-x}{|x|-2}=-g(x)$. $g$ est **impaire**.
- $h(x)=\sqrt{x-1}$ est définie sur $[1\,;+\infty[$, qui n'est pas symétrique. **Ni paire ni impaire.**

# 12 | 46 | Compléter deux courbes
$f$ est paire : symétrie par rapport à l'axe des ordonnées. $g$ est impaire : symétrie par rapport à l'origine $O$.

${LY.F({x: [-2.4, 2.4], y: [-1.6, 3.4], axes: 1, grille: 1, f: [["1-4.5*x*x", "b", 0, 0.6667], ["-1+4*Math.sqrt((x-0.6667)*0.75)", "b", 0.6667, 2], ["1-4.5*x*x", "r", -0.6667, 0], ["-1+4*Math.sqrt((-x-0.6667)*0.75)", "r", -2, -0.6667]], l: "Courbe de f : la partie rouge est ajoutée (allure)."})}

${LY.F({x: [-6.4, 6.4], y: [-3.4, 3.4], axes: 1, grille: 1, f: [["-1+2*Math.sqrt(-2-x)", "b", -6, -2], ["x/2", "b", -2, 0], ["x/2", "r", 0, 2], ["1-2*Math.sqrt(x-2)", "r", 2, 6]], l: "Courbe de g : la partie rouge est ajoutée (allure)."})}

# 13 | 46 | Le rectangle de plus petit périmètre
1) a) Une longueur est strictement positive : $D_f=\,]0\,;+\infty[$. b) L'autre côté mesure $\frac4x$, donc $f(x)=2\left(x+\frac4x\right)=2x+\frac8x$.

2) a) $f(b)-f(a)=2(b-a)+\frac{8(a-b)}{ab}=2(b-a)\left(1-\frac4{ab}\right)=\frac{2(b-a)(ab-4)}{ab}$.

b) $2(b-a)>0$ et $ab>0$ : le signe est celui de $ab-4$.
- Si $0<a<b\le2$, alors $ab<4$ : $f(b)<f(a)$, $f$ est décroissante sur $]0\,;2]$.
- Si $2\le a<b$, alors $ab>4$ : $f$ est croissante sur $[2\,;+\infty[$.

3) $f$ a un minimum en $x=2$ : l'autre côté mesure aussi $2$. C'est le **carré de côté 2 cm**, de périmètre $8$ cm.
`});
