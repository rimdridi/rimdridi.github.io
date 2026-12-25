(() => {
const flamme = (x, c, t, s) => `<path d="M${x} 20C${x + 38} 62 ${x + 24} 104 ${x} 108C${x - 24} 104 ${x - 38} 62 ${x} 20z" fill="${c}"/><path d="M${x} 62C${x + 16} 82 ${x + 11} 102 ${x} 105C${x - 11} 102 ${x - 16} 82 ${x} 62z" fill="#dff0ff" opacity=".8"/><rect x="${x - 9}" y="108" width="18" height="34" fill="#8b8fa8"/>` + TX(x, 164, t) + TX(x, 183, s, "taille=13");
const f = SVG(340, 192, flamme(90, "#ffc928", "Ion Na⁺", "flamme jaune") + flamme(250, "#45b86b", "Ion Cu²⁺", "flamme verte"), "Le test à la flamme.");
LY.page({id: "c2-03", cours: CH`
# L’essentiel d’abord
Comment savoir quels ions se cachent dans une solution ? On regarde sa **couleur**, on fait le **test à la flamme**, ou on ajoute un réactif qui donne un **précipité** de couleur connue. Chaque ion a sa « signature ».

# Premier indice : la couleur de la solution

| Ion | @Cu^2+@ | @Fe^2+@ | @Fe^3+@ | @Na+@, @Zn^2+@, @Al^3+@, @Cl-@, @SO4^2-@ |
| Couleur | bleu | vert pâle | jaune rouille | incolore |

# Deuxième indice : la flamme

${f}

# Reconnaître les cations : test à la soude

On ajoute quelques gouttes de soude. Les ions @OH-@ forment un précipité avec le cation.

${TUB([{c: "#e4f1fb", p: "#3f8fe0", t: "Cu²⁺", s: "bleu"}, {c: "#eef7ee", p: "#3f8f5f", t: "Fe²⁺", s: "vert"}, {c: "#fbf3e4", p: "#b5561c", t: "Fe³⁺", s: "rouille"}, {c: "#cfe0ee", p: "#ffffff", t: "Zn²⁺", s: "blanc"}, {c: "#cfe0ee", p: "#ffffff", t: "Al³⁺", s: "blanc"}], "Le précipité obtenu avec la soude.")}

- @Cu^2+ + 2OH- -> Cu(OH)2(sd)@
- @Fe^2+ + 2OH- -> Fe(OH)2(sd)@
- @Fe^3+ + 3OH- -> Fe(OH)3(sd)@
- @Zn^2+ + 2OH- -> Zn(OH)2(sd)@
- @Al^3+ + 3OH- -> Al(OH)3(sd)@

? Équilibrer est facile : le nombre de @OH-@ est égal au nombre de charges du cation.

! @Zn^2+@ et @Al^3+@ donnent tous les deux un précipité blanc, et les deux disparaissent dans un excès de soude. Pour les distinguer, on utilise l’**ammoniac** : seul @Zn(OH)2@ s’y dissout.

# Reconnaître les anions

| Anion | Réactif | Précipité | Équation |
| @Cl-@ | nitrate d’argent | blanc, **noircit à la lumière** | @Ag+ + Cl- -> AgCl@ |
| @PO4^3-@ | nitrate d’argent | jaune | @3Ag+ + PO4^3- -> Ag3PO4@ |
| @SO4^2-@ | chlorure de baryum | blanc | @Ba^2+ + SO4^2- -> BaSO4@ |

Le sulfate peut aussi donner un précipité blanc avec @Ag+@ : @2Ag+ + SO4^2- -> Ag2SO4@. Le test au baryum est plus sûr.

# Raisonner comme un détective

? Pour identifier une solution :
- je note la couleur de la solution ;
- je lis le résultat de chaque test et j’écris l’ion trouvé ;
- je réunis le cation et l’anion en équilibrant les charges.

Exemple : la solution donne un précipité rouille avec la soude (@Fe^3+@) et un précipité blanc avec @Ba^2+@ (@SO4^2-@). C’est du sulfate de fer (III), de formule @Fe2(SO4)3@.
`, ex: CH`
# = Vérifier ses acquis

# Questions A | 106 | Questions de cours
**a.** @Fe^3+@ donne un précipité **rouille** de formule @Fe(OH)3@ ; @Fe^2+@ donne un précipité **vert** foncé de formule @Fe(OH)2@ ; @Cu^2+@ donne un précipité **bleu** de formule @Cu(OH)2@ ; @Zn^2+@ donne un précipité **blanc**, soluble dans un excès de **soude**.

**b.** La solution renferme des ions **chlorure** @Cl-@.

# Questions B | 106 | Choix multiples
- **1 : a.** L’ion @Cu^2+@ est bleu.
- **2 : c.** Le nitrate de sodium contient @Na+@ : flamme jaune.
- **3 : a.** L’ion @Cu^2+@ donne une flamme verte.

# = Utiliser ses acquis

# 1 | 106 | Tableau des mélanges
Remarque : la deuxième solution S₂ est imprimée « @Ag+ + Cl-@ » dans le manuel. Ces deux ions précipitent ensemble, cette solution ne peut donc pas exister. Je prends le nitrate d’argent, @Ag+@ avec @NO3-@.

**1.**

| | @Fe^2+@ et @SO4^2-@ | @Cu^2+@ et @SO4^2-@ | @Na+@ et @Cl-@ |
| @Na+@ et @OH-@ | vert | bleu | rien |
| @Ag+@ et @NO3-@ | blanc | blanc | blanc, noircit à la lumière |
| @Ba^2+@ et @2Cl-@ | blanc | blanc | rien |

**2.** Les équations :

- @Fe^2+ + 2OH- -> Fe(OH)2(sd)@
- @Cu^2+ + 2OH- -> Cu(OH)2(sd)@
- @2Ag+ + SO4^2- -> Ag2SO4(sd)@, dans les deux premières colonnes, si les solutions sont assez concentrées
- @Ag+ + Cl- -> AgCl(sd)@
- @Ba^2+ + SO4^2- -> BaSO4(sd)@, dans les deux premières colonnes

# 2 | 107 | Une solution bleuâtre
**1.** Précipité bleu avec la soude : ion **@Cu^2+@**. Précipité blanc avec les ions baryum : ion **@SO4^2-@**.

**2.** @Cu^2+ + 2OH- -> Cu(OH)2(sd)@ et @Ba^2+ + SO4^2- -> BaSO4(sd)@

**3.** Les charges 2+ et 2− se compensent : @CuSO4@, sulfate de cuivre (II).

# 3 | 107 | Solutions A et B
**1. a.** A est bleue, elle contient @Cu^2+@ : @CuCl2@ ou @CuSO4@.

**b.** B est incolore, sans @Cu^2+@ : @ZnCl2@, @ZnSO4@, @NaCl@ ou @Na2SO4@.

**2. a.** Le précipité est @BaSO4@.

**b.** L’ion mis en évidence est le sulfate @SO4^2-@.

**c.** A contient @Cu^2+@ et @SO4^2-@ : c’est le **sulfate de cuivre (II)** @CuSO4@. Pour B, il reste deux possibilités, @ZnSO4@ ou @Na2SO4@.

**3.** B donne un précipité blanc avec la soude, elle contient donc @Zn^2+@. C’est le **sulfate de zinc** @ZnSO4@.

# = Pour une synthèse

# Synthèse 1 | 107 | Doser le sulfate de sodium
**1.** @Na2SO4 -> 2Na+ + SO4^2-@

**2.** (premier numéro 2)

**a.** Précipité **blanc** de sulfate de baryum, @BaSO4@.

**b.** @Ba^2+ + SO4^2- -> BaSO4(sd)@

**c.** $n(@Ba^2+@) = 0,4 \times 0,025 = 0,01\mol$.

**3.** (deuxième numéro 2 dans le manuel)

**a. et b.** $M(@BaSO4@) = 137,4 + 32 + 64 = 233,4\gmol$, donc $n(@BaSO4@) = \dfrac{1,4}{233,4} \approx 0,006\mol$.

Il y avait donc 0,006 mol de @SO4^2-@. Il fallait 0,006 mol de @Ba^2+@, on en a mis 0,01 mol : le baryum est **en excès**.

**c.** $@[SO4^2-]@ = \dfrac{0,006}{0,025} = 0,24\molL$ et $@[Na+]@ = 2 \times 0,24 = 0,48\molL$.

# Synthèse 2 | 108 | Trois flacons sans étiquette
**1.** S₁ : @Na+@ et @SO4^2-@. S₂ : @Zn^2+@ et @SO4^2-@. S₃ : @Na+@ et @Cl-@.

**2. a.** @AgCl@.

**b.** L’ion chlorure @Cl-@.

**c.** **Oui** : une seule solution contient @Cl-@. Le flacon F₁ contient S₃, le chlorure de sodium.

**3. a.** @BaSO4@.

**b.** L’ion sulfate @SO4^2-@.

**c.** **Non** : F₂ et F₃ contiennent tous les deux du sulfate. Je propose un **test à la soude** : le flacon qui donne un précipité blanc contient @ZnSO4@, l’autre contient @Na2SO4@. Le test à la flamme convient aussi : la flamme jaune indique @Na2SO4@.
`});
})();
