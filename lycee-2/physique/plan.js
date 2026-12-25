/* Physique : liste des chapitres [id, titre, sous-titre]. `de` = numéro du premier chapitre de la partie. */
LY.matiere({id: "physique", nom: "Physique", icone: "⚡", c: "#a3440b", sections: "Sciences",
  sous: "Circuits électriques, forces, énergie, lumière et Univers : la leçon, puis les exercices corrigés.",
  tomes: [
    {court: "", de: 1, titre: "Partie 1 : les circuits électriques", ch: [
      ["c01", "Puissance et énergie électrique", "P = U·I, E = P·Δt, wattmètre, récepteurs actifs et passifs"],
      ["c02", "Conductibilité électrique", "Conducteurs, isolants et semi-conducteurs"],
      ["c03", "Récepteurs passifs (1)", "Caractéristique, loi d’Ohm, code des couleurs, puissance"],
      ["c04", "Récepteurs passifs (2)", "Associations de résistors, loi de Joule"],
      ["c05", "Récepteurs actifs", "Moteur, électrolyseur, force contre-électromotrice"],
      ["c06", "Le dipôle générateur", "Force électromotrice, résistance interne, rendement"],
      ["c07", "Adaptation : loi de Pouillet", "Point de fonctionnement d’un circuit"],
      ["c08", "Le courant alternatif", "Période, fréquence, valeur efficace, redressement"]]},
    {court: "", de: 9, titre: "Partie 2 : forces, mouvement et pression", ch: [
      ["c09", "Systèmes et interactions mécaniques", "Système, forces intérieures et extérieures"],
      ["c10", "Équilibre d’un solide soumis à trois forces", "Conditions d’équilibre, plan incliné"],
      ["c11", "Équilibre d’un solide mobile autour d’un axe fixe", "Moment d’une force, théorème des moments"],
      ["c12", "Mouvement du point matériel", "Trajectoire, vitesse, mouvements rectilignes et circulaires"],
      ["c13", "Pression en un point d’un liquide", "Principe de l’hydrostatique"],
      ["c14", "Poussée d’Archimède", "Corps immergés et corps flottants"]]},
    {court: "", de: 15, titre: "Partie 3 : l’énergie", ch: [
      ["c15", "Énergie cinétique", "Masse, vitesse et énergie"],
      ["c16", "Énergie potentielle", "Énergie potentielle de pesanteur et élastique"],
      ["c17", "Énergie thermique", "Température, chaleur, transferts thermiques"],
      ["c18", "Travail et puissance", "Travail d’une force, puissance mécanique"]]},
    {court: "", de: 19, titre: "Partie 4 : la lumière", ch: [
      ["c19", "Réflexion de la lumière", "Lois de la réflexion, miroir plan"],
      ["c20", "Réfraction de la lumière", "Lois de Descartes, réflexion totale, dispersion"]]},
    {court: "", de: 21, titre: "Partie 5 : l’Univers", ch: [
      ["c21", "Gravitation universelle", "Loi de Newton, mouvement des astres, marées"],
      ["c22", "Pression atmosphérique", "Torricelli, baromètres, altitude et météo"]]}]});
