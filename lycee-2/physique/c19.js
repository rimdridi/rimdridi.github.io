LY.page({id: "c19", cours: LY.R`
# La lumière va tout droit
Dans un milieu transparent et homogène (air, eau, vide), la lumière se propage **en ligne droite**. On représente son trajet par des **rayons** avec une flèche.

- Un ensemble de rayons forme un **faisceau** : parallèle, divergent (il s'élargit) ou convergent (il se resserre).
- Je vois un objet seulement si la lumière qui vient de lui **entre dans mon œil**.

# Réflexion et diffusion
Quand la lumière arrive sur une surface qui la renvoie :

> - **Réflexion** : une surface **polie** (miroir, eau calme) renvoie la lumière dans **une seule** direction.
> - **Diffusion** : une surface **irrégulière** (mur, papier) la renvoie dans **toutes** les directions.

Sur l'eau ou le verre, une partie de la lumière est réfléchie et l'autre traverse : la réflexion est **partielle**. Sur un métal bien poli, elle est presque **totale**. Un **miroir plan** est une surface plane qui réfléchit la lumière.

# Les lois de la réflexion
Le vocabulaire :
- $SI$ : rayon **incident** ; $I$ : point d'**incidence** ;
- $IR$ : rayon **réfléchi** ;
- la **normale** : la droite perpendiculaire au miroir en $I$ ;
- $i$ : angle d'**incidence**, $r$ : angle de **réflexion**.

${PH.dessin(400, 210, [["sol", 40, 160, 360, 160], ["l", 200, 160, 200, 20, "g", 1], ["t", 200, 14, "normale", "g"], ["ray", 90, 50, 200, 160, "r"], ["ray", 200, 160, 310, 50, "b"], ["ang", 200, 160, 55, 90, 135, "i", "r"], ["ang", 200, 160, 55, 90, 45, "r", "b"], ["pt", 200, 160, "I", 0, 24], ["t", 78, 48, "S", "r"], ["t", 322, 48, "R", "b"], ["t", 330, 195, "miroir", "n"]], "Le rayon revient de l'autre côté de la normale, avec le même angle.")}

> **Lois de Descartes**
> - **1)** Le rayon réfléchi est dans le **plan d'incidence**, le plan qui contient le rayon incident et la normale.
> - **2)** L'angle de réflexion est **égal** à l'angle d'incidence : $r=i$.

! Les angles se mesurent à partir de la **normale**, pas à partir du miroir.

**Exemple.** Un rayon fait $25°$ avec le miroir. L'angle d'incidence est $90-25=65°$. Le rayon réfléchi fait donc $65°$ avec la normale.

**Retour inverse de la lumière** : la lumière peut suivre le même chemin dans l'autre sens.

# L'image dans un miroir plan
Je place une bougie devant un miroir. J'ai l'impression d'en voir une autre derrière. Les rayons réfléchis **semblent** venir de ce point.

> L'image $A'$ d'un point $A$ est le **symétrique** de $A$ par rapport au plan du miroir. Elle est à la même distance du miroir, et elle a la même taille que l'objet.

${PH.dessin(420, 220, [["sol", 210, 205, 210, 15], ["l", 90, 60, 330, 60, "g", 1], ["pt", 90, 60, "A", 0, -10], ["pt", 330, 60, "A'", 0, -10], ["l", 210, 111, 330, 60, "b", 1], ["ray", 90, 60, 210, 111, "r"], ["ray", 210, 111, 70, 170, "b"], ["l", 210, 150, 330, 60, "b", 1], ["ray", 90, 60, 210, 150, "r"], ["ray", 210, 150, 135, 206, "b"], ["t", 52, 178, "œil", "n"], ["t", 300, 200, "derrière le miroir", "g"]], "Les rayons réfléchis semblent venir de A'.")}

- L'image est **virtuelle** : elle est derrière le miroir et on ne peut pas la recevoir sur un écran.
- Elle n'est pas superposable à l'objet : ma main droite devient une main gauche.

? **Tracer le rayon qui va de $A$ à l'œil $O$** :
- **1)** je place $A'$, symétrique de $A$ ;
- **2)** je trace la droite $(A'O)$, qui coupe le miroir en $I$ ;
- **3)** je trace $A\to I\to O$. La partie derrière le miroir est en pointillés.

# Réel ou virtuel ?
| | Réel | Virtuel |
| **Objet** | la lumière part vraiment de lui | les rayons allaient vers ce point, derrière le miroir |
| **Image** | les rayons s'y coupent vraiment | seuls leurs prolongements s'y coupent |

> Un miroir plan donne d'un objet réel une image virtuelle, et d'un objet virtuel une image réelle. Elles sont toujours symétriques.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 299 | Compléter les phrases
Dans l'ordre :
- elle se **réfléchit** et elle se **réfracte** ;
- sur un miroir, elle se **réfléchit** ;
- l'angle entre le rayon incident et la **normale** ;
- l'angle entre le **rayon réfracté** et la **normale** ;
- au point **d'incidence** ;
- le rayon **incident** et la **normale**.

# 2 | 299 | Vrai ou faux
- **Faux.** Une surface lisse renvoie la lumière dans une direction déterminée.
- **Vrai.**
- **Vrai.** Les deux rayons et la normale sont dans ce plan.
- **Faux.** Elle est virtuelle.
- **Vrai.**
- **Vrai.**
- **Faux.** C'est une image réelle que l'on peut recevoir sur un écran.
- **Faux.** Ils sont symétriques par rapport à la **normale**.
- **Faux.** Ils sont symétriques par rapport au **plan du miroir**.
- **Vrai.**
- **Vrai.**

# = Je sais appliquer le cours

# 3 | 300 | Le faisceau réfléchi
**3.1.** Je place $A'$, le symétrique de $A$ par rapport au miroir. Je relie $A'$ aux points où les deux rayons du bord touchent le miroir. Les rayons réfléchis sont les prolongements de ces droites, du côté de $A$.

**3.2.** Soit $I$ un point d'incidence et $H$ le pied de la perpendiculaire menée de $A$ au miroir. Le prolongement du rayon réfléchi coupe $(AH)$ en $A'$. Comme $r=i$, les triangles rectangles $AHI$ et $A'HI$ ont les mêmes angles et le côté $HI$ en commun. Donc $HA'=HA$.

Le point $A'$ est le même pour tous les rayons : le faisceau **semble venir** de $A'$, symétrique de $A$.

# 4 | 300 | Le rayon qui arrive à l'œil
- **1)** Je place $S'$, symétrique de $S$ par rapport au miroir.
- **2)** Je trace $(S'O)$. Elle coupe le miroir en $I$.
- **3)** Le rayon suit le trajet $S\to I\to O$.

${PH.dessin(420, 190, [["sol", 60, 100, 370, 100], ["pt", 100, 30, "S", -12, 2], ["pt", 100, 170, "S'", -14, 4], ["pt", 320, 45, "O", 14, 2], ["l", 100, 30, 100, 170, "g", 1], ["l", 100, 170, 223, 100, "b", 1], ["ray", 100, 30, 223, 100, "r"], ["ray", 223, 100, 320, 45, "b"], ["pt", 223, 100, "I", 6, 26]], "La méthode est la même quelle que soit la position du miroir.")}

# 5 | 300 | Trouver l'angle d'incidence
L'angle entre les deux pinceaux est $i+r=2i=60°$, donc $i=30°$.

# 6 | 300 | La lettre R dans un miroir
**a)** Miroir **parallèle** au plan de la lettre : le haut reste en haut, mais la gauche et la droite sont **échangées**. On voit un R retourné, comme le « Я ».

**b)** Miroir **perpendiculaire** au plan de la lettre : chaque point est remplacé par son symétrique par rapport au bord du miroir. Avec le miroir horizontal, sous la lettre, on voit un R **la tête en bas**, comme un reflet dans l'eau.

# 7 | 300 | Akram recule
Akram et son image sont toujours à la même distance du miroir. S'il recule de $1$ m, l'image recule aussi de $1$ m, mais dans l'**autre sens**.

Par rapport à Akram, l'image s'est donc **éloignée de 2 m**.

# 8 | 300 | Se voir des pieds à la tête
L'image est aussi loin derrière le miroir que la personne est devant. Un rayon qui part d'un point du corps à la hauteur $y$ et arrive à l'œil touche donc le miroir **à mi-hauteur** entre $y$ et l'œil.

**8.2.** Le rayon le plus bas touche le miroir à $1$ m : $\frac{y+1,60}2=1$, donc $y=0,40$ m. La personne voit son corps seulement au-dessus de $40$ cm : elle **ne voit pas ses pieds**.

**8.3.** Pour voir les pieds ($y=0$), le bord inférieur doit être à la hauteur $\frac{1,60}2=0,80$ m, ou plus bas.

**8.4.** La distance au miroir n'apparaît pas dans ce calcul. La hauteur de $0,80$ m **ne dépend donc pas** de la position de la personne.

# 9 | 300 | La tache de lumière au plafond
! Le diamètre $d$ du miroir n'est pas donné dans l'énoncé. Je calcule donc le diamètre $D$ de la tache en fonction de $d$.

L'image $S'$ du filament est à $50$ cm sous le miroir. Le faisceau réfléchi semble venir de $S'$ et s'appuie sur le bord du miroir.

${PH.dessin(360, 280, [["l", 30, 20, 330, 20, "n"], ["t", 180, 42, "plafond", "g"], ["l", 162, 215, 198, 215, "n"], ["l", 40, 215, 320, 215, "g", 1], ["pt", 180, 182, "S", 0, -9], ["pt", 180, 248, "S'", 0, 20], ["l", 180, 182, 162, 215, "r"], ["l", 180, 182, 198, 215, "r"], ["l", 180, 248, 162, 215, "b", 1], ["l", 180, 248, 198, 215, "b", 1], ["ray", 162, 215, 56, 20, "b"], ["ray", 198, 215, 304, 20, "b"], ["t", 225, 233, "miroir", "n"]], "Le faisceau réfléchi semble venir de S'.")}

Les triangles de sommet $S'$ sont semblables (théorème de Thalès) :

$$\frac Dd=\frac{0,50+3}{0,50}=7\qquad D=7\,d$$

Par exemple, un miroir de $10$ cm de diamètre donne une tache de $70$ cm.

# 10 | 300 | Deux miroirs pour revenir en arrière
Soit $\alpha$ l'angle entre les miroirs. Le premier miroir fait tourner le rayon, puis le second aussi. Après les deux réflexions, la direction a tourné de $360°-2\alpha$. Pour repartir en sens contraire, il faut $180°$ :

$$360°-2\alpha=180°\qquad\alpha=90°$$

Les deux miroirs doivent être **perpendiculaires**.

**Vérification** : si $i$ est l'incidence sur le premier miroir, celle sur le second est $90°-i$. Le rayon tourne de $(180°-2i)+(180°-2(90°-i))=180°$.

# 11 | 301 | Samir chez le coiffeur
Samir voit **3 images** :
- $S_1$, dans le miroir en face ;
- $S_2$, dans le miroir de gauche ;
- $S_3$, après une **double réflexion**. Elle est symétrique de $S_1$ par rapport au plan du miroir de gauche, et aussi de $S_2$ par rapport au plan du miroir en face : c'est la même image.

${PH.dessin(400, 235, [["l", 200, 115, 370, 115, "n"], ["l", 200, 115, 200, 225, "n"], ["l", 200, 10, 200, 115, "g", 1], ["l", 30, 115, 200, 115, "g", 1], ["pt", 270, 175, "Samir", 30, 5], ["pt", 270, 55, "S_1", 16, 4], ["pt", 130, 175, "S_2", -16, 4], ["pt", 130, 55, "S_3", -16, 4], ["l", 270, 175, 270, 55, "g", 1], ["l", 270, 175, 130, 175, "g", 1], ["l", 130, 55, 270, 55, "g", 1], ["l", 130, 55, 130, 175, "g", 1], ["t", 330, 105, "en face", "n"], ["t", 245, 215, "à gauche", "n"]], "Samir et ses trois images forment un rectangle (vue de dessus).")}

Dans $S_3$, la gauche et la droite sont échangées deux fois : Samir se voit comme les autres le voient.

# 12 | 301 | Le périscope de Fahem
Les deux miroirs sont **parallèles** et inclinés de $45°$.

${PH.dessin(360, 220, [["p", "M75 20H130V36M130 64V200H20M75 20V156M75 184V200", "g", "none"], ["l", 78, 72, 122, 28, "n"], ["l", 78, 192, 122, 148, "n"], ["ray", 330, 50, 100, 50, "r"], ["ray", 100, 50, 100, 170, "r"], ["ray", 100, 170, 15, 170, "r"], ["t", 285, 38, "terrain", "g"], ["t", 30, 158, "œil", "g"]], "La lumière est réfléchie deux fois.")}

Le premier miroir échange les côtés de l'image, le second les échange de nouveau. À la fin, l'image est **droite et dans le bon sens** : la droite reste à droite, et les numéros se lisent normalement.

Pour le vérifier avant la construction, il suffit de tenir deux petits miroirs parallèles à $45°$ et de regarder une feuille où est écrite une lettre comme **R** ou un nombre.
`});
