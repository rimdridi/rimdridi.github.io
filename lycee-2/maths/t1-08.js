LY.page({id: "t1-08", cours: LY.R`
# L'homothétie : agrandir ou réduire
C'est l'effet d'un projecteur : tout part d'un point fixe, le centre, et les distances à ce point sont multipliées par un même nombre.

> L'homothétie de centre $O$ et de rapport $k$ ($k\ne0$), notée $h_{(O,k)}$, associe à $M$ le point $M'$ tel que
$$\v{OM'}=k\,\v{OM}$$

- $O$, $M$ et $M'$ sont toujours alignés.
- Si $k>0$, $M$ et $M'$ sont du même côté de $O$ ; si $k<0$, ils sont de part et d'autre.
- Si $|k|>1$ on agrandit, si $|k|<1$ on réduit. $k=-1$ est la symétrie de centre $O$.
- Si $k\ne1$, le seul point invariant est le centre.

${LY.F({x: [-3.6, 6.4], y: [-1.9, 3.7], p: {O: [0, 0, "b"], A: [2, 0.2, "b"], B: [3, 0.9, "d"], C: [1.8, 1.7, "h"], "A'": [4, 0.4, "b"], "B'": [6, 1.8, "h"], "C'": [3.6, 3.4, "h"], D: [-2, -0.2, "b"], E: [-3, -0.9, "b"], F: [-1.8, -1.7, "g"]}, poly: [["ABC", "b"], [["A'", "B'", "C'"], "v"], ["DEF", "o"]], s: [["F", "C'", "g-"], ["E", "B'", "g-"], ["D", "A'", "g-"]], l: "Triangle bleu ABC, son image de rapport 2 (vert) et de rapport –1 (orange)."})}

# Trouver le rapport ou le centre
De $\v{OM'}=k\v{OM}$ on tire $\v{MM'}=(k-1)\v{OM}$. Connaissant $M$, $M'$ et $k\ne1$, on place donc le centre avec $\v{MO}=\frac{1}{1-k}\v{MM'}$.

Exemple : $h(A)=B$ avec $k=3$. $\v{AO}=\frac1{1-3}\v{AB}=-\frac12\v{AB}$.

? Pour montrer qu'une application est une homothétie : cherche son point invariant $\Omega$, puis montre que $\v{\Omega M'}=k\v{\Omega M}$ avec $k$ constant.

# La propriété caractéristique
> Si $M'$ et $N'$ sont les images de $M$ et $N$, alors $$\v{M'N'}=k\,\v{MN}$$
Donc $(M'N')\parallel(MN)$ et $M'N'=|k|\,MN$.

C'est une autre façon de lire le théorème de Thalès.

# Images des figures
> - Une droite a pour image une droite **parallèle**. Une droite passant par le centre est sa propre image.
- Le cercle de centre $I$ et de rayon $R$ a pour image le cercle de centre $h(I)$ et de rayon $|k|R$.
- Les périmètres sont multipliés par $|k|$, les aires par $k^2$.
- L'homothétie conserve les angles, l'alignement, le milieu, le barycentre, le parallélisme, l'orthogonalité et le contact.

! Les distances ne sont pas conservées (sauf si $k=\pm1$). Et si on double les longueurs, l'aire est multipliée par $4$, pas par $2$.

# Méthodes pour les problèmes
? **Image d'un point.** $M$ est l'intersection de deux droites : son image est l'intersection de leurs images. Utilise surtout les droites qui passent par le centre, car elles ne bougent pas.

? **Points alignés.** Si $h(F)=G$ avec $h$ de centre $E$, alors $E,F,G$ sont alignés.

? **Lieu.** Si $M'=h(M)$ et si $M$ décrit une ligne, $M'$ décrit l'image de cette ligne.
`, ex: LY.R`
# = Assimiler

# 1 | 140 | Traduire en égalité vectorielle
a) $\v{IB}=-2\v{IA}$ ; b) $\v{AC}=\frac34\v{AD}$ ; c) $\v{AF}=-\frac13\v{AE}$ ; d) $\v{IP}=\sqrt2\,\v{IQ}$ (car $P$ est l'image de $Q$).

# 2 | 140 | Interpréter une égalité
a) $D$ est l'image de $N$ par l'homothétie de centre $M$ et de rapport $-\frac52$.

b) $R$ est l'image de $Q$ par l'homothétie de centre $P$ et de rapport $\frac74$.

# 3 | 140 | Centre et rapport sur une figure
**Première figure.** $(AC)$ et $(BD)$ se coupent en $O$ : le centre est $O$, et comme $\v{CD}=3\v{AB}$, le rapport est $3$.

**Seconde figure.** Les vecteurs $\v{AB}$ et $\v{CD}$ ont encore le même sens, donc $\v{CD}=3\v{AB}$ et le rapport est $3$. Le centre est l'intersection des droites $(AC)$ et $(BD)$, au-dessus de $[AB]$. Remarque : le point $O$ de la figure est le centre d'une autre homothétie, de rapport $-3$, qui transforme $A$ en $D$ et $B$ en $C$.

# 4 | 140 | Construire le centre
a) $\v{IB}=2\v{IA}$ : $A$ est le milieu de $[IB]$, donc $I$ est le symétrique de $B$ par rapport à $A$.

b) $\v{IB}=-4\v{IA}$, donc $\v{AI}=\frac15\v{AB}$ : $I$ est sur $[AB]$, au cinquième à partir de $A$.

# 5 | 140 | Parallèles et rapport de longueurs
$\v{AJ}=3\v{AC}$ donne $\v{AC}=\frac13\v{AJ}$, donc $C=h(J)$. Avec $I=h(B)$ : $\v{IC}=\frac13\v{BJ}$. Donc $(IC)\parallel(BJ)$ et $IC=\frac13BJ$.

# 6 | 140 | Deux triangles rectangles isocèles
$h$ a pour centre $O$ et $h(I)=B$.

**Image de $J$.** $(IJ)$ et $(BC)$ sont toutes deux perpendiculaires à $(AB)$ : l'image de $(IJ)$ est la parallèle passant par $B$, donc $(BC)$. La droite $(OJ)$ passe par le centre, elle est invariante. $J$ a pour image l'intersection de $(BC)$ et $(OJ)$ : $h(J)=C$.

**Image de $B$.** $\widehat{JBI}=\widehat{CAB}=45°$, donc $(BJ)\parallel(AC)$. L'image de $(BJ)$ est la parallèle passant par $C$ : c'est $(AC)$. $(OB)$ est invariante. Donc $h(B)=A$.

# 7 | 141 | Image d'une droite dans trois cas
- 1er cas : la droite $(A'B')$.
- 2e cas : la parallèle à $D$ passant par $A'$.
- 3e cas : si $h$ n'est pas l'identité, $I$ est le centre. $D$ passe par le centre, donc $h(D)=D$.

# 8 | 141 | Image d'un sommet
$A=(AB)\cap(AD)$, donc $h(A)=(CD)\cap(BC)=C$.

# 9 | 141 | Image d'un parallélogramme
$O$ est le milieu de $[AC]$ et de $[BD]$. L'homothétie conserve le milieu, donc $O'$ est le milieu de $[A'C']$ et de $[B'D']$ : $A'B'C'D'$ est un **parallélogramme** de centre $O'$.

# 10 | 141 | Construire l'image d'un cercle
- Situation 1 : cercle de centre $O'$ et de rayon $0,5\,R$.
- Situation 2 : cercle de centre $I'$ passant par $A'$ (car $A$ est sur $C$ et $I$ est son centre).
- Situation 3 : $[AB]$ est un diamètre, donc l'image est le cercle de diamètre $[A'B']$.

# 11 | 141 | Deux cercles tangents
$T$, $I$, $J$ sont alignés, et $\v{TJ}=k\v{TI}$. L'image de $\mathcal C_1$ a pour centre $h(I)=J$. Comme $T\in\mathcal C_1$ et $h(T)=T$, ce cercle passe par $T$. C'est donc le cercle de centre $J$ passant par $T$ : $\mathcal C_2$.

# 12 | 141 | Le cercle deux fois plus grand
$O$ est le milieu de $[AB]$, donc $\v{AB}=2\v{AO}$ : le rapport est $2$. L'image est le **cercle de centre $B$ passant par $A$** (rayon $2R$).

# = Appliquer

# 1 | 145 | Reconnaître une homothétie
a) $\v{AM'}=\frac3{2+3}\v{AM}=\frac35\v{AM}$ : centre $A$, rapport $\frac35$.

b) $\v{AM'}=\v{AM}+\v{MM'}=\frac23\v{AM}$ : centre $A$, rapport $\frac23$.

# 2 | 145 | F est l'image de E
b) On décompose avec $\v{BA}$ et $\v{BC}$. $\v{BE}=\v{BA}+\frac14\v{BC}$. $\v{AF}=\frac15\v{AC}$, donc
$$\v{BF}=\v{BA}+\frac15(\v{BC}-\v{BA})=\frac45\v{BA}+\frac15\v{BC}=\frac45\v{BE}$$
$F$ est l'image de $E$ par l'homothétie de centre $B$ et de rapport $\frac45$.

# 3 | 145 | Deux droites parallèles
a) $\v{OA'}=\frac53\v{OA}$ donne $\v{AA'}=\frac23\v{OA}$, donc $\v{AO}=-\frac32\v{AA'}$ : on place $O$ sur $\Delta$.

b) $h(D)$ est la parallèle à $D$ passant par $A'$, donc $D'$. $\Delta'$ passe par $O$, elle est invariante. $B=D\cap\Delta'$, donc $h(B)=D'\cap\Delta'=B'$.

# 4 | 145 | Un ensemble de points
a) $\v{MM'}=\v{OM'}-\v{OM}=2\v{OM}$.

b) $2\,OM=8$, donc $OM=4$ : c'est le **cercle de centre $O$ et de rayon $4$**.

# 5 | 145 | Une application liée au centre de gravité
$\v{MA}+\v{MB}+\v{MC}=3\v{MG}$, donc $\v{MM'}=\frac34\v{MG}$.

a) $f(A)$ est aux trois quarts de $[AG]$ à partir de $A$, et $f(B)$ aux trois quarts de $[BG]$.

b) $M'=M$ équivaut à $\v{MG}=\vec0$, soit $M=G$ : c'est le seul point invariant.

c) $\v{GM'}=\v{GM}+\frac34\v{MG}=\frac14\v{GM}$ : $f$ est l'**homothétie de centre $G$ et de rapport $\frac14$**.

# 6 | 145 | Images des sommets d'un triangle
a) $\v{IP}=\frac23\v{IB}$.

b) $h((AB))$ est la parallèle à $(AB)$ passant par $P=h(B)$. $(AI)$ est invariante. Donc $h(A)=Q$. De même $h((AC))$ est la parallèle à $(AC)$ passant par $Q$, et $(BC)$ est invariante car elle passe par $I$. Donc $h(C)=R$.

c) $h$ conserve le milieu : le milieu de $[PR]$ est $h(I)=I$.

# 7 | 145 | Une application définie par trois points
La somme des coefficients est $2$, donc $2\v{MM'}=\v{MA}-2\v{MB}$.

a) $2\v{AA'}=-2\v{AB}$ : $A'$ est le symétrique de $B$ par rapport à $A$. $2\v{BB'}=\v{BA}$ : $B'$ est le milieu de $[AB]$. $\v{CC'}=\frac12\v{CA}-\v{CB}$.

b) Soit $\Omega$ le point tel que $\v{\Omega A}-2\v{\Omega B}=\vec0$ : c'est le symétrique de $A$ par rapport à $B$. Alors $2\v{\Omega M'}=\v{\Omega A}-2\v{\Omega B}+3\v{\Omega M}=3\v{\Omega M}$. $h$ est l'**homothétie de centre $\Omega$ et de rapport $\frac32$**.

c) Le centre est l'intersection de $(AA')=(AB)$ et de $(CC')$. Le rapport se lit avec $\v{A'B'}=\frac32\v{AB}$.

# 8 | 145 | Deux parallélogrammes opposés par un sommet
Soit $h$ l'homothétie de centre $B$ qui transforme $D$ en $L$. Les droites $(AI)$, $(CO)$ et $(DL)$ passent par $B$, elles sont invariantes. $(DA)\parallel(CB)$, donc $(DA)\parallel(LI)$ : l'image de $(DA)$ est $(LI)$. $A=(DA)\cap(AB)$ a donc pour image $I$. De même $h(C)=O$. L'image de $(AC)$ est $(IO)$ : ces droites sont **parallèles**.

# 9 | 145 | Périmètre et aire d'une réduction
$AMN$ est l'image de $ABC$ par l'homothétie de centre $A$ et de rapport $k=\frac{AM}{AB}$, avec $0<k\le1$.

a) Le périmètre est multiplié par $k$ : $k=\frac13$, donc $AM=\frac13AB$.

b) L'aire est multipliée par $k^2$ : $k^2=\frac14$, $k=\frac12$, donc $M$ est le **milieu** de $[AB]$.

# 10 | 146 | Le lieu des symétriques
$M$ est le milieu de $[AM']$, donc $\v{AM'}=2\v{AM}$. Le lieu est l'image de $D$ par l'homothétie de centre $A$ et de rapport $2$ : une **droite parallèle à $D$**, deux fois plus loin de $A$.

# = Maîtriser

# 11 | 146 | Prouver un alignement
1) $h(I)=B$, $h(J)=C$ et $h(O)=D$ (dans chaque cas, le point est le milieu).

2) $h((IJ))=(BC)$. Soit $M'=h(M)$ : c'est le milieu de $[BC]$. $h((OM))=(DM')$.

3) $O$ est le centre du cercle et $M$ le milieu de la corde $[IJ]$, donc $(OM)\perp(IJ)$. L'homothétie conserve l'orthogonalité : $(DM')\perp(BC)$, avec $M'\in(BC)$. $M'$ est donc le projeté orthogonal de $D$ sur $(BC)$ : $M'=N$. Comme $h(M)=N$, les points $A,M,N$ sont **alignés**. (Si $O=M$, alors $D=M'=N$ et le résultat reste vrai.)

# 12 | 146 | L'homothétie entre deux cercles
1) $h((IM))$ est la parallèle à $(IM)$ passant par $J$ : c'est $(JN)$. $(MN)$ passe par $O$, elle est invariante. Donc $h(M)=(JN)\cap(MN)=N$.

2) L'image de $C_1$ est le cercle de centre $h(I)=J$ passant par $h(M)=N$ : c'est $C_2$.

# 13 | 146 | Une diagonale hors de la feuille
On réduit la figure avec l'homothétie de centre $A$ et de rapport $\frac12$ (ou plus petit).
- $C'$ est le milieu de $[AC]$.
- La parallèle au côté $(CB)$ passant par $C'$ coupe le côté issu de $A$ vers $B$ en $B'$ ; la parallèle à $(CD)$ passant par $C'$ coupe l'autre côté en $D'$.
- La droite $(B'D')$ coupe $(AC)$ en $P'$. On place $P$ tel que $\v{AP}=2\v{AP'}$.
- La droite $(BD)$ est l'image de $(B'D')$ : c'est la **parallèle à $(B'D')$ passant par $P$**.

# 14 | 146 | Un lieu sur un cercle
On suppose $I$ distinct de $A$ et de $B$. $O$ est le milieu de $[AB]$ et de $[MN]$ : $AMBN$ est un parallélogramme, donc $(NB)\parallel(AM)$.

Soit $h$ l'homothétie de centre $I$ qui transforme $A$ en $B$. L'image de $(AM)$ est la parallèle passant par $B$ : $(NB)$. $(IM)$ est invariante. Donc $h(M)=M'$.

Le lieu de $M'$ est l'image du cercle $\mathcal C$, privée des images de $A$ et de $B$ : c'est le cercle de centre $O'=h(O)$ passant par $B$.

# 15 | 146 | Un trapèze et trois points alignés
a) $h((AF))$ est la parallèle à $(AF)$ passant par $h(A)=D$ : c'est $(DG)$.

b) $h((AB))$ est la parallèle à $(AB)$ passant par $D$ : $(DC)$. $(EB)$ est invariante et passe par $C$. Donc $h(B)=C$. L'image de $(BF)$ est la parallèle passant par $C$ : $(CG)$.

c) $F=(AF)\cap(BF)$, donc $h(F)=(DG)\cap(CG)=G$. Le centre est $E$ : les points $E,F,G$ sont **alignés**.
`});
