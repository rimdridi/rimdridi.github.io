(() => {
const mains = SVG(560, 200, TX(280, 22, "Les molécules d’éthène sont séparées", "taille=15")
  + [0, 1, 2, 3].map(i => `<g transform="translate(${30 + i * 132} 36)"><rect width="104" height="38" rx="10" fill="#ece3f3"/>${LI(44, 15, 60, 15)}${LI(44, 22, 60, 22, "#d64545", 3)}${TX(23, 25, "CH₂", "taille=15")}${TX(80, 25, "CH₂", "taille=15")}</g>`).join("")
  + TX(280, 104, "↓ les doubles liaisons s’ouvrent", 'taille=15 style="fill:#d64545"')
  + LI(8, 141, 552, 141, "#d64545", 3) + [0, 1, 2, 3].map(i => `<g transform="translate(${30 + i * 132} 122)"><rect width="104" height="38" rx="10" fill="#cdeccf"/>${LI(44, 19, 60, 19)}${TX(23, 25, "CH₂", "taille=15")}${TX(80, 25, "CH₂", "taille=15")}</g>`).join("")
  + TX(280, 188, "Une seule longue chaîne : le polyéthène", "taille=15"), "La polyaddition ressemble à des enfants qui se donnent la main. Ici on voit 4 motifs, en réalité il y en a des milliers.");
LY.page({id: "c3-03", cours: CH`
# L’essentiel d’abord
Un sac, un tuyau, un pot de yaourt : ces plastiques sont faits de molécules géantes. On les fabrique en accrochant des milliers de petites molécules **identiques**, bout à bout. La petite molécule est le **monomère**, la molécule géante est le **polymère**.

# La polyaddition

${mains}

L’équation est :

$$@nCH2=CH2 -> (CH2-CH2)n@$$

> - **Monomère** : la petite molécule de départ, ici l’éthène @CH2=CH2@.
> - **Motif** : la partie qui se répète, ici @CH2-CH2@.
> - **Polymère** : la grande molécule obtenue, ici le polyéthène.
> - **n** : le nombre moyen de motifs. C’est le **degré** (ou indice) **de polymérisation**.

! Dans le motif, la double liaison a **disparu**. Seules les molécules insaturées peuvent faire une polyaddition. La réaction a souvent besoin d’un catalyseur.

# Trouver le degré de polymérisation

Le polymère contient $n$ fois le monomère, et aucun atome n’est perdu. Donc :

> $$M = n \times M_1 \qquad n = \dfrac{M}{M_1}$$
> $M$ : masse molaire du polymère. $M_1$ : masse molaire du monomère.

Exemple : un polyéthène a une masse molaire de $42\,000\gmol$. Pour @C2H4@, $M_1 = 28\gmol$. Alors $n = \dfrac{42\,000}{28} = 1500$.

# Les polymères de tous les jours

Le nom est facile : **poly** suivi du nom du monomère.

| Monomère | Polymère | On le trouve dans |
| éthène @CH2=CH2@ | polyéthène (PE) | sacs, bouteilles, tuyaux |
| propène @CH2=CH-CH3@ | polypropène (PP) | boîtes alimentaires |
| styrène @CH2=CH-C6H5@ | polystyrène (PS) | pots de yaourt, boîtiers |
| chlorure de vinyle @CH2=CHCl@ | polychlorure de vinyle (PVC) | tuyaux, imperméables |
| tétrafluoroéthène @CF2=CF2@ | PTFE (téflon) | poêles qui n’attachent pas |
| acétate de vinyle @CH2=CH-OCOCH3@ | polyacétate de vinyle (PVA) | colles, peintures |

? Pour écrire le polymère d’un éthène, je dessine seulement les deux carbones de la double liaison en ligne, et je laisse le reste accroché dessus. Je remplace la double liaison par une simple, je mets des parenthèses et j’écris n.

Exemple avec le propène : @nCH2=CH(CH3) -> (CH2-CH(CH3))n@.

# Les polymères naturels

La nature fabrique aussi des polymères. Leur petite molécule est le **glucose**.

- L’**amidon** est la réserve d’énergie des **plantes** : blé, maïs, riz, pomme de terre.
- Le **glycogène** est la réserve d’énergie des **animaux** : foie et muscles.

Quand on mange du pain, une enzyme de la salive, l’amylase, commence à couper l’amidon en petits sucres. À la fin de la digestion, le corps récupère du glucose. Comme cela prend du temps, on parle de sucres lents.
`, ex: CH`
# = Vérifier ses acquis

# Questions A | 210 | Phrases à compléter
**a.** … réaction de **polymérisation** (polyaddition). Le produit obtenu est le **polyéthène**. Le nombre $n$ est le **degré de polymérisation**.

**b.** Le monomère est le **styrène**. Le polymère est le **polychlorure de vinyle** (PVC).

# Questions B | 210 | Vrai ou faux
- **1. a. Vrai.**
- **1. b. Vrai.**
- **1. c. Vrai.**
- **2. a. Vrai.** C’est le polystyrène.
- **2. b. Faux.** Le PVC vient du chlorure de vinyle.
- **2. c. Faux.** Le produit est un polymère, le styrène est le monomère.
- **3. a. Faux.** On additionne un très grand nombre de molécules insaturées, pas deux.
- **3. b. Faux.** C’est un polymère.
- **3. c. Faux.** Il change d’un polymère à l’autre, et selon la fabrication.

# = Utiliser ses acquis

# 1 | 210 | 1200 molécules d’éthène
**1.** Une **polymérisation**, par polyaddition.

**2.** $1200\ @CH2=CH2@ \longrightarrow (@CH2-CH2@)_{1200}$

**3.** $M_1 = 2 \times 12 + 4 = 28\gmol$

$$M = 1200 \times 28 = 33\,600\gmol$$

# 2 | 210 | Trois polymères
| | Monomère | Polymère | Nom |
| **a** | @CH3-CH=CH2@ | @(CH(CH3)-CH2)n@ | polypropène |
| **b** | @CF2=CF2@ | @(CF2-CF2)n@ | polytétrafluoroéthène (téflon) |
| **c** | @CH3CO2-CH=CH2@ | @(CH(OCOCH3)-CH2)n@ | polyacétate de vinyle |

# = Pour une synthèse

# Synthèse | 210 | Retrouver le monomère
**1.** $M_1 = \dfrac{M}{n} = \dfrac{105\,000}{2500} = 42\gmol$

**2. a.** B est un éthène $\mathrm{C}_n\mathrm{H}_{2n}$. On note ici $x$ le nombre de carbones, pour ne pas le confondre avec le degré de polymérisation : $14x = 42$, donc $x = 3$. La formule brute est @C3H6@, et la formule semi-développée @CH2=CH-CH3@.

**b.** A : @(CH2-CH(CH3))n@, avec $n = 2500$.

**3. a.** $2500\ @CH2=CH(CH3)@ \longrightarrow (@CH2-CH(CH3)@)_{2500}$

**b.** A est le **polypropène**, B est le **propène**.
`});
})();
