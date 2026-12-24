LY.page({id: "s2-03", cours: LY.R`
# Qui décide de la place des plantes ?
En Tunisie, la végétation change du nord au sud, parce que les **pluies** diminuent et que les **températures** augmentent.

- Au nord-ouest, très arrosé : forêts de chêne zeen et de chêne-liège.
- Sur la Dorsale et les hauteurs du centre : pin d’Alep, chêne vert.
- Au centre, plus sec : steppes à alfa et à armoise.
- Au sud : végétation désertique, très clairsemée.

> Une plante qui ne vit que sous un climat précis est une **espèce indicatrice** de ce climat. Le chêne zeen indique un climat humide, l’alfa un climat aride.

# L’étage bioclimatique
Un **étage bioclimatique** est une zone définie par un climat et par les végétaux qui lui correspondent. La pluie seule ne suffit pas pour le délimiter : avec la même pluie, un lieu plus chaud est plus sec, car l’eau s’évapore davantage.

# Le quotient d’Emberger
Emberger réunit la pluie et la température dans un seul nombre :

$$Q=\frac{2000\,P}{M^2-m^2}$$

- $P$ : pluie totale de l’année, en mm.
- $M$ : moyenne des maxima du mois le plus chaud, en kelvins.
- $m$ : moyenne des minima du mois le plus froid, en kelvins.

! Je convertis toujours les températures avant de calculer : $T(K)=t(°C)+273$.

<figure style="overflow-x:auto"><svg viewBox="0 0 600 270" style="max-width:600px;min-width:500px" role="img" aria-label="Les étages selon le quotient Q, et trois villes calculées dans l’activité ci-dessous."><rect x="20" y="230" width="70" height="30" fill="#c2185b" stroke="#fff"/><text x="102" y="250" text-anchor="start" fill="#2b2350" style="font:600 14px system-ui">Saharien inférieur</text><text x="430" y="250" text-anchor="end" fill="#2b2350" style="font:600 14px system-ui">Q &lt; 5</text><rect x="20" y="200" width="70" height="30" fill="#d98fb0" stroke="#fff"/><text x="102" y="220" text-anchor="start" fill="#2b2350" style="font:600 14px system-ui">Saharien supérieur</text><text x="430" y="220" text-anchor="end" fill="#2b2350" style="font:600 14px system-ui">5 &lt; Q &lt; 10</text><rect x="20" y="170" width="70" height="30" fill="#e8743b" stroke="#fff"/><text x="102" y="190" text-anchor="start" fill="#2b2350" style="font:600 14px system-ui">Aride inférieur</text><text x="430" y="190" text-anchor="end" fill="#2b2350" style="font:600 14px system-ui">10 &lt; Q &lt; 25</text><rect x="20" y="140" width="70" height="30" fill="#f3b13c" stroke="#fff"/><text x="102" y="160" text-anchor="start" fill="#2b2350" style="font:600 14px system-ui">Aride supérieur</text><text x="430" y="160" text-anchor="end" fill="#2b2350" style="font:600 14px system-ui">25 &lt; Q &lt; 35</text><rect x="20" y="110" width="70" height="30" fill="#f6dd6b" stroke="#fff"/><text x="102" y="130" text-anchor="start" fill="#2b2350" style="font:600 14px system-ui">Semi-aride inférieur</text><text x="430" y="130" text-anchor="end" fill="#2b2350" style="font:600 14px system-ui">35 &lt; Q &lt; 50</text><rect x="20" y="80" width="70" height="30" fill="#bfe0a0" stroke="#fff"/><text x="102" y="100" text-anchor="start" fill="#2b2350" style="font:600 14px system-ui">Semi-aride supérieur</text><text x="430" y="100" text-anchor="end" fill="#2b2350" style="font:600 14px system-ui">50 &lt; Q &lt; 70</text><rect x="20" y="50" width="70" height="30" fill="#5cae6c" stroke="#fff"/><text x="102" y="70" text-anchor="start" fill="#2b2350" style="font:600 14px system-ui">Subhumide</text><text x="430" y="70" text-anchor="end" fill="#2b2350" style="font:600 14px system-ui">70 &lt; Q &lt; 110</text><rect x="20" y="20" width="70" height="30" fill="#2f7fc1" stroke="#fff"/><text x="102" y="40" text-anchor="start" fill="#2b2350" style="font:600 14px system-ui">Humide</text><text x="430" y="40" text-anchor="end" fill="#2b2350" style="font:600 14px system-ui">110 &lt; Q &lt; 150</text><path d="M478 65L448.0 65.0" stroke="#d64545" stroke-width="2.4" fill="none" /><path d="M442 65L450.1 68.9L450.1 61.1z" fill="#d64545"/><text x="484" y="70" text-anchor="start" fill="#d64545" style="font:600 14px system-ui">Bizerte 96,3</text><path d="M478 155L448.0 155.0" stroke="#d64545" stroke-width="2.4" fill="none" /><path d="M442 155L450.1 158.9L450.1 151.1z" fill="#d64545"/><text x="484" y="160" text-anchor="start" fill="#d64545" style="font:600 14px system-ui">Kairouan 30,7</text><path d="M478 215L448.0 215.0" stroke="#d64545" stroke-width="2.4" fill="none" /><path d="M442 215L450.1 218.9L450.1 211.1z" fill="#d64545"/><text x="484" y="220" text-anchor="start" fill="#d64545" style="font:600 14px system-ui">Remada 7,4</text></svg><figcaption>Les étages selon le quotient Q, et trois villes calculées dans l’activité ci-dessous.</figcaption></figure>

? Méthode : 1) je lis $P$ ; 2) je cherche le plus grand maximum et le plus petit minimum de l’année ; 3) je convertis en kelvins ; 4) je calcule $M^2-m^2=(M-m)(M+m)$ ; 5) je calcule $Q$ et je lis l’étage.

> Plus $Q$ est grand, plus le climat est humide. Plus $Q$ est petit, plus il est sec.
`, ex: LY.R`
# = Exercices intégrés et activités

# Activité 1 | 114 | Quotient de Bizerte, Kairouan et Remada
Ce chapitre n’a pas de page d’exercices : voici le corrigé de son activité de calcul, avec les données des pages 115 et 116.

**Bizerte** : $P=653$ mm, $M=30,9+273=303,9$ K (août), $m=7,7+273=280,7$ K (janvier).

$$M^2-m^2=(303,9-280,7)\times(303,9+280,7)=23,2\times584,6\approx13\,563$$

$$Q=\frac{2000\times653}{13\,563}\approx96,3$$

Comme $70<Q<110$, Bizerte est dans l’étage **subhumide**.

**Kairouan** : $P=298$ mm, $M=37,6+273=310,6$ K (juillet), $m=4,6+273=277,6$ K (janvier).

$$M^2-m^2=33\times588,2\approx19\,411\qquad Q=\frac{2000\times298}{19\,411}\approx30,7$$

Comme $25<Q<35$, Kairouan est dans l’étage **aride supérieur**.

**Remada** : $P=70$ mm, $M=37,4+273=310,4$ K (juillet), $m=5,2+273=278,2$ K (janvier).

$$M^2-m^2=32,2\times588,6\approx18\,953\qquad Q=\frac{2000\times70}{18\,953}\approx7,4$$

Comme $5<Q<10$, Remada est dans l’étage **saharien supérieur**.

# Activité 2 | 114 | Séries de végétation de Bizerte et Kairouan
Je lis la ligne de chaque étage dans le tableau de la page 116.

- **Bizerte (subhumide)** : chêne-liège ; olivier sauvage et lentisque, avec ou sans caroubier ; chêne vert, seul ou associé au pin d’Alep.
- **Kairouan (aride supérieur)** : une seule croix, dans la dernière colonne, celle du **pin d’Alep** associé au **genévrier de Phénicie**.

Du subhumide à l’aride, le nombre d’espèces d’arbres diminue nettement.
`});
