LY.page({id: "t2-09", cours: LY.R`
# Droites orthogonales
Deux droites de l'espace peuvent être orthogonales **sans se couper**.

> Deux droites sont orthogonales si leurs parallèles menées par un même point sont perpendiculaires.

- Si deux droites sont parallèles, toute droite orthogonale à l'une est orthogonale à l'autre.
- On garde le mot « perpendiculaires » pour deux droites orthogonales qui se coupent.

# Droite perpendiculaire à un plan
> Une droite est perpendiculaire à un plan dès qu'elle est orthogonale à **deux droites sécantes** de ce plan. Elle est alors orthogonale à **toutes** les droites du plan.

${LY.F({x: [-0.3, 6.2], y: [-1, 3.6], u: 52, poly: [[[[0, 0], [4.4, 0], [6, 1.5], [1.6, 1.5]], "b"]], s: [[[1.4, 0.4], [4.6, 1.1], "v"], [[1.9, 1.2], [4.1, 0.3], "v"], [[3, 0.75], [3, 3.4], "r"], [[3, 0], [3, -0.8], "r"], [[3, 0.75], [3, 0], "r-"]], p: {A: [3, 0.75, "b"]}, t: [[3.3, 3.1, "Δ", "r"], [5.6, 1.7, "P", "b"]], l: "Δ est perpendiculaire à deux droites sécantes du plan P : elle est perpendiculaire à P."})}

! Une seule droite du plan ne suffit pas.

? **Montrer que deux droites sont orthogonales.** Trouver un plan qui contient l'une et qui est perpendiculaire à l'autre. C'est l'outil le plus utile du chapitre.

# Orthogonalité et parallélisme
- Deux droites perpendiculaires à un même plan sont parallèles.
- Deux plans perpendiculaires à une même droite sont parallèles.
- Si deux plans sont parallèles, une droite perpendiculaire à l'un l'est à l'autre.
- Par un point passe une seule droite perpendiculaire à un plan donné, et un seul plan perpendiculaire à une droite donnée.

# Plan médiateur d'un segment
> Le plan médiateur de $[AB]$ est le plan perpendiculaire à $(AB)$ qui passe par le milieu de $[AB]$. C'est l'ensemble des points **équidistants** de $A$ et $B$.

? Pour trouver un plan médiateur, il suffit de trouver **trois points non alignés** équidistants de $A$ et de $B$.

# Axe d'un cercle
> L'axe d'un cercle de centre $O$ est la droite perpendiculaire en $O$ au plan du cercle. C'est l'ensemble des points équidistants de tous les points du cercle.

Pour un triangle, les points équidistants des trois sommets forment l'axe de son cercle circonscrit.

# Plans perpendiculaires
> Deux plans sont perpendiculaires dès que l'un contient une droite perpendiculaire à l'autre.

- Si $P\perp Q$, toute droite de $P$ perpendiculaire à leur intersection est perpendiculaire à $Q$.
- Si un plan est perpendiculaire à deux plans sécants, il est perpendiculaire à leur intersection.

! Deux plans perpendiculaires contiennent aussi des droites qui ne sont pas orthogonales entre elles.
`, ex: LY.R`
# = Exercices et problèmes : appliquer

# 1 | 163 | Vrai ou faux dans un cube
a) **Vrai.** $(DD')\parallel(AA')$ et $(AA')\perp(A'B')$.

b) **Faux.** $(CD)\parallel(AB)$, et $(AB')$ est une diagonale du carré $ABB'A'$ : l'angle avec $(AB)$ est de $45°$.

c) **Vrai.** $(CD')\parallel(BA')$, et les diagonales $(AB')$ et $(BA')$ du carré $ABB'A'$ sont perpendiculaires.

# 2 | 163 | Un point sur un cercle de diamètre [AB]
${LY.F({x: [-0.5, 4.2], y: [-0.6, 4.4], u: 56, p: {A: [0, 1, "g"], B: [3.4, 1, "d"], M: [2.2, 0, "b"], S: [3.4, 4, "d"]}, s: [["A", "B", "b-"], ["A", "M", "b"], ["M", "B", "b"], ["S", "B", "r"], ["S", "M", "b"], ["S", "A", "b"]]})}

**1)** $(SB)$ est perpendiculaire au plan $P$, qui contient $(AM)$. Donc $(SB)\perp(AM)$.

**2)** $M$ est sur le cercle de diamètre $[AB]$, donc $(AM)\perp(BM)$. $(AM)$ est orthogonale aux droites sécantes $(BM)$ et $(SB)$ du plan $(SBM)$ : elle est perpendiculaire à ce plan.

**3)** $(SM)$ est dans $(SBM)$, donc $(AM)\perp(SM)$ : le triangle $AMS$ est **rectangle en $M$**.

# 3 | 163 | Un plan qui coupe à mi-hauteur
**1)** $P$ et $(ABC)$ sont perpendiculaires à la même droite $\Delta$ : ils sont parallèles. $(SB)$ et $(SC)$ coupent $(ABC)$ en $B$ et en $C$ (elles n'y sont pas contenues, car $S\notin(ABC)$). Elles coupent donc aussi le plan parallèle $P$.

**2)** Le plan $(SAB)$ coupe les plans parallèles $P$ et $(ABC)$ suivant $(IJ)$ et $(AB)$ : $(IJ)\parallel(AB)$. Dans le triangle $SAB$, $I$ est le milieu de $[SA]$, donc $J$ est le milieu de $[SB]$. On raisonne de même dans $SAC$ pour $K$.

# 4 | 163 | Plan médiateur et triangle isocèle
- $A$ est équidistant de $B$ et $C$, car $ABC$ est isocèle en $A$.
- $I$ aussi, car c'est le milieu de $[BC]$.
- $(DA)\perp(ABC)$, donc $DAB$ et $DAC$ sont rectangles en $A$ : $DB^2=DA^2+AB^2=DA^2+AC^2=DC^2$. $D$ est équidistant de $B$ et $C$.

$A$, $D$, $I$ ne sont pas alignés, car $D\notin(ABC)$ et $I\ne A$. Ils déterminent le plan médiateur de $[BC]$ : c'est $(ADI)$.

# 5 | 163 | Hauteur d'un tétraèdre régulier
${LY.F({x: [-0.6, 5.6], y: [-0.7, 5.2], ...LY.tetra("ABCD", {M: [3.4, 0.5, "b"], H: [2.267, 0.767, "b"]}, [["A", "M", "v"], ["B", "M", "v-"], ["A", "H", "r"]])})}

**1)** $AC=AD$, $BC=BD$ et $MC=MD$ : $A$, $B$, $M$ sont équidistants de $C$ et $D$ et ne sont pas alignés. Le plan médiateur de $[CD]$ est $(ABM)$.

**2)** $(CD)$ est perpendiculaire à $(ABM)$, qui contient $(AH)$ : $(AH)\perp(CD)$. De plus $(AH)\perp(BM)$. $(CD)$ et $(BM)$ sont deux droites sécantes du plan $(BCD)$ : $(AH)$ est perpendiculaire à $(BCD)$.

# 6 | 163 | Pyramide régulière à base carrée
**1)** $SA=SC$, $BA=BC$ et $DA=DC$. Les points $S$, $B$, $D$ ne sont pas alignés : le plan médiateur de $[AC]$ est $(SBD)$.

**2)** $(AC)$ est perpendiculaire à $(SBD)$, qui contient $(SB)$ : $(AC)$ et $(SB)$ sont orthogonales.

# 7 | 163 | Pied de la hauteur
$(AH)$ est perpendiculaire à $(BCD)$ : les triangles $AHB$, $AHC$ et $AHD$ sont rectangles en $H$. Donc $$HB^2=AB^2-AH^2\qquad HC^2=AC^2-AH^2\qquad HD^2=AD^2-AH^2$$ Comme $AB=AC=AD$, on a $HB=HC=HD$ : $H$ est le centre du cercle circonscrit à $BCD$.

# 8 | 163 | Axe d'un cercle et plans médiateurs
**1)** $OB=OC$ (rayons), $DB=DC$ ($D$ est sur l'axe du cercle) et $IB=IC$. Les points $O$, $D$, $I$ ne sont pas alignés si $O\ne I$ : ils déterminent le plan médiateur de $[BC]$, qui est $(ODI)$.

! Si l'angle $\widehat A$ est droit, $O$ et $I$ sont confondus et le plan $(ODI)$ n'est pas défini. On suppose donc que $ABC$ n'est pas rectangle en $A$.

**2)** On prend $M\ne B$. La tangente $T$ est perpendiculaire à $(OB)$. L'axe $(OD)$ est perpendiculaire à $P$, qui contient $T$ : $(OD)\perp T$. $T$ est donc perpendiculaire au plan $(OBD)$. Or $(MN)=T$, et $B$, milieu de $[MN]$, est dans $(OBD)$ : ce plan est le plan médiateur de $[MN]$.

# 9 | 164 | Plans perpendiculaires autour d'un axe
On prend $S\ne O$.

**1)** $OA=OB$ et $I$ est le milieu de $[AB]$, donc $(AB)\perp(OI)$. $(SO)$ est perpendiculaire à $P$, donc $(AB)\perp(SO)$. Ainsi $(AB)$ est perpendiculaire à $(SOI)$. Le plan $(SAB)$ contient $(AB)$ : il est perpendiculaire à $(SOI)$.

**2)** $AB^2=2R^2=OA^2+OB^2$ : $OAB$ est rectangle en $O$, donc $(OA)\perp(OB)$. De plus $(OA)\perp(SO)$. $(OA)$ est donc perpendiculaire à $(SOB)$. Le plan $(SOA)$ contient $(OA)$ : il est perpendiculaire à $(SOB)$.

# = Exercices et problèmes : maîtriser

# 10 | 164 | Arêtes opposées orthogonales
**1)** $(AH)\perp(BCD)$, donc $(CD)\perp(AH)$. Par hypothèse $(CD)\perp(AB)$. Donc $(CD)$ est perpendiculaire à $(ABH)$. De même, $(BK)\perp(ACD)$ donne $(CD)\perp(BK)$, et $(CD)$ est perpendiculaire à $(ABK)$.

**2) a)** Par $A$ passe un seul plan perpendiculaire à $(CD)$. Les plans $(ABH)$ et $(ABK)$ sont donc confondus. $(AH)$ et $(BK)$ sont dans ce plan : elles sont coplanaires.

${LY.F({x: [-0.6, 5.6], y: [-0.7, 5.2], ...LY.tetra("ABCD", {I: [3.24, 0.45, "b"], H: [2.106, 0.748, "b"], K: [2.824, 2.11, "d"]}, [["A", "I", "v"], ["B", "I", "v-"], ["A", "H", "r"], ["B", "K", "r"]])})}

**b)** $(AH)$ est perpendiculaire à $(BCD)$, donc à $(BI)$. $(BK)$ est perpendiculaire à $(ACD)$, donc à $(AI)$. $(AH)$ et $(BK)$ sont **deux hauteurs** du triangle $ABI$.

# 11 | 164 | Une grande diagonale du cube
${(() => { const c = LY.cube("ABCDEFGH"); return LY.F({x: [-0.7, 4.8], y: [-1.1, 4.4], u: 54, p: {...c.p, O: [2, 3.05, "h"]}, s: [...c.s, ["H", "F", "g"], ["E", "G", "v"], ["D", "E", "v-"], ["D", "G", "v-"], ["O", "D", "o"], ["H", "B", "r"]], l: "(HB) en rouge, (OD) en orange, le triangle DEG en vert."}); })()}

**1)** $O$ est le milieu des diagonales $[EG]$ et $[HF]$. Donc $O$ est dans $(EDG)$ et dans $(HDBF)$. $D$ aussi. L'intersection est $(OD)$.

**2) a)** $HD=4$ et $HF=4\sqrt2\approx5,66$. $O$ est le milieu de $[HF]$.

${LY.F({x: [-0.5, 6.2], y: [-0.5, 4.5], u: 48, p: {D: [0, 0, "b"], B: [5.657, 0, "b"], F: [5.657, 4, "h"], H: [0, 4, "h"], O: [2.828, 4, "h"]}, poly: [["HFBD", "b"]], s: [["H", "B", "r"], ["O", "D", "o"]]})}

**b)** $\tan\widehat{HDO}=\frac{HO}{HD}=\frac{2\sqrt2}4=\frac{\sqrt2}2$ et $\tan\widehat{DHB}=\frac{DB}{DH}=\frac{4\sqrt2}4=\sqrt2$.

Leur produit vaut $1$, donc $\tan\widehat{DHB}=\cot\widehat{HDO}$ : ces angles aigus sont complémentaires. Dans le triangle formé par $H$, $D$ et le point commun de $(HB)$ et $(OD)$, le troisième angle est donc droit : $(HB)\perp(OD)$.

**3) a)** $(HD)$ est perpendiculaire au plan $(EFGH)$, qui contient $(EG)$ : elles sont orthogonales.

**b)** $(EG)\perp(HF)$ (diagonales d'un carré) et $(EG)\perp(HD)$ : $(EG)$ est perpendiculaire à $(HFBD)$. Ce plan contient $(HB)$, donc $(EG)$ et $(HB)$ sont orthogonales.

**4)** $(HB)$ est orthogonale à $(OD)$ et à $(EG)$, deux droites sécantes en $O$ du plan $(DEG)$ : elle est perpendiculaire à ce plan.

# 12 | 164 | Un hexagone régulier dans un cube
! Le livre imprime $[BC']$ pour le segment de milieu $M$ : il s'agit de $[B'C']$, comme sur la figure.

${(() => { const c = LY.cube(); return LY.F({x: [-0.7, 4.8], y: [-1.1, 4.4], u: 58, p: {...c.p, I: [1.3, -0.25, "b"], J: [0.7, 0.5, "h"], K: [1.4, 2.4, "g"], L: [2.7, 3.55, "h"], M: [3.3, 2.8, "d"], N: [2.6, 0.9, "d"], O: [2, 1.65, "d"]}, s: c.s, poly: [["IJKLMN", "r"]]}); })()}

**1)** Dans $ABD$, $(IJ)$ joint deux milieux : $(IJ)\parallel(BD)$. $DBNK$ est un rectangle ($DK$ et $BN$ sont parallèles et égaux) : $(KN)\parallel(BD)$. Dans $B'C'D'$ : $(LM)\parallel(B'D')\parallel(BD)$.

$(IJ)$ et $(KN)$ sont parallèles et distinctes : $I,J,K,N$ sont dans un même plan $Q$. $O$ est le centre de symétrie du cube, donc le milieu de $[KN]$, de $[IL]$ et de $[JM]$. Ainsi $O\in Q$, puis $L\in(IO)$ et $M\in(JO)$ sont dans $Q$. Les six points sont coplanaires.

**2)** $K$ et $N$ sont dans $(IJK)$ et dans $(BDD')$, qui contient $B'$ : l'intersection est $(KN)$.

**3)** $O$ est le milieu de $[KN]$ : il appartient à $(IJK)$.

**4)** $IJ=\frac{BD}2=\frac{a\sqrt2}2$. La distance de $O$ au milieu d'une arête est la moitié de la diagonale d'une face : $OI=OJ=\frac{a\sqrt2}2$. Le triangle $OIJ$ est équilatéral.

**5)** De la même façon, $OJK$, $OKL$, $OLM$, $OMN$ et $ONI$ sont équilatéraux de côté $\frac{a\sqrt2}2$. L'hexagone a six côtés égaux et ses sommets sont sur un même cercle de centre $O$ : il est régulier.

**6)** Chaque distance est l'hypoténuse d'un triangle rectangle de côtés $a$ et $\frac a2$ :
- $A'I$ et $A'J$ avec $AA'=a$ ;
- $A'K$ et $A'L$ avec $A'D'=a$ ;
- $A'M$ et $A'N$ avec $A'B'=a$.

Elles valent toutes $\sqrt{a^2+\frac{a^2}4}=\frac{a\sqrt5}2$.

**7)** $A'$ et $O$ sont équidistants de tous les sommets de l'hexagone : ils sont sur l'axe de son cercle circonscrit. Cet axe est perpendiculaire à $(IJK)$, donc $(A'O)\perp(IJK)$.

**8)** Hauteur : $A'O=\frac{a\sqrt3}2$ (moitié de la grande diagonale). Aire de l'hexagone : six triangles équilatéraux de côté $\frac{a\sqrt2}2$, soit $6\times\frac{\sqrt3}4\times\frac{a^2}2=\frac{3\sqrt3}4a^2$. $$V=\frac13\times\frac{3\sqrt3}4a^2\times\frac{a\sqrt3}2=\frac{3a^3}8$$

# 13 | 165 | Un tétraèdre à faces rectangles
! L'énoncé dit « tétraèdre régulier », mais un tétraèdre régulier n'a que des faces équilatérales. Il faut lire simplement « tétraèdre ».

${LY.F({x: [-0.5, 5.5], y: [-0.6, 4.6], u: 54, p: {B: [0, 0.8, "g"], A: [0, 4, "h"], D: [1.9, 0, "b"], C: [5, 1, "d"], I: [2.5, 0.9, "b"], M: [2.5, 2.5, "h"], K: [3.1, 1.8, "h"], J: [1.55, 1.3, "h"]}, s: [["A", "B", "b"], ["A", "D", "b"], ["A", "C", "b"], ["B", "D", "b"], ["D", "C", "b"], ["B", "C", "b-"], ["I", "M", "r"], ["B", "K", "v-"], ["K", "C", "v-"], ["D", "K", "v-"], ["I", "J", "o"]]})}

**1)** $(AB)\perp(BD)$ et $(AB)\perp(BC)$ : $(AB)$ est perpendiculaire à $(BCD)$, qui contient $(CD)$. Donc $(CD)\perp(AB)$.

**2) a)** $(CD)\perp(BD)$ et $(CD)\perp(AB)$ : $(CD)$ est perpendiculaire à $(ABD)$. Le plan $(ACD)$ contient $(CD)$ : il est perpendiculaire à $(ABD)$.

**b)** $(AD)$ est dans $(ABD)$, donc $(CD)\perp(AD)$ : $ADC$ est rectangle en $D$.

**3) a)** $BCD$ est rectangle en $D$ : le centre de son cercle circonscrit est le milieu $I$ de l'hypoténuse. Dans $ABC$, $(IM)$ joint deux milieux : $(IM)\parallel(AB)$, donc $(IM)$ est perpendiculaire à $(BCD)$. C'est l'axe du cercle.

**b)** $IK=ID=IB$ : $K$ est aussi sur ce cercle. Le triangle $IBK$ est isocèle en $I$, donc $J$ est le milieu de $[BK]$. $M$ est sur l'axe du cercle, donc $MB=MK$.

$I$, $J$ et $M$ sont équidistants de $B$ et $K$ et ne sont pas alignés : le plan médiateur de $[BK]$ est $(IJM)$.
`});
