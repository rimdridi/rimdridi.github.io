LY.page({id: "c06", cours: LY.R`
# Qu'est-ce qu'un générateur ?
> Un générateur **convertit** une autre forme d'énergie en énergie électrique.

| Générateur | Énergie de départ |
| Pile, batterie d'accumulateurs | chimique |
| Génératrice de vélo, éolienne | mécanique |
| Panneau photovoltaïque | lumineuse |

> La **force électromotrice** (f.é.m.) $E$ est la tension mesurée aux bornes du générateur quand il ne débite **aucun courant** (« à vide »).

! Une pile n'est pas un réservoir d'électricité : c'est un réservoir d'énergie chimique. Une pile ordinaire usée ne se recharge pas ; un accumulateur se recharge.

# Générateur idéal et générateur réel
On fait varier l'intensité avec un rhéostat, et on mesure la tension $U_{PN}$ aux bornes du générateur.

${PH.graphe({x: [0, 2, 0.5, "I (A)"], y: [0, 6, 1, "U (V)"], f: [[x => 5, "v"], [x => 4.5 - 1.5 * x, "r", 0, 1.3], [x => 4.5 - 1.5 * x, "r-", 1.3, 2]], c: [[[[1.3, 2.55], [1.45, 2.25], [1.6, 1.75], [1.72, 1], [1.76, 0]], "r"]], t: [[1.55, 5.3, "idéal : U = E", "v"], [1.05, 3.35, "réel : U = E – rI", "r", "start"]], l: "Le générateur idéal garde la même tension. La tension d'une pile diminue quand l'intensité augmente."})}

- **Idéal** : $U_{PN}=E$ quelle que soit l'intensité. Une bonne alimentation stabilisée s'en approche.
- **Réel** : $U_{PN}$ diminue quand $I$ augmente, à cause de la **résistance interne** $r$.

# La loi d'Ohm d'un générateur
> $$U_{PN}=E-r\times I$$
$E$ : f.é.m. en volts (ordonnée à l'origine). $r$ : résistance interne en ohms ; la pente de la droite est $-r$.

${PH.circuit({w: 6, h: 1.1, f: [[[0, 0.2], [6, 0.2]]], d: [["P", 2.1, 0.2, "h-", ""], ["R", 4, 0.2, "h", "r"]], n: [[0.9, 0.2, "P"], [5.2, 0.2, "N"]], i: [[0.35, 0.2, "h-", "I"]], t: [[2.1, -0.35, "E"]], u: [[5.2, 0.95, 0.9, 0.95, "U_{PN} = E – rI"]], l: "Un générateur réel se comporte comme un générateur idéal $E$ en série avec un résistor $r$."})}

? Avec deux points de la droite : $r=\frac{U_1-U_2}{I_2-I_1}$, puis $E=U_1+rI_1$.

Si on relie directement les deux bornes, $U_{PN}=0$ : c'est le **court-circuit**. L'intensité théorique est $I_{cc}=\frac Er$.

! Ne branche jamais un ampèremètre seul aux bornes d'un générateur : c'est un court-circuit, l'appareil et la pile peuvent être détruits.

# Puissances et rendement
> $$\underbrace{E\times I}_{\text{totale}}=\underbrace{U_{PN}\times I}_{P_u\text{ utile}}+\underbrace{r\times I^2}_{\text{chaleur}}\qquad\rho=\frac{P_u}{E\times I}=\frac{U_{PN}}E=1-\frac{rI}E$$

Compare avec le récepteur actif : pour un générateur on **enlève** $rI$ ($U=E-rI$), pour un récepteur on l'**ajoute** ($U=E'+r'I$).

# Associer des générateurs
| Association | f.é.m. équivalente | Résistance interne |
| **Série** (le + de l'un au – de l'autre) | $E=E_1+E_2$ | $r=r_1+r_2$ |
| **Opposition** (reliés par des pôles de même signe) | différence $E_1-E_2$ (la grande moins la petite) | $r=r_1+r_2$ |
| **Parallèle**, même $E$ (les + ensemble, les – ensemble) | $E$ | $\frac1r=\frac1{r_1}+\frac1{r_2}$ |

${PH.circuit({w: 8, h: 1.2, f: [[[0, 0.4], [3.2, 0.4]], [[4.8, 0.4], [8, 0.4]]], d: [["P", 1, 0.4, "h"], ["P", 2.2, 0.4, "h"], ["P", 5.8, 0.4, "h"], ["P", 7, 0.4, "h-"]], t: [[1.6, 1.25, "série : E_1 + E_2", "v"], [6.4, 1.25, "opposition : E_1 – E_2", "r"]]})}

- En série, on augmente la **tension** : 6 éléments de 2 V font une batterie de 12 V.
- En parallèle, on garde la même tension, mais $r$ est plus petite : on peut fournir une **intensité plus grande**.
- En opposition, le générateur de plus grande f.é.m. impose le sens du courant. L'autre fonctionne comme un **récepteur actif** : c'est ainsi qu'on recharge une batterie, $U=E+rI$.
`, ex: LY.R`
# = Activités du cours

# Application | 86 | Court-circuit d'une batterie
$I_{cc}=\frac Er=\frac{12}{0,01}=1200\ \text{A}$ : une intensité énorme, très dangereuse.

Avec 80 A dans le démarreur : $U=E-rI=12-0,01\times80=11,2\ \text{V}$.

# Activité | 90 | Le parallèle améliore le rendement
Un seul générateur : $\rho_1=1-\frac{rI}E$. Avec $n$ générateurs identiques en parallèle, la f.é.m. reste $E$ et la résistance interne devient $\frac rn$, donc $\rho_n=1-\frac{rI}{nE}$.

Pour la même intensité $I$, $\frac{rI}{nE}$ est plus petit que $\frac{rI}E$ : $\rho_n$ est **plus grand** que $\rho_1$.

# = Ai-je retenu l'essentiel ?

# 1 | 94 | Vrai ou faux
- Puissance Joule perdue $rI^2$ : **vrai**.
- Rendement d'un générateur idéal de 100 % : **vrai**, car $r=0$.
- Rendement $\rho=1-\frac{rI}E$ : **vrai**.
- Tension d'un générateur réel toujours égale à $E$ : **faux**, elle vaut $E-rI$.
- Des générateurs en série équivalent toujours à un générateur : **vrai**.
- En série, on relie le + au + : **faux**, on relie le + de l'un au – de l'autre.
- En opposition, la f.é.m. est la plus grande des deux : **faux**, c'est leur différence.
- Une pile ordinaire est rechargeable : **faux**.
- Un accumulateur est rechargeable : **vrai**.
- En parallèle, la résistance interne est plus grande : **faux**, elle est plus petite (ici $\frac r3$).

# = Je sais appliquer le cours

# 2 | 94 | Écrire la loi d'Ohm
$U_{PN}=E-rI$. $U_{PN}$ : tension aux bornes (V) ; $E$ : force électromotrice (V) ; $r$ : résistance interne (Ω) ; $I$ : intensité débitée (A).

# 3 | 94 | Tester une pile au voltmètre
**Non.** Un voltmètre ne laisse passer presque aucun courant. Avec $I\approx0$, on lit $U\approx E$, même si $r$ est devenue très grande. Une pile usée peut donc sembler bonne. Il faut mesurer la tension **pendant que la pile débite**, par exemple dans une lampe : si elle chute beaucoup, la pile est usée.

# 4 | 94 | D'où vient l'énergie ?
Pile : **chimique**. Batterie d'accumulateurs : **chimique**. Génératrice de vélo : **mécanique**. Panneau photovoltaïque : **lumineuse** (rayonnement).

# 5 | 94 | Montage pour tracer la caractéristique
${PH.circuit({w: 6, h: 2.2, f: [[[1.6, 0], [6, 0], [6, 2.2], [1.6, 2.2], [1.6, 0]], [[1.6, 0], [0, 0], [0, 2.2], [1.6, 2.2]]], d: [["P", 1.6, 1.1, "v", "(E, r)", "d"], ["V", 0, 1.1], ["A", 3.2, 0], ["K", 4.8, 0, "h", "K"], ["RH", 6, 1.1, "v", ""]], n: [[1.6, 0, "P"], [1.6, 2.2, "N", "b"]], i: [[2.3, 0, "h", "I"]], l: "Le voltmètre est aux bornes du générateur. On règle $I$ avec le rhéostat et on note chaque couple $(I\\,;U_{PN})$."})}

# 6 | 94 | Quatre caractéristiques sur un graphique
${PH.graphe({x: [0, 4, 1, "I"], y: [0, 8, 2, "U"], f: [[x => 5, "v"], [x => 4.5 - x, "r"], [x => 6 + 0.35 * x, "b"]], s: [[2.6, 0, 2.6, 8, "m"]], t: [[0.75, 5.35, "tension constante", "v"], [0.45, 3.15, "pile", "r"], [1.05, 6.95, "batterie en charge", "b"], [3.32, 3.2, "courant constant", "m"]], l: "Allures seulement, sans échelle. Horizontale : $U=E$. Verticale : $I=I_0$. Droite qui descend : $U=E-rI$. Droite qui monte : $U=E+rI$, la batterie en charge est un récepteur."})}

# 7 | 94 | Comparer des caractéristiques
? La f.é.m. se lit sur l'axe des tensions ($I=0$). La résistance interne est d'autant plus grande que la droite descend vite.

- Premier graphique : $P_2$ a la plus grande f.é.m. et la plus grande résistance interne ($P_1$ est idéal, $r=0$).
- Deuxième : les trois f.é.m. sont égales ; $P_3$ a la plus grande résistance interne.
- Troisième : $P_1$ a la plus grande f.é.m. ; les droites sont parallèles, donc les résistances internes sont égales.

# 8 | 95 | Lire l'équation d'une pile
On compare $U=4,5-2,5\,I$ avec $U=E-rI$ : **$E=4,5\ \text{V}$** et **$r=2,5\ \Omega$**. $I_{cc}=\frac{4,5}{2,5}=1,8\ \text{A}$.

${PH.graphe({bas: 1, x: [0, 2, 0.5, "I (A)"], y: [0, 5, 1, "U (V)"], f: [[x => 4.5 - 2.5 * x, "r", 0, 1.8]], p: [[0, 4.5, "E", "d"], [1.8, 0, "I_{cc}", "h"]]})}

# 9 | 95 | Une pile restée longtemps sans servir
9.1 On lit la valeur pour $I=0$ : **3,9 V**.

9.2 Entre 0,3 A et 0,8 A, on utilise la droite prolongée en pointillés. Elle passe par (0 A ; 4,2 V) et par (1 A ; 3,3 V).

$r=\frac{4,2-3,3}{1-0}=0,9\ \Omega$ et $E=4,2\ \text{V}$. Équation : **$U=4,2-0,9\,I$**.

Remarque : sur cette figure, l'axe des tensions commence à 3,3 V. Le point (1 A ; 3,3 V) n'est donc pas le court-circuit.

# 10 | 95 | Deux mesures suffisent
10.1

${PH.graphe({bas: 1, x: [0, 600, 100, "I (mA)"], y: [3.8, 4.6, 0.1, "U (V)"], f: [[x => 4.45 - x / 1000, "r", 100, 500], [x => 4.45 - x / 1000, "r-", 0, 600]], p: [[0, 4.45, ""], [100, 4.35, ""], [500, 3.95, ""]], l: "L'axe des tensions commence à 3,8 V."})}

10.2 $r=\frac{4,35-3,95}{0,5-0,1}=\frac{0,4}{0,4}=1\ \Omega$. $E=4,35+1\times0,1=4,45\ \text{V}$. $I_{cc}=\frac{4,45}1=4,45\ \text{A}$.

# 11 | 95 | Rendement d'une pile
11.1 Puissance totale = utile + chaleur : $1,125+0,175=1,3\ \text{W}$.

11.2 $\rho=\frac{1,125}{1,3}\approx0,87$, soit 87 %.

# 12 | 95 | Phares oubliés
12.1 La batterie a perdu 10 % de 200 A.h, soit 20 A.h. $\Delta t=\frac QI=\frac{20}{10}=2\ \text{h}$.

12.2 $\Delta t=7200\ \text{s}$.
- Énergie chimique convertie : $E\,I\,\Delta t=12\times10\times7200=864\,000\ \text{J}$.
- Énergie Joule : $r\,I^2\,\Delta t=0,04\times100\times7200=28\,800\ \text{J}$.

12.3 $\rho=1-\frac{28\,800}{864\,000}\approx0,97$, soit 97 %.

# 13 | 95 | Une pile montée à l'envers
Soit $e$ la f.é.m. d'une pile. Quatre piles sont dans le bon sens et la cinquième est en opposition.

${PH.circuit({w: 6, h: 0.6, f: [[[0, 0.3], [6, 0.3]]], d: [["P", 1, 0.3, "h"], ["P", 2, 0.3, "h"], ["P", 3, 0.3, "h"], ["P", 4, 0.3, "h-"], ["P", 5, 0.3, "h"]], l: "La quatrième pile est à l'envers : elle annule l'effet d'une autre pile."})}

$4e-e=3e=3,78\ \text{V}$, donc **$e=1,26\ \text{V}$**. Association correcte : $5\times1,26=$ **6,3 V**, bien de l'ordre de 6 V.

# 14 | 95 | Démarrer une voiture
14.1 Batterie : $Q=150\times3600=540\,000\ \text{C}$. Un coup de démarreur : $80\times5=400\ \text{C}$. Nombre de coups : $\frac{540\,000}{400}=1350$.

14.2 $P=U\times I=12\times80=960\ \text{W}$ (résistance interne négligée).

14.3 Les deux dipôles ont la même tension : $E-rI'=E'+r'I'$. Donc
$$I'=\frac{E-E'}{r+r'}=\frac{12-10,2}{0,01+0,015}=\frac{1,8}{0,025}=72\ \text{A}$$

14.4 Puissance mécanique $E'I'$, puissance totale $EI'$ : $\rho=\frac{E'}E=\frac{10,2}{12}=0,85$, soit 85 %.
`});
