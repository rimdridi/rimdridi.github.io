LY.page({id: "c07", cours: LY.R`
# Le point de fonctionnement
On relie un générateur et un récepteur. Les deux dipôles ont alors la **même intensité** $I$ et la **même tension** $U$. Ce couple unique $(I\,;U)$ est le **point de fonctionnement** du circuit.

Avant de brancher, on veut prévoir ce point pour ne rien abîmer. Il y a deux méthodes.

# Méthode graphique
? On trace les deux caractéristiques dans le même repère. Le point de fonctionnement F est leur **point d'intersection**.

${PH.graphe({x: [0, 0.6, 0.1, "I (A)"], y: [0, 6, 1, "U (V)"], f: [[x => 5 - 5 * x, "b"], [x => 3 * x + 27 * x * x, "r", 0, 0.4]], s: [[0.307, 0, 0.307, 3.465, "g-"], [0, 3.465, 0.307, 3.465, "g-"]], p: [[0.307, 3.465, "F", "h"]], t: [[0.52, 2.95, "générateur", "b"], [0.445, 5.2, "lampe", "r"]], l: "Ici, le circuit fonctionnera avec environ 0,3 A et 3,5 V."})}

Cette méthode marche **toujours**, même avec une lampe dont la caractéristique est une courbe.

# Méthode par le calcul
Si les deux dipôles sont **linéaires** (caractéristiques droites), on écrit que leurs tensions sont égales. Pour un générateur $(E,r)$ et un résistor $R$ : $E-rI=RI$, donc

> $$I=\frac E{R+r}\qquad U=R\times I$$

Exemple : $E=12\ \text{V}$, $r=30\ \Omega$, $R=470\ \Omega$. $I=\frac{12}{500}=0,024\ \text{A}$ et $U=470\times0,024\approx11,3\ \text{V}$.

# La loi de Pouillet
Dans un circuit **série** formé de générateurs, de récepteurs actifs et de résistors :

> $$I=\frac{\text{somme des }E-\text{somme des }E'}{\text{somme de toutes les résistances}}$$

${PH.circuit({w: 6, h: 2, f: [[[0, 0], [6, 0], [6, 2], [0, 2], [0, 0]]], d: [["P", 0, 1, "v", "(E, r)", "d"], ["M", 3, 0, "h", "(E′, r′)"], ["R", 6, 1, "v", "R", "g"]], i: [[1.3, 0, "h", "I"]], l: "Pour ce circuit : $I=\\dfrac{E-E'}{r+r'+R}$."})}

Exemple : $E=12\ \text{V}$, $r=5\ \Omega$, $E'=6\ \text{V}$, $r'=2\ \Omega$, $R=3\ \Omega$. $I=\frac{12-6}{5+2+3}=0,6\ \text{A}$.

! - La loi ne s'applique que si **tous** les dipôles sont linéaires (pas de lampe) et en **série**.
- Un groupe de résistors en parallèle doit d'abord être remplacé par sa résistance équivalente.
- Un générateur monté en **opposition** compte comme un récepteur : on soustrait sa f.é.m.
- Un moteur **bloqué** n'a plus de f.c.é.m. : on prend $E'=0$ et on garde $r'$.

Le courant ne circule que si la somme des $E$ dépasse la somme des $E'$.

# L'adaptation
> Deux dipôles sont **adaptés** si le point de fonctionnement est un point de fonctionnement **normal** pour chacun des deux : ni trop fort (danger), ni trop faible.

Pour vérifier, on compare $I$, $U$ et $P=U\times I$ aux valeurs nominales ou maximales.

La puissance fournie à un résistor est la plus grande possible quand **$R=r$** : l'adaptation est alors **optimale**. C'est pourquoi on choisit un haut-parleur de même résistance que la sortie de l'amplificateur.

${PH.graphe({x: [0, 20, 4, "R (Ω)"], y: [0, 2, 0.5, "P (W)"], f: [[r => 36 * r / (r + 5) ** 2, "r"]], s: [[5, 0, 5, 1.8, "g-"]], p: [[5, 1.8, "R = r", "h"]], l: "Exemple avec $E=6\\ \\text{V}$ et $r=5\\ \\Omega$ : la puissance reçue par $R$ est maximale pour $R=r$."})}
`, ex: LY.R`
# = Activités du cours

# Activité 1 | 100 | Générateur et résistor
$I=\frac{12}{470+30}=0,024\ \text{A}$ et $U=470\times0,024=11,28\ \text{V}$.

Puissance reçue par le résistor : $11,28\times0,024\approx0,27\ \text{W}$. C'est moins que le maximum de 0,5 W : le résistor fonctionne normalement. Le générateur débite bien moins que son intensité de court-circuit ($\frac{12}{30}=0,4\ \text{A}$). Les deux dipôles sont **adaptés**.

# Activité 2 | 101 | Générateur et lampe de 21 W
On trace la droite du générateur, $U=12-8I$, sur la caractéristique de la lampe.

${PH.graphe({x: [0, 2, 0.5, "I (A)"], y: [0, 12, 3, "U (V)"], c: [[[[0, 0], [0.31, 0.32], [0.62, 0.99], [0.93, 2], [1.23, 3.38], [1.54, 5.23], [1.84, 7.83], [2, 10]], "r"]], f: [[x => 12 - 8 * x, "b", 0, 1.5]], p: [[1.135, 2.9, "F", "h"]], t: [[0.9, 8.4, "générateur", "b"], [1.62, 8.6, "lampe", "r"]]})}

On lit environ **1,1 A et 2,9 V**. La lampe reçoit $2,9\times1,1\approx3\ \text{W}$ au lieu de 21 W : elle brille à peine. Le générateur, lui, est proche du court-circuit ($\frac{12}8=1,5\ \text{A}$). Les dipôles **ne sont pas adaptés**.

# Activité 3 | 101 | Mauvaise tension pour une lampe
- Lampe 220 V sur 110 V : elle est en sous-tension. Elle reçoit une puissance bien plus faible et brille très peu, sans danger.
- Lampe 110 V sur 220 V : elle est en forte surtension. L'intensité est trop grande, elle brille très fort puis **grille**.

# = Ai-je retenu l'essentiel ?

# 1 | 105 | Vrai ou faux
- Le point de fonctionnement est unique : **vrai**.
- Loi de Pouillet avec un récepteur de caractéristique quelconque : **faux**, il doit être linéaire.
- Loi réservée aux circuits série de dipôles qui suivent la loi d'Ohm : **vrai**.
- Applicable avec un générateur idéal de tension : **vrai**, avec $r=0$, si le récepteur est linéaire.
- Applicable avec un générateur idéal de courant : **faux**, c'est lui qui impose l'intensité $I_0$.
- Ne s'applique pas à une association de résistors : **faux**, on la remplace par sa résistance équivalente.

# = Je sais appliquer le cours

# 2 | 105 | Deux méthodes, un même résultat
**Méthode graphique** : on trace $U=3-5I$ (générateur) et $U=10I$ (résistor).

${PH.graphe({x: [0, 0.6, 0.1, "I (A)"], y: [0, 4, 1, "U (V)"], f: [[x => 3 - 5 * x, "b"], [x => 10 * x, "r", 0, 0.4]], s: [[0.2, 0, 0.2, 2, "g-"], [0, 2, 0.2, 2, "g-"]], p: [[0.2, 2, "F", "h"]], t: [[0.5, 1, "U = 3 – 5I", "b"], [0.43, 3.3, "U = 10I", "r"]]})}

**Méthode par le calcul** : $I=\frac3{10+5}=0,2\ \text{A}$ et $U=10\times0,2=2\ \text{V}$.

Point de fonctionnement : **(0,2 A ; 2 V)**.

# 3 | 106 | Trouver r et R avec deux mesures
La loi de Pouillet donne deux équations.
- Avec $R$ : $r+R=\frac{14}{2,5}=5,6$
- Avec $2R$ : $r+2R=\frac{14}{1,5}\approx9,33$

On soustrait : $R\approx3,73\ \Omega$. Puis $r=5,6-3,73\approx1,87\ \Omega$.

# 4 | 106 | Générateur à trois domaines
4.1

${PH.graphe({x: [0, 3, 0.5, "I (A)"], y: [0, 10, 1.5, "U (V)"], f: [[x => 9 - 1.5 * x, "b", 0, 1], [x => 2.25 * x, "g-"], [x => 7.5 * x, "g-"]], c: [[[[1, 7.5], [1.5, 6.3], [2, 4.5]], "b"], [[[2, 4.5], [2.2, 3.4], [2.36, 1.8], [2.42, 0]], "r"]], p: [[0, 9, "A", "d"], [1, 7.5, "B", "d"], [2, 4.5, "C", "d"]], t: [[0.52, 6, "R = 7,5 Ω", "g"], [2.45, 6.9, "R = 2,25 Ω", "g"]], l: "En bleu, le fonctionnement sans risque ; en rouge, la zone dangereuse. Les droites grises sont celles des résistors qui passent par B et C."})}

4.2 La caractéristique du résistor est une droite passant par l'origine, de pente $R$. Pour passer par C, il faut $R=\frac{4,5}2=2,25\ \Omega$.
- Si **$R\geqslant2,25\ \Omega$**, le point de fonctionnement est entre A et C : bonne adaptation.
- Si **$R<2,25\ \Omega$**, il est au-delà de C : mauvaise adaptation, le générateur s'abîme.

4.3 La loi de Pouillet demande un générateur linéaire, donc un point entre A et B. Pour B, $R=\frac{7,5}1=7,5\ \Omega$. La loi s'applique si **$R\geqslant7,5\ \Omega$** (avec $E=9\ \text{V}$ et $r=1,5\ \Omega$).

# 5 | 106 | Adapter une pile à une lampe
La lampe fonctionne normalement pour $U=3,5\ \text{V}$ et $I=0,2\ \text{A}$. La pile doit donner ce point : $3,5=4,5-r\times0,2$, donc $r=\frac{1}{0,2}=5\ \Omega$.

# 6 | 106 | Point de fonctionnement avec un dipôle courbe
6.1 L'équation du générateur est $U=6-5I$. Deux points suffisent : (0 A ; 6 V) et (0,4 A ; 4 V).

${PH.graphe({x: [0, 0.5, 0.1, "I (A)"], y: [0, 6, 1.5, "U (V)"], c: [[[[0, 0], [0.054, 0.15], [0.106, 0.41], [0.159, 0.78], [0.211, 1.3], [0.264, 1.96], [0.316, 2.81], [0.369, 3.94], [0.421, 5.84]], "r"]], f: [[x => 6 - 5 * x, "b"]], s: [[0.375, 0, 0.375, 4.1, "g-"], [0, 4.1, 0.375, 4.1, "g-"]], p: [[0.375, 4.11, "F", "h"]], t: [[0.12, 5.75, "générateur", "b"], [0.2, 2, "dipôle D", "r"]]})}

6.2 On lit environ **$I\approx0,37\ \text{A}$ et $U\approx4,1\ \text{V}$**. Contrôle : $6-5\times0,37=4,15\ \text{V}$.

# 7 | 106 | Le même travail avec I en ordonnée
7.1 $U=24-8I$ donne $I=\frac{24-U}8=3-\frac U8$. Deux points : (0 V ; 3 A) et (24 V ; 0 A).

${PH.graphe({x: [0, 30, 6, "U (V)"], y: [0, 5, 1, "I (A)"], c: [[[[0, 0], [1.8, 0.96], [3.7, 1.66], [5.7, 2.2], [7.6, 2.66], [9.6, 3.05], [13.5, 3.64], [17.4, 4.04], [21.3, 4.3], [25.2, 4.46], [29.1, 4.51]], "r"]], f: [[x => 3 - x / 8, "b", 0, 24]], s: [[5.95, 0, 5.95, 2.26, "g-"], [0, 2.26, 5.95, 2.26, "g-"]], p: [[5.95, 2.26, "F", "h"]], t: [[18.5, 1.2, "générateur", "b"], [22, 4.65, "dipôle AB", "r"]]})}

7.2 On lit environ **$U\approx6\ \text{V}$ et $I\approx2,25\ \text{A}$**.

# 8 | 106 | Intensités dans un réseau
On simplifie le circuit, on calcule $I$, puis on revient aux branches.
- 47 Ω et 31 Ω en série : $78\ \Omega$.
- 78 Ω en parallèle avec 23 Ω : $\frac{78\times23}{101}\approx17,8\ \Omega$.
- Loi de Pouillet : $I=\frac6{2+9+17,8}\approx0,21\ \text{A}$. C'est l'intensité dans le générateur et dans 9 Ω.
- Tension du groupe parallèle : $U=17,8\times0,2086\approx3,7\ \text{V}$.
- Dans 23 Ω : $\frac{3,7}{23}\approx0,16\ \text{A}$.
- Dans 47 Ω et 31 Ω : $\frac{3,7}{78}\approx0,05\ \text{A}$.

Contrôle : $0,16+0,05=0,21\ \text{A}$.

# 9 | 106 | Tension entre A et la masse
Les deux masses sont le même point : le circuit est fermé. Les trois générateurs sont dans le même sens, donc leurs f.é.m. s'ajoutent.
$$I=\frac{3+1,5+6}{23+1,5+13+0,6+9+2,1}=\frac{10,5}{49,2}\approx0,213\ \text{A}$$
Le courant sort du générateur de 3 V par son pôle + et passe par A. Entre A et M, on trouve ce générateur puis le résistor de 23 Ω :
$$U_{AM}=(3-1,5\,I)-23\,I=3-24,5\times0,213\approx-2,2\ \text{V}$$

La tension est **négative** : A est à un potentiel plus bas que la masse. Contrôle par l'autre côté : $24,7\times0,2134-7,5\approx-2,2\ \text{V}$.

# 10 | 107 | Batterie, résistor et moteur
10.1 Moteur bloqué : $E'=0$. $2=\frac{24}{2+5+r'}$, donc $7+r'=12$ et **$r'=5\ \Omega$**.

10.2 $24-E'=(2+5+5)\times1,2=14,4$, donc **$E'=9,6\ \text{V}$**.

10.3 Avec $I=1,2\ \text{A}$ :

| Dipôle | Puissance |
| Batterie (résistance interne) | $2\times1,2^2=2,88\ \text{W}$ |
| Résistor | $5\times1,2^2=7,2\ \text{W}$ |
| Moteur | $9,6\times1,2+5\times1,2^2=18,72\ \text{W}$ |

La batterie produit au total $24\times1,2=28,8\ \text{W}$, ce qui est bien la somme des trois lignes. Rendement global : $\rho=\frac{9,6\times1,2}{28,8}=\frac{11,52}{28,8}=0,4$, soit 40 %.

# 11 | 107 | Générateurs en parallèle, puis en opposition
11.1 Deux générateurs identiques en parallèle : même f.é.m., résistance interne divisée par 2.
- Groupe de gauche : 6 V et $0,5\ \Omega$. Groupe de droite : 12 V et $1\ \Omega$.

${PH.circuit({w: 7, h: 2.2, f: [[[0, 0], [7, 0], [7, 2.2], [0, 2.2], [0, 0]]], d: [["P", 0, 1.1, "v-", "(6 V, 0,5 Ω)", "d"], ["P", 7, 1.1, "v-", "(12 V, 1 Ω)", "g"], ["R", 3.5, 0, "h", "2 Ω"], ["E", 1.4, 2.2, "h", "(E′_2, r′_2)", "b"], ["R", 3.5, 2.2, "h", "5 Ω"], ["M", 5.6, 2.2, "h", "(3 V, 3 Ω)", "b"]], i: [[4.7, 2.2, "h-", "I"]]})}

Sur le schéma, les deux pôles + sont du même côté du circuit : les groupes sont en **opposition**. La f.é.m. totale est $12-6=6\ \text{V}$, et le groupe de 12 V impose le sens du courant.

11.2 Résistances connues : $0,5+1+2+5+3=11,5\ \Omega$.
- Moteur bloqué ($E'_1=0$) : $6-E'_2=0,4\,(11,5+r'_2)$
- Moteur en marche : $6-3-E'_2=0,2\,(11,5+r'_2)$

On soustrait : $3=0,2\,(11,5+r'_2)$, donc $11,5+r'_2=15$ et **$r'_2=3,5\ \Omega$**. Puis $E'_2=6-0,4\times15=$ **0 V**.

**Interprétation** : la f.c.é.m. est nulle, donc cet électrolyseur est un récepteur **passif**. C'est le cas d'un électrolyseur à anode soluble (sulfate de cuivre avec électrodes en cuivre).

# Infoscience | 108 | Graduer un ohmmètre
Pendant le tarage : $I_M=\frac E{R_0}$. Avec la résistance $X$ : $I=\frac E{R_0+X}$. Donc $\frac I{I_M}=\frac{R_0}{R_0+X}=\frac n{100}$, ce qui donne
$$X=R_0\left(\frac{100}n-1\right)\qquad R_0=1,5+1250+250\approx1500\ \Omega$$

| $n$ | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
| $X$ (Ω) | 13 500 | 6000 | 3500 | 2250 | 1500 | 1000 | 640 | 375 | 170 | 0 |

Les valeurs de $X$ **ne sont pas** régulièrement espacées. La graduation $n=0$ correspond à une résistance **infinie** (circuit ouvert).
`});
