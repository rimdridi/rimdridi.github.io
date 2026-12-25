LY.page({id: "c18", cours: LY.R`
# Quand une force travaille-t-elle ?
Dans la vie courante, « travailler » veut dire faire un effort. En physique, le mot a un sens précis.

> Une force **travaille** quand son point d'application se **déplace** (et que la force n'est pas perpendiculaire à ce déplacement). Le travail est un **transfert d'énergie**.

Je pousse un mur : je me fatigue, mais le mur ne bouge pas. Ma force ne travaille pas.

# Calculer un travail
Une force constante $\v F$ déplace son point d'application de $A$ à $B$ :

> $$W=F\cdot AB\cdot\cos\alpha$$
> - $F$ en newtons (N), $AB$ en mètres (m) ;
> - $\alpha$ : angle entre la force et le déplacement ;
> - $W$ en **joules** (J).

${PH.dessin(430, 160, [["sol", 10, 125, 420, 125], ["r", 50, 80, 70, 45, "o", "o"], ["pt", 120, 102, "A", -10, 18], ["v", 120, 102, 195, 58, "r", "F", 14, 6], ["f", 120, 102, 350, 102, "b"], ["t", 362, 108, "B", "n"], ["ang", 120, 102, 45, 0, 30, "α"], ["t", 280, 94, "déplacement", "b"]], "La force F tire la caisse de A vers B.")}

| Angle $\alpha$ | $\cos\alpha$ | Travail |
| de $0°$ à $90°$ | positif | **moteur** ($W>0$) |
| $90°$ | $0$ | **nul** |
| de $90°$ à $180°$ | négatif | **résistant** ($W<0$) |

**Exemple.** Je tire un chariot sur $20$ m avec une force de $50$ N inclinée de $60°$ : $W=50\times20\times0,5=500$ J.

Le travail d'une force **constante** ne dépend pas du chemin suivi, seulement du départ et de l'arrivée.

# Le travail du poids
Quand un corps change d'altitude d'une hauteur $h$ :

> - à la **descente** : $W(\v P)=+m\,g\,h$ (moteur) ;
> - à la **montée** : $W(\v P)=-m\,g\,h$ (résistant) ;
> - sur un trajet **horizontal** : $W(\v P)=0$.

! $h$ est la différence d'altitude. La longueur ou la forme du chemin ne compte pas.

**Exemple.** Un élève de $60$ kg monte un escalier haut de $5$ m ($g=10$ N/kg) : $W(\v P)=-60\times10\times5=-3000$ J.

# Le travail et l'énergie
- Le travail d'une force **motrice** apporte de l'énergie au système.
- Le travail d'une force **résistante** lui en prend.
- Le **frottement** du sol sur un objet qui glisse est résistant : l'énergie prise devient de la chaleur.

? Pour un problème d'énergie : je note l'énergie au départ, celle à l'arrivée, et j'attribue la différence au travail des forces.

# La puissance
Deux élèves montent le même sac au même étage. Le travail est le même. Celui qui va le plus vite est le plus **puissant**.

> $$\mathcal P=\frac W{\Delta t}$$
> $W$ en joules, $\Delta t$ en secondes, $\mathcal P$ en **watts** (W).

Pour une force constante, dans le sens du mouvement, à la vitesse $V$ : $\mathcal P=F\cdot V$.

**Exemple.** Une grue soulève $200$ kg de $15$ m en $20$ s : $W=200\times10\times15=30\,000$ J et $\mathcal P=\frac{30\,000}{20}=1500$ W.

# Le rendement
Une machine ne rend pas toute l'énergie qu'elle reçoit.

> $$\rho=\frac{W_{rendu}}{W_{reçu}}\le1$$

- Machine **idéale** : $\rho=1$.
- Machine **réelle** : $\rho<1$, à cause des frottements.

! Un levier, une poulie ou un plan incliné peut réduire la force, jamais le travail à fournir.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 285 | Vrai ou faux
- **Faux.** C'est vrai seulement si la force est constante et reste dans le sens du mouvement.
- **Faux.** Il faut encore multiplier par $\cos\alpha$, et la force doit être constante.
- **Vrai.**
- **Vrai.**
- **Vrai.** $W=\mathcal P\times\Delta t$.
- **Vrai.**

# 2 | 286 | Compléter les phrases
Dans l'ordre :
- la **puissance** ; la **vitesse** ;
- un travail **résistant**, toujours **négatif** ;
- le **joule** ; le **watt** ;
- un travail **moteur** (si la force est dans le sens du mouvement) ;
- direction **perpendiculaire** ; travail **nul**.

# = Je sais appliquer le cours

# 3 | 286 | Moteur, résistant ou nul ?
Je compare la direction de la force avec le sens du mouvement.

| Figure | Travail | Signe de $W$ |
| a | résistant | négatif |
| b | moteur | positif |
| c | moteur | positif |
| d | nul | $W=0$ |

# 4 | 286 | Deux solides reliés par un fil
**a)** $(A)$ descend dans le sens de son poids : le travail est **moteur**.

**b)** $(B)$ se déplace à l'horizontale, son poids est vertical : le travail est **nul**.

**c)** $W(\v{P_A})=m\,g\,h$.

# 5 | 286 | Le rocher de l'avalanche
$$W=m\,g\,h=1000\times10\times800=8\times10^6\ \text{J}$$

Le travail est moteur. La forme de la pente ne change rien.

# 6 | 286 | Le tapis roulant
La vitesse est constante : les deux forces se compensent, $\v P+\v R=\v0$. $\v R$ est donc toujours verticale, vers le haut.

**a)** Sur $AB$ (horizontal), $\v P$ et $\v R$ sont perpendiculaires au déplacement : **aucune ne travaille**. Sur $BC$ (en pente), elles ne le sont plus : **les deux travaillent**.

**b)** À la montée, le poids a un travail **résistant**. La réaction du tapis a un travail **moteur**.

**c)**

${PH.dessin(430, 210, [["l", 15, 165, 180, 165, "n"], ["l", 180, 165, 415, 65, "n"], ["r", 65, 137, 40, 28, "o", "o"], ["v", 85, 151, 85, 200, "r", "P", 15, 0], ["v", 85, 151, 85, 90, "v", "R", 15, 8], ["r", 272, 85, 40, 28, "o", "o", -23], ["v", 292, 99, 292, 152, "r", "P", 15, 4], ["v", 297, 114, 297, 48, "v", "R", 15, 8], ["t", 15, 185, "A", "n"], ["t", 180, 185, "B", "n"], ["t", 415, 55, "C", "n"]], "Sur les deux trajets, P et R se compensent.")}

Sur $BC$, la composante de $\v R$ parallèle au tapis est la **force de frottement**. Elle empêche le solide de glisser et l'entraîne vers le haut.

# 7 | 287 | Le tracteur et le wagon
$$W=F\cdot d\cdot\cos\alpha\qquad W=3500\times250\times\cos20°\approx8,2\times10^5\ \text{J}$$

# 8 | 287 | Redresser une échelle
Le centre de gravité est au milieu de l'échelle. Il monte de $0$ à $2,5$ m. Le maçon doit compenser le travail résistant du poids :

$$W=m\,g\,h=15\times10\times2,5=375\ \text{J}$$

# 9 | 287 | Lancer un solide sans frottement
Le poids et la réaction sont perpendiculaires au déplacement : seule la force $\v F$ travaille. Son travail devient de l'énergie cinétique :

$$E_c=W=25\times2=50\ \text{J}\qquad\mathcal P=\frac{50}1=50\ \text{W}$$

# 10 | 287 | La pompe du puits
En une heure : $120\times60=7200$ L d'eau, soit $7200$ kg. Avec $g=10$ N/kg :

$$W=7200\times10\times20=1,44\times10^6\ \text{J}\qquad\mathcal P=\frac{1,44\times10^6}{3600}=400\ \text{W}$$

# 11 | 287 | La centrale du barrage
Débit : $3600$ m³ par heure, soit $1$ m³ $=1000$ kg par seconde. Puissance reçue, avec $g=10$ N/kg :

$$\mathcal P_{reçue}=1000\times10\times40=400\,000\ \text{W}$$

Les turbines en rendent $80$ % :

$$\mathcal P=0,80\times400=320\ \text{kW}$$

# 12 | 287 | Le solide lancé sur une pente
**a)** Après $4$ m, le solide monte encore : il a de l'énergie **cinétique** et de l'énergie **potentielle de pesanteur**. Après $8$ m, il est arrêté : il n'a plus que de l'énergie **potentielle de pesanteur**.

**b)** Le **poids** travaille, et son travail est **résistant**, car le solide monte. La composante de la réaction perpendiculaire à la pente ne travaille pas.

**c)** Sans frottement, toute l'énergie cinétique devient potentielle au point d'arrêt, à la hauteur $h=d\sin20°$ :

$$m\,g\,d\,\sin20°=48\qquad d=\frac{48}{1,5\times10\times0,342}\approx9,36\ \text{m}$$

**d)** Il s'arrête plus tôt, à $8$ m : il y a donc des **frottements**. Énergie potentielle réelle à l'arrêt : $1,5\times10\times8\times0,342\approx41$ J. Il manque environ $7$ J : c'est l'énergie prise par le frottement et transformée en chaleur.

Réponse complète à b) : deux forces travaillent, le **poids** et la **force de frottement**. Les deux sont **résistantes**. La valeur du frottement est $f\approx\frac7{8}\approx0,9$ N.

# = Activités du cours

# Info | 288 | Le mouvement perpétuel est-il possible ?
**Non.** Une machine réelle a toujours des frottements : elle transforme peu à peu son énergie en chaleur. Sans apport d'énergie, elle finit par s'arrêter.

Dans une roue à poids mobiles, il y a bien d'un côté des poids plus éloignés de l'axe. Mais ils sont **moins nombreux** de ce côté : les moments se compensent, et rien ne la fait tourner sans fin.
`});
