(() => {
const n = (x, y, p) => `<circle cx="${x}" cy="${y}" r="15" fill="${p ? "#d64545" : "#8b8fa8"}" stroke="#fff" stroke-width="2"/>${TX(x, y + 5, p ? "p" : "n", 'taille=14')}`;
const iso = SVG(460, 130, `${n(75, 50, 1)}${n(218, 50, 1)}${n(243, 50, 0)}${n(372, 40, 1)}${n(397, 40, 0)}${n(384, 62, 0)}${TX(75, 100, "Hydrogène 1")}${TX(230, 100, "Hydrogène 2")}${TX(384, 100, "Hydrogène 3")}${TX(75, 119, "Z = 1, A = 1", "taille=13")}${TX(230, 119, "deutérium : A = 2", "taille=13")}${TX(384, 119, "tritium : A = 3", "taille=13")}`, "Les noyaux des trois isotopes de l’hydrogène : toujours 1 proton (p), mais 0, 1 ou 2 neutrons (n).");
LY.page({id: "c1-02", cours: CH`
# L’essentiel d’abord
Un **élément chimique**, c’est l’ensemble des atomes et des ions qui ont le **même numéro atomique Z**. C’est Z, et lui seul, qui donne son identité à un élément : tout ce qui a $Z = 29$ est du cuivre.

# Un même élément, plusieurs apparences

Le fil de cuivre est rouge, la solution de sulfate de cuivre est bleue, l’oxyde de cuivre est noir. Pourtant, les trois colorent la flamme en **vert**. Ils contiennent le même élément : le cuivre.

| Substance | Forme de l’élément cuivre |
| Métal cuivre (rouge) | atome @Cu@ |
| Solution de sulfate de cuivre (bleue) | ion @Cu^2+@ |
| Oxyde de cuivre (noir) | ion @Cu^2+@ associé à @O^2-@ |

L’atome @Cu@ et l’ion @Cu^2+@ ont le **même noyau** (29 protons). Seul le nombre d’électrons change : 29 pour l’atome, 27 pour l’ion.

# Le symbole d’un élément

Le symbole commence toujours par une **majuscule**. S’il y a une deuxième lettre, elle est en **minuscule** : C, N, Cl, Na, Fe.

! Co (cobalt) est un élément, mais CO est une molécule (monoxyde de carbone). La majuscule compte !

# Les éléments se conservent

Pendant une réaction chimique, les noyaux ne changent pas. Les éléments présents au début se retrouvent tous à la fin : ils changent seulement de forme.

- Acide chlorhydrique sur le fer : @Fe + 2H+ -> Fe^2+ + H2@. Le fer était un atome, il devient un ion : c’est toujours l’élément fer.
- Soude sur une solution de chlorure de fer (II) : @Fe^2+ + 2OH- -> Fe(OH)2@, précipité vert.
- Zinc dans une solution de chlorure de fer (II) : @Zn + Fe^2+ -> Zn^2+ + Fe@, dépôt gris-noir de fer.

> Les éléments chimiques présents dans les réactifs se retrouvent dans les produits : il y a **conservation des éléments** au cours d’une transformation chimique.

C’est pour cela qu’on équilibre une équation : il faut autant d’atomes de chaque élément à gauche et à droite.

# Les isotopes

> Les **isotopes** d’un élément ont le même Z mais des A différents. Ils ont donc le même nombre de protons et des nombres de **neutrons** différents.

${iso}

Dans l’eau lourde, l’hydrogène ordinaire est remplacé par le deutérium, qui a un neutron de plus. Voilà pourquoi une mole d’eau lourde pèse environ 20 g au lieu de 18 g.

Les isotopes d’un élément ont les **mêmes propriétés chimiques**, car ils ont les mêmes électrons. Leurs propriétés physiques sont un peu différentes, à cause de la masse.

# La masse molaire d’un élément

Dans la nature, un élément est un mélange d’isotopes. Sa masse molaire est la **moyenne pondérée** des masses de ses isotopes.

? Je multiplie la masse de chaque isotope par sa proportion, puis j’additionne. Exemple du cuivre (69,17 % de cuivre 63 et 30,83 % de cuivre 65) :
$$M = \frac{69,17 \times 63 + 30,83 \times 65}{100} \approx 63,6\gmol$$
`, ex: CH`
# = Vérifier ses acquis

# Questions A | 31 | Questions de cours
**1.** Un élément chimique est caractérisé par son **numéro atomique Z**.

**2.** On le représente par un **symbole** : une majuscule, parfois suivie d’une minuscule.

**3.** Les éléments présents dans les réactifs se retrouvent tous dans les produits. Aucun élément n’apparaît et aucun ne disparaît, car les noyaux ne changent pas.

# Questions B | 31 | Choix multiples
- **1 : a, b, c, d.** Les trois atomes ont $Z = 8$ : même élément, même nombre de protons, isotopes. Ils n’ont ni le même nombre de neutrons (8, 9, 10), ni le même nombre de nucléons (16, 17, 18).
- **2 : d.** Les deux ont $A = 23$. Mais Z est différent (11 et 12) : ce sont deux éléments différents, donc pas des isotopes.

# = Utiliser ses acquis

# 1 | 31 | Symboles bien écrits
Les symboles corrects sont **Na, N et Cl**. Corrections des autres : FE devient Fe, mg devient Mg, aU devient Au, c devient C.

# 2 | 31 | Trier une liste d’atomes
**1.** Je compte les valeurs différentes de Z : 15 (P), 17 (Cl), 16 (S), 8 (O), 7 (N), 11 (Na) et 12 (Mg). Il y a **7 éléments chimiques**.

**2.** Les isotopes ont le même Z et des A différents :

- @31/15P@ et @32/15P@ ;
- @35/17Cl@ et @37/17Cl@ ;
- @32/16S@ et @31/16S@ ;
- @16/8O@ et @18/8O@ ;
- @23/11Na@ et @22/11Na@.

# 3 | 31 | Fils, médailles et solutions bleues
Ces échantillons contiennent tous l’**élément cuivre** : sous forme d’atomes @Cu@ dans les fils et le bronze, sous forme d’ions @Cu^2+@ dans la solution.

# = Pour une synthèse

# Synthèse 1 | 32 | L’acide phosphorique
**1.** Trois éléments : l’hydrogène H, le phosphore P et l’oxygène O.

**2.** $A = Z + N$ pour chaque atome :

- phosphore : $15 + 16 = 31$, donc @31/15P@ ;
- oxygène : $8 + 8 = 16$, donc @16/8O@ ;
- hydrogène : $1 + 0 = 1$, donc @1/1H@.

# Synthèse 2 | 32 | Le cuivre et son oxyde
**1.** Le gaz qui trouble l’eau de chaux est le dioxyde de carbone.

$$@2Cu + O2 -> 2CuO@$$

$$@2CuO + C -> 2Cu + CO2@$$

**2. a.** Élément oxygène : @O2@, @CuO@ et @CO2@.

**b.** Élément cuivre : @Cu@ et @CuO@.

**c.** Élément carbone : @C@ et @CO2@.

# Synthèse 3 | 32 | Les isotopes du fer
**1.** $A = 26 + N$, ce qui donne : @54/26Fe@, @56/26Fe@, @57/26Fe@ et @58/26Fe@.

**2.** Pour 1000 atomes, je multiplie chaque proportion par 10 :

| Isotope | @54/26Fe@ | @56/26Fe@ | @57/26Fe@ | @58/26Fe@ |
| Nombre d’atomes | 58 | 918 | 21 | 3 |

Vérification : $58 + 918 + 21 + 3 = 1000$.

**3.** Le plus abondant est le fer 56 : @56/26Fe@.

**4.** Moyenne pondérée :

$$M = \frac{5,8 \times 54 + 91,8 \times 56 + 2,1 \times 57 + 0,3 \times 58}{100} \approx 55,9\gmol$$
`});
})();
