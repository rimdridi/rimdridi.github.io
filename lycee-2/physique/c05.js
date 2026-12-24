LY.page({id: "c05", cours: LY.R`
# Qu'est-ce qu'un récepteur actif ?
On compare deux puissances pour un petit moteur de résistance interne $r'=6,8\ \Omega$, qui fonctionne sous 6 V avec 0,075 A :
- puissance électrique reçue : $P_e=U\times I=6\times0,075=0,45\ \text{W}$ ;
- puissance perdue en chaleur : $P_J=r'\times I^2=6,8\times0,075^2\approx0,04\ \text{W}$.

La chaleur n'explique qu'une petite partie de la puissance reçue. Le reste fait **tourner** le moteur.

> Un **récepteur actif** consomme plus d'énergie électrique que l'effet Joule seul n'en demande. Le surplus devient une autre forme d'énergie.
- Moteur : énergie **mécanique**.
- Électrolyseur : énergie **chimique**.

# La caractéristique d'un récepteur actif
On trace $U=f(I)$ avec le montage habituel (rhéostat, ampèremètre, voltmètre).

${PH.graphe({x: [0, 1, 0.2, "I (A)"], y: [0, 6, 1, "U (V)"], c: [[[[0, 0], [0.003, 1], [0.01, 2], [0.04, 2.75], [0.1, 3.2], [0.17, 3.46]], "r"]], f: [[x => 3 + 2.6 * x, "r", 0.16], [x => 3 + 2.6 * x, "r-", 0, 0.16], [x => 2.6 * x, "b"]], p: [[0, 3, ""]], t: [[0.045, 3.5, "E′"], [0.72, 5.35, "en marche", "r"], [0.84, 1.2, "moteur bloqué", "b"]], l: "En marche : une droite qui ne passe pas par l'origine. Bloqué : une droite parallèle qui passe par l'origine."})}

- En marche normale, la caractéristique est une droite. Prolongée, elle coupe l'axe des tensions en $E'$.
- Moteur **bloqué** : il ne fait que chauffer et se comporte comme un simple résistor de résistance $r'$.

> - $E'$ (en volts) est la **force contre-électromotrice** (f.c.é.m.) : l'ordonnée à l'origine.
- $r'$ (en ohms) est la **résistance interne** : la pente de la droite.

Pourquoi « contre » ? Quand on coupe le courant, le voltmètre indique encore $E'$ pendant un court instant, avec le même pôle + que le générateur. Le récepteur s'oppose donc au générateur.

! Un moteur bloqué sous tension n'a plus de f.c.é.m. : l'intensité devient très grande et il peut brûler.

# La loi d'Ohm d'un récepteur actif
> $$U_{AB}=E'+r'\times I_{AB}$$
Le récepteur ne fonctionne que si $U\geqslant E'$.

${PH.circuit({w: 6, h: 1.1, f: [[[0, 0.2], [6, 0.2]]], d: [["M", 2.1, 0.2, "h", "E′"], ["R", 4.2, 0.2, "h", "r′"]], n: [[0.9, 0.2, "A"], [5.2, 0.2, "B"]], i: [[0.35, 0.2, "h", "I"]], u: [[5.2, 0.95, 0.9, 0.95, "U_{AB} = E′ + r′I"]], l: "On peut voir le récepteur actif comme un récepteur parfait en série avec un résistor $r'$."})}

? Pour trouver $E'$ et $r'$ sur un graphique : choisis deux points éloignés de la partie **droite**, calcule la pente $r'=\frac{U_2-U_1}{I_2-I_1}$ (intensités en ampères), puis $E'=U_1-r'I_1$.

Remarque : un électrolyseur à sulfate de cuivre avec des électrodes en cuivre a $E'=0$. C'est un récepteur **passif**.

# Puissances et rendement
On multiplie la loi d'Ohm par $I$ :

> $$\underbrace{U\times I}_{P_e\text{ reçue}}=\underbrace{E'\times I}_{P_u\text{ utile}}+\underbrace{r'\times I^2}_{P_J\text{ chaleur}}$$

Pour les énergies, on multiplie chaque puissance par la durée $\Delta t$ en secondes.

> **Rendement** : la part de la puissance reçue qui est utile. $$\rho=\frac{P_u}{P_e}=\frac{E'}U=\frac{E'}{E'+r'I}$$
C'est un nombre sans unité, toujours plus petit que 1.

Exemple : $E'=9\ \text{V}$, $r'=10\ \Omega$, $I=0,3\ \text{A}$. $U=9+3=12\ \text{V}$ ; $P_e=3,6\ \text{W}$ ; $P_u=2,7\ \text{W}$ ; $P_J=0,9\ \text{W}$ ; $\rho=0,75$. Contrôle : $2,7+0,9=3,6$.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 77 | Vrai ou faux
- Tension à vide donnée par un voltmètre très sensible : **vrai**, si on la lit juste au moment où le courant est coupé. Elle est alors égale à $E'$.
- Caractérisé par sa tension interne : **faux**, par sa f.c.é.m. $E'$ et sa résistance interne $r'$.
- Caractérisé par sa force électromotrice $E'$ et $r'$ : **faux**, $E'$ est une force **contre**-électromotrice.
- Équation $U=r'I+E'$ : **vrai**.
- Dangereux de mettre un récepteur actif en court-circuit : **faux** pour le récepteur, qui ne reçoit plus de courant. C'est le générateur qui est en danger.
- Récepteur parfait en série avec un résistor : **vrai**.
- Tension toujours égale à $E'$ : **faux**, $U=E'+r'I$ augmente avec $I$.

# 2 | 77 | Énergie dans un électrolyseur
En énergie **chimique** (réactions aux électrodes) et en **chaleur** (effet Joule).

# 3 | 77 | Énergie dans un moteur
En énergie **mécanique** (rotation) et en **chaleur** (effet Joule dans les bobinages, et frottements).

# 4 | 77 | Définir la f.c.é.m.
C'est la tension qui apparaît aux bornes du récepteur actif, opposée à celle du générateur, quand l'intensité devient nulle. Le générateur doit la dépasser pour que le récepteur fonctionne.

# = Je sais appliquer le cours

# 5 | 77 | Caractéristique d'un électrolyseur
5.1

${PH.graphe({x: [0, 100, 20, "I (mA)"], y: [2.4, 3.8, 0.2, "U (V)"], c: [[[[0, 2.5], [2, 2.75], [5, 2.85], [10, 2.95], [19, 3.1], [30, 3.2]], "r"]], f: [[x => 2.985 + 0.00715 * x, "r", 30], [x => 2.985 + 0.00715 * x, "r-", 0, 30]], p: [[2, 2.75, ""], [5, 2.85, ""], [10, 2.95, ""], [19, 3.1, ""], [30, 3.2, ""], [40, 3.27, ""], [50, 3.35, ""], [60, 3.42, ""], [70, 3.5, ""], [80, 3.56, ""], [90, 3.63, ""], [100, 3.7, ""]], l: "L'axe des tensions commence à 2,4 V. De 30 mA à 100 mA, les points sont alignés."})}

La caractéristique est linéarisable pour $I$ compris entre **30 mA et 100 mA** environ.

5.2 On prend deux points de cette droite : (30 mA ; 3,20 V) et (100 mA ; 3,70 V).
$$r'=\frac{3,70-3,20}{0,100-0,030}\approx7,1\ \Omega\qquad E'=3,20-7,1\times0,030\approx3,0\ \text{V}$$

5.3 Pour 80 mA, le tableau donne $U=3,56\ \text{V}$. $P_e=3,56\times0,080\approx0,285\ \text{W}$.

$\rho=\frac{E'}U=\frac{3,0}{3,56}\approx0,84$, soit **84 %**.

# 6 | 78 | Bilan d'un électrolyseur
6.1 $P_e=E'I+r'I^2=2,4\times0,75+10\times0,75^2=1,8+5,625\approx7,4\ \text{W}$.

6.2 $\Delta t=3600\ \text{s}$.
- a) $W_e=7,425\times3600=26\,730\ \text{J}$
- b) Énergie des réactions chimiques : $1,8\times3600=6480\ \text{J}$
- c) Énergie perdue par effet Joule : $5,625\times3600=20\,250\ \text{J}$
- d) $\rho=\frac{6480}{26\,730}\approx0,24$, soit **24 %**.

Contrôle : $6480+20\,250=26\,730\ \text{J}$.

# 7 | 78 | Bilan d'un moteur
7.1 $P_e=110\times4,8=528\ \text{W}$.

7.2 $\rho=\frac{490}{528}\approx0,93$, soit 93 %.

7.3 Pertes totales : $528-490=38\ \text{W}$. La moitié est due à l'effet Joule : $P_J=19\ \text{W}$. Donc $r'=\frac{P_J}{I^2}=\frac{19}{4,8^2}\approx0,82\ \Omega$.

7.4 $E'=U-r'I=110-\frac{19}{4,8}\approx106\ \text{V}$.

# 8 | 78 | Électrolyseur pendant 12 minutes
8.1 $\Delta t=720\ \text{s}$. $P_u=\frac{900}{720}=1,25\ \text{W}$. Comme $P_u=E'I$, $I=\frac{1,25}{1,8}\approx0,69\ \text{A}$.

8.2 $r'=\frac{U-E'}I=\frac{6-1,8}{0,694}\approx6\ \Omega$. $\rho=\frac{E'}U=\frac{1,8}6=0,30$, soit 30 %.

# 9 | 78 | Étude d'un moteur sous 12 V
9.1 $U=E'+r'I$ donne $E'=U-r'I$, soit $E'=12-20\,I$. C'est une droite qui descend.

${PH.graphe({x: [0, 0.8, 0.1, "I (A)"], y: [0, 14, 2, "E′ (V)"], f: [[x => 12 - 20 * x, "b", 0, 0.6]], p: [[0, 12, ""], [0.3, 6, "I = 0,3 A", "d"], [0.6, 0, "bloqué", "h"]]})}

$E'=0$ pour $I=\frac{12}{20}=0,6\ \text{A}$ : le moteur est **bloqué**. Il ne donne plus d'énergie mécanique, il chauffe seulement.

9.2 $P_u=E'\times I=12\,I-20\,I^2$.

9.3 Pour $I=0,3\ \text{A}$ : $E'=12-6=6\ \text{V}$ et $\rho=\frac{E'}U=\frac6{12}=0,5$, soit 50 %.
`});
