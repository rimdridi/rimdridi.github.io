(() => {
const H = (x, y) => ["H", x, y];
const M = {
  H2: {a: [H(0, 0), H(1, 0)], b: [[0, 1]], t: "Dihydrogène"},
  Cl2: {a: [["Cl", 0, 0, [90, 180, 270]], ["Cl", 1.1, 0, [90, 0, 270]]], b: [[0, 1]], t: "Dichlore"},
  H2O: {a: [H(-1, 0), ["O", 0, 0, [90, 270]], H(1, 0)], b: [[0, 1], [1, 2]], t: "Eau"},
  NH3: {a: [["N", 0, 0, [90]], H(-1, 0), H(1, 0), H(0, -1)], b: [[0, 1], [0, 2], [0, 3]], t: "Ammoniac"},
  O2: {a: [["O", 0, 0, [135, 225]], ["O", 1.1, 0, [45, 315]]], b: [[0, 1, 2]], t: "Dioxygène"},
  C2H4: {a: [["C", 0, 0], ["C", 1.1, 0], H(-.75, .75), H(-.75, -.75), H(1.85, .75), H(1.85, -.75)], b: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], t: "Éthène"},
  C2H2: {a: [H(-1, 0), ["C", 0, 0], ["C", 1.1, 0], H(2.1, 0)], b: [[0, 1], [1, 2, 3], [2, 3]], t: "Éthyne"},
  HF: {a: [H(0, 0), ["F", 1, 0, [90, 0, 270]]], b: [[0, 1]], t: "HF"},
  CH4: {a: [["C", 0, 0], H(-1, 0), H(1, 0), H(0, 1), H(0, -1)], b: [[0, 1], [0, 2], [0, 3], [0, 4]], t: "Méthane"},
  PCl3: {a: [["P", 0, 0, [90]], ["Cl", -1.1, 0, [90, 180, 270]], ["Cl", 1.1, 0, [90, 0, 270]], ["Cl", 0, -1.1, [180, 0, 270]]], b: [[0, 1], [0, 2], [0, 3]], t: "Trichlorure de phosphore"},
  C3H6: {a: [["C", 0, 0], ["C", 1.1, 0], ["C", 2.2, 0], H(-.75, .75), H(-.75, -.75), H(1.1, 1), H(2.2, 1), H(2.2, -1), H(3.2, 0)], b: [[0, 1, 2], [1, 2], [0, 3], [0, 4], [1, 5], [2, 6], [2, 7], [2, 8]], t: "Propène"},
  H2O2: {a: [H(-1, 0), ["O", 0, 0, [90, 270]], ["O", 1.1, 0, [90, 270]], H(2.1, 0)], b: [[0, 1], [1, 2], [2, 3]], t: "Eau oxygénée"},
  CH5N: {a: [["C", 0, 0], ["N", 1.1, 0, [270]], H(-1, 0), H(0, 1), H(0, -1), H(1.1, 1), H(2.1, 0)], b: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 6]], t: "CH₅N"},
  NH4: {a: [["N", 0, 0, [], "+"], H(-1, 0), H(1, 0), H(0, 1), H(0, -1)], b: [[0, 1], [0, 2], [0, 3], [0, 4]], t: "Ion ammonium NH₄⁺"},
  H3O: {a: [["O", 0, 0, [90], "+"], H(-1, 0), H(1, 0), H(0, -1)], b: [[0, 1], [0, 2], [0, 3]], t: "Ion hydronium H₃O⁺"}};
