LY.page({id: "c20", cours: LY.R`
# La lumière change de direction
Je plonge une paille dans un verre d'eau : elle paraît cassée. La lumière qui vient de la paille change de direction en sortant de l'eau.

> La **réfraction** est le passage de la lumière d'un milieu transparent à un autre, avec en général un **changement de direction** à la surface de séparation.

La surface de séparation des deux milieux s'appelle un **dioptre**.

# Les lois de la réfraction
$i_1$ est l'angle d'incidence et $i_2$ l'angle de **réfraction**. Les deux se mesurent à partir de la normale.

${PH.dessin(400, 225, [["eau", 30, 110, 340, 100], ["l", 200, 15, 200, 210, "g", 1], ["ray", 105, 15, 200, 110, "r"], ["ray", 200, 110, 263, 210, "r"], ["ray", 200, 110, 295, 15, "b", 1], ["ang", 200, 110, 45, 90, 135, "i_1", "r"], ["ang", 200, 110, 50, 270, 302, "i_2", "r"], ["pt", 200, 110, "I", -14, 16], ["t", 60, 95, "air", "g"], ["t", 60, 135, "eau", "b"], ["t", 325, 45, "réfléchi", "b"], ["t", 305, 200, "réfracté", "r"]], "De l'air vers l'eau, le rayon se rapproche de la normale.")}

> **Lois de Descartes**
> - **1)** Le rayon réfracté est dans le plan d'incidence.
> - **2)** Pour deux milieux donnés : $\sin i_1=n\,\sin i_2$.
> - $n$ est l'**indice de réfraction** du second milieu par rapport au premier. Il n'a pas d'unité.

| Milieu | Indice par rapport à l'air |
| eau | $1,33$ |
| verre | environ $1,5$ |
| diamant | $2,42$ |

**Exemple.** Un rayon passe de l'air à l'eau avec $i_1=45°$ : $\sin i_2=\frac{\sin45°}{1,33}\approx0,53$, donc $i_2\approx32°$.

! Ce sont les **sinus** qui sont proportionnels, pas les angles.

Si le rayon arrive perpendiculairement à la surface ($i_1=0$), il n'est **pas dévié**.

# Plus ou moins réfringent
- Si $n>1$, le second milieu est **plus réfringent** : le rayon se **rapproche** de la normale (air vers eau).
- Si $n<1$, il est **moins réfringent** : le rayon s'**écarte** de la normale (eau vers air).

**Retour inverse** : la lumière peut suivre le même chemin en sens contraire. Si l'indice de l'eau par rapport à l'air est $n$, celui de l'air par rapport à l'eau est $\frac1n$.

# La réflexion totale
La lumière passe de l'eau à l'air. Quand $i_1$ augmente, le rayon réfracté s'écarte de plus en plus, jusqu'à raser la surface. Au-delà, il ne sort plus.

${PH.dessin(420, 215, [["eau", 10, 80, 400, 125], ["ray", 60, 180, 60, 80, "v"], ["ray", 60, 80, 60, 15, "v"], ["ray", 60, 180, 118, 80, "b"], ["ray", 118, 80, 176, 15, "b"], ["ray", 60, 180, 174, 80, "o"], ["ray", 174, 80, 285, 78, "o"], ["ray", 60, 180, 248, 80, "r"], ["ray", 248, 80, 408, 165, "r"], ["pt", 60, 180, "S", 0, 20], ["t", 385, 30, "air", "g"], ["t", 385, 198, "eau", "b"], ["t", 310, 160, "réflexion totale", "r"], ["t", 262, 66, "angle limite", "o"]], "Au-delà de l'angle limite, toute la lumière revient dans l'eau.")}

> Il y a **réflexion totale** si :
> - le premier milieu est **plus réfringent** que le second ;
> - l'angle d'incidence est **supérieur** à l'angle limite $i_\ell$, avec $\sin i_\ell=\frac1n$.
> - Ici, $n$ est l'indice du milieu le plus réfringent par rapport à l'autre.

- Eau vers air : $\sin i_\ell=\frac1{1,33}$, donc $i_\ell\approx49°$.
- Verre vers air : $i_\ell\approx42°$.

**La fibre optique** : la lumière entre dans un fil de verre très fin. Elle avance par réflexions totales successives, sans sortir. Les fibres transportent Internet et servent à voir l'intérieur du corps (endoscope).

# La dispersion de la lumière blanche
Un prisme sépare la lumière blanche en un **spectre** coloré, du rouge au violet.

${PH.dessin(420, 200, [["p", "M200 20L130 150H270z", "g", "g"], ["ray", 15, 125, 165, 85, "n"], ["l", 165, 85, 234, 84, "r"], ["l", 165, 85, 238, 91, "m"], ["l", 234, 84, 400, 118, "r"], ["l", 235, 85, 400, 128, "o"], ["l", 236, 87, 400, 139, "v"], ["l", 237, 89, 400, 150, "b"], ["l", 238, 91, 400, 162, "m"], ["t", 75, 85, "lumière blanche", "n"], ["t", 385, 105, "rouge", "r"], ["t", 385, 184, "violet", "m"]], "Le violet est plus dévié que le rouge.")}

> La lumière blanche est un mélange de couleurs. L'indice du verre dépend un peu de la couleur : chaque couleur est déviée différemment. C'est la **dispersion**.

L'**arc-en-ciel** vient de la dispersion de la lumière du Soleil dans les gouttes de pluie.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 311 | Vrai ou faux
- **Faux.** Il n'y en a pas en cas de réflexion totale.
- **Faux.** C'est l'inverse : du milieu le plus réfringent vers le moins réfringent.
- **Vrai.** $\sin i_1=n\sin i_2$.
- **Vrai.**
- **Vrai.** C'est ce qui permet la réflexion totale.
- **Faux.** Il dépend aussi de la couleur de la lumière, et un peu de l'état du milieu (température, par exemple).

# 2 | 311 | Choisir le bon mot
- L'eau est **plus** réfringente que l'air.
- Le rayon réfracté **se rapproche** de la normale.
- Le milieu d'incidence est **plus** réfringent.
- L'angle de réfraction **augmente**.

# 3 | 311 | Les oiseaux pêcheurs
Vu de côté, le poisson n'est pas là où il paraît être, car la lumière change de direction en sortant de l'eau. À la verticale du poisson, les rayons arrivent perpendiculairement à la surface : ils ne sont **pas déviés**. L'oiseau voit donc le poisson dans la **bonne direction** (seule la profondeur paraît plus petite) et plonge tout droit sur lui.

# = Je sais appliquer le cours

# 4 | 312 | L'indice d'un liquide
$$n=\frac{\sin i_1}{\sin i_2}=\frac{\sin40°}{\sin30°}=\frac{0,643}{0,5}\approx1,29$$

# 5 | 312 | Du verre vers l'air
Avec le retour inverse, $n\sin i_{verre}=\sin i_{air}$ :

$$\sin i=\frac{\sin60°}{1,5}\approx0,577\qquad i\approx35,3°$$

# 6 | 312 | L'angle limite
$$\sin i_\ell=\frac12\qquad i_\ell=30°$$

# 7 | 312 | Trois rayons qui sortent du bassin
Les angles donnés sont mesurés **avec la surface**. L'angle d'incidence est leur complément à $90°$.

Angle limite : $\sin i_\ell=\frac1{1,33}$, donc $i_\ell\approx48,8°$.

| Rayon | Incidence | Résultat | Angle avec la surface |
| 1 | $0°$ | il sort sans être dévié | $90°$ |
| 2 | $30°$ | il sort, réfracté à $41,7°$ de la normale | $48,3°$ |
| 3 | $60°$ | $60°>48,8°$ : réflexion totale | $30°$, dans l'eau |

Calcul pour le rayon 2 : $\sin i_2=1,33\times\sin30°=0,665$.

Remarque : les rayons 1 et 2 donnent aussi un faible rayon réfléchi, avec le même angle que le rayon incident.

# 8 | 312 | Retrouver le sens de la lumière
Dans un même milieu, le rayon incident et le rayon réfléchi sont symétriques par rapport à la normale. Les deux faisceaux du milieu $(1)$ sont donc l'incident et le réfléchi. Celui du milieu $(2)$ est le réfracté, situé de l'autre côté de la normale par rapport à l'incident.

- Le faisceau incident arrive dans le milieu $(1)$ **par le bas, à droite**.
- Le réfléchi repart vers le **bas, à gauche**.
- Le réfracté part vers le **haut, à gauche**, dans le milieu $(2)$.

Dans le milieu $(1)$, le faisceau est plus près de la normale (environ $30°$, contre $50°$ dans l'autre). Le milieu **(1)** est donc le **plus réfringent**.

# 9 | 312 | L'indice de la demi-boule
Je calcule l'angle du bord du faisceau, à $1$ m du point $O$ :
- sans la demi-boule : $\tan i_1=0,35$, donc $i_1\approx19,3°$ ;
- avec la demi-boule : $\tan i_2=0,23$, donc $i_2\approx12,95°$.

Le rayon est réfracté sur la face plane, en $O$. Ensuite, il suit un rayon de la boule et sort perpendiculairement à la surface, sans être dévié.

$$n=\frac{\sin19,3°}{\sin12,95°}\approx1,47$$

# 10 | 312 | Réfraction ou réflexion totale ?
**a)** Le rayon est réfracté dans les cas **a** et **b**. Dans le cas **c**, il y a réflexion totale.

**b)** Le milieu le plus réfringent est celui où le rayon est le plus **près de la normale** :
- cas a : le milieu $(2)$ ;
- cas b : le milieu $(1)$ ;
- cas c : le milieu $(1)$, car la réflexion totale n'est possible que dans le milieu le plus réfringent.

# 11 | 312 | L'épingle sous le bouchon
Quand $B$ disparaît, le rayon qui passe au bord $C$ du bouchon arrive avec l'angle limite. Dans le triangle rectangle $ABC$ :

$$\tan i_\ell=\frac{AC}{AB}=\frac5{4,4}\approx1,14\qquad i_\ell\approx48,7°$$

On retrouve l'indice de l'eau : $n=\frac1{\sin48,7°}\approx1,33$.

${PH.dessin(360, 210, [["eau", 20, 60, 320, 140], ["r", 90, 48, 150, 14, "o", "o"], ["l", 165, 62, 165, 128, "n"], ["pt", 165, 128, "B", -14, 6], ["t", 152, 78, "A", "n"], ["ray", 165, 128, 240, 62, "r"], ["ray", 240, 60, 340, 58, "r"], ["l", 240, 20, 240, 120, "g", 1], ["ang", 240, 62, 34, 270, 221, "", "m"], ["t", 222, 112, "i", "m"], ["t", 250, 40, "C", "n"], ["t", 325, 45, "œil", "g"]], "Le rayon issu de B rase la surface de l'eau.")}

# = Activités du cours

# Activité | 304 | Pourquoi viser le centre du disque ?
- Le rayon réfracté part du centre du demi-cylindre. Il suit donc un rayon du cercle et arrive **perpendiculairement** à la face courbe : il sort sans être dévié. On lit directement le bon angle.
- S'il n'arrivait pas au centre, il serait dévié une seconde fois à la sortie, et la mesure serait fausse.
- Quand l'incidence augmente, le faisceau **réfléchi** devient plus lumineux et le faisceau **réfracté** devient plus faible.
`});
