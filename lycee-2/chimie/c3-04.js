(() => {
const ch = (d, pts, br) => pts.map(y => `<path d="M${d} ${y}q12-7 24 0t24 0t24 0t24 0t24 0t24 0t24 0" fill="none" stroke="#7a3ea8" stroke-width="4" stroke-linecap="round"/>`).join("") + br;
const pe = SVG(520, 180, ch(40, [40, 58, 76, 94, 112], "") + ch(310, [36, 74, 112], [[340, 36], [396, 36], [440, 36], [360, 74], [424, 74], [340, 112], [396, 112], [452, 112]].map(([x, y], i) => LI(x, y, x + (i % 2 ? 12 : -10), y + 19, "#d64545", 3.5)).join("")) + TX(124, 150, "PE haute densité", "taille=15") + TX(124, 169, "chaînes serrées : rigide", "taille=13") + TX(394, 150, "PE basse densité", "taille=15") + TX(394, 169, "branches, chaînes écartées : souple", "taille=13"), "Les branches (en rouge) empêchent les chaînes de se serrer.");
LY.page({id: "c3-04", cours: CH`
# L’essentiel d’abord
Les **matières plastiques** sont faites de polymères, auxquels on ajoute d’autres produits pour les rendre plus rigides ou plus souples. Elles sont légères, solides et bon marché. Mais elles ne se dégradent presque pas dans la nature : il faut donc bien gérer leurs déchets.

# Trois sortes de plastiques

| Sorte | Quand on chauffe | Exemples |
| **Thermoplastique** | il **ramollit**, puis durcit en refroidissant. On peut recommencer. | PE, PP, PVC, PS |
| **Thermodurcissable** | il **durcit** pour toujours. On ne peut plus le refondre. | bakélite, résines |
| **Élastomère** | il est surtout **élastique** : il s’étire et reprend sa forme. | caoutchouc des pneus |

Pour retenir : le thermoplastique est comme le chocolat, on peut le refondre. Le thermodurcissable est comme un œuf cuit, on ne revient pas en arrière.

# Les avantages

- Ils ne rouillent pas.
- Ils sont légers : une voiture plus légère consomme moins de carburant.
- Ils résistent aux chocs.
- Ils sont faciles à mouler, à entretenir, et peu chers.
- Ils isolent de la chaleur et du courant électrique.
- Ils durent longtemps.

# Les inconvénients

- Leurs déchets ne se dégradent presque pas et s’accumulent dans la nature.
- Leur combustion produit des gaz polluants. Celle du PVC donne du chlorure d’hydrogène @HCl@, qui forme de l’acide chlorhydrique avec l’humidité de l’air.
- La plupart sont fabriqués à partir du pétrole, qui s’épuise.

! Il ne faut jamais brûler du plastique dans la nature ou à la maison : ses fumées sont toxiques.

# Que faire des déchets ?

**L’incinération** : on brûle les déchets dans une usine. Celle du polyéthène donne du dioxyde de carbone et de l’eau :

$$@C2H4 + 3O2 -> 2CO2 + 2H2O@ \quad \text{(pour un motif)}$$

Pour les autres plastiques, il faut laver les fumées afin de retenir les gaz polluants.

**Le recyclage** : on **trie** d’abord, puis tout dépend de la sorte.

- Thermoplastique : on le fond et on le moule de nouveau.
- Thermodurcissable : on le broie, et on le mélange à des plastiques neufs.
- Élastomère : on l’utilise dans les revêtements de routes.

> Le tri est l’étape la plus importante. Un plastique bien trié garde ses propriétés et peut servir de nouveau au même usage, sauf pour les emballages alimentaires, qui demandent une matière neuve.

Le meilleur déchet reste celui qu’on ne produit pas : un panier ou une gourde remplacent des centaines de sacs et de bouteilles.
`, ex: CH`
# = Exercice d’évaluation

# Exercice documentaire | 215 | Les polymères et les matériaux traditionnels
**1.** Le bois, les métaux (fer, bronze…), le verre, la pierre, le cuir, la laine, le coton, le papier.

**2.**

- **Thermoplastique** : matière qui ramollit quand on la chauffe et durcit en refroidissant. On peut recommencer plusieurs fois, donc la mouler de nouveau.
- **Thermodurcissable** : matière qui durcit de façon définitive quand on la chauffe. On ne peut plus la refondre.

**3.** Le monomère est le même, l’éthène. C’est la forme des chaînes qui change.

${pe}

- **Haute densité** : chaînes presque sans branches, bien serrées. Il est plus dense, plus rigide et plus résistant (bidons, tuyaux).
- **Basse densité** : chaînes ramifiées, moins serrées. Il est plus léger et plus souple (sacs, films).

Le texte du manuel ne donne pas cette réponse : il faut la chercher dans un document ou la connaître.

**4.** Une pollution de l’**air** surtout :

- du dioxyde de carbone @CO2@, qui augmente l’effet de serre ;
- des gaz acides, comme @HCl@ avec le PVC, qui rendent les pluies acides ;
- des fumées et des gaz toxiques.

Les pluies acides polluent ensuite l’eau et le sol. Il reste aussi des cendres à traiter.
`});
})();