const cristal = SVG(300, 215, [0, 1, 2, 3].flatMap(i => [0, 1, 2, 3, 4].map(j => { const x = 38 + j * 54, y = 32 + i * 48, na = (i + j) % 2; return `<circle cx="${x}" cy="${y}" r="${na ? 17 : 26}" fill="${na ? "#c9b6ea" : "#bfe6cf"}" stroke="#2b2350"/>` + TX(x, y + 5, na ? "Na⁺" : "Cl⁻", "taille=13"); })).join(""), "Une tranche du cristal de sel : chaque ion est entouré d’ions de signe opposé.");
LY.page({id: "c1-04", cours: CH`
# L’essentiel d’abord
Un atome seul est rarement stable. Pour devenir stable, il cherche à avoir **8 électrons** sur sa couche externe (**2** pour l’hydrogène). Il a deux moyens : **partager** des électrons avec un voisin (liaison covalente) ou en **donner et en gagner** (ions, liaison ionique).

# Les règles du duet et de l’octet

Les gaz rares (hélium, néon, argon) ne réagissent presque jamais. Leur couche externe est complète : 2 électrons pour l’hélium, 8 pour le néon et l’argon. Les autres atomes cherchent à leur ressembler.

> Pour être stables, les atomes tendent à avoir **2 électrons** externes (règle du **duet**) ou **8 électrons** externes (règle de l’**octet**).

Application aux ions simples :

- le lithium $(K)^2(L)^1$ perd 1 électron et devient @Li+@ $(K)^2$ : un duet ;
- le chlore $(K)^2(L)^8(M)^7$ gagne 1 électron et devient @Cl-@ $(K)^2(L)^8(M)^8$ : un octet.

# La liaison covalente

> Une **liaison covalente** simple est la mise en commun de **deux électrons** entre deux atomes. Chaque atome en apporte un. Ces deux électrons forment un **doublet liant**, dessiné par un tiret.

Un atome fait autant de liaisons qu’il lui manque d’électrons :

| Atome | H | Cl | O | N | C |
| Électrons de valence | 1 | 7 | 6 | 5 | 4 |
| Nombre de liaisons | 1 | 1 | 2 | 3 | 4 |

Calcul : $8 - \text{électrons de valence}$, et $2 - 1 = 1$ pour l’hydrogène.

Les paires d’électrons externes qui ne servent pas à une liaison sont les **doublets non liants**. On les dessine aussi par des tirets, autour de l’atome.

# Dessiner un schéma de Lewis

? Exemple de l’ammoniac @NH3@ :
- je compte les électrons externes : $5 + 3 \times 1 = 8$ ;
- je divise par 2 : $8 \div 2 = 4$ doublets à placer ;
- je relie les atomes : 3 liaisons N–H, donc 3 doublets liants ;
- je place le doublet qui reste sur l’azote ;
- je vérifie : 8 électrons autour de N, 2 autour de chaque H.

${LEW([M.H2, M.Cl2, M.H2O, M.NH3], "En noir : les doublets liants. En rouge : les doublets non liants.")}

Deux atomes peuvent partager deux ou trois paires d’électrons. On obtient une **double** ou une **triple liaison**.

${LEW([M.O2, M.C2H4, M.C2H2])}

! Dans un schéma de Lewis, on dessine **tous** les doublets externes, pas seulement les liaisons.

Le modèle a des limites. Dans @BF3@, le bore n’a que 6 électrons externes. Dans @NO@, le nombre d’électrons est impair : il reste un électron célibataire.

# Liaison symétrique, liaison polarisée

- Entre deux atomes **identiques** (H–H, Cl–Cl), le doublet est partagé également : la liaison est **symétrique**.
- Entre deux atomes **différents** (H–Cl), l’un attire plus fort le doublet : la liaison est **dissymétrique**, ou polarisée.

L’**électronégativité** mesure cette force d’attraction. L’atome le plus électronégatif porte une petite charge négative, notée $\delta^-$, l’autre une petite charge positive $\delta^+$. Dans HCl, le chlore porte $\delta^-$ et l’hydrogène $\delta^+$.

# Les ions ammonium et hydronium

Une molécule qui a un doublet non liant peut fixer un ion @H+@. L’azote ou l’oxygène fournit alors les **deux** électrons de la nouvelle liaison.

$$@NH3 + H+ -> NH4+@ \qquad @H2O + H+ -> H3O+@$$

${LEW([M.NH4, M.H3O])}

# Les composés ioniques

Un solide ionique est un empilement régulier d’ions positifs et d’ions négatifs. Ils s’attirent parce qu’ils sont de signes opposés : c’est la **liaison ionique**.

${cristal}

Le solide est neutre. Pour écrire sa formule, il faut **autant de charges + que de charges −**.

? Chlorure de calcium, avec @Ca^2+@ et @Cl-@ : il faut 2 ions @Cl-@ pour compenser les 2 charges de @Ca^2+@. La formule est @CaCl2@.
`, ex: CH`
# = Activité du cours

# Application | 55 | Formules de composés ioniques
Je cherche les charges qui se compensent. Les ions manquants sont @Mg^2+@ (à cause de @MgCl2@) et @NO3-@ (à cause de @Zn(NO3)2@).

| | @K+@ | @Zn^2+@ | @Mg^2+@ |
| @Cl-@ | @KCl@ | @ZnCl2@ | @MgCl2@ |
| @SO4^2-@ | @K2SO4@ | @ZnSO4@ | @MgSO4@ |
| @NO3-@ | @KNO3@ | @Zn(NO3)2@ | @Mg(NO3)2@ |
| @O^2-@ | @K2O@ | @ZnO@ | @MgO@ |

# = Vérifier ses acquis

# Questions A | 59 | Questions de cours
**1. a.** Une liaison covalente est la mise en commun d’électrons entre deux atomes : deux électrons pour une liaison simple.

**b.** Un doublet liant est une paire d’électrons partagée par deux atomes.

**c.** Un doublet non liant est une paire d’électrons externes qui appartient à un seul atome.

**2.**

- **a. Vrai.**
- **b. Vrai.** Chaque atome apporte un électron.
- **c. Faux.** C’est le nombre d’électrons qui lui **manquent** pour avoir un duet ou un octet.
- **d. Faux.** Certains forment des doublets non liants.
- **e. Faux.** On représente aussi les paires non liantes.

# Questions B | 59 | Choix multiples
- **1 : a.** Une liaison covalente lie deux atomes. Entre deux ions, la liaison est ionique.
- **2 : c.** On représente les doublets liants et non liants.

# = Utiliser ses acquis

# 1 | 59 | Le fluorure d’hydrogène
**1.** H a 1 électron externe, il lui en manque 1 : **1 liaison**. F, $(K)^2(L)^7$, a 7 électrons externes, il lui en manque 1 : **1 liaison**.

**2.** Électrons externes : $1 + 7 = 8$, soit 4 doublets : 1 paire liante et 3 paires non liantes sur le fluor.

${LEW([M.HF])}

**3.** Les deux atomes sont différents : la liaison est **dissymétrique**. Le fluor attire plus le doublet.

# 2 | 59 | Le méthane
**1.** Carbone : 4 électrons externes, donc $8 - 4 = 4$ liaisons. Hydrogène : 1 liaison.

**2.** Électrons externes : $4 + 4 \times 1 = 8$, soit 4 doublets. Les 4 sont **liants**, il n’y a **aucun** doublet non liant.

**3.**

${LEW([M.CH4])}

# 3 | 60 | Le trichlorure de phosphore
**1.** P : $(K)^2(L)^8(M)^5$. Cl : $(K)^2(L)^8(M)^7$.

**2.** Électrons externes : $5 + 3 \times 7 = 26$, soit **13 doublets**.

**3.** Le phosphore fait $8 - 5 = 3$ liaisons, une avec chaque chlore : **3 liaisons**.

**4.** Doublets non liants : $13 - 3 = 10$ (3 sur chaque chlore et 1 sur le phosphore).

**5.**

${LEW([M.PCl3])}

# = Pour une synthèse

# Synthèse 1 | 60 | Le propène
**1.**

| | C | H |
| Structure électronique | $(K)^2(L)^4$ | $(K)^1$ |
| Électrons de valence | 4 | 1 |
| Nombre de liaisons | 4 | 1 |
| Doublets non liants | 0 | 0 |

**2.** Électrons externes : $3 \times 4 + 6 \times 1 = 18$, soit 9 doublets, tous liants. Pour que chaque carbone ait 4 liaisons, il faut une **double liaison** entre deux carbones.

${LEW([M.C3H6])}

# Synthèse 2 | 60 | L’eau oxygénée
**1.** L’hydrogène H et l’oxygène O.

**2.** H : $(K)^1$, 1 électron de valence. O : $(K)^2(L)^6$, 6 électrons de valence.

**3.** $2 \times 1 + 2 \times 6 = 14$ électrons, soit **7 doublets**.

**4.** H : 1 liaison. O : 2 liaisons.

**5.** Il y a 3 doublets liants (H–O, O–O, O–H) et $7 - 3 = 4$ **paires non liantes**, 2 sur chaque oxygène.

${LEW([M.H2O2])}

# Synthèse 3 | 60 | La molécule CH₅N
**1.** C : $(K)^2(L)^4$, 4 électrons de valence. H : $(K)^1$, 1 électron. N : $(K)^2(L)^5$, 5 électrons.

**2.** (numéroté 3 dans le manuel) C : 4 liaisons. H : 1 liaison. N : 3 liaisons.

**3.** (numéroté 4) $4 + 5 \times 1 + 5 = 14$ électrons, soit **7 doublets**.

**4.** (numéroté 5) 6 doublets liants (3 C–H, 1 C–N, 2 N–H) et 1 doublet non liant sur l’azote.

${LEW([M.CH5N])}
`});
})();
