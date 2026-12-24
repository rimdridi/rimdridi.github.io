LY.page({id: "c08", cours: LY.R`
# Tensions variables et tensions périodiques
La tension d'une pile est **continue** : elle ne change pas. Une tension **variable** change au cours du temps ; on la note avec une minuscule, $u(t)$. L'**oscilloscope** la dessine sur son écran.

Une tension est **périodique** si le même motif se répète à intervalles réguliers.

> - **Période** $T$ : durée d'un motif, en secondes (s).
- **Fréquence** $N$ : nombre de motifs en une seconde, en hertz (Hz). $$N=\frac1T\qquad T=\frac1N$$
- **Amplitude** $U_m$ : la plus grande valeur atteinte par la tension.

${PH.ecran({f: [[x => 3 * Math.sin(Math.PI * x / 2), "b"]], m: [[-4, 3.35, 0, 3.35, "T"], [1, 0, 1, 3, "U_m", "g"]], l: "Un motif occupe 4 divisions en largeur, et le sommet est à 3 divisions de l'axe."})}

? **Lire un oscillogramme**
- $T$ = nombre de divisions **horizontales** d'un motif × base de temps.
- $U_m$ = nombre de divisions **verticales** entre l'axe et le sommet × sensibilité.

Exemple pour cet écran, avec 5 ms par division et 2 V par division : $T=4\times5=20\ \text{ms}=0,02\ \text{s}$, $N=\frac1{0,02}=50\ \text{Hz}$, $U_m=3\times2=6\ \text{V}$.

# Tensions alternatives
> Une tension périodique est **alternative** si, à chaque période, elle est autant positive que négative : les aires de part et d'autre de l'axe des temps sont égales. La tension **sinusoïdale** est le cas le plus important.

${PH.ecran({f: [[x => 2 * Math.sin(Math.PI * x / 2), "b"], [x => 2.6 + 0.9 * Math.sin(Math.PI * x / 2), "r"]], l: "En bleu : tension alternative sinusoïdale. En rouge : tension périodique non alternative, elle ne change jamais de signe."})}

Pour **produire** une tension alternative, on fait tourner un aimant près d'une bobine : c'est le principe de l'**alternateur** (vélo, voiture, centrale électrique).

# Valeurs efficaces
Un voltmètre réglé sur l'alternatif n'affiche pas l'amplitude, mais la **valeur efficace** $U$ : la tension continue qui ferait chauffer autant le même résistor.

> Pour une tension ou un courant **sinusoïdal** : $$U=\frac{U_m}{\sqrt2}\qquad I=\frac{I_m}{\sqrt2}$$
Pour un résistor, la loi d'Ohm et la puissance s'écrivent comme en continu, avec les valeurs efficaces : $U=R\times I$ et $P=U\times I$.

Exemple : la tension du secteur a une valeur efficace de 220 V. Son amplitude est $220\times\sqrt2\approx311\ \text{V}$.

! L'oscilloscope montre l'**amplitude**. Le voltmètre et l'ampèremètre donnent la valeur **efficace**.

# Le transformateur
Il est formé de deux bobines isolées l'une de l'autre. Le **primaire** reçoit la tension $U_1$, le **secondaire** fournit la tension $U_2$. La forme et la fréquence ne changent pas.

> $$\eta=\frac{U_2}{U_1}\qquad\frac{I_2}{I_1}=\frac{U_1}{U_2}=\frac1\eta\qquad P_2\approx P_1$$
- $\eta<1$ : **abaisseur** de tension. $\eta>1$ : **élévateur** de tension.
- Rendement : $\rho=\frac{P_2}{P_1}$, très bon (souvent plus de 0,9).

Quand la tension baisse, l'intensité augmente dans le même rapport : le transformateur ne crée pas d'énergie.

! Un transformateur ne fonctionne **pas** en courant continu.

# Le courant du secteur et la sécurité
En Tunisie, la tension du secteur est alternative sinusoïdale, de valeur efficace **220 V** et de fréquence **50 Hz**.

Une prise a trois bornes : la **phase**, le **neutre** (fil bleu) et la **terre** (fil jaune et vert). Il y a 220 V entre la phase et le neutre, et aussi entre la phase et la terre.

! **Danger de mort.** On peut être électrocuté en touchant la phase et le neutre, mais aussi en touchant **la phase seule** : le courant passe par le corps vers le sol. Moins de 100 mA peuvent tuer.

| Protection | Son rôle |
| Fusible, coupe-circuit | coupe en cas d'intensité trop forte ou de court-circuit |
| Prise de terre | évite que la carcasse d'un appareil soit sous tension |
| Disjoncteur différentiel (30 mA) | coupe dès qu'une fuite de courant va vers la terre |

À faire toujours : mains sèches, débrancher avant de réparer, ne pas brancher trop d'appareils puissants sur une même prise, garder les fils dénudés loin des enfants.

# Le redressement
Redresser, c'est obtenir un courant qui circule toujours dans le **même sens**, à partir d'un courant alternatif.

${PH.ecran({f: [[x => 2.5 * Math.max(0, Math.sin(Math.PI * x / 2)), "r"]], l: "Une seule diode : redressement **monoalternance**. Les alternances négatives sont bloquées."})}

${PH.ecran({f: [[x => 2.5 * Math.abs(Math.sin(Math.PI * x / 2)), "r"]], l: "Pont de quatre diodes : redressement **double alternance**. Les alternances négatives sont retournées."})}

Un **adaptateur** contient donc un transformateur abaisseur, un pont de diodes et un **condensateur** qui lisse la tension pour la rendre presque continue.
`, ex: LY.R`
# = Activités du cours

# Activité 1 et 2 | 112 | Périodes et fréquences des trois écrans
| Écran | Divisions pour un motif | $T$ | $N=\frac1T$ |
| 7-a (5 ms/div) | 4 | 20 ms | 50 Hz |
| 7-b (0,1 ms/div) | 4 | 0,4 ms | 2500 Hz |
| 7-c (20 μs/div) | 6 | 120 μs | environ 8300 Hz |

# Activité 1 | 114 | Triangulaire et sinusoïdale
Les deux tensions sont **alternatives** : à chaque période, la courbe délimite la même aire au-dessus et au-dessous de l'axe.

# Activité | 123 | Amplitude de la tension du secteur
$U_m=U\sqrt2=218\times1,414\approx308\ \text{V}$.

# Activité | 126 | Reconnaître le risque
| Situation | Risque |
| Plusieurs appareils puissants sur une prise | intensité trop forte, échauffement, **incendie** |
| Fils dénudés près d'enfants | contact avec la phase, **électrocution** |
| Barre de fer ou antenne près d'une ligne | contact ou étincelle avec la haute tension, **électrocution** |
| Dépanner un appareil branché | contact avec la phase, **électrocution** |
| Câble branché sur un carrelage mouillé | l'eau conduit le courant vers le corps, **électrocution** |
| Appareils manipulés les mains mouillées, pieds nus | la résistance du corps est plus faible, **électrocution** |

# Activité | 128 | Le composant qui manque
C'est un **condensateur**, branché en parallèle sur la sortie du pont de diodes. Il se charge quand la tension monte et se décharge quand elle baisse, ce qui efface les ondulations. Précautions : respecter ses pôles + et – s'il est polarisé, et choisir une tension maximale plus grande que l'amplitude à lisser.

# = Ai-je retenu l'essentiel ?

# 1 | 130 | Choisir la bonne réponse
Une tension continue est **constante**. Une tension alternative est **variable**. Une tension sinusoïdale est **alternative**. Une tension alternative **n'est pas** toujours sinusoïdale (elle peut être carrée ou triangulaire).

# 2 | 130 | Quel appareil de mesure ?
Amplitude : **oscilloscope**. Période : **oscilloscope**. Tension efficace : **voltmètre**. Intensité efficace : **ampèremètre**.

# 3 | 130 | Période et fréquence
Sont correctes : $N\times T=1$, $\frac1N=T$ et $\frac1T=N$. Les deux autres sont fausses.

# 4 | 130 | Amplitudes et valeurs efficaces
Sont correctes : $I_m=I\sqrt2$ et $U_m=U\sqrt2$. Toutes les autres sont fausses.

# 5 | 131 | La prise du secteur
Les bornes femelles sont reliées à la **phase** et au **neutre** ; la borne mâle est reliée à la **terre**. La tension est disponible entre les bornes **phase** et **neutre**. On peut s'électrocuter en touchant seulement la borne de **phase**.

# 6 | 131 | Vrai ou faux
- Toucher la phase et la terre : **vrai**, risque d'électrocution.
- Toucher le neutre et la terre : **faux**, la tension entre eux est presque nulle dans une installation correcte. (N'essaie jamais : les fils peuvent être inversés.)
- Toucher un seul fil : **vrai**, si c'est la phase, car le corps est relié au sol.
- Transformateur en courant continu : **faux**.
- Transformateur en courant alternatif : **vrai**.
- Tension du secondaire toujours plus faible : **faux**, il y a aussi des transformateurs élévateurs.
- Une diode en série donne un courant redressé monoalternance : **vrai**.
- Une tension redressée double alternance change de signe : **faux**, elle garde toujours le même signe.
- Charger une batterie avec un courant redressé : **vrai**, le courant va toujours dans le même sens.

# = Je sais appliquer le cours

# 7 | 131 | Tension de 500 Hz
7.1 $T=\frac1{500}=0,002\ \text{s}=$ **2 ms**.

7.2 $U_m=20\sqrt2\approx$ **28,2 V**.

# 8 | 131 | Période d'un générateur
$T=\frac1{500\,000}=2\times10^{-6}\ \text{s}=2\ \mu\text{s}$.

# 9 | 131 | L'oiseau et la cigogne
Le petit oiseau a ses deux pattes sur le **même fil**, très proches l'une de l'autre. La tension entre ses pattes est presque nulle, et il ne touche pas le sol : aucun courant dangereux ne le traverse.

La cigogne a de très grandes ailes. Si elle touche les **deux fils** en même temps, ou un fil et le poteau relié au sol, elle est soumise à toute la tension de la ligne : elle est **électrocutée**.

# 10 | 131 | Tension lente aux bornes d'un résistor
10.1 $N=\frac12=0,5\ \text{Hz}$. $I_m=\frac{U_m}R=\frac{0,5}{75}\approx6,7\ \text{mA}$, donc $I=\frac{I_m}{\sqrt2}\approx4,7\ \text{mA}$.

10.2 $E=R\,I^2\,T=75\times(4,71\times10^{-3})^2\times2\approx3,3\times10^{-3}\ \text{J}$.

# 11 | 131 | Lire un oscillogramme
- Amplitude : le sommet est à environ 3 divisions de l'axe, $U_m=3\times10=30\ \text{V}$.
- Valeur efficace : $U=\frac{30}{\sqrt2}\approx21\ \text{V}$.
- Période : un motif occupe environ 3,3 divisions, $T\approx3,3\times5\approx17\ \text{ms}$, donc $N\approx\frac1{0,017}\approx60\ \text{Hz}$.

La lecture sur la photo n'est pas très précise : une valeur proche est acceptable.

# 12 | 131 | Classer six oscillogrammes
| Question | Écrans |
| 12.1 Tension variable | a, c, d, e, f (b est continue) |
| 12.2 Tension alternative | a, c, d |
| 12.3 Tension qui ne change pas de signe | b, e, f |
| 12.4 Tension sinusoïdale | c |

Les écrans e et f ont la **forme** d'une sinusoïde, mais elle est décalée vers le haut ou vers le bas. Ces tensions ne sont pas alternatives : ce sont une tension sinusoïdale et une tension continue ajoutées.

# 13 | 132 | Transformateur 220/24 V – 100 VA
13.1 $\eta=\frac{24}{220}\approx0,11$ (abaisseur).

13.2 $I_1=\frac{100}{220}\approx0,45\ \text{A}$.

13.3 Sans pertes, $I_2=\frac{100}{24}\approx4,2\ \text{A}$.

# 14 | 132 | Transformateur à l'oscilloscope
14.1 Primaire (rouge) : 3 divisions, $U_{1m}=3\times5=15\ \text{V}$. Secondaire (bleu) : 2 divisions, $U_{2m}=2\times50=100\ \text{V}$.

14.2 $U_{2m}>U_{1m}$ : c'est un transformateur **élévateur**, $\eta=\frac{100}{15}\approx6,7$.

! Sur l'écran, la courbe bleue paraît plus petite, mais les deux voies n'ont pas la même sensibilité.

14.3

${PH.circuit({w: 6, h: 2, f: [[[2.4, 0.15], [2.4, 0], [0, 0], [0, 2], [2.4, 2], [2.4, 1.85]], [[3.4, 0.15], [3.4, 0], [6, 0], [6, 2], [3.4, 2], [3.4, 1.85]], [[2.8, 0.1], [2.8, 1.9]], [[3, 0.1], [3, 1.9]], [[2.4, 0.15], [2.6, 0.3], [2.4, 0.45], [2.6, 0.6], [2.4, 0.75], [2.6, 0.9], [2.4, 1.05], [2.6, 1.2], [2.4, 1.35], [2.6, 1.5], [2.4, 1.65], [2.4, 1.85]], [[3.4, 0.15], [3.2, 0.3], [3.4, 0.45], [3.2, 0.6], [3.4, 0.75], [3.2, 0.9], [3.4, 1.05], [3.2, 1.2], [3.4, 1.35], [3.2, 1.5], [3.4, 1.65], [3.4, 1.85]]], d: [["G", 0, 1, "h", ""], ["R", 6, 1, "v", "100 Ω", "g"]], i: [[1.2, 0, "h", "i_1"], [4.7, 0, "h", "i_2"]], t: [[1.4, 1.1, "primaire"], [2.9, 2.5, "transformateur"]]})}

14.4 Secondaire : $I_{2m}=\frac{U_{2m}}R=\frac{100}{100}=1\ \text{A}$.

Rendement : $\rho=\frac{U_2I_2}{U_1I_1}=\frac{U_{2m}I_{2m}}{U_{1m}I_{1m}}$ (les facteurs $\sqrt2$ se simplifient). Donc
$$I_{1m}=\frac{U_{2m}I_{2m}}{\rho\,U_{1m}}=\frac{100\times1}{0,95\times15}\approx7,0\ \text{A}$$

# 15 | 132 | Associer montages et écrans
- Montage **a** (une diode) et écran **2** : une alternance sur deux.
- Montage **b** (pont et condensateur) et écran **3** : tension presque continue, lissée par le condensateur.
- Montage **c** (pont seul) et écran **1** : les deux alternances, du même côté.

# 16 | 132 | Courant dans une diode, point par point
? Pour chaque instant $t$ : on lit la tension $u$ sur la première figure, on reporte $u$ sur la caractéristique de la diode, et on y lit l'intensité $i$. On place ensuite le point $(t\,;i)$.

La première figure ne donne pas d'échelle. On choisit ici un sommet de 800 mV, ce qui reste dans la caractéristique. L'unité de $i$ n'est pas indiquée non plus dans le manuel ; on garde les nombres lus.

| $t$ (en fraction de $T$) | 0 | 0,10 | 0,15 | 0,175 | 0,20 | 0,225 | 0,25 |
| $u$ (mV) | 0 | 470 | 647 | 713 | 761 | 790 | 800 |
| $i$ | 0 | 0 | 0,006 | 0,02 | 0,06 | 0,13 | 0,155 |

La deuxième moitié est symétrique, de $0,25\,T$ à $0,5\,T$.

${PH.graphe({x: [0, 0.5, 0.1, "t / T"], y: [0, 0.2, 0.05, "i"], c: [[[[0, 0], [0.1, 0], [0.13, 0.002], [0.15, 0.006], [0.175, 0.022], [0.2, 0.062], [0.225, 0.133], [0.25, 0.155], [0.275, 0.133], [0.3, 0.062], [0.325, 0.022], [0.35, 0.006], [0.37, 0.002], [0.4, 0], [0.5, 0]], "r"]], p: [[0.15, 0.006, ""], [0.175, 0.022, ""], [0.2, 0.062, ""], [0.225, 0.133, ""], [0.25, 0.155, ""], [0.275, 0.133, ""], [0.3, 0.062, ""], [0.325, 0.022, ""], [0.35, 0.006, ""]], l: "Le courant ne passe que lorsque la tension dépasse environ 0,6 V."})}

Le courant n'a donc **pas** la forme d'une sinusoïde : il est presque nul au début et à la fin de la demi-période, et forme un pic étroit au milieu.
`});
