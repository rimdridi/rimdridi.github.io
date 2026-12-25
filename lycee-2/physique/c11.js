LY.page({id: "c11", cours: LY.R`
# Qu'est-ce qui fait tourner un solide ?
Une porte, une roue, un volant, une pédale : ces solides peuvent tourner autour d'un **axe fixe**.

Je pousse une porte ouverte à différents endroits :
- près des gonds, elle est très dure à bouger ;
- près de la poignée, elle tourne facilement ;
- si je pousse vers les gonds, elle ne tourne pas du tout ;
- si je tire vers le haut, elle ne tourne pas non plus.

> Une force n'a **aucun effet de rotation** si sa droite d'action **coupe l'axe** ou lui est **parallèle**. Sinon, l'effet dépend de la valeur de la force **et** de la distance entre l'axe et la droite d'action.

# Le moment d'une force
Le **moment** mesure l'effet de rotation d'une force. Je me place dans un plan perpendiculaire à l'axe $\Delta$. L'axe est alors représenté par un point $O$.

> $$\mathcal M_\Delta(\v F)=\pm F\cdot d$$
> - $F$ : valeur de la force, en newtons (N) ;
> - $d$ : **bras de levier**, en mètres (m). C'est la distance entre l'axe et la **droite d'action** de la force ;
> - le moment s'exprime en **newton-mètre** (N·m).

${PH.dessin(430, 220, [["l", 50, 185, 330, 75, "o"], ["pt", 50, 185, "O", -14, 5], ["pt", 260, 102, "A", 2, 21], ["l", 120, 18, 340, 150, "g", 1], ["v", 260, 102, 180, 54, "r", "F", 14, -10], ["l", 50, 185, 137, 28, "b"], ["p", "M127 45L137 51L147 34", "b", "w"], ["t", 76, 95, "d", "b"], ["t", 295, 170, "droite d'action", "g"], ["ang", 50, 185, 60, 350, 400, "+", "m"], ["p", "M96 146L92 138L103 141z", "m", "m"]], "Le bras de levier d est mesuré perpendiculairement à la droite d'action.")}

**Le signe.** Je choisis d'abord un sens positif de rotation. Le moment est **positif** si la force tend à faire tourner le solide dans ce sens, **négatif** dans l'autre.

! Le bras de levier n'est pas la distance entre l'axe et le point d'application. C'est la distance entre l'axe et la **droite** d'action, mesurée à angle droit.

**Exemple.** Je serre un écrou avec une clé de $20$ cm. Je pousse avec $50$ N, perpendiculairement à la clé, au bout du manche : $\mathcal M=50\times0,20=10$ N·m. Avec une clé de $40$ cm, il suffit de $25$ N pour le même effet.

# Le couple de forces
Pour tourner un volant à deux mains, j'exerce deux forces **parallèles, de sens contraires et de même valeur**, sur deux droites différentes. C'est un **couple**.

${PH.dessin(300, 205, [["c", 150, 100, 60, "g", "n"], ["pt", 150, 100, "O", 14, 14], ["v", 90, 100, 90, 175, "r", "F'", -18, 0], ["v", 210, 100, 210, 25, "r", "F", 17, 0], ["l", 90, 100, 210, 100, "b", 1], ["t", 124, 92, "d", "b"]], "Un couple : la somme des deux forces est nulle, mais le solide tourne.")}

> Le moment d'un couple vaut $\mathcal M=\pm F\cdot d$, où $d$ est la distance entre les deux droites d'action. Il **ne dépend pas** de la position de l'axe.

Quand je pousse une roue avec une seule force, l'axe pousse la roue en sens contraire. La force et la réaction de l'axe forment aussi un couple.

# L'équilibre : le théorème des moments
> Si un solide mobile autour d'un axe fixe est en équilibre, la **somme algébrique des moments** de toutes les forces par rapport à cet axe est **nulle** :
> $$\mathcal M_\Delta(\v{F_1})+\mathcal M_\Delta(\v{F_2})+\ldots=0$$

La réaction de l'axe passe par l'axe : son moment est nul. Elle n'apparaît donc pas dans le calcul.

! La condition est nécessaire, mais pas suffisante : une roue qui tourne déjà à vitesse constante la vérifie aussi.

? - **1)** Je choisis le solide et je dessine toutes les forces.
- **2)** Je choisis un sens positif.
- **3)** Pour chaque force, je cherche le bras de levier et le signe.
- **4)** J'écris « somme des moments = 0 ».
- **5)** Pour trouver la réaction de l'axe, j'utilise ensuite « somme des forces = $\v0$ ».

**Exemple.** Une tige homogène de poids $P=4$ N et de longueur $\ell$ est suspendue à un axe par son extrémité $O$. Je tire l'autre extrémité avec une force horizontale $F$. La tige s'écarte de $\alpha=30°$ de la verticale.

${PH.dessin(320, 230, [["sol", 230, 25, 90, 25], ["l", 160, 25, 160, 215, "g", 1], ["l", 160, 25, 245, 172, "o"], ["pt", 160, 25, "O", -14, 14], ["ang", 160, 25, 50, 270, 300, "α"], ["pt", 202, 98, "G", 15, 0], ["v", 202, 98, 202, 170, "r", "P", -15, 0], ["v", 245, 172, 288, 172, "b", "F", 0, -12]], "Le poids ramène la tige, la force F l'écarte.")}

- Bras de levier de $\v P$ : $\frac\ell2\sin\alpha$.
- Bras de levier de $\v F$ : $\ell\cos\alpha$.

$$F\,\ell\cos\alpha-P\,\frac\ell2\sin\alpha=0\qquad F=\frac P2\tan\alpha\approx1,2\ \text{N}$$

# Leviers, poulie et treuil
Un **levier** est une barre qui tourne autour d'un point d'appui $O$. J'exerce la force motrice $F$ en $A$ pour vaincre la résistance $R$ en $B$. Si les deux forces sont perpendiculaires à la barre :

$$F\cdot OA=R\cdot OB\qquad F=R\cdot\frac{OB}{OA}$$

> Plus je m'éloigne de l'appui, moins je dois forcer.

| Levier | Au milieu | Exemples |
| inter-appui | l'appui | ciseaux, pied-de-biche, balance |
| inter-résistant | la résistance | brouette, casse-noix |
| inter-moteur | la force motrice | pince à épiler, avant-bras |

**Poulie fixe** : les deux bras de levier sont égaux au rayon. La force est la même des deux côtés ; seule la **direction** change.

**Treuil** : la charge de poids $P$ est enroulée sur un tambour de rayon $r$. La manivelle a une longueur $L$ plus grande. À l'équilibre $F\cdot L=P\cdot r$, donc :

$$F=P\cdot\frac rL$$

# Les balances
La **balance de Roberval** a un fléau à deux bras égaux. À l'équilibre, les deux plateaux portent la même masse.

Si les bras ne sont pas tout à fait égaux, j'utilise la **double pesée** de Borda :
- **1)** j'équilibre l'objet $X$ avec du sable (la tare) et une masse $m_2$ posée à côté de $X$ ;
- **2)** j'enlève $X$ et je rétablis l'équilibre avec des masses marquées $m_1$, à la place de $X$ et $m_2$.

L'objet a remplacé les masses au même endroit : $X=m_1-m_2$. Le résultat ne dépend plus de la longueur des bras.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 178 | Vrai ou faux
- **Faux.** Le moment est un nombre avec un signe (grandeur algébrique), pas un vecteur.
- **Faux.** Le signe dépend du sens positif choisi et du sens dans lequel le couple **tend** à faire tourner. Le mouvement réel peut être différent : une roue freinée tourne dans un sens, et le couple du frein agit dans l'autre.
- **Faux.** Le bras de levier est la distance entre l'axe et la **droite d'action**, pas le point $A$.
- **Vrai.** L'axe réagit à la force appliquée.
- **Vrai.**
- **Faux.** Le moment d'un couple ne dépend pas de la position de l'axe.
- **Vrai.** C'est une autre façon d'écrire le théorème des moments.
- **Faux.** La condition est nécessaire, mais pas suffisante : le solide peut tourner à vitesse constante.

# 2 | 178 | Choisir l'expression du moment
Réponse : $\mathcal M=-F\cdot OH$.

$OH$ est la distance entre l'axe et la droite d'action : c'est le bras de levier. La force tend à faire tourner dans le sens des aiguilles d'une montre, contraire au sens positif choisi : le signe est **moins**.

# 3 | 178 | Le signe du moment
Je compare le sens de rotation dû à la force avec le sens $+$ de chaque figure.

| Figure | Rotation | Sens $+$ | Moment |
| a | horaire | antihoraire | **négatif** |
| b | horaire | antihoraire | **négatif** |
| c | antihoraire | horaire | **négatif** |
| d | horaire | horaire | **positif** |

# 4 | 178 | Le moment du couple
Seule l'expression **d)** convient : $F\cdot A'H$.

$A'H$ est la distance entre les deux droites d'action, mesurée perpendiculairement. Les autres longueurs ne sont pas perpendiculaires aux deux droites, ou ne vont pas de l'une à l'autre.

# = Je sais appliquer le cours
Dans les corrigés, $P$, $T$, $R$ et $F$ désignent les valeurs des forces.

# 5 | 179 | La deuxième force du couple
Sur chaque schéma, la deuxième force du couple vient de l'**axe** : elle est appliquée sur l'axe, parallèle à la première, de même valeur et de sens contraire.

${PH.dessin(300, 170, [["c", 80, 85, 9, "g", "n"], ["r", 86, 80, 160, 10, "j", "o"], ["v", 240, 80, 240, 25, "r", "F", 16, 0], ["v", 80, 85, 80, 140, "b", "R", 16, 0], ["t", 68, 62, "axe", "g"]], "Exemple : la force appliquée F et la réaction R de l'axe forment un couple.")}

Sur chaque dessin, je place donc sur l'axe une flèche de même longueur que la première, dans l'autre sens. Le moment du couple est $F\cdot d$, avec $d$ la distance de l'axe à la droite d'action de la force appliquée.

# 6 | 179 | La barre à trois forces
**a)** La réaction de l'axe a un moment nul. Avec les bras de levier $d_1=5$ cm pour $T$, $d_2=15$ cm pour $P'=12$ N et $d_3=25$ cm pour $P=15$ N :

$$T\cdot d_1-P'\cdot d_2-P\cdot d_3=0$$

$$T=\frac{12\times15+15\times25}{5}=\frac{555}{5}=111\ \text{N}$$

Les longueurs peuvent rester en centimètres, car on fait un quotient.

**c)** Chaque force forme un couple avec une force opposée, appliquée sur l'axe en $O$. La réaction $\v R$ est la somme de ces trois forces opposées. Autrement dit, la somme des forces est nulle. $T$ tire vers le haut avec $111$ N, les deux autres forces poussent vers le bas avec $12+15=27$ N. Donc :

$$R=111-27=84\ \text{N, verticale, vers le bas}$$

# 7 | 179 | Le treuil à deux cylindres
La charge est enroulée sur le petit cylindre (rayon $10$ cm), je tire sur le grand (rayon $20$ cm). Poids de la charge : $490$ N.

$$F\times20=490\times10\qquad F=245\ \text{N}$$

Le treuil **divise la force par deux**. En échange, je dois tirer deux fois plus de corde.

# 8 | 180 | Trois forces sur la barre
Le principe : la somme des trois moments est nulle, puis la réaction de l'axe s'obtient avec la somme des forces.

**Moments** (en N·m, sens positif de la figure) : $\mathcal M(\v{F_1})\approx+58,9$ ; $\mathcal M(\v{F_2})\approx+155,9$ ; $\mathcal M(\v{F_3})\approx-0,779\,F_3$.

$$F_3=\frac{58,9+155,9}{0,779}\approx276\ \text{N}$$

**Réaction de l'axe.** La barre et les forces sont dans un plan horizontal. L'axe $x$ est porté par la barre $(AC)$, l'axe $y$ lui est perpendiculaire. Coordonnées en newtons :

| Force | Sur $x$ | Sur $y$ |
| $\v{F_1}$ | $-85$ | $-147$ |
| $\v{F_2}$ | $-150$ | $+260$ |
| $\v{F_3}$ | $-138$ | $-239$ |
| $\v R$ | $+373$ | $+126$ |

La somme de chaque colonne est nulle, ce qui donne $\v R$ :

$$R=\sqrt{373^2+126^2}\approx394\ \text{N}$$

Elle fait un angle d'environ $19°$ avec la barre.

# 9 | 180 | Remonter un jouet mécanique
**a)** Je divise chaque force par $n$ : $2,5$ ; $2,55$ ; $2,47$ ; $2,5$ ; $2,54$ ; $2,48$ ; $2,5$. Le quotient est presque constant, donc $F$ est **proportionnelle** à $n$ :

$$F\approx2,5\,n\quad\text{(en newtons)}$$

**b)** La clé est en équilibre sous l'action de deux couples de sens contraires :
- le couple formé par la force des doigts et la réaction de l'axe, dans le sens du remontage ;
- le couple exercé par le ressort, dans le sens opposé.

**c)** À l'équilibre, les deux moments ont la même valeur. Le bras de levier est $OA=0,015$ m :

$$\mathcal M=F\cdot OA=2,5\,n\times0,015\approx0,0375\,n$$

(en N·m)

**d)** Pour $n=20$ : $\mathcal M=0,75$ N·m. Le boîtier transmet ce couple par son bord, à $5$ cm de l'axe :

$$F'=\frac{0,75}{0,05}=15\ \text{N}$$
`});
