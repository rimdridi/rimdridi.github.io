(() => {
const E = [["H", 1, 0, 0], ["He", 2, 0, 7], ..."Li Be B C N O F Ne".split(" ").map((s, i) => [s, i + 3, 1, i]), ..."Na Mg Al Si P S Cl Ar".split(" ").map((s, i) => [s, i + 11, 2, i])];
const coul = {0: "#fbd9b5", 1: "#fbeeb0", 6: "#cfe8c4", 7: "#cfdcf7"};
const table = SVG(560, 250, E.map(([s, z, l, c]) => { const x = 34 + c * 65, y = 34 + l * 62; return `<rect x="${x}" y="${y}" width="61" height="58" rx="7" fill="${s === "H" ? "#fff" : coul[c] || "#f1eef8"}" stroke="#5d557e"/>` + TX(x + 30, y + 34, s, "taille=20") + TX(x + 12, y + 15, z, "taille=11") + TX(x + 30, y + 51, [[1], [2]][z - 1] || (z < 11 ? `2, ${z - 2}` : `2, 8, ${z - 10}`), "taille=11"); }).join("") + [1, 2, 3].map(i => TX(15, 5 + i * 62, i, "taille=17")).join("") + [1, 2, 3, 4, 5, 6, 7, 8].map(i => TX(i * 65, 24, i, "taille=17")).join("") + TX(64, 238, "alcalins", "taille=11") + TX(129, 238, "alc.-terreux", "taille=11") + TX(454, 238, "halogènes", "taille=11") + TX(519, 238, "gaz rares", "taille=11"), "Les 18 premiers éléments. En haut à gauche de chaque case : Z. En bas : les électrons des couches K, L, M.");
LY.page({id: "c1-05", cours: CH`
# L’essentiel d’abord
Les éléments sont rangés dans un tableau, par **numéro atomique Z croissant**. La **ligne** dit combien de couches sont occupées. La **colonne** dit combien d’électrons il y a sur la couche externe. Les éléments d’une même colonne se ressemblent : c’est une **famille**.

${table}

# Un peu d’histoire

En 1869, le chimiste russe **Mendeleïev** a rangé les éléments par masse molaire croissante, en plaçant ensemble ceux qui se ressemblent. Il a même prévu les propriétés d’éléments encore inconnus. Aujourd’hui, on classe les éléments par Z, en 7 lignes.

# Placer un élément dans le tableau

> - **Numéro de ligne (période)** = nombre de couches occupées.
> - **Numéro de colonne (groupe)** = nombre d’électrons de la couche externe.

? Exemple du chlore, $Z = 17$ :
- j’écris la structure : $(K)^2(L)^8(M)^7$ ;
- 3 couches occupées : **3e ligne** ;
- 7 électrons externes : **7e colonne**.

! L’hélium $(K)^2$ est une exception : il a 2 électrons externes mais on le place dans la **8e colonne**, avec les gaz rares, parce que sa couche est pleine.

# Les familles à connaître

| Colonne | Famille | Électrons externes | Ion formé |
| 1 (sauf H) | métaux alcalins : Li, Na, K | 1 | charge + : @Na+@ |
| 2 | métaux alcalino-terreux : Be, Mg, Ca | 2 | charge 2+ : @Mg^2+@ |
| 7 | halogènes : F, Cl, Br, I | 7 | charge − : @Cl-@ |
| 8 | gaz rares : He, Ne, Ar | couche complète | aucun, ils sont stables |

# Prévoir les ions et les liaisons

La colonne permet de tout prévoir.

- Colonnes 1, 2, 3 : l’atome **perd** 1, 2 ou 3 électrons et donne un ion positif. Le bore, en haut de la colonne 3, préfère former des liaisons.
- Colonnes 6 et 7 : l’atome peut **gagner** 2 ou 1 électrons et donner un ion négatif.
- Colonnes 4, 5, 6, 7 : dans une molécule, il fait 4, 3, 2 ou 1 **liaisons covalentes**.

| Colonne | 4 (C, Si) | 5 (N, P) | 6 (O, S) | 7 (F, Cl) |
| Nombre de liaisons | 4 | 3 | 2 | 1 |
| Exemple | @CH4@ | @NH3@ | @H2O@ | @HCl@ |

# L’électronégativité dans le tableau

L’électronégativité augmente de la **gauche vers la droite** sur une ligne, et du **bas vers le haut** dans une colonne (sans compter les gaz rares). L’élément le plus électronégatif est le **fluor**.
`, ex: CH`
# = Vérifier ses acquis

# Questions A | 68 | Questions de cours
**1. a.** … l’ordre croissant de leur **numéro atomique Z**.

**b.** … constituent **une famille** ; ils possèdent le **même** nombre **d’électrons** sur leurs couches **externes**.

**c.** … des propriétés **chimiques** assez voisines.

**d.** … s’appellent **métaux alcalins**, à l’exception de **l’hydrogène**.

**2.**

- **a. Faux.** 3 couches et 2 électrons externes : 3e ligne et 2e colonne.
- **b. Vrai.** Les isotopes ont le même Z, donc la même case.
- **c. Vrai.**
- **d. Faux.** Ils sont dans une même **colonne**.

# Questions B | 68 | Choix multiples
- **1 : c et d.** Le sodium est un métal alcalin ; il donne le cation @Na+@.
- **2 : a.** L’argon est un gaz rare ; il ne gagne et ne perd pas d’électrons.
- **3 : b et e.** Les halogènes forment la 7e colonne et peuvent gagner un électron.
- **4 : b et d.** Trois électrons externes ; il peut donner un cation 3+, comme @Al^3+@.

# = Utiliser ses acquis

# 1 | 69 | Identifier X et Y
**1.** X : $(K)^2(L)^8(M)^5$. Y : $(K)^2(L)^8(M)^8$.

**2.** X : 3e ligne, 5e colonne. Y : 3e ligne, 8e colonne.

**3.** X est le **phosphore P**. Y est l’**argon Ar**.

# 2 | 69 | Six atomes à placer
**1.**

| Atome | Structure | Ligne | Colonne | Élément |
| (a) | $(K)^2$ | 1 | 8 | hélium |
| (b) | $(K)^2(L)^3$ | 2 | 3 | bore |
| (c) | $(K)^2(L)^2$ | 2 | 2 | béryllium |
| (d) | $(K)^2(L)^8(M)^1$ | 3 | 1 | sodium |
| (e) | $(K)^2(L)^8(M)^8$ | 3 | 8 | argon |
| (f) | $(K)^2(L)^7$ | 2 | 7 | fluor |

**2.** Familles :

- gaz rares : **(a) et (e)** ;
- métaux alcalins : (d) ;
- métaux alcalino-terreux : (c) ;
- halogènes : (f) ;
- colonne du bore : (b).

# 3 | 69 | Les isotopes du carbone
**1.** Les trois isotopes ont $Z = 6$, donc la même structure : $(K)^2(L)^4$.

**2.** 2 couches occupées et 4 électrons de valence.

**3.** Le carbone est à la **2e ligne** et à la **4e colonne**.

**4.** Il lui manque 4 électrons : il forme **4 liaisons covalentes**.

# 4 | 69 | Qui suis-je ?
**1.** 7 électrons externes : la famille des **halogènes**.

**2.** $(K)^2(L)^7$ donne $Z = 9$. $(K)^2(L)^8(M)^7$ donne $Z = 17$.

**3.** Certains dentifrices contiennent des ions fluorure : je suis le **fluor**. Atome @F@ : $(K)^2(L)^7$. Ion @F-@ : $(K)^2(L)^8$.

# = Pour une synthèse

# Synthèse 1 | 69 | Chlore et sodium
**1. a.** $(K)^2(L)^8(M)^7$ : 3e ligne, 7e colonne.

**b.** Il lui manque 1 électron. Il peut le gagner et devenir @Cl-@, ou former une liaison covalente.

**2. a.** 3e ligne : 3 couches. 1re colonne : 1 électron externe. Structure $(K)^2(L)^8(M)^1$, donc $Z = 2 + 8 + 1 = 11$.

**b.** Il perd son électron externe et devient @Na+@, de structure $(K)^2(L)^8$.

**3.** Le chlorure de sodium est formé d’ions @Na+@ et @Cl-@ qui s’attirent : c’est une **liaison ionique**.

# Synthèse 2 | 69 | Magnésium et oxygène
**1. a.** Mg (3 couches, 2 électrons externes) : $(K)^2(L)^8(M)^2$. O, $Z = 8$ : $(K)^2(L)^6$.

**b.** Non : leur couche externe n’a pas 8 électrons.

**c.** Le magnésium **perd 2 électrons** et devient @Mg^2+@. L’oxygène **gagne 2 électrons** et devient @O^2-@.

**2.** Les charges 2+ et 2− se compensent : la formule la plus simple est **@MgO@**, l’oxyde de magnésium.
`});
})();
