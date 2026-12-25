LY.page({id: "c12", cours: LY.R`
# Le mouvement dépend de l'observateur
Je suis assis dans un bus qui roule. Par rapport au bus, je suis immobile. Par rapport à la route, j'avance.

> Pour décrire un mouvement, je précise toujours le **référentiel** : le solide par rapport auquel j'observe.

- Le **repère d'espace** (une origine et des axes) sert à repérer la **position**.
- Le **repère de temps** (un instant origine et une horloge) sert à repérer la **date**.
- La **trajectoire** est la ligne formée par toutes les positions du point : droite, cercle ou courbe quelconque.

# La vitesse
La **vitesse moyenne** est la distance parcourue divisée par la durée :

$$V_m=\frac{d}{\Delta t}$$

Elle s'exprime en m/s. Pour passer aux km/h, je multiplie par $3,6$.

La **vitesse instantanée** est celle que lit le conducteur sur son compteur. Sur une suite de points $M_0,M_1,M_2,\ldots$ séparés par la même durée $\tau$ :

$$V_2\approx\frac{M_1M_3}{2\tau}$$

? Pour la vitesse en un point, je prends les deux points **voisins** et je divise leur distance par $2\tau$.

# Le mouvement rectiligne uniforme
> La trajectoire est une **droite** et la vitesse est **constante**. Le point parcourt des distances égales pendant des durées égales : $d=V\cdot t$.

# Le mouvement rectiligne uniformément varié
Sur une droite, la vitesse change régulièrement :

> $$v=a\,t+v_0$$
> - $v_0$ : vitesse à l'instant $t=0$ ;
> - $a$ : **accélération**, en m/s². C'est ce que la vitesse gagne (ou perd) à chaque seconde.

- $a>0$ (avec $v>0$) : le mouvement est **accéléré**.
- $a<0$ (avec $v>0$) : le mouvement est **retardé**.

${PH.dessin(430, 160, [["l", 20, 32, 410, 32, "g"], ["pt", 30, 32, "", 0, 0], ["pt", 120, 32, "", 0, 0], ["pt", 210, 32, "", 0, 0], ["pt", 300, 32, "", 0, 0], ["pt", 390, 32, "", 0, 0], ["t", 215, 20, "uniforme", "b"], ["l", 20, 82, 410, 82, "g"], ["pt", 30, 82, "", 0, 0], ["pt", 53, 82, "", 0, 0], ["pt", 120, 82, "", 0, 0], ["pt", 232, 82, "", 0, 0], ["pt", 390, 82, "", 0, 0], ["t", 215, 66, "accéléré", "v"], ["l", 20, 134, 410, 134, "g"], ["pt", 30, 134, "", 0, 0], ["pt", 188, 134, "", 0, 0], ["pt", 300, 134, "", 0, 0], ["pt", 367, 134, "", 0, 0], ["pt", 390, 134, "", 0, 0], ["t", 215, 118, "retardé", "r"]], "Le point va vers la droite. La durée entre deux points est toujours la même.")}

Si le point part du repos ($v_0=0$), la distance parcourue est proportionnelle au **carré** du temps :

$$v=a\,t\qquad x=\frac12a\,t^2$$

**Exemple.** Un scooter part du repos avec $a=2$ m/s². Après $5$ s : $v=10$ m/s et $x=\frac12\times2\times25=25$ m.

# La chute libre
Un corps est en **chute libre** quand il n'est soumis qu'à son poids. En pratique, c'est presque vrai pour une bille lourde qui tombe de quelques mètres.

> Sans l'air, **tous les corps tombent de la même façon**, quelle que soit leur masse. La chute verticale est un mouvement uniformément accéléré, avec $a=g\approx9,8$ m/s².

Sans vitesse initiale, $x$ étant la hauteur de chute :

$$v=g\,t\qquad x=\frac12g\,t^2\qquad v^2=2g\,x$$

**Exemple.** Une bille tombe de $20$ m : $v=\sqrt{2\times9,8\times20}\approx19,8$ m/s, soit environ $71$ km/h.

# Le mouvement circulaire uniforme
La trajectoire est un **cercle** et la valeur de la vitesse est constante.

${PH.dessin(300, 220, [["c", 150, 115, 80, "w", "n"], ["pt", 150, 115, "O", -13, 12], ["l", 150, 115, 230, 115, "g"], ["l", 150, 115, 207, 58, "g"], ["pt", 230, 115, "A", 15, 5], ["pt", 207, 58, "M", 15, 6], ["ang", 150, 115, 30, 0, 45, "α"], ["t", 238, 85, "s", "r"], ["v", 207, 58, 157, 8, "b", "V", -16, 14], ["t", 176, 74, "r", "g"]], "De A à M, le point parcourt l'arc s et le rayon tourne de α.")}

- **Période $T$** : durée d'un tour, en secondes.
- **Fréquence $N$** : nombre de tours par seconde, en hertz (Hz). $N=\frac1T$.
- **Angle balayé** $\alpha=\frac sr$, en radians. Un tour complet vaut $2\pi$ rad.
- **Vitesse angulaire** $\omega=\frac\alpha t$, en rad/s.

> $$V=r\,\omega\qquad\omega=\frac{2\pi}T=2\pi N$$

**Exemple.** Un manège fait un tour en $10$ s : $\omega=\frac{2\pi}{10}\approx0,63$ rad/s. Un enfant assis à $3$ m de l'axe a la vitesse $V=3\times0,63\approx1,9$ m/s.

# Le solide qui tourne
> Dans un solide qui tourne autour d'un axe fixe, tous les points ont la **même vitesse angulaire** $\omega$. Mais plus un point est loin de l'axe, plus sa vitesse linéaire $V=r\omega$ est grande.

**Deux roues reliées par une courroie** : la courroie ne glisse pas, donc les bords des deux roues ont la même vitesse linéaire.

$$R_1\omega_1=R_2\omega_2$$

La petite roue tourne plus vite que la grande.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 196 | Vrai ou faux
- **Faux.** C'est la vitesse qui doit varier régulièrement. La trajectoire peut être une droite sans que la vitesse change ainsi.
- **Vrai.**
- **Faux.** Lancé vers le haut, un corps en chute libre commence par ralentir.
- **Vrai.** $v=gt$.
- **Vrai.** Il ralentit en montant.
- **Vrai.**
- **Faux.** Tous les points ont la même vitesse **angulaire**, mais les points éloignés de l'axe ont une plus grande vitesse linéaire.
- **Faux.** L'angle balayé est le même pour tous les points du solide.

# 2 | 196 | Compléter les phrases
Dans l'ordre : **vitesse** ; **accéléré** ; **constante** ; $V$, $\omega$ et $V=r\omega$ ; $s$, $\alpha$ et $s=r\alpha$ ; la **période** $T$ ; la **fréquence**.

# = Je sais appliquer le cours

# 3 | 196 | Décrire un mouvement d'après ses positions
Les points sont alignés : le mouvement est **rectiligne**. La distance entre deux points voisins diminue alors que la durée est la même : la vitesse diminue. Le mouvement est **rectiligne retardé**. L'exercice 6 montre qu'il l'est même uniformément.

# 4 | 196 | Une bille qui tombe
La bille est en chute libre sans vitesse initiale, avec $g=10$ m/s² :

$$t=\sqrt{\frac{2x}g}=\sqrt{\frac{2\times1,5}{10}}\approx0,55\ \text{s}$$

$$v=g\,t=10\times0,55\approx5,5\ \text{m/s}$$

# 5 | 196 | Un cylindre sur une pente
**a)** Le départ se fait sans vitesse, donc $x=\frac12at^2$. Avec $x=2$ m et $t=1,5$ s :

$$a=\frac{2x}{t^2}=\frac4{2,25}\approx1,78\ \text{m/s²}\qquad x=0,89\,t^2$$

**b)** $V=a\,t=1,78\,t$.

**c)** Pour $x=1$ m : $t=\sqrt{\frac1{0,89}}\approx1,06$ s, donc $V=1,78\times1,06\approx1,9$ m/s.

# 6 | 197 | Mesurer des vitesses sur un enregistrement
Pour chaque point, je mesure la distance entre ses deux voisins, je la multiplie par $4$ (échelle), puis je divise par $2\tau$.

| Point | 2 | 3 | 4 | 5 | 6 |
| $V$ (m/s) | $2,3$ | $2,1$ | $1,95$ | $1,8$ | $1,6$ |

La vitesse en $M_3$ est d'environ $2,1$ m/s et celle en $M_6$ d'environ $1,6$ m/s. (Selon la mesure, un écart de $0,1$ m/s est normal.)

**b)**  la vitesse diminue presque de la même quantité entre deux points voisins (environ $0,17$ m/s). Les points du graphique $V(t)$ sont à peu près alignés : le mouvement est **rectiligne uniformément retardé**. En prenant $t=0$ à la première position :

$$V\approx2,46-8,5\,t$$

# 7 | 197 | Deux roues et une courroie
La courroie ne glisse pas : les points du bord des deux roues ont la **même vitesse linéaire**.

$$R_1\omega_1=R_2\omega_2\qquad\frac{\omega_1}{\omega_2}=\frac{R_2}{R_1}$$

Les vitesses angulaires sont dans le rapport **inverse** des rayons : la plus petite roue tourne plus vite.

# 8 | 197 | Le pédalier et la roue
Les deux roues dentées ont la même vitesse au bord. Pour un tour de la grande ($52$ dents), la petite ($16$ dents) fait $\frac{52}{16}=3,25$ tours.

**a)** Le pédalier fait un tour par seconde : $N=3,25$ tours/s, soit **3,25 Hz** pour la roue arrière.

**b)** La roue arrière tourne avec le pignon. Vitesse du vélo ($r=0,35$ m) :

$$V=2\pi rN=2\pi\times0,35\times3,25\approx7,1\ \text{m/s}$$

Soit environ $26$ km/h.

# 9 | 197 | Les aiguilles d'une montre
J'utilise $\omega=\frac{2\pi}T$.

| Aiguille | Période | $\omega$ (rad/s) |
| secondes | $60$ s | $0,105$ |
| minutes | $3\,600$ s | $1,75\times10^{-3}$ |
| heures | $12$ h $=43\,200$ s | $1,45\times10^{-4}$ |

**Comparaison** : l'aiguille des secondes tourne $60$ fois plus vite que celle des minutes, qui tourne $12$ fois plus vite que celle des heures. Entre la première et la dernière, le rapport est $720$.

# 10 | 197 | Un point sur un cercle
- Fréquence : $N=\frac\omega{2\pi}=1$ tour par seconde, soit $60$ tours par minute.
- Vitesse linéaire : $V=2\pi rN=2\pi\times0,10\times1\approx0,63$ m/s.
- Angle balayé en $0,125$ s : $2\pi\times0,125=\frac\pi4$ rad $=45°$.
- Arc parcouru : $s=r\alpha=10\times\frac\pi4\approx7,9$ cm.

Sur le dessin à l'échelle $\frac12$, le cercle a $5$ cm de rayon. Je place les deux positions avec un angle de $45°$ au centre.

# 11 | 197 | La rotation de la Terre
**a)** La Terre fait un tour en $24$ h $=86\,400$ s :

$$\omega=\frac{2\pi}{86\,400}\approx7,27\times10^{-5}\ \text{rad/s}$$

**b)** Un point à la latitude $\lambda$ décrit un cercle de rayon $r=R_T\cos\lambda$, et $V=r\omega$.

| Lieu | Latitude | $V$ |
| équateur | $0°$ | $465$ m/s |
| Tunis | $36°$ | $376$ m/s |
| Paris | $45°$ | $329$ m/s |
| pôle | $90°$ | $0$ |

**c)** Kourou est très près de l'équateur (latitude d'environ $5°$). La fusée profite d'une vitesse d'environ $465$ m/s vers l'est, déjà donnée par la rotation de la Terre : elle économise du carburant.

# 12 | 197 | La bille lancée par une fronde
**a)** $5$ tours par seconde : $\omega=2\pi\times5\approx31,4$ rad/s. Avec $r=0,60$ m :

$$V_0=r\omega\approx18,8\ \text{m/s}$$

**b)** À $t=0$, $V=\text{cste}$ : la constante est la **vitesse initiale** $V_0$. La vitesse s'annule quand $10\,t=18,8$, soit $t\approx1,9$ s.

La bille ne reste pas immobile. Elle s'arrête un instant au sommet, puis elle redescend en accélérant (chute libre).

**c)** La descente est une chute libre de hauteur $h$, et la bille repasse au départ avec la vitesse $V_0$. Donc $V_0^2=2gh$ :

$$h=\frac{18,8^2}{2\times10}\approx17,8\ \text{m}$$

# = Activités du cours

# Activité | 184 | Reconnaître un mouvement uniforme
Les points sont **alignés** et régulièrement espacés : le mouvement est rectiligne uniforme. La vitesse moyenne est la même entre deux points quelconques.

Le point avance de $2$ cm par seconde sur un axe et de $3$ cm par seconde sur l'autre. D'après Pythagore : $V=\sqrt{2^2+3^2}\approx3,6$ cm/s.

# Activité | 192 | Relier vitesse angulaire, période et fréquence
En un tour, l'angle balayé est $2\pi$ rad et la durée est $T$. Donc $\omega=\frac{2\pi}T$. Comme $N=\frac1T$, on a aussi $\omega=2\pi N$.
`});
