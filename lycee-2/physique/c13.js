LY.page({id: "c13", cours: LY.R`
# Un liquide pousse sur ce qu'il touche
Je perce trois trous dans une bouteille pleine d'eau. L'eau sort d'abord **perpendiculairement** à la paroi. Le jet du bas part plus vite que celui du haut.

> Un liquide au repos exerce des **forces pressantes** sur toute surface qu'il touche. Elles sont **perpendiculaires** à la surface et dirigées du liquide vers la surface.

${PH.dessin(360, 210, [["eau", 60, 40, 180, 140], ["p", "M60 15V180H240V15", "n"], ["f", 240, 70, 262, 70, "r"], ["f", 240, 110, 278, 110, "r"], ["f", 240, 150, 298, 150, "r"], ["f", 60, 70, 38, 70, "r"], ["f", 60, 110, 22, 110, "r"], ["f", 60, 150, 6, 150, "r"], ["f", 110, 180, 110, 207, "r"], ["f", 150, 180, 150, 207, "r"], ["f", 190, 180, 190, 207, "r"], ["t", 150, 32, "surface libre", "b"]], "Plus on descend, plus les forces pressantes sont grandes.")}

# La pression
La même force n'a pas le même effet sur une grande surface et sur une petite.

> $$p=\frac Fs\qquad F=p\cdot s$$
> $F$ en newtons (N), $s$ en mètres carrés (m²), $p$ en **pascals** (Pa).

- $1$ bar $=10^5$ Pa ; $1$ hPa $=100$ Pa.
- La pression de l'air autour de nous est proche de $10^5$ Pa.

! Je convertis toujours les surfaces : $1$ cm² $=10^{-4}$ m².

La pression dans un liquide se mesure avec une **capsule manométrique** reliée à un tube en U.

# La pression dépend de la profondeur
Avec la capsule, j'observe que la pression :
- est la **même** en tous les points d'un même plan horizontal ;
- ne change pas si je tourne la capsule sur place ;
- **augmente** avec la profondeur ;
- augmente avec la masse volumique $\rho$ du liquide.

> **Principe fondamental de l'hydrostatique.** Si $A$ est plus profond que $B$ dans un liquide homogène au repos :
> $$p_A-p_B=\rho\,g\,h$$
> - $\rho$ : masse volumique, en kg/m³ ;
> - $g$ : intensité de la pesanteur, en N/kg ;
> - $h$ : différence de **hauteur** entre $A$ et $B$, en mètres.

! $h$ se mesure **verticalement**. Ce n'est pas la distance $AB$.

**Exemple.** Au fond d'une piscine profonde de $3$ m, avec $g=10$ N/kg : la pression augmente de $1000\times10\times3=30\,000$ Pa. Elle vaut donc $p=10^5+0,3\times10^5=1,3\times10^5$ Pa.

? À retenir pour l'eau : la pression augmente d'environ $1$ bar tous les $10$ m.

# La surface libre et les vases communicants
> La surface libre d'un liquide au repos est **plane et horizontale**, même si le récipient est penché. La pression y est égale à la pression atmosphérique.

Si plusieurs vases communiquent, le liquide monte à la **même hauteur** dans chacun, quelle que soit leur forme.

${PH.dessin(400, 170, [["p", "M40 60H80V140H170V60H230V140H300L330 60H380L340 155H40z", "0", "e"], ["l", 40, 60, 80, 60, "b"], ["l", 170, 60, 230, 60, "b"], ["l", 330, 60, 380, 60, "b"], ["p", "M40 20V155H340L395 25", "n"], ["p", "M80 20V140H170V20", "n"], ["p", "M230 20V140H300L345 20", "n"], ["l", 10, 60, 395, 60, "g", 1]], "Le même niveau partout.")}

Applications : le **château d'eau** (l'eau monte seule dans les maisons plus basses), le niveau à eau du maçon, le siphon de l'évier.

# Le théorème de Pascal
> Un liquide au repos transmet **intégralement**, en tous ses points, toute variation de pression.

**La presse hydraulique.** J'appuie avec une force $f$ sur un petit piston de section $s$. La pression augmente partout de $\frac fs$, donc aussi sous le grand piston de section $S$ :

$$\frac FS=\frac fs\qquad F=f\cdot\frac Ss$$

${PH.dessin(400, 200, [["p", "M60 70H100V130H220V90H360V175H60z", "0", "e"], ["p", "M60 40V175H360V50", "n"], ["p", "M100 40V130H220V50", "n"], ["r", 61, 60, 38, 12, "g", "n"], ["r", 221, 80, 138, 12, "g", "n"], ["v", 80, 8, 80, 58, "r", "f", -34, -18], ["v", 290, 78, 290, 18, "v", "F", 17, 12], ["t", 120, 66, "s", "n"], ["t", 375, 90, "S", "n"]], "Une petite force sur le petit piston, une grande force sur le grand.")}

**Exemple.** $s=5$ cm², $S=200$ cm², $f=100$ N : $F=100\times\frac{200}5=4000$ N.

! On ne gagne pas sur tout : le volume de liquide déplacé est le même des deux côtés. Pour que le grand piston monte de $1$ cm, le petit doit descendre de $40$ cm.
`, ex: LY.R`
# = Ai-je retenu l'essentiel ?

# 1 | 208 | Vrai ou faux, avec justification
- **Vrai.** Chaque force est perpendiculaire à la surface de la sphère. Sa droite d'action est donc un rayon, qui passe par le centre.
- **Faux.** Les points du bas sont plus profonds : la pression, donc la force, y est plus grande.
- **Faux.** La surface libre est toujours horizontale.
- **Faux.** Ce n'est pas la distance qui compte. Deux points éloignés mais au même niveau ont la même pression.
- **Vrai.** C'est la différence de hauteur $h$ de la relation $p_A-p_B=\rho gh$.

# = Je sais appliquer le cours
Dans tous les corrigés, $g=10$ N/kg.

# 2 | 209 | La hauteur d'eau au-dessus d'un robinet
$$h=\frac{p-p_0}{\rho g}=\frac{2,3\times10^5-10^5}{1000\times10}=13\ \text{m}$$

# 3 | 209 | Deux vases communicants
**3.1.** L'eau monte à la même hauteur $h$ dans les deux vases. Le volume total est $3$ L $=3000$ cm³ :

$$(S_1+S_2)\,h=3000\qquad h=\frac{3000}{25+50}=40\ \text{cm}$$

**3.2.** $V_1=25\times40=1000$ cm³ $=1$ L et $V_2=50\times40=2000$ cm³ $=2$ L.

# 4 | 209 | Eau ou mercure
La différence de pression est la même : $\rho_{eau}\,g\,h=\rho_{mer}\,g\,h'$. $g$ se simplifie :

$$h=\frac{13\,600}{1000}\times10=136\ \text{cm}=1,36\ \text{m}$$

# 5 | 209 | La capsule manométrique
**5.1.** $A$ est $5$ cm plus bas que $B$ dans l'eau du tube :

$$p_A=p_B+\rho gh\qquad p_A=10^5+1000\times10\times0,05=100\,500\ \text{Pa}$$

**5.2.** $M$ et $M'$ sont dans le même plan horizontal, dans le même liquide : $p_{M'}=p_M$.

**5.3.** $P$ est moins profond que $M$ : $p_P<p_M$.

# 6 | 209 | Le réservoir d'eau
**6.1.** $\Delta p=\rho gH=1000\times10\times4=4\times10^4$ Pa.

**6.2.** Surface de la plaque : $s=2\times2=4$ cm² $=4\times10^{-4}$ m². La pression au fond est $p=10^5+0,4\times10^5=1,4\times10^5$ Pa.

$$F=p\,s=1,4\times10^5\times4\times10^{-4}=56\ \text{N}$$

L'eau seule, sans la pression de l'air, compte pour $16$ N.

**6.3.** Ici $s=10^{-4}$ m². La profondeur se mesure depuis la surface.

| Position | Profondeur | Pression | Force |
| à $0,20$ m du fond | $3,80$ m | $1,38\times10^5$ Pa | $13,8$ N |
| à $3,80$ m du fond | $0,20$ m | $1,02\times10^5$ Pa | $10,2$ N |

**6.4.** La force pressante augmente avec la profondeur. Un barrage doit donc être **plus épais à la base** qu'au sommet.

# 7 | 209 | Boucher la voie d'eau
L'air du bateau pousse aussi sur le tampon, de l'autre côté. La force à exercer compense donc seulement la pression due à l'eau :

$$\Delta p=\rho gh=1025\times10\times3,5=35\,875\ \text{Pa}$$

Surface du trou : $s=\pi r^2=\pi\times0,10^2\approx0,0314$ m².

$$F=35\,875\times0,0314\approx1130\ \text{N}$$

C'est à peu près le poids d'une masse de $113$ kg.

# 8 | 210 | Le mélange eau et glycérine
**8.1.** La dénivellation est proportionnelle à la pression due au liquide, et la hauteur est la même. Donc $\frac{d_2}{d_1}=\frac\rho{\rho_{eau}}$ :

$$\rho=1000\times\frac7{5,8}\approx1207\ \text{kg/m³}$$

**8.2.** J'appelle $x$ la part de glycérine dans le volume. La masse de $1$ m³ de mélange est :

$$1260\,x+1000\,(1-x)=1207\qquad x=\frac{207}{260}\approx0,80$$

Le mélange contient environ **80 % de glycérine et 20 % d'eau** en volume.

# 9 | 210 | Le tube et le piston
**9.1.** Section : $100$ cm² $=10^{-2}$ m². Hauteur d'eau : $\frac{2000}{100}=20$ cm. Le point est à $10$ cm du fond, donc à $10$ cm sous la surface.
- Due à l'eau : $1000\times10\times0,10=1000$ Pa.
- Due au piston : $\frac{mg}S=\frac{10}{10^{-2}}=1000$ Pa.

La pression augmente de **2000 Pa**.

**9.2.** Avec la charge de $3$ kg : $\frac{30}{10^{-2}}=3000$ Pa. La pression **augmente** encore de $3000$ Pa, comme en tout point de l'eau (théorème de Pascal).

# 10 | 210 | Le paradoxe hydrostatique
! La surface $S$ de l'obturateur n'est pas écrite dans l'énoncé. Je donne donc le résultat en fonction de $S$ (en m²).

**10.1.** L'air pousse des deux côtés : son effet s'annule. L'obturateur se décolle quand le dynamomètre compense la force due à l'eau :

$$F=\rho gh\,S\qquad F=1000\times10\times0,30\times S=3000\,S$$

Cette force dépend de $h$ et de $S$, mais pas de la quantité d'eau dans le vase.

**10.2.** La glace décollée est un solide posé sur la rondelle. Le dynamomètre soutient son **poids** : $F'=m\,g$, où $m$ est la masse de l'eau versée (elle ne change pas quand l'eau gèle).

Le vase est plus étroit en haut qu'en bas : le volume d'eau $V$ est plus petit que $S\times h$. Donc :

$$F'=\rho gV<\rho gSh=F\qquad F'<F$$

**Différence** : un solide transmet seulement la **force** (son poids, vers le bas). Un liquide transmet la **pression** dans toutes les directions. Le paradoxe est qu'un peu d'eau peut pousser sur le fond avec une force plus grande que son propre poids. L'explication : les parois du vase, qui se resserrent, appuient elles aussi sur l'eau vers le bas.

# 11 | 210 | La presse et son levier
**11.1.** Charge : $F=1000\times10=10\,000$ N. Force sur le petit piston :

$$f=10\,000\times\frac{10}{250}=400\ \text{N}$$

Le levier mesure $100$ cm et le piston est à $10$ cm de l'axe. À l'équilibre des moments : $F_{main}\times100=400\times10$, donc $F_{main}=40$ N.

**11.2.** Le volume d'huile déplacé est le même : $10\times d=250\times1$, donc $d=25$ cm.

**11.3.** Pour monter la charge de $5$ cm, le petit piston doit se déplacer de $5\times25=125$ cm au total. Quand l'extrémité du levier parcourt $20$ cm, le piston parcourt $20\times\frac{10}{100}=2$ cm.

$$\frac{125}2=62,5$$

Il faut donc **63 coups** de piston.

# = Activités du cours

# Activité | 205 | La pression sur un plongeur
À $45$ m de profondeur, avec $\rho\approx1030$ kg/m³ et $g=9,8$ N/kg, la pression due à l'eau est $1030\times9,8\times45\approx4,5\times10^5$ Pa. En ajoutant l'air, le plongeur subit environ $5,5\times10^5$ Pa, soit plus de cinq fois la pression à la surface.
`});
