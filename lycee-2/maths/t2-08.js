LY.page({id: "t2-08", cours: LY.R`
# Droites parallèles
> Deux droites de l'espace sont parallèles si elles sont dans un même plan et parallèles dans ce plan.

- Par un point donné passe **une seule** droite parallèle à une droite donnée.
- Deux droites parallèles à une même troisième sont parallèles entre elles.
- Si deux droites sont parallèles, tout plan qui coupe l'une coupe l'autre.

! « Pas de point commun » ne suffit pas : il faut aussi que les droites soient dans un même plan.

# Droite parallèle à un plan
> Une droite est parallèle à un plan dès qu'elle est parallèle à **une** droite de ce plan.

C'est la méthode à utiliser presque toujours. Autres propriétés utiles :
- Si une droite est parallèle à deux plans sécants, elle est parallèle à leur intersection.
- Si deux droites sont parallèles, tout plan parallèle à l'une est parallèle à l'autre.

! Deux droites parallèles à un même plan ne sont **pas** forcément parallèles entre elles.

# Plans parallèles
> Deux plans sont parallèles dès que **deux droites sécantes** de l'un sont parallèles à deux droites sécantes de l'autre.

- Par un point passe un seul plan parallèle à un plan donné.
- Deux plans parallèles à un même troisième sont parallèles entre eux.
- Si deux plans sont parallèles, toute droite de l'un est parallèle à l'autre.

# Couper deux plans parallèles
> Si deux plans sont parallèles, tout plan qui coupe l'un coupe l'autre, et les deux droites d'intersection sont **parallèles**.

${LY.F({x: [-0.4, 6.6], y: [-0.4, 4.2], u: 50, poly: [[[[0, 0], [4.4, 0], [6, 1.1], [1.6, 1.1]], "b"], [[[0, 2.4], [4.4, 2.4], [6, 3.5], [1.6, 3.5]], "b"], [[[1.8, 0], [3.4, 1.1], [3.8, 3.5], [2.2, 2.4]], "v"]], s: [[[1.8, 0], [3.4, 1.1], "r"], [[2.2, 2.4], [3.8, 3.5], "r"]], t: [[5.9, 0.6, "Q", "b"], [5.9, 3, "P", "b"]], l: "Le plan vert coupe les plans parallèles P et Q suivant deux droites parallèles (en rouge)."})}

# Le théorème du toit
> Si deux droites parallèles sont contenues chacune dans un plan, et si ces deux plans sont sécants, alors leur intersection est **parallèle aux deux droites**.

Il porte ce nom à cause d'un toit : les deux bords du bas sont parallèles au faîte.

? **Construire l'intersection de deux plans.**
- Deux points communs connus : tracer la droite qui les joint.
- Un seul point commun connu, mais deux droites parallèles, une dans chaque plan : tracer par ce point la parallèle à ces droites (théorème du toit).
`, ex: LY.R`
# = Exercices et problèmes : appliquer

# 1 | 141 | Trois points alignés
**1)** $I\in(BC)$ et $J\in(CD)$, donc $I$ et $J$ sont dans $(BCD)$. Ils sont aussi dans $(AIJ)$. L'intersection est $(IJ)$.

**2) a)** $M\in(AI)$ et $N\in(AJ)$ : $M$ et $N$ sont dans le plan $(AIJ)$, avec $I$ et $J$.

**b)** $P\in(MN)$, donc $P\in(AIJ)$. De plus $P\in(BCD)$. Donc $P$ est sur l'intersection de ces plans, c'est-à-dire $(IJ)$.

${LY.F({x: [-0.6, 5.6], y: [-1, 5.2], ...LY.tetra("ABCD", {I: [0.9, 0.65, "g"], J: [3.72, 0.6, "b"], M: [0.51, -0.535, "g"], N: [3.112, 2.2, "d"], P: [1.625, 0.637, "h"]}, [["A", "M", "v"], ["A", "J", "v"], ["I", "J", "o"], ["M", "N", "r"]])})}

# 2 | 141 | Sécantes ou coplanaires ?
a) Non. Si elles étaient sécantes, $A,B,C,D$ seraient dans un même plan, ce qui est faux pour un tétraèdre.

b) Non. Un plan contenant $(AB)$ et $J$ contient $(BJ)$, donc $D$ : c'est $(ABD)$. Or $I$, point de $[AC]$ distinct de $A$, n'est pas dans $(ABD)$. Donc $(IJ)$ et $(AB)$ ne sont pas coplanaires.

# 3 | 141 | Où la droite (IJ) perce-t-elle P ?
$I\in(AB)$ et $J\in(AC)$, donc $(IJ)$ est dans le plan $(ABC)$. Ce plan coupe $P$ suivant $(BC)$. Le point $K$ est donc l'intersection de $(IJ)$ et $(BC)$.

${LY.F({x: [-0.3, 5.6], y: [-0.6, 4], u: 52, p: {A: [2.6, 3.6, "d"], B: [3.2, 1.2, "d"], C: [1.4, 1.1, "g"], I: [3.47, 0.12, "d"], J: [2.06, 2.475, "g"], K: [2.835, 1.18, "b"]}, poly: [[[[0, 0.5], [4.4, 0.5], [5.4, 1.7], [1, 1.7]], "b"]], s: [["A", "I", "v"], ["A", "C", "v"], ["B", "C", "o"], ["I", "J", "r"]]})}

# 4 | 141 | Un point puis une droite
a) $(IJ)$ et $(BC)$ sont dans le plan $(ABC)$ et ne sont pas parallèles sur la figure. Leur intersection $K$ est le point où $(IJ)$ perce $(BCD)$.

b) $D$ et $K$ sont communs aux deux plans : l'intersection est $(DK)$.

${LY.F({x: [-0.6, 5.6], y: [-0.8, 5.2], ...LY.tetra("ABCD", {I: [1.43, 3.445, "g"], J: [1.88, 0.92, "d"], K: [2.08, -0.202, "d"]}, [["I", "K", "v"], ["C", "K", "b-"], ["D", "K", "r"]])})}

# 5 | 141 | Deux points dans deux faces
Dans la face $(ABC)$, $(AI)$ coupe $(BC)$ en $M$. Dans la face $(ACD)$, $(AJ)$ coupe $(CD)$ en $N$. $M$ et $N$ sont communs aux plans $(AIJ)$ et $(BCD)$ : l'intersection est $(MN)$.

${LY.F({x: [-0.6, 5.6], y: [-0.7, 5.2], ...LY.tetra("ABCD", {I: [1.33, 2.295, "g"], J: [3.06, 1.96, "d"], M: [0.75, 0.758, "g"], N: [3.523, 0.538, "b"]}, [["A", "M", "v"], ["A", "N", "v"], ["M", "N", "r"]])})}

# 6 | 142 | Trois plans avec une droite commune
Dans le triangle $BCD$, $(BI)$, $(CJ)$ et $(DK)$ sont les trois médianes. Elles se coupent au centre de gravité $G$.

$G\in(BI)$, donc $G\in(ABI)$. De même $G\in(ACJ)$ et $G\in(ADK)$. Le point $A$ est aussi dans les trois plans. Ils ont donc en commun la droite $(AG)$.

# = Exercices et problèmes : maîtriser

# 7 | 142 | Droites dans un cube
a) Oui. Elles sont toutes deux dans la face $(ABFE)$. $(BF)$ est parallèle à $(AE)$, et $(EL)$ coupe $(AE)$ : $(EL)$ n'est pas parallèle à $(BF)$. Elles sont sécantes.

b) Oui. Dans le triangle $AEB$, $K$ et $L$ sont les milieux de $[AE]$ et $[AB]$ : $(KL)\parallel(EB)$.

c) Non. $(HK)$ est dans le plan $(ADHE)$. $(IA)$ coupe ce plan seulement en $A$, car $I$ n'y est pas. Or $A\notin(HK)$. Les deux droites n'ont donc aucun point commun.

d) Non. $(HK)$ est dans $(ADHE)$. Si $(FL)$ lui était parallèle, $(FL)$ serait parallèle au plan $(ADHE)$. Mais $(FL)$ et $(AE)$ sont dans la face $(ABFE)$ et ne sont pas parallèles : $(FL)$ coupe ce plan. C'est contradictoire.

# 8 | 142 | Construire deux points de percée
**1)** $I$, $E$, $O$, $C$ sont dans le plan $(OAC)$. $M$ est l'intersection de $(IE)$ et $(OC)$.

**2)** $M\in(IJE)$, et $M,J,B,C$ sont dans le plan $(OBC)$. $F$ est l'intersection de $(MJ)$ et $(BC)$.

${LY.F({x: [-1.3, 7], y: [-0.7, 5.2], ...LY.tetra("OACB", {I: [1.1, 2.95, "h"], J: [3.6, 2.8, "h"], E: [-0.81, 1.885, "g"], M: [2.105, 3.511, "d"], F: [6.44, 1.45, "d"]}, [["E", "M", "v"], ["A", "E", "b-"], ["M", "F", "o"], ["B", "F", "b-"], ["E", "F", "r"], ["I", "J", "r-"]], "(EF), (IJ) et (AB) sont parallèles.")})}

**3)** Dans $OAB$, $(IJ)$ joint deux milieux : $(IJ)\parallel(AB)$, donc $(IJ)$ est parallèle au plan $(ABC)$. Les plans $(IJE)$ et $(ABC)$ ont en commun $E$ et $F$ : ils se coupent suivant $(EF)$.

$(IJ)$ est dans $(IJE)$, $(AB)$ est dans $(ABC)$, et ces droites sont parallèles : d'après le théorème du toit, $(EF)\parallel(AB)$.

# 9 | 142 | Avec le théorème de Thalès
**1)** $\frac{CI}{CA}=\frac34$ et $\frac{CJ}{CB}=\frac34$, donc $(IJ)\parallel(AB)$. De plus $(JK)\parallel(BD)$. Les droites sécantes $(IJ)$ et $(JK)$ sont parallèles à deux droites sécantes de $(ABD)$ : les plans $(IJK)$ et $(ABD)$ sont parallèles.

**2)** Le plan $(ACD)$ coupe ces deux plans parallèles suivant $(IK)$ et $(AD)$ : ces droites sont donc parallèles.

${LY.F({x: [-0.6, 5.6], y: [-0.7, 5.2], ...LY.tetra("ABCD", {I: [2.1, 3.45, "g"], J: [0.45, 0.975, "g"], K: [4.2, 0.75, "b"]}, [["I", "J", "r"], ["J", "K", "r-"], ["I", "K", "r"]])})}

# 10 | 142 | Deux plans et deux droites parallèles
On suppose $\Delta$ et $\Delta'$ distinctes. Elles sont parallèles, donc contenues dans un plan $R$. $R$ coupe les plans parallèles $P$ et $Q$ suivant $(AC)$ et $(BD)$ : $(AC)\parallel(BD)$. De plus $(AB)\parallel(CD)$.

$ABDC$ a ses côtés opposés parallèles : c'est un **parallélogramme**.

# 11 | 142 | Un triangle parallèle à un plan
a) $(AB)$ et $(AC)$ sont deux droites sécantes parallèles à $P$ : le plan $(ABC)$ est parallèle à $P$. $(BC)$ est contenue dans $(ABC)$, donc parallèle à $P$.

b) La médiane issue de $A$ est aussi contenue dans $(ABC)$ : elle est parallèle à $P$.

# 12 | 142 | Encore trois points alignés
**1)** $(KI)$ et $(DC)$ sont dans le plan $(ACD)$. $(KI)$ coupe le plan $(BCD)$ en un point. Ce point est dans $(ACD)$ et dans $(BCD)$, donc sur leur intersection $(CD)$. Les droites sont sécantes.

**2)** De même :
- $J'$ est l'intersection de $(KI)$ et $(CD)$ ;
- $I'$ est l'intersection de $(KJ)$ et $(BD)$ ;
- $K'$ est l'intersection de $(IJ)$ et $(BC)$.

${LY.F({x: [-1.8, 5.6], y: [-0.9, 5.2], ...LY.tetra("ABCD", {I: [1.98, 2.07, "d"], J: [0.55, 2.125, "h"], K: [2.9, 3.7, "d"], "J′": [0.6, -0.375, "b"], "I′": [-0.625, 1.338, "b"], "K′": [-1.237, 2.194, "h"]}, [["K", "J′", "v"], ["C", "J′", "b-"], ["K", "I′", "o-"], ["B", "I′", "b-"], ["I", "K′", "m"], ["B", "K′", "b-"], ["K′", "J′", "r"]])})}

**3)** $I'$, $J'$, $K'$ sont dans le plan $(IJK)$ et dans le plan $(BCD)$. Ces plans sont distincts : les trois points sont sur leur droite d'intersection.

# 13 | 143 | Suivre une droite de face en face
**1)** $(AJ)$ et $(CD)$ sont dans le plan $(ACD)$. Comme $J$ est dans la face et distinct de $A$, $(AJ)$ coupe $[CD]$ en un point $K$. C'est le point où $(AJ)$ perce $(BCD)$. $I$ et $K$ sont communs aux deux plans : $\Delta=(IK)$.

**2)** Oui, toujours. $A$ est commun aux plans $(AIJ)$ et $(ABD)$, et ces plans sont distincts, car $I\notin(ABD)$.

Construction du deuxième point :
- si $(IK)$ coupe $(BD)$ en $L$, l'intersection est $(AL)$ ;
- si $(IK)\parallel(BD)$, c'est-à-dire si $K$ est le milieu de $[CD]$, l'intersection est la parallèle à $(BD)$ passant par $A$ (théorème du toit).

${LY.F({x: [-2.5, 5.6], y: [-0.7, 5.2], ...LY.tetra("ABCD", {I: [0.9, 0.65, "b"], K: [2.504, 0.22, "b"], J: [2.382, 1.972, "d"], L: [-1.964, 1.418, "h"]}, [["A", "K", "v"], ["K", "L", "o"], ["B", "L", "b-"], ["A", "L", "r"]])})}

# 14 | 143 | Centre de gravité et intersections
! L'égalité qui place $K$ manque dans le livre imprimé. On suppose ici que $K$ n'est pas le milieu de $[AD]$ ; la figure est faite avec $AK=\frac14AD$.

**1)**

${LY.F({x: [-3, 5.6], y: [-0.7, 5.2], ...LY.tetra("ABCD", {I: [1.1, 2.95, "h"], J: [2, 2.3, "d"], K: [2.9, 3.7, "d"], S: [1.333, 1.967, "g"], M: [0.9, 0.65, "b"], L: [-2.5, 1.45, "h"]}, [["C", "I", "v"], ["B", "J", "v"], ["A", "M", "v"], ["D", "M", "r"], ["K", "L", "o"], ["B", "L", "b-"]], "M est le milieu de [BC].")})}

**2)** $(CI)$ et $(BJ)$ sont deux médianes de $ABC$ : $S$ est son centre de gravité.

**3)** $(AS)$ est la troisième médiane : elle coupe $[BC]$ en son milieu $M$. $D$ et $M$ sont communs aux plans $(ASD)$ et $(BDC)$ : l'intersection est $(DM)$.

**4)** $(IK)$ et $(BD)$ sont dans le plan $(ABD)$. Comme $K$ n'est pas le milieu de $[AD]$, elles ne sont pas parallèles. Leur point commun $L$ est le point où $(IK)$ perce $(BCD)$.

(Si $K$ était le milieu de $[AD]$, on aurait $(IK)\parallel(BD)$ et aucune intersection.)

# 15 | 143 | Le toit d'une pyramide
**1)** $(MN)\parallel(BC)$ et $(BC)\parallel(AD)$, car $ABCD$ est un parallélogramme. Donc $(MN)\parallel(AD)$.

**2) a)** $N\in(SB)$, donc $(AN)$ est dans $(SAB)$ et $P\in(SAB)$. $M\in(SC)$, donc $(DM)$ est dans $(SDC)$ et $P\in(SDC)$.

**b)** $S$ et $P$ sont deux points distincts communs aux plans $(SAB)$ et $(SDC)$ : l'intersection est $(SP)$.

**c)** $(AB)\subset(SAB)$, $(CD)\subset(SDC)$ et $(AB)\parallel(CD)$. D'après le théorème du toit, $(SP)$ est parallèle à $(AB)$ et à $(CD)$.

${LY.F({x: [-0.5, 5.4], y: [-0.6, 4], u: 56, p: {S: [2.4, 3.6, "h"], A: [1.2, 1.3, "g"], B: [0, 0, "b"], C: [3.6, 0, "b"], D: [4.8, 1.3, "d"], M: [2.88, 2.16, "d"], N: [1.44, 2.16, "g"], P: [1.6, 2.733, "g"]}, s: [["S", "A", "b-"], ["S", "B", "b"], ["S", "C", "b"], ["S", "D", "b"], ["A", "B", "b-"], ["B", "C", "b"], ["C", "D", "b"], ["A", "D", "b-"], ["M", "N", "v"], ["A", "P", "o"], ["D", "P", "o"], ["S", "P", "r"]]})}

# 16 | 143 | Trois plans parallèles dans un pavé
**1)** $(AC)\parallel(EG)$, car $ACGE$ est un rectangle. $(AF)\parallel(DG)$, car $AFGD$ est un parallélogramme ($\v{AD}=\v{FG}$). Deux droites sécantes de $(AFC)$ sont parallèles à deux droites sécantes de $(DEG)$ : les plans sont parallèles.

**2)** Dans $ABC$, $(IJ)$ joint deux milieux : $(IJ)\parallel(AC)$. Dans $ABF$, $(IK)$ joint deux milieux : $(IK)\parallel(AF)$. Donc $(IJK)\parallel(AFC)$.

**3)** $(IJK)$ et $(DEG)$ sont tous deux parallèles à $(AFC)$ : ils sont parallèles entre eux.

${(() => { const c = LY.cube("ABCDEFGH"); return LY.F({x: [-0.7, 4.8], y: [-1.1, 4.4], u: 54, p: {...c.p, I: [1.3, -0.25, "b"], J: [3.3, 0, "d"], K: [2.6, 0.9, "d"]}, s: c.s, poly: [["AFC", "r"], ["DEG", "v"], ["IJK", "o"]]}); })()}

# 17 | 143 | Un prisme à base trapèze
D'après la figure, les côtés parallèles du trapèze sont $[AD]$ et $[BC]$, avec $AD>BC$. Donc $(AD)$, $(BC)$, $(EH)$ et $(FG)$ sont parallèles.

**1)**
- a) $(EF)$ et $(HG)$ sont dans le plan $(EFGH)$ et portent les côtés non parallèles : **sécantes**.
- b) $(CE)$ coupe le plan de base seulement en $C$, et $C\notin(BD)$ : **non coplanaires**. En effet, un plan contenant $(BD)$ et $C$ est le plan de base, qui ne contient pas $E$.
- c) $(AD)\parallel(FG)$, donc $A,D,G,F$ sont coplanaires. $AD\ne FG$ : $ADGF$ est un trapèze dont $(AF)$ et $(DG)$ sont les côtés non parallèles. Elles sont **sécantes**.
- d) $(EH)\parallel(BC)$, donc $E,H,C,B$ sont coplanaires. $(EC)$ et $(BH)$ sont les diagonales du trapèze $EHCB$ : **sécantes**.
- e) $(SK)$ joint les milieux des côtés non parallèles de $EFGH$ : $(SK)\parallel(EH)\parallel(AD)$ et $SK=\frac{EH+FG}2<AD$. $ADKS$ est un trapèze : $(AS)$ et $(DK)$ sont **sécantes**.
- f) $(BE)$ est dans $(ABF)$ et $(DK)$ est dans $(DCG)$. Ces plans se coupent suivant une droite $\Delta$ parallèle aux arêtes verticales. $(BE)$ descend de $E$ vers $B$ et coupe $\Delta$ **sous** le plan de base. $(DK)$ monte de $D$ vers $K$ et coupe $\Delta$ **au-dessus** du plan $(EFG)$. Ce sont deux points différents : $(BE)$ et $(DK)$ sont **non coplanaires**.

${LY.F({x: [-0.6, 5], y: [-3.1, 8], u: 36, p: {A: [0, 1.6, "g"], B: [0.8, 0.2, "g"], C: [2.606, -0.058, "b"], D: [4.2, 1, "d"], E: [0, 4, "g"], F: [0.8, 2.6, "g"], G: [2.606, 2.342, "b"], H: [4.2, 3.4, "d"], S: [0.4, 3.3, "g"], K: [3.403, 2.871, "b"], R: [1.404, 3.354, "h"], T: [1.404, 7.565, "d"], U: [1.404, -2.667, "d"]}, s: [["A", "B", "b"], ["B", "C", "b"], ["C", "D", "b"], ["A", "D", "b-"], ["E", "F", "b"], ["F", "G", "b"], ["G", "H", "b"], ["H", "E", "b"], ["A", "E", "b"], ["B", "F", "b"], ["C", "G", "b"], ["D", "H", "b"], [[1.404, -3], [1.404, 7.9], "r-"], ["A", "R", "v"], ["D", "R", "v"], ["A", "T", "o"], ["D", "T", "o"], ["E", "U", "m"]], l: "En rouge, la droite Δ commune aux plans (ABF) et (DCG)."})}

**2)** Le plan $(GCD)$ est celui de la face $CDHG$.
- a) $(AF)$ coupe $(DG)$, qui est dans ce plan : sécants en $R$, intersection de $(AF)$ et $(DG)$.
- b) $(EA)\parallel(HD)$ : parallèles.
- c) $(EG)$ est dans $(EFG)$, plan parallèle à $(ABC)$ : parallèles.
- d) Sécants en $T$, intersection de $(AS)$ et $(DK)$.
- e) Sécants. $(AB)$ et $(CD)$ se coupent en un point de $\Delta$, $(EF)$ et $(HG)$ aussi : on trace $\Delta$. Le point cherché est $U$, intersection de $(BE)$ et $\Delta$ dans le plan $(ABF)$.

# 18 | 144 | Couper une pyramide par un plan parallèle à la base
**1)**

${LY.F({x: [-0.5, 5.4], y: [-0.6, 5.6], u: 52, p: {O: [2.4, 4, "g"], A: [1.2, 1.3, "g"], B: [0, 0, "b"], C: [3.6, 0, "b"], D: [4.8, 1.3, "d"], I: [1.86, 2.785, "g"], J: [1.32, 2.2, "g"], K: [2.94, 2.2, "b"], L: [3.48, 2.785, "d"], M: [3.382, 5.064, "d"]}, poly: [["IJKL", "v"]], s: [["O", "A", "b-"], ["O", "B", "b"], ["O", "C", "b"], ["O", "D", "b"], ["A", "B", "b-"], ["B", "C", "b"], ["C", "D", "b"], ["A", "D", "b-"], [[1.6, 3.133], [3.8, 5.517], "r"], ["C", "M", "o"]], l: "En rouge, l'intersection des plans (OAB) et (OCD)."})}

**2)** Le plan $(OAB)$ coupe les plans parallèles $P$ et $P'$ suivant $(AB)$ et $(IJ)$ : ces droites sont parallèles.

**3)** Oui : $(IK)$ est dans $P'$, qui est parallèle à $P=(BCD)$.

**4) a)** $(AB)\subset(OAB)$, $(CD)\subset(OCD)$ et $(AB)\parallel(CD)$. Les plans ont $O$ en commun. D'après le théorème du toit, ils se coupent suivant la droite passant par $O$ et parallèle à $(AB)$. Comme $(AB)\subset P$, cette droite est parallèle à $P$.

**b)** $(LC)$ est dans $(OCD)$. Son intersection avec $(OAB)$ est donc sur la droite trouvée au a) : on trace la parallèle à $(AB)$ passant par $O$, et on la coupe par $(LC)$ pour obtenir $M$.

# 19 | 143 | Un parallélogramme coupé par deux plans
**1)** Le plan $(ABCD)$ coupe les plans parallèles $P$ et $P'$ suivant $(AB)$ et $(IJ)$ : $(AB)\parallel(IJ)$. De plus $(AI)\parallel(BJ)$, car $(AD)\parallel(BC)$. $AIJB$ est un parallélogramme.

**2)** Si le plan $(MIJ)$ était parallèle à $P$, il serait parallèle à $P'$ et passerait par $I\in P'$ : il serait confondu avec $P'$. Alors $M$ serait dans $P'$. Or $M\in P$, et $P$ et $P'$ n'ont aucun point commun. Donc $P$ et $(MIJ)$ sont sécants.

**3)** Le plan $(MIJ)$ coupe les plans parallèles $P$ et $P'$ suivant $\Delta$ et $(IJ)$ : $\Delta\parallel(IJ)$.
`});
