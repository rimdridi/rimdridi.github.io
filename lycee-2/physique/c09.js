LY.page({id: "c09", cours: LY.R`
# Corps solides, corps déformables
- Un corps est **indéformable** quand sa forme ne change pas : une bille d'acier, un caillou. En mécanique, on l'appelle un **solide**.
- Un corps est **déformable** quand sa forme peut changer : un ressort, de la pâte à modeler, un tas de sable, un liquide, un gaz.

Parmi les corps déformables, on distingue :
- les corps **élastiques**, qui reprennent leur forme quand la force cesse (ressort, élastique) ;
- les corps **plastiques**, qui restent déformés (pâte à modeler).

! Le sable est fait de grains solides, mais un tas de sable n'est pas « un solide » au sens de la mécanique : il se déforme.

# Le point matériel
Quand un corps est très petit par rapport à l'espace où il se déplace, je le remplace par un simple point qui porte toute sa masse.

> Un **point matériel** est un corps dont les dimensions sont négligeables devant les distances étudiées. On ne garde que sa **masse** $m$, placée en son centre d'inertie.

Exemple : la Terre qui tourne autour du Soleil peut être un point matériel. Mais si j'étudie le jour et la nuit, sa taille et sa rotation comptent : elle n'est plus un point.

# Le système matériel
> Un **système matériel** est un ensemble de corps (ou de points matériels) que je choisis et que je délimite clairement. Je le note $S=\{\text{corps 1},\ \text{corps 2},\dots\}$.

- Système **indéformable** : les distances entre ses points ne changent pas (une bille, le cadre d'un vélo).
- Système **déformable** : au moins une distance peut changer (une bicyclette qui roule, le Système solaire, un ressort).

Sa masse est la somme des masses : $M=m_1+m_2+\dots$

Son poids est la somme des poids :

$$\v P=m_1\v g+m_2\v g+\dots=M\v g$$

# Le centre d'inertie G
Le poids total s'applique en un seul point : le **centre d'inertie** $G$, appelé aussi **centre de gravité**.

Je fixe deux boules aux bouts d'une tige légère, puis je cherche où soulever la tige pour qu'elle reste en équilibre. Ce point est plus près de la boule la plus lourde.

${PH.dessin(420, 175, [["l", 80, 95, 340, 95, "n"], ["c", 80, 95, 26, "b", "b"], ["c", 340, 95, 15, "r", "r"], ["pt", 145, 95, "G", 0, 22], ["l", 145, 95, 145, 25, "g"], ["t", 80, 45, "m_1", "b"], ["t", 340, 60, "m_2", "r"], ["t", 80, 140, "A"], ["t", 340, 130, "B"], ["f", 145, 160, 82, 160, "g"], ["f", 82, 160, 145, 160, "g"], ["f", 145, 160, 338, 160, "g"], ["f", 338, 160, 145, 160, "g"]], "G est plus proche de la masse la plus grande : m₁ × GA = m₂ × GB.")}

> $G$ est le **barycentre** des masses : $m_1\v{GA}+m_2\v{GB}=\v0$.

Avec les coordonnées dans un repère, on obtient la formule la plus utile :

$$x_G=\frac{m_1x_1+m_2x_2}{m_1+m_2}\qquad y_G=\frac{m_1y_1+m_2y_2}{m_1+m_2}$$

> Pour un solide **homogène**, $G$ se trouve sur les éléments de symétrie : milieu d'une tige, centre d'un disque, d'une boule ou d'un cube, intersection des médianes d'un triangle.

? Pour un solide de forme compliquée : 1) je le découpe en formes simples ; 2) je note la masse et le centre de chaque morceau ; 3) j'applique la formule du barycentre. Pour un trou, je compte sa masse avec le signe moins.

! $G$ peut se trouver **hors** de la matière : le centre d'un anneau est vide.

# Forces intérieures et forces extérieures
Une force est toujours exercée **par** un corps **sur** un autre corps.

> - Force **extérieure** : elle est exercée par un corps qui n'est **pas** dans le système.
> - Force **intérieure** : elle est exercée par un corps du système sur un autre corps du **même** système.

La même force peut donc être intérieure ou extérieure : tout dépend du système choisi.

Exemple : un cycliste tire une remorque.
- Système $\{\text{remorque}\}$ : la force du vélo sur la remorque est extérieure.
- Système $\{\text{remorque, vélo, cycliste}\}$ : cette force est intérieure.

> D'après la 3e loi de Newton, les forces intérieures vont toujours par paires opposées : $\v{F}_{A/B}=-\v{F}_{B/A}$. Leur somme est nulle. Elles ne peuvent donc pas mettre en mouvement le centre d'inertie du système.

# Faire le bilan des forces
? - **1)** J'écris le système choisi.
- **2)** Je dessine tous les corps présents, sans oublier la **Terre**, le **sol** et l'**air**.
- **3)** Je relie les corps qui agissent l'un sur l'autre : trait plein pour un **contact**, pointillé pour une action **à distance** (le poids).
- **4)** J'entoure le système : c'est la frontière.
- **5)** Les flèches qui **traversent** la frontière sont les forces extérieures. Celles qui restent dedans sont les forces intérieures.

${PH.dessin(440, 235, [["p", "M30 20H290V125H30z", "m", "", 1], ["t", 40, 14, "frontière du système", "m", "start"], ["r", 50, 48, 95, 42, "b", "b"], ["t", 97, 74, "remorque"], ["r", 180, 48, 95, 42, "v", "v"], ["t", 227, 74, "cycliste"], ["r", 60, 180, 90, 40, "o", "o"], ["t", 105, 205, "Terre"], ["r", 200, 180, 90, 40, "g", "g"], ["t", 245, 205, "sol"], ["r", 350, 50, 60, 40, "e", "b"], ["t", 380, 75, "air"], ["f", 147, 69, 178, 69, "g"], ["f", 178, 69, 147, 69, "g"], ["l", 88, 92, 98, 178, "r", 1], ["l", 218, 92, 130, 178, "r", 1], ["l", 110, 92, 220, 178, "r"], ["l", 240, 92, 246, 178, "r"], ["l", 277, 69, 348, 69, "r"], ["p", "M100 46Q230 -8 360 48", "r"]], "Système {remorque, cycliste sur son vélo} : les traits rouges traversent la frontière, ce sont les forces extérieures.")}
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 146 | Compléter les phrases
- **point** matériel (barrer « système »).
- la **somme** des masses de ses éléments.
- la **somme** des poids de tous ses éléments.
- appliqué en son **centre d'inertie**, appelé également **centre de gravité**.
- toujours **proche** des éléments **les plus lourds**.

# 2 | 146 | Vrai ou faux
- **Vrai.** Exemple : le centre d'un anneau ou d'un bol est dans le vide.
- **Faux.** Les forces intérieures vont par paires (3e loi de Newton) : leur nombre est toujours pair et leur ensemble est équivalent à la force nulle.
- **Vrai.** Il suffit que les distances ne changent pas, par exemple la Terre et un satellite géostationnaire.
- **Faux.** $G$ est un point géométrique : ce n'est pas lui qui pèse. Le poids du système est la somme des poids de tous ses éléments ; il est seulement **appliqué** en $G$.
- **Faux.** Certaines forces intérieures peuvent bien devenir extérieures, mais celles qui restent intérieures vont encore par paires : leur somme reste nulle.

# = Je sais appliquer le cours

# 3 | 147 | Le parachutiste et son parachute
Système $S=\{\text{parachutiste, parachute}\}$.

| Interaction | Type | Pour $S$ |
| Terre – parachutiste | à distance | force extérieure : poids $\v{P_1}$ |
| Terre – parachute | à distance | force extérieure : poids $\v{P_2}$ |
| air – parachute | contact | force extérieure, vers le haut |
| air – parachutiste | contact | force extérieure, vers le haut |
| parachute – parachutiste (suspentes) | contact | deux forces **intérieures** opposées |

**Forces extérieures** : les deux poids et les deux forces de l'air. **Forces intérieures** : l'action du parachute sur l'homme et celle de l'homme sur le parachute ; leur somme est nulle.

# 4 | 147 | Une personne et sa canne
**a)** Systèmes possibles :
- $\{\text{personne}\}$ : déformable, elle marche ;
- $\{\text{canne}\}$ : indéformable ;
- $\{\text{personne, canne}\}$ : déformable.

**b)** Forces extérieures pour chaque système :
- $\{\text{personne}\}$ : son poids, la réaction du sol sur ses pieds, la force de la canne sur sa main ;
- $\{\text{canne}\}$ : son poids, la réaction du sol sur la canne, la force de la main sur la canne ;
- $\{\text{personne, canne}\}$ : les deux poids, la réaction du sol sur les pieds, la réaction du sol sur la canne. Les forces main–canne sont devenues intérieures.

L'air agit aussi, mais très peu : on le néglige.

# 5 | 147 | Le poisson rouge
**a)** Interactions : Terre–poisson, Terre–eau et Terre–aquarium (à distance) ; eau–poisson, eau–aquarium et aquarium–table (contact).

**b)** Forces extérieures :
- $\{\text{poisson}\}$ : son poids, et la force exercée par l'eau, vers le haut (la poussée d'Archimède, chapitre 14).
- $\{\text{poisson, aquarium, eau}\}$ : le poids de l'ensemble et la réaction de la table. Les forces entre l'eau, le poisson et l'aquarium sont intérieures.

# 6 | 147 | Le centre d'inertie hors de la matière
Trois exemples : une **bague**, un **cadre** de photo vide, un **tabouret** (G est sous le siège, entre les pieds). On peut aussi citer un pneu, un bol ou une équerre en L.

# 7 | 147 | L'équerre de menuisier
Je note $L$ la longueur de chaque règle, supposée fine. L'angle droit est à l'origine $O$. La règle la plus lourde, de masse $2m$, est sur l'axe $Ox$.

$G_1\left(\frac L2\,;0\right)$ avec la masse $2m$, et $G_2\left(0\,;\frac L2\right)$ avec la masse $m$.

$$x_G=\frac{2m\times\frac L2}{3m}=\frac L3\qquad y_G=\frac{m\times\frac L2}{3m}=\frac L6$$

$G$ est sur le segment $[G_1G_2]$, au **tiers** à partir de $G_1$ (le côté lourd). Il est hors de la matière.

${LY.F({x: [-0.4, 6.4], y: [-0.5, 6.4], s: [["O", "X", "b"], ["O", "Y", "v"], ["G₁", "G₂", "g-"]], p: {O: [0, 0, "g"], X: [6, 0, "x"], Y: [0, 6, "x"], "G₁": [3, 0, "h"], "G₂": [0, 3, "d"], G: [2, 1, "h"]}, t: [[4.8, 0.3, "2m", "b"], [0.5, 5, "m", "v"]], l: "La règle bleue est deux fois plus lourde : G est plus près de G₁."})}

# 8 | 147 | Équilibrer une roue
**a)** La masselotte se place sur la jante, du côté **opposé** à $G$, sur la droite qui passe par $G$ et par l'axe $O$. Ainsi, le nouveau centre d'inertie peut revenir en $O$.

**b)** Le barycentre est en $O$ : $M\times OG=m\times r$.

$$m=\frac{M\times OG}{r}=\frac{12\times1,5}{280}\approx0,064\ \text{kg}$$

La masselotte a une masse d'environ **64 g**. (Les deux longueurs sont en millimètres.)

# 9 | 147 | Centre d'inertie de trois molécules
**a)** Les deux atomes d'oxygène ont la même masse. Leur barycentre est donc au milieu des deux, et il doit être sur le carbone. La molécule est **linéaire et symétrique** : O=C=O, avec le carbone au milieu.

**b)** Eau. Origine en $O$ (noyau d'oxygène), axe $Ox$ sur la bissectrice de l'angle HOH, qui est un axe de symétrie : $G$ est dessus.

Chaque hydrogène a pour abscisse $100\cos52,5°\approx60,9$ pm.

$$x_G=\frac{16\times0+2\times1\times60,9}{18}\approx6,8\ \text{pm}$$

$G$ est sur la bissectrice, à **6,8 pm** de l'oxygène, du côté des hydrogènes.

**c)** Dioxyde d'azote. Origine sur l'azote $N$, axe $Ox$ sur la bissectrice de l'angle ONO.

Chaque oxygène a pour abscisse $150\cos67°\approx58,6$ pm.

$$x_G=\frac{14\times0+2\times16\times58,6}{46}\approx40,8\ \text{pm}$$

$G$ est sur la bissectrice, à environ **41 pm** de l'azote, du côté des oxygènes.

# 10 | 148 | Le disque troué
**a)** Le disque complet a son centre d'inertie en $O$. On enlève de la matière à droite : $G$ se déplace **vers la gauche**, sur l'axe de symétrie $(OP)$, du côté opposé au trou.

**b)** La masse est proportionnelle à la surface. Le rayon du trou est $\frac R2$, donc sa masse est $\frac M4$. Il reste $\frac{3M}4$. Le centre du trou est à $\frac R2$ de $O$.

$$x_G=\frac{M\times0-\frac M4\times\frac R2}{\frac{3M}4}=-\frac R6$$

$G$ est à $\frac R6$ de $O$, du côté opposé à $P$.

**c)** Je place $m$ en $P$, à la distance $R$ de $O$ :

$$m\times R=\frac{3M}4\times\frac R6\qquad m=\frac M8=\frac{250}8\approx31\ \text{g}$$

# 11 | 148 | Deux solides et deux ressorts
**a)** On néglige la masse des ressorts.

| Système | Forces intérieures | Forces extérieures |
| $\{S_1,R_1\}$ | entre $R_1$ et $S_1$ | poids de $S_1$, force du point fixe $O$ sur $R_1$, force de $R_2$ sur $S_1$ |
| $\{S_2,R_2\}$ | entre $R_2$ et $S_2$ | poids de $S_2$, force de $S_1$ sur $R_2$ |
| $\{S_1,S_2,R_2\}$ | entre $S_1$ et $R_2$, entre $R_2$ et $S_2$ | poids de $S_1$, poids de $S_2$, force de $R_1$ sur $S_1$ |

**b)** Le ressort $R_2$ porte seulement $S_2$ :

$$x_2=\frac{m_2g}{k_2}=\frac{0,030\times10}{150}=0,002\ \text{m}=2\ \text{mm}$$

Le ressort $R_1$ porte les **deux** solides :

$$x_1=\frac{(m_1+m_2)g}{k_1}\qquad x_1=\frac{0,050\times10}{100}=0,005\ \text{m}=5\ \text{mm}$$

# 12 | 148 | L'automobile et la caravane
**1) Système {caravane}.** Elle est en interaction avec la Terre, la route, l'air et l'automobile. Forces : le poids (vertical, vers le bas), la réaction de la route (vers le haut, inclinée vers l'arrière), la force de l'air (vers l'arrière), la traction de l'automobile (vers l'avant).

${PH.dessin(430, 235, [["sol", 10, 165, 420, 165], ["r", 130, 60, 170, 85, "b", "b"], ["c", 215, 150, 15, "g", "n"], ["l", 300, 135, 350, 135, "n"], ["v", 215, 105, 215, 215, "r", "P", 16, 0], ["v", 215, 165, 190, 58, "v", "R", -14, 36], ["v", 130, 90, 60, 90, "o", "F_air", -12, -8], ["v", 350, 135, 415, 135, "m", "T", -10, -12], ["f", 330, 25, 410, 25, "g"], ["t", 370, 18, "mouvement", "g"]], "Forces extérieures sur la caravane (sans échelle).")}

**2) Système {automobile}.** Elle est en interaction avec la Terre, la route, l'air et la caravane. Forces : le poids, la réaction de la route sur les roues motrices (vers le haut, inclinée vers l'**avant**), la force de l'air (vers l'arrière), la traction de la caravane (vers l'**arrière**).

**3) Système {caravane, automobile}.** Forces extérieures : les deux poids, les réactions de la route sur l'automobile et sur la caravane, les deux forces de l'air. Les forces entre l'automobile et la caravane sont intérieures : elles disparaissent du bilan.

# 13 | 148 | Le nageur et la barque
**1) Bilan des forces**
- $\{\text{plongeur}\}$ : son poids, et la force de la barque sur ses pieds (vers le haut et vers l'arrière).
- $\{\text{barque}\}$ : son poids, la poussée de l'eau, et la force des pieds du plongeur (vers le bas et vers l'**avant**).
- $\{\text{barque, plongeur}\}$ : les deux poids et la poussée de l'eau. Les forces entre les pieds et la barque sont intérieures.

${PH.dessin(430, 215, [["eau", 10, 140, 410, 65], ["p", "M150 120H350L325 160H175z", "o", "o"], ["c", 158, 62, 11, "b", "b"], ["l", 158, 73, 165, 98, "b"], ["l", 165, 98, 160, 120, "b"], ["v", 160, 118, 85, 70, "r", "F_B", 50, -12], ["v", 160, 122, 235, 170, "v", "F_P", 70, 14], ["f", 340, 90, 410, 90, "g"], ["t", 375, 80, "avant", "g"]], "Les deux forces de contact sont opposées.")}

**2)** Le plongeur pousse la barque vers l'avant pour s'élancer vers l'arrière. D'après la 3e loi de Newton, ces deux forces sont opposées : le plongeur part d'un côté, la barque part de l'autre.

# = Activités du cours

# Activité 1 | 137 | Un liquide ou un gaz dans un vase
Ce sont des corps **déformables** : le liquide prend la forme du vase, et le gaz occupe tout le volume offert.

# Activités 2 et 3 | 137 | Élastiques ou plastiques
- **Élastiques** : le ressort, l'élastique, le tremplin, la balle de tennis. Autres exemples : une règle en acier, la corde d'un arc.
- **Plastiques** : le tas de sable, la pâte à modeler. Autres exemples : la terre à poterie, une feuille d'aluminium froissée.

# Activité 1 | 138 | Dessiner un satellite à l'échelle
$1$ cm représente $6\,000$ km $=6\times10^6$ m. Le satellite mesure $12$ m :

$$\frac{12}{6\times10^6}=2\times10^{-6}\ \text{cm}=20\ \text{nm}$$

C'est trop petit, même pour un microscope optique, qui ne montre pas les détails de moins de $200$ nm environ. Le satellite est donc bien un **point matériel** à cette échelle.

# Activité 2 | 138 | Peut-on parler de points matériels ?
- La Terre autour du Soleil, la Lune autour de la Terre, l'électron autour du noyau : **oui**, leurs dimensions sont très petites devant la distance parcourue.
- L'athlète qui saute : **non** si l'on étudie ses gestes. On peut seulement étudier la trajectoire de son centre d'inertie comme celle d'un point.

# Activité | 139 | Est-ce un système matériel ?
L'atome de sodium, la bicyclette et le dioxygène enfermé dans un flacon sont des systèmes matériels : ils sont faits de matière bien délimitée. L'oiseau aussi. **Une image projetée et une ombre** n'en sont pas : elles n'ont pas de masse.
`});
