LY.page({id: "c10", cours: LY.R`
# Que veut dire « en équilibre » ?
Un solide est en **équilibre** dans un repère terrestre quand tous ses points restent immobiles par rapport à la Terre.

Une valise posée dans un train qui roule est en équilibre par rapport au train, mais pas par rapport au quai. Je précise donc toujours le repère choisi.

Dans beaucoup de situations, trois forces agissent : un tableau accroché par un fil à un clou (deux tensions et le poids), un panier porté à deux (deux forces et le poids).

Pour écrire plus vite, je note $P$, $T$, $R$, $F$ les **valeurs** des forces, c'est-à-dire $\|\v P\|$, $\|\v T\|$, $\|\v R\|$, $\|\v F\|$. Elles se mesurent en newtons (N) avec un dynamomètre.

# Les conditions d'équilibre
Je tire sur un petit anneau léger avec trois dynamomètres. Quand il est immobile, je trace les trois fils sur une feuille. Voici ce que l'on observe :

> Si un solide soumis à **trois forces non parallèles** est en équilibre, alors :
> - les trois droites d'action sont dans un **même plan** (coplanaires) ;
> - elles se coupent en un **même point** (concourantes) ;
> - la **somme** des forces est nulle : $\v{F_1}+\v{F_2}+\v{F_3}=\v0$.

Dessinés bout à bout, les trois vecteurs forment un **triangle fermé**.

${PH.dessin(440, 215, [["v", 115, 105, 45, 60, "b", "F_1", -4, -10], ["v", 115, 105, 200, 72, "v", "F_2", 8, -10], ["v", 115, 105, 100, 183, "r", "F_3", 20, 4], ["pt", 115, 105, "O", 14, 18], ["f", 300, 95, 385, 62, "v"], ["f", 385, 62, 370, 140, "r"], ["f", 370, 140, 300, 95, "b"], ["t", 338, 68, "F_2", "v"], ["t", 394, 108, "F_3", "r"], ["t", 326, 130, "F_1", "b"], ["t", 115, 208, "les trois forces en O", "g"], ["t", 342, 208, "le triangle est fermé", "g"]], "Trois forces en équilibre : leur somme est nulle.")}

! Ces conditions sont **nécessaires**, mais pas suffisantes. Un solide qui avance en ligne droite à vitesse constante les vérifie aussi (1re loi de Newton). Il est en équilibre seulement s'il était immobile au départ.

# Résoudre un problème d'équilibre
? - **1)** Je choisis le **système** (le solide étudié).
- **2)** Je fais le **bilan** des forces extérieures.
- **3)** Je dessine le solide seul avec ses trois forces.
- **4)** Je choisis deux axes perpendiculaires $Ox$ et $Oy$.
- **5)** J'écris les **coordonnées** de chaque force.
- **6)** La somme des coordonnées est nulle sur chaque axe : j'obtiens deux équations.

**Exemple.** Une lampe de poids $P=20$ N est attachée au plafond par un fil. Je la tire à l'horizontale avec un second fil. Le premier fil fait alors un angle $\alpha=30°$ avec la verticale. Quelles sont les deux tensions ?

${PH.dessin(360, 235, [["sol", 260, 20, 100, 20], ["l", 100, 20, 180, 158, "n"], ["l", 100, 20, 100, 150, "g", 1], ["ang", 100, 20, 45, 270, 300, "α"], ["c", 180, 158, 9, "j", "o"], ["v", 180, 158, 142, 92, "b", "T_1", 24, 8], ["v", 180, 158, 262, 158, "v", "T_2", 0, -10], ["v", 180, 158, 180, 222, "r", "P", 16, 0], ["f", 290, 100, 330, 100, "g"], ["t", 340, 105, "x", "g"], ["f", 290, 100, 290, 60, "g"], ["t", 290, 52, "y", "g"]], "La lampe et ses trois forces.")}

| Force | Sur $Ox$ | Sur $Oy$ |
| $\v{T_1}$ | $-T_1\sin\alpha$ | $T_1\cos\alpha$ |
| $\v{T_2}$ | $T_2$ | $0$ |
| $\v P$ | $0$ | $-P$ |

Sur $Oy$ : $T_1\cos\alpha=P$, donc $T_1=\frac{20}{\cos30°}\approx23,1$ N.

Sur $Ox$ : $T_2=T_1\sin\alpha=P\tan\alpha\approx11,5$ N.

? On peut aussi faire un dessin à l'échelle : je trace $\v P$, puis les directions des deux autres forces, et je ferme le triangle. Je mesure ensuite les longueurs.

# La réaction du support et le frottement
Un support pousse sur le solide posé dessus : c'est la **réaction** $\v R$.

> - **Sans frottement**, $\v R$ est toujours **perpendiculaire** au support.
> - **Avec frottement**, $\v R$ s'incline. Elle a deux composantes : $\v N$, perpendiculaire au support, et $\v f$, parallèle au support. $\v f$ est la **force de frottement**.

Si $\theta$ est l'angle entre $\v R$ et la perpendiculaire au support :

$$f=R\sin\theta\qquad N=R\cos\theta\qquad\tan\theta=\frac fN$$

Je pousse une armoire de plus en plus fort. Au début, elle ne bouge pas : le frottement augmente en même temps que ma force et la compense. Puis, d'un coup, elle glisse : le frottement a atteint sa valeur maximale.

> L'angle $\theta$ ne peut pas dépasser une valeur $\theta_0$, l'**angle limite de frottement**. Tant que $\theta\le\theta_0$, l'équilibre est possible. Au-delà, le solide glisse.

- $\theta_0$ est grand pour des surfaces rugueuses, petit pour des surfaces lisses, presque nul avec de l'huile ou des billes.
- Le frottement maximal dépend de la force qui appuie sur le support, mais **pas** de l'aire de contact.

! Le frottement n'est pas toujours gênant : sans lui, on ne pourrait ni marcher, ni freiner.

# Le plan incliné
${PH.dessin(440, 215, [["p", "M20 185H200V80z", "g", "g"], ["r", 88, 90, 50, 34, "o", "o", -30], ["v", 113, 107, 113, 190, "r", "P", 15, 0], ["v", 121, 126, 121, 43, "v", "R", 16, 8], ["ang", 20, 185, 45, 0, 30, "α"], ["p", "M240 185H420V80z", "g", "g"], ["r", 308, 90, 50, 34, "o", "o", -30], ["v", 333, 107, 333, 190, "r", "P", 15, 0], ["v", 341, 121, 300, 49, "v", "R", -14, 10], ["v", 355, 95, 391, 74, "b", "F", 4, -10], ["ang", 240, 185, 45, 0, 30, "α"], ["t", 100, 210, "avec frottement", "g"], ["t", 325, 210, "sans frottement", "g"]], "À gauche, le frottement suffit. À droite, il faut une force F pour retenir le solide.")}

**Avec frottement**, deux forces suffisent : $\v P+\v R=\v0$. La réaction est verticale, donc inclinée de $\theta=\alpha$ par rapport à la perpendiculaire au plan. Le solide tient tant que $\alpha\le\theta_0$.

$$f=P\sin\alpha\qquad N=P\cos\alpha$$

? Pour mesurer $\theta_0$, j'incline doucement le plan. L'angle du plan au moment où le solide glisse est égal à $\theta_0$.

**Sans frottement**, il faut une troisième force. Si elle est parallèle au plan :

$$F=P\sin\alpha$$

> Comme $\sin\alpha<1$, on a $F<P$ : le plan incliné permet de monter une charge avec une force plus petite que son poids. C'est l'idée de la rampe d'un camion et des routes en lacets.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 159 | Vrai ou faux
- **Vrai.** Sans cette relation, l'équilibre est impossible.
- **Faux.** Elle ne suffit pas : le solide peut avancer à vitesse constante, ou tourner si les droites ne se coupent pas au même point.
- **Vrai.** C'est la 1re loi de Newton (principe d'inertie).
- **Faux.** La somme est nulle aussi pour un mouvement rectiligne uniforme de $G$.

# 2 | 159 | Compléter les phrases
Dans l'ordre : **réaction** du support ; **perpendiculaire** à la surface ; en **absence** de frottement ; une composante **parallèle** au support ; appelée **force de frottement**.

# = Je sais appliquer le cours
Dans les corrigés, $P$, $T$, $R$ et $F$ désignent les valeurs des forces.

# 3 | 159 | Trois forces de même intensité
**Oui.** Le triangle des forces a trois côtés égaux : il est équilatéral. Les trois forces sont dans un même plan, leurs droites d'action se coupent en un point, et elles font entre elles des angles de **120°**.

# 4 | 159 | Encadrer la troisième force
La troisième force est opposée à la somme des deux premières.
- La somme est la plus grande si les deux forces ont le même sens : $15+25=40$ N.
- Elle est la plus petite si elles sont de sens contraires : $25-15=10$ N.

Donc $10\ \text{N}\le F_3\le40\ \text{N}$. (Si les forces ne sont pas parallèles, les deux valeurs extrêmes sont exclues.)

# 5 | 159 | La branche sur le câble
La branche est au milieu : par symétrie, les deux brins ont la même tension $T$. Chaque brin fait $30°$ avec l'horizontale (figure du manuel).

${PH.dessin(400, 180, [["l", 20, 25, 200, 90, "g"], ["l", 380, 25, 200, 90, "g"], ["l", 20, 25, 130, 25, "g", 1], ["ang", 20, 25, 55, 340, 360, "α"], ["pt", 200, 90, ""], ["v", 200, 90, 125, 63, "b", "T", 0, 24], ["v", 200, 90, 275, 63, "b", "T", 0, 24], ["v", 200, 90, 200, 160, "r", "P", 16, 0]], "Les composantes horizontales des deux tensions se compensent.")}

Poids : $P=50\times10=500$ N. Sur l'axe vertical :

$$2T\sin30°=P\qquad T=\frac{500}{2\times0,5}=500\ \text{N}$$

Chaque brin est tendu avec une force de **500 N**.

# 6 | 160 | La barre retenue par un fil horizontal
Trois forces : le poids $P=10\times10=100$ N, appliqué au milieu $G$ ; la tension $\v T$ du fil, horizontale, vers le mur ; la réaction $\v R$ au point $A$.

**Construction** : la droite d'action de $\v P$ (verticale passant par $G$) coupe la droite $(BC)$ en un point $I$. Les trois droites sont concourantes : $\v R$ est donc portée par $(AI)$.

${PH.dessin(430, 300, [["l", 60, 20, 60, 260, "g"], ["sol", 60, 260, 230, 260], ["l", 60, 52, 180, 52, "n"], ["l", 60, 260, 180, 52, "o"], ["pt", 60, 260, "A", -13, 4], ["pt", 180, 52, "B", 12, -4], ["pt", 60, 52, "C", -13, 4], ["pt", 120, 156, "G", 14, 12], ["pt", 120, 52, "I", 0, -10], ["l", 120, 52, 120, 156, "g", 1], ["l", 60, 260, 120, 52, "g", 1], ["v", 120, 156, 120, 236, "r", "P", 15, 0], ["v", 180, 52, 157, 52, "b", "T", 0, 24], ["v", 60, 260, 83, 180, "v", "R", -14, 6], ["f", 330, 70, 330, 230, "r"], ["f", 330, 230, 284, 230, "b"], ["f", 284, 230, 330, 70, "v"], ["t", 372, 155, "P : 10 cm", "r"], ["t", 307, 252, "T : 2,9 cm", "b"], ["t", 262, 145, "R : 10,4 cm", "v"]], "À droite, le triangle des forces (échelle : 2 cm pour 20 N).")}

Je trace $\v P$ avec 10 cm, puis je ferme le triangle avec une horizontale et une parallèle à $(AI)$. Je mesure environ $2,9$ cm et $10,4$ cm.

- $T\approx29$ N, horizontale, vers la gauche.
- $R\approx104$ N, inclinée d'environ $74°$ sur l'horizontale.

**Vérification par le calcul** : $I$ est à la même hauteur que $B$, mais deux fois plus près de la verticale de $A$. L'angle $\beta$ de $(AI)$ avec l'horizontale vérifie donc $\tan\beta=2\tan60°\approx3,46$, soit $\beta\approx73,9°$. Puis $T=\frac{100}{3,46}\approx28,9$ N et $R=\sqrt{100^2+28,9^2}\approx104$ N.

# 7 | 160 | Glisser, basculer ou rester en équilibre ?
Trois forces : $P=10$ N, $F=2,5$ N et la réaction $\v R$ de la table.

**Glisse-t-il ?** Si le bloc est en équilibre, $f=F=2,5$ N et $N=P=10$ N.

$$\tan\theta=\frac{2,5}{10}=0,25\qquad\theta\approx14°$$

$14°<40°$ : le bloc **ne glisse pas**.

**Bascule-t-il ?** Les trois droites d'action sont concourantes au point $I$, situé sur la verticale de $G$, à la hauteur de $H$ (30 cm). $\v R$ passe par $I$ avec l'angle $\theta$. Elle touche donc la table à la distance $x$ de la verticale de $G$ :

$$x=30\times\tan\theta=30\times0,25=7,5\ \text{cm}$$

La base va jusqu'à $10$ cm de cette verticale. $7,5<10$ : le point d'application de $\v R$ est bien sous le bloc, il **ne bascule pas**.

Le bloc **reste en équilibre**, avec $R=\sqrt{10^2+2,5^2}\approx10,3$ N.

# 8 | 160 | La boule et ses deux fils
Poids : $P=0,100\times10=1$ N. $\v{T_B}$ est la tension du fil $AB$ ($60°$ avec la verticale) et $\v{T_C}$ celle du fil $AC$ ($40°$).

**Méthode analytique**
- Sur l'horizontale : $T_B\sin60°=T_C\sin40°$.
- Sur la verticale : $T_B\cos60°+T_C\cos40°=1$.

De la première équation : $T_C=T_B\frac{\sin60°}{\sin40°}\approx1,347\,T_B$. Dans la seconde : $T_B(0,5+1,347\times0,766)=1$.

$$T_B\approx0,65\ \text{N}\qquad T_C\approx0,88\ \text{N}$$

Chaque tension est dirigée le long du fil, de $A$ vers son point d'attache.

**Méthode graphique** : avec $10$ cm pour $1$ N, je trace $\v P$ vertical (10 cm). Par ses extrémités, je trace les directions des deux fils ; elles se coupent et ferment le triangle. Je mesure environ $6,5$ cm et $8,8$ cm. Les deux méthodes donnent le **même résultat**.

# 9 | 160 | La règle entre deux plans lisses
Il n'y a pas de frottement : chaque réaction est perpendiculaire à son plan. J'appelle $O$ l'arête commune et $I$ le point où se coupent les deux réactions.

- $OAIB$ a trois angles droits : en $O$ (les plans font $90°$), en $A$ et en $B$. C'est un **rectangle**.
- La règle $[AB]$ et le segment $[OI]$ sont ses diagonales : elles ont la même longueur et le même milieu. La règle est homogène : ce milieu est $G$.
- À l'équilibre, le poids passe aussi par $I$. La droite $(GI)$ est donc verticale, et $O$ est sur cette droite.

> $G$ doit être **à la verticale de l'arête $O$**, à la hauteur $OG=\frac{AB}2=10$ cm.

${PH.dessin(420, 260, [["p", "M20 240L20 113L240 240z", "g", "g"], ["p", "M240 240L355 41V240z", "g", "g"], ["l", 162, 195, 318, 105, "o"], ["pt", 162, 195, "A", -10, -8], ["pt", 318, 105, "B", 14, 4], ["pt", 240, 240, "O", 0, 17], ["pt", 240, 150, "G", 15, 12], ["pt", 240, 60, "I", 0, -9], ["l", 162, 195, 240, 60, "g", 1], ["l", 318, 105, 240, 60, "g", 1], ["l", 240, 60, 240, 240, "g", 1], ["v", 162, 195, 188, 150, "v", "R_A", -18, 0], ["v", 318, 105, 279, 82, "v", "R_B", 14, -8], ["v", 240, 150, 240, 205, "r", "P", 14, 0]], "La règle à l'équilibre : A est sur le plan à 30°, B sur le plan à 60°.")}

$(OI)$ est verticale, et le plan de $A$ fait $60°$ avec la verticale : $OA=20\cos60°=10$ cm et $OB=20\cos30°\approx17,3$ cm. La règle est inclinée de **30°** sur l'horizontale, avec $B$ plus haut que $A$.

! Sur la figure du manuel, la règle est dessinée horizontale. Ce n'est pas sa position d'équilibre.

# 10 | 161 | Le cube sur le plan incliné sans frottement
**a)** Trois forces : le poids $\v P$, la tension $\v T$ parallèle au plan, et la réaction $\v R$, perpendiculaire au plan. Je note $a$ l'arête du cube. Les trois droites doivent être concourantes.

La verticale de $G$ coupe la ligne du fil en un point $I$. $G$ est à la distance $\frac a2$ de cette ligne, que le fil soit en $A$ (face du haut) ou en $A'$ (face du bas). $I$ est donc décalé, le long du plan, de :

$$d=\frac a2\tan\alpha$$

$\v R$ passe par $I$ perpendiculairement au plan. Elle doit s'appliquer sous la base du cube, donc $d\le\frac a2$ :

$$\tan\alpha\le1\qquad\alpha\le\alpha_m=45°$$

**b)** Pour $\alpha>45°$, l'équilibre est impossible et le cube **bascule**.
- Fil en $A$ : $\v R$ devrait passer au-delà de l'arête du haut de la base ($A'$). Le cube bascule autour de cette arête, vers le **haut** de la pente.
- Fil en $A'$ : $\v R$ devrait passer au-delà de l'arête du bas. Le cube bascule autour de cette arête, vers le **bas** de la pente.

# 11 | 161 | L'anneau, les deux masses et la poulie
Système : l'anneau $A$. Trois forces : la tension $\v T$ du fil $OA$, la force $m_1g$ vers le bas, la force $m_2g$ horizontale (la poulie change la direction, pas la valeur).

- Sur la verticale : $T\cos40°=m_1g$.
- Sur l'horizontale : $T\sin40°=m_2g$.

**a)** Je divise les deux égalités : $m_2=m_1\tan40°=10\times0,839\approx8,4$ kg.

**b)** $T=\frac{m_1g}{\cos40°}=\frac{98}{0,766}\approx128$ N.

**c)** Non : $g$ s'est simplifié dans $m_2=m_1\tan\alpha$. L'équilibre serait le même sur la Lune. Seule la tension $T$ change avec $g$.

# 12 | 161 | Le solide retenu par un ressort
**a)** Sans frottement, sur l'axe parallèle au plan : $k\,x_t=mg\sin\alpha$.

$$x_t=\frac{10\times9,8\times\sin60°}{1000}\approx0,085\ \text{m}=8,5\ \text{cm}$$

**b)** Si le contact était vraiment sans frottement, le moindre déplacement de $A$ ferait bouger $(S)$. Or il reste immobile tant que le ressort ne change pas de plus de $20$ mm : il y a donc du **frottement**.

La variation de tension est compensée par le frottement, vers le bas ou vers le haut selon le cas. Sa valeur maximale est :

$$f_{max}=1000\times0,020=20\ \text{N}$$

La réaction perpendiculaire au plan vaut $N=mg\cos60°=49$ N.

$$\tan\theta_0=\frac{20}{49}\approx0,41\qquad\theta_0\approx22°$$

Le contact est caractérisé par un angle limite de frottement d'environ **22°**. Comme $22°<60°$, le solide glisserait sans le ressort.

# = Activités du cours

# Activité | 157 | Le frottement maximal et le poids
Sur une table horizontale, juste avant le glissement, $\v R$ est inclinée de $\theta_0$. On a $N=P$ et $f_{lim}=N\tan\theta_0$, donc

$$f_{lim}=P\tan\theta_0$$

$\tan\theta_0$ est une constante pour deux surfaces données : $f_{lim}$ est **proportionnelle au poids**. Quatre chaises empilées sont donc quatre fois plus difficiles à faire glisser qu'une seule.
`});
