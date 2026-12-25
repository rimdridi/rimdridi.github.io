LY.page({id: "c14", cours: LY.R`
# Une poussée vers le haut
Dans la mer, je me sens plus léger. Un ballon enfoncé dans l'eau remonte tout seul. Le liquide pousse donc les objets vers le haut : c'est la **poussée d'Archimède**.

Je la mesure avec un dynamomètre :
- **1)** j'accroche un objet dans l'air : je lis son poids $P$ ;
- **2)** je le plonge dans l'eau : je lis une valeur plus petite $T$, le **poids apparent**.

> $$F=P-T$$

${PH.dessin(400, 235, [["sol", 340, 12, 60, 12], ["res", 110, 12, 110, 80], ["l", 110, 80, 110, 105, "n"], ["r", 92, 105, 36, 36, "o", "o"], ["t", 150, 55, "P", "r", "start"], ["eau", 240, 115, 110, 95], ["p", "M240 90V210H350V90", "n"], ["res", 295, 12, 295, 65], ["l", 295, 65, 295, 145, "n"], ["r", 277, 145, 36, 36, "o", "o"], ["t", 320, 45, "T", "b", "start"], ["t", 110, 228, "dans l'air", "g"], ["t", 295, 228, "dans l'eau", "g"]], "Dans l'eau, le ressort du dynamomètre s'allonge moins.")}

**Exemple.** Une pierre pèse $8$ N dans l'air et $5$ N dans l'eau. La poussée vaut $F=8-5=3$ N.

# De quoi dépend la poussée ?
Je change un seul facteur à la fois.

| Je change… | La poussée… |
| la profondeur (objet déjà immergé) | ne change pas |
| la masse, à volume égal | ne change pas |
| le volume immergé | augmente avec lui |
| la masse volumique du liquide | augmente avec elle |

> **Théorème d'Archimède.** Un corps plongé dans un liquide au repos subit une poussée **verticale**, vers le **haut**, égale au **poids du liquide déplacé** :
> $$F=\rho\,V\,g$$
> - $\rho$ : masse volumique du **liquide** (kg/m³) ;
> - $V$ : volume de la partie **immergée** (m³) ;
> - $g$ en N/kg, $F$ en newtons.

La poussée s'applique au **centre de poussée** $C$, le centre de gravité du liquide déplacé.

**D'où vient-elle ?** La pression augmente avec la profondeur. Le liquide pousse donc plus fort sur le bas de l'objet que sur le haut.

? Avec $\rho$ en g/cm³ et $V$ en cm³, $\rho V$ est une masse en grammes. Je la convertis en kg avant de multiplier par $g$.

# Couler, remonter ou flotter
Un objet entièrement plongé, puis lâché, subit seulement $\v P$ et $\v F$.

${PH.dessin(430, 200, [["eau", 10, 60, 410, 120], ["p", "M10 35V180H420V35", "n"], ["c", 80, 115, 17, "o", "o"], ["v", 80, 115, 80, 172, "r", "P", 16, 0], ["v", 80, 115, 80, 82, "b", "F", 16, 6], ["c", 215, 115, 17, "o", "o"], ["v", 215, 115, 215, 148, "r", "P", 16, 5], ["v", 215, 115, 215, 72, "b", "F", 16, 14], ["c", 350, 62, 17, "o", "o"], ["v", 350, 62, 350, 107, "r", "P", 16, 2], ["v", 350, 62, 350, 17, "b", "F", 16, 12], ["t", 80, 196, "coule", "n"], ["t", 215, 196, "remonte", "n"], ["t", 350, 196, "flotte", "n"]], "P plus grand que F, P plus petit que F, P égal à F.")}

> - $P>F$ : l'objet **coule**.
> - $P<F$ : l'objet **remonte** à la surface.
> - Quand il **flotte** au repos, une partie seulement est immergée et $P=F$.

Pour un corps **homogène** entièrement plongé, il suffit de comparer les masses volumiques :
- $\rho_{corps}>\rho_{liquide}$ : il coule (fer dans l'eau) ;
- $\rho_{corps}<\rho_{liquide}$ : il flotte (bois, huile, glace dans l'eau) ;
- $\rho_{corps}=\rho_{liquide}$ : il reste où on le place, « entre deux eaux ».

**Exemple.** Un bloc de bois de $500$ cm³ et de masse volumique $0,6$ g/cm³ flotte dans l'eau. Sa masse est $300$ g. L'eau déplacée doit avoir la même masse, donc le volume immergé est $300$ cm³ : les $60$ % du bloc.

! Un bateau en acier flotte parce qu'il est creux. Il déplace assez d'eau pour que la poussée compense son poids.

# Applications
- **Le sous-marin** remplit ses réservoirs d'eau pour devenir plus lourd et plonger. Il les vide avec de l'air comprimé pour remonter.
- **Le plongeur** porte une ceinture de plomb pour compenser la poussée, et gonfle un gilet pour se stabiliser.
- **Le densimètre** est un flotteur gradué : plus le liquide est dense, moins il s'enfonce.
- **La montgolfière** : l'air exerce aussi une poussée. L'air chaud du ballon est plus léger que l'air froid déplacé.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 222 | Compléter la phrase
Direction **verticale** ; sens **vers le haut** ; égale **au poids** du liquide déplacé.

# 2 | 222 | Choisir la bonne réponse
- Le corps **coule** si son poids est supérieur à la poussée.
- Il remonte si la poussée est **supérieure** à son poids.
- La densité d'un corps homogène qui flotte est **inférieure** à celle du liquide.

# 3 | 222 | Vrai ou faux, avec correction
- **Vrai.**
- **Faux.** Quand le corps flotte au repos, la poussée est **égale** à son poids.
- **Vrai.** Même volume et même liquide donnent la même poussée.
- **Faux.** C'est une force : elle se mesure en **newtons**.
- **Faux.** Pour un corps homogène complètement immergé, les deux points **coïncident**.
- **Vrai.**
- **Faux.** Il flotte seulement si le liquide est assez dense.

# = Je sais appliquer le cours

# 4 | 223 | Départager deux élèves
Aucun des deux n'a raison. La poussée est la **différence** entre le poids dans l'air et le poids apparent dans l'eau :

$$F=13-8=5\ \text{N}$$

# 5 | 223 | Le glaçon qui flotte
**a)** Il est immobile, soumis à deux forces : elles se compensent. La poussée est **égale** à son poids.

**b)** Elle est aussi **égale** au poids du liquide déplacé (théorème d'Archimède).

**c)** Le glaçon n'est que partiellement plongé. Le volume de liquide déplacé est celui de la partie immergée : il est **plus petit** que le volume du glaçon.

# 6 | 223 | Reconnaître des liquides
**a)** Poussée = poids dans l'air − valeur lue dans le liquide.

**b)** Le volume immergé est toujours le même : la poussée est donc plus grande quand le liquide est plus dense. Je range les poussées dans le même ordre que les masses volumiques.

| Expérience | Poussée | Liquide |
| 2 | $3$ N | eau |
| 3 | $3,6$ N | eau salée |
| 4 | $2,4$ N | alcool |
| 5 | $2,7$ N | huile |

# 7 | 223 | La pâte à modeler
**a)** Dans l'expérience b, la pâte coule : $P>F$.

**b)** Je lis sur l'éprouvette un volume déplacé de $30$ cm³, soit $30$ g d'eau :

$$F=0,030\times10=0,30\ \text{N}$$

**c)** Le godet flotte au repos : $P=F'$.

**d)** Le volume déplacé est maintenant de $40$ cm³, soit $40$ g d'eau : $F'=0,040\times10=0,40$ N.

La même pâte flotte, car sa forme creuse déplace plus d'eau.

# 8 | 224 | Trois solides et un liquide
**a)** Je fais la différence des deux valeurs lues pour $(A)$ : la poussée est de **5 N**.

**b)** $(B)$ a le même volume que $(A)$ : il subit la même poussée, $5$ N. Je la retire de son poids lu dans l'air : le dynamomètre indique **1 N**.

**c)** $(C)$ a un volume deux fois plus petit : la poussée est de $2,5$ N. Le dynamomètre indique **5,5 N**.

# 9 | 224 | Faire la planche
**En mer** : l'eau salée est plus dense que l'eau douce. Pour la même partie du corps immergée, la poussée est plus grande. Il suffit donc de s'enfoncer moins pour flotter.

**La tête dans l'eau** : le volume immergé augmente, donc la poussée aussi. Si la tête est hors de l'eau, son poids n'est plus compensé et le corps s'enfonce.

# 10 | 224 | L'œuf dans l'eau salée
- Dans l'eau douce, l'œuf **coule** : $P>F$.
- Dans l'eau très salée, il remonte et **flotte**. Pendant la montée, $F>P$ ; quand il flotte au repos, $F=P$.
- Entre deux eaux, il est immobile et complètement immergé : $P=F$. L'œuf et l'eau salée ont alors la même densité.

# 11 | 224 | Le flotteur lesté
**a)** J'appelle $s$ la section (en cm²) et $x$ la hauteur immergée (en cm). Le flotteur est en équilibre : sa masse est égale à celle de l'eau déplacée.

$$30\times0,65\,s+1\times7,8\,s=1\times x\,s$$

$s$ se simplifie : $x=19,5+7,8=27,3$ cm. Le flotteur mesure $31$ cm : il dépasse de $3,7$ cm.

**b)** Je mesure les hauteurs à partir du bas.
- $C$ est au milieu de la partie immergée : $\frac{27,3}2\approx13,7$ cm.
- $G$ est la moyenne des deux centres, avec les masses comme coefficients. Le fer a son centre à $0,5$ cm, le bois à $16$ cm :

$$\frac{7,8\times0,5+19,5\times16}{27,3}\approx11,6\ \text{cm}$$

$C$ est **au-dessus** de $G$ : si le flotteur penche, la poussée le redresse. Il est stable.

# 12 | 225 | Le densimètre à alcool
Le densimètre flotte : la masse de liquide déplacé est toujours $14,4$ g.

**a)** Je suppose que le bas de la tige correspond à l'eau pure (degré $0$, masse volumique $1$ g/cm³). Dans l'eau, seul le réservoir est immergé :

$$V_0=\frac{14,4}1=14,4\ \text{cm³}$$

**b)** Dans l'éthanol pur, tout est immergé :

$$V=\frac{14,4}{0,792}\approx18,2\ \text{cm³}$$

La tige occupe $18,2-14,4=3,8$ cm³ sur $15$ cm de longueur. Sa section est $\frac{3,8}{15}\approx0,25$ cm².

**c)** $10$ cm de tige dépassent, donc $5$ cm sont immergés. Volume déplacé : $14,4+5\times0,25\approx15,7$ cm³.

$$d=\frac{14,4}{15,7}\approx0,92$$

# 13 | 225 | La bougie qui flotte
Section de la bougie : $s=\pi\times1^2\approx3,14$ cm².

**a)** Masse de la bougie : $0,8\times3,14\times8\approx20,1$ g. Avec la rondelle : $22,1$ g. L'eau déplacée a la même masse, donc un volume de $22,1$ cm³. Hauteur immergée : $\frac{22,1}{3,14}\approx7,04$ cm.

$$h_0=8-7,04\approx0,96\ \text{cm}$$

**b)** Quand la bougie n'a plus que la longueur $L$ (en cm), la hauteur immergée est $0,8L+\frac2{3,14}=0,8L+0,64$. La hauteur hors de l'eau devient :

$$h=L-(0,8L+0,64)=0,2L-0,64$$

$h$ diminue quand la bougie brûle. Elle s'annule pour $L=3,2$ cm : l'eau atteint alors la flamme. La bougie **s'éteint et coule avant** d'être consumée.

**c)** Longueur brûlée : $8-3,2=4,8$ cm. À $2$ cm par heure :

$$t=\frac{4,8}2=2,4\ \text{h}\approx2\ \text{h}\ 25\ \text{min}$$

# = Activités du cours

# Activité | 219 | La ligne de flottaison d'un bateau
Quand on charge le bateau, son poids augmente. Il s'enfonce jusqu'à ce que la poussée compense le nouveau poids. En eau douce, moins dense que l'eau de mer, il doit s'enfoncer davantage.

# Activité | 220 | Le glaçon qui fond dans un verre plein
Le glaçon déplace un volume d'eau de même masse que lui. En fondant, il devient une masse égale d'eau, qui occupe exactement ce volume. L'eau **ne déborde pas** et le niveau ne change pas.
`});
