LY.page({id: "c16", cours: LY.R`
# Une énergie en réserve
Je tends un arc : rien ne bouge, mais la flèche partira dès que je lâche. L'arc tendu contient de l'énergie **en réserve**. On l'appelle **énergie potentielle**.

Il en existe deux sortes en mécanique : l'une liée à la **déformation**, l'autre à la **hauteur**.

# L'énergie potentielle élastique
> Un corps **élastique déformé** (ressort, élastique, arc) possède de l'énergie potentielle élastique, notée $E_{pe}$, en joules.

Pour un ressort, $E_{pe}$ augmente :
- avec sa **raideur** $K$ (un ressort dur stocke plus) ;
- avec sa **déformation** $d$ (plus je l'allonge ou le comprime, plus il stocke).

${PH.dessin(430, 175, [["sol", 30, 120, 30, 20], ["res", 30, 40, 170, 40], ["r", 170, 26, 28, 28, "o", "o"], ["t", 215, 46, "au repos : énergie nulle", "g", "start"], ["res", 30, 100, 110, 100], ["r", 110, 86, 28, 28, "o", "o"], ["l", 170, 20, 170, 120, "g", 1], ["f", 170, 134, 112, 134, "r"], ["f", 112, 134, 170, 134, "r"], ["t", 141, 154, "d", "r"], ["t", 215, 106, "comprimé : énergie stockée", "v", "start"]], "Un ressort comprimé ou allongé contient de l'énergie.")}

! $E_{pe}$ est positive dans les deux cas, que le ressort soit allongé ou comprimé. Elle est nulle quand il n'est pas déformé.

# L'énergie potentielle de pesanteur
Un pot de fleurs sur un balcon peut faire des dégâts s'il tombe. Il a de l'énergie grâce à sa hauteur et à l'attraction de la Terre.

> Le système **{corps, Terre}** possède de l'énergie potentielle de pesanteur, notée $E_{pp}$. Elle augmente avec :
> - la **masse** du corps ;
> - son **altitude** $h$ ;
> - l'**intensité de la pesanteur** $g$ du lieu.

L'altitude se mesure à partir d'un **plan de référence** que je choisis (le sol, une table). Sur ce plan, $E_{pp}=0$.

**Exemple.** Le même sac au 3e étage a plus d'énergie potentielle qu'au 1er. Sur la Lune, où $g$ est plus petit, il en aurait moins à la même hauteur.

# L'énergie mécanique
> L'énergie mécanique d'un système est la somme :
> $$E_M=E_c+E_{pe}+E_{pp}$$
> **Sans frottement**, un système isolé garde la même énergie mécanique : quand une forme diminue, une autre augmente.

**Une balle lancée vers le haut** : elle ralentit en montant ($E_c$ diminue, $E_{pp}$ augmente). Au sommet, $E_c=0$. Puis tout s'inverse à la descente.

**Un pendule** sans frottement :

${PH.dessin(400, 235, [["sol", 260, 20, 140, 20], ["l", 200, 20, 60, 110, "g", 1], ["l", 200, 20, 200, 186, "n"], ["l", 200, 20, 340, 110, "g", 1], ["p", "M60 110A166 166 0 0 0 340 110", "g", "none", "-"], ["c", 60, 110, 11, "o", "o"], ["c", 200, 186, 11, "o", "o"], ["c", 340, 110, 11, "o", "o"], ["t", 58, 92, "vitesse nulle", "b"], ["t", 342, 92, "vitesse nulle", "b"], ["t", 200, 222, "vitesse maximale", "r"], ["l", 20, 110, 380, 110, "b", 1]], "La boule remonte à la même hauteur : l'énergie passe d'une forme à l'autre.")}

- Aux deux extrémités : $E_{pp}$ est maximale et $E_c=0$.
- Au point le plus bas : $E_{pp}$ est minimale et $E_c$ est maximale.

! En réalité, les frottements de l'air transforment peu à peu l'énergie mécanique en chaleur. Le pendule finit par s'arrêter.

# Applications
- **Le barrage** : l'eau retenue en hauteur est une réserve d'$E_{pp}$. En tombant, elle gagne de l'$E_c$ et fait tourner une turbine.
- **La montre mécanique** : le ressort remonté libère son $E_{pe}$ petit à petit.
- **Les montagnes russes** : le wagon est monté une fois, puis il échange $E_{pp}$ et $E_c$.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 254 | Compléter les phrases
Dans l'ordre :
- énergie **potentielle élastique** ; l'énergie **potentielle élastique** dépend de sa **raideur** et de sa **déformation** ;
- l'énergie **potentielle élastique** d'un ressort comprimé est **positive** aussi ;
- énergie **potentielle de pesanteur** ; l'énergie **potentielle de pesanteur** **augmente** avec l'altitude ;
- l'énergie **potentielle de pesanteur** est une fonction **croissante** de l'altitude, de sa **masse** et de l'**intensité de la pesanteur**.

# 2 | 254 | Vrai ou faux
- **a. Faux.** Elle est positive, ou nulle si le corps n'est pas déformé.
- **b. Vrai.**
- **c. Faux.** Il faut que la distance entre le corps et la Terre puisse changer : le système {corps, Terre} est déformable.
- **d. Vrai.** Par exemple, un ressort comprimé qui lance une bille.
- **e. Faux.** Elle dépend de $g$, donc du lieu.
- **f. Vrai.**
- **g. Vrai.** Un avion en vol possède les deux.
- **h. Faux.** L'eau retenue est presque immobile : c'est un réservoir d'énergie **potentielle de pesanteur**.

# = Je sais appliquer le cours

# 3 | 255 | L'énergie du plein d'essence
L'énergie de l'essence ne vient ni de sa hauteur, ni de la déformation d'un corps élastique. Elle est liée aux molécules : c'est une énergie **chimique** (microscopique), libérée par la combustion. Ce n'est donc pas une énergie potentielle **mécanique**.

# 4 | 255 | Les acrobates et la planche
**a)** Énergie **potentielle de pesanteur** : $A$ est en hauteur.

**b)** En énergie **cinétique** : $A$ a perdu de la hauteur et gagné de la vitesse.

**c)** Quand il décolle, $B$ possède de l'énergie **cinétique**, transmise par la planche.

**d)** Au sommet, sa vitesse est nulle : l'énergie est **potentielle de pesanteur**.

**e)** $E_{pp}$ dépend de la masse **et** de la hauteur. Si $B$ est **plus léger** que $A$, la même énergie l'emmène plus haut. $B$ peut aussi ajouter de l'énergie en poussant sur ses jambes.

# 5 | 255 | La poulie à deux gorges
Le corps descend de la même hauteur $h$ : le système perd la **même** énergie potentielle dans les deux cas. Cette énergie devient l'énergie cinétique de la poulie et celle du corps.

- Quand le fil est sur la **petite** gorge, la poulie doit faire plus de tours pour la même descente.
- Pour une même rotation de la poulie, le corps va moins vite. Il prend donc une plus petite part de l'énergie, et la poulie une plus grande.

La poulie dont le fil est enroulé sur la **petite gorge** tourne **le plus vite** quand le corps touche le sol.

# 6 | 255 | Le solide lancé vers le haut
Sans frottement de l'air, l'énergie mécanique reste constante.

**a)** À la montée, $E_{pp}$ augmente et $E_c$ diminue. Au sommet, $E_c$ est minimale, mais pas nulle, car le solide avance encore. À la descente, $E_{pp}$ diminue et $E_c$ augmente.

**b)** Je compare les hauteurs avec celle du départ :
- $B$ est plus haut que $A$ : $V_B<V$ ;
- $D$ est à la même hauteur que $A$ : $V_D=V=10$ m/s ;
- $E$ est plus bas que $A$ : $V_E>V$.

# 7 | 255 | Le saut à la perche
- **1)** Course d'élan : énergie **cinétique**.
- **2)** La perche se plie : l'énergie cinétique devient **potentielle élastique**.
- **3)** La perche se redresse et soulève le sauteur : énergie **potentielle de pesanteur**.
- **4)** Le sauteur retombe : énergie **cinétique**, puis déformation du tapis.

**Autre exemple, le trampoline** : $E_{pe}$ de la toile tendue, puis $E_c$ au départ, puis $E_{pp}$ au sommet, et le cycle recommence.

# 8 | 256 | Le volant de Maxwell (yo-yo)
- **1)** Au départ, la roue est en haut et immobile : toute l'énergie est **potentielle de pesanteur**.
- **2)** Elle descend en tournant de plus en plus vite : $E_{pp}$ devient de l'énergie **cinétique** (surtout de rotation).
- **3)** En bas, les fils sont entièrement déroulés. La roue continue de tourner et les enroule dans l'autre sens.
- **4)** Elle remonte : l'énergie cinétique redevient potentielle. Puis le cycle recommence.

À cause des frottements, elle remonte chaque fois **un peu moins haut** et finit par s'arrêter en bas.

# 9 | 256 | Le saut à l'élastique
**a)** Le sauteur descend toujours : $E_{pp}$ **diminue** pendant toute la chute.

**b)** L'énergie totale se conserve, donc l'énergie potentielle totale varie à l'inverse de $E_c$. Elle **diminue** jusqu'à $20$ m de descente, puis elle **augmente** jusqu'en bas ($40$ m). L'élastique commence à se tendre à partir de $15$ m.

**c)** À $20$ m, la tension de l'élastique est égale au poids.
- De $0$ à $20$ m, le poids l'emporte : $E_c$ **augmente** jusqu'à son maximum.
- De $20$ à $40$ m, la tension l'emporte : $E_c$ **diminue** et s'annule au ras de l'eau.

**d)** Sans frottement, il remonterait jusqu'au pont, redescendrait, et **oscillerait sans fin**.

# 10 | 256 | Le pendule et le clou
**a)** À la descente, $E_{pp}$ diminue et $E_c$ augmente. Au point le plus bas, $E_c$ est maximale. À la remontée, c'est l'inverse.

**b)** Sans frottement, $E_M$ est constante. La boule s'arrête quand $E_c=0$, donc quand $E_{pp}$ a repris sa valeur de départ. Elle atteint la **même hauteur**, avec le même angle de $60°$ : la position est symétrique.

**c)** Le clou ne change pas l'énergie de la boule, car la tension du fil est perpendiculaire au mouvement. La boule remonte donc à la même hauteur au-dessus du point le plus bas :

$$h=1-1\times\cos60°=0,50\ \text{m}$$

(C'est vrai si le clou n'est pas trop bas : $OA\le0,50$ m.)

**d)** Autour du clou, la boule décrit un cercle de rayon $r=1-OA$. Le sommet de ce cercle est à la hauteur $2r$. Pour y arriver, il faut $2r<0,50$, donc $r<0,25$ m et :

$$OA>0,75\ \text{m}$$

Au sommet, la boule doit même garder assez de vitesse pour que le fil reste tendu. En pratique, il faut $OA$ d'au moins $0,80$ m environ.

# = Activités du cours

# Activité | 253 | Les montagnes russes
Le wagon n'a pas de moteur après la première montée. Son énergie mécanique ne peut que diminuer, à cause des frottements. Chaque sommet doit donc être **plus bas** que le précédent, et la première bosse est la plus haute.
`});
