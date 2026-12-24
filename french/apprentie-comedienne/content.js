/* Apprentie comédienne : le texte est dans le manuel, p. 11 et 12, et n'est pas recopié ici. « Le premier pain » est un texte original. */
{
const nass = FR.typo({
  title: "Le premier pain", short: "Le premier pain",
  parts: [
    ["Le début", "Il est quatre heures du matin. La ville dort encore, mais une lumière brille dans la boulangerie de monsieur Salah. Yassine, seize ans, porte un tablier blanc trop grand pour lui. C’est son premier jour de travail. Le jeune apprenti a un peu peur."],
    ["La suite", "« À toi ! » dit le boulanger. Yassine pétrit la pâte. Elle colle à ses doigts ! Il recommence une fois, deux fois. Enfin, la boule devient lisse. L’apprenti la pose sur une longue pelle et la glisse dans le four. Puis il attend. Soudain, une bonne odeur remplit la boulangerie."],
    ["La fin", "Monsieur Salah ouvre le four et sourit : le pain est doré et bien gonflé. À six heures, une vieille dame entre et achète ce pain. « Il sent bon ! » dit-elle. Le garçon rougit. Ce matin, il est le plus heureux des boulangers."]
  ],
  qa: [["Où et quand se passe l’histoire ?", "Dans une boulangerie, très tôt le matin."], ["Pourquoi Yassine a-t-il un peu peur ?", "Parce que c’est son premier jour de travail."], ["Pourquoi recommence-t-il à pétrir la pâte ?", "Parce qu’elle colle à ses doigts."], ["« Elle colle à ses doigts » : que remplace le pronom « elle » ?", "Il remplace « la pâte »."], ["Trouve trois groupes de mots qui remplacent « Yassine ».", "Le jeune apprenti, l’apprenti, le garçon."], ["Pourquoi le garçon rougit-il à la fin ?", "Il est ému et fier : une cliente aime son pain."]]
});
const mots = FR.typo([
  ["une apprentie", "nom féminin", "Une personne qui apprend un métier.", "L’apprentie coiffeuse regarde sa patronne."],
  ["une réplique", "nom féminin", "Une phrase dite par un acteur.", "Sami a oublié sa réplique."],
  ["immobile", "adjectif", "Qui ne bouge pas.", "Le chat reste immobile devant la souris."],
  ["un bruissement", "nom masculin", "Un bruit léger et continu.", "J’entends le bruissement des feuilles."],
  ["enfler", "verbe", "Grossir, devenir plus fort.", "Mon doigt enfle après la piqûre."],
  ["s’embuer", "verbe", "Se remplir de larmes (pour les yeux).", "Ses yeux s’embuent quand son ami part."]
]);
const qa = FR.typo([
  ["Quel métier Joséphine apprend-elle ?", "Elle apprend le métier de comédienne : elle joue des rôles au théâtre."],
  ["Où est-elle au début du texte ?", "Elle est sur la scène, devant le public. La pièce est finie."],
  ["Pourquoi ne voit-elle pas tout de suite que les gens applaudissent ?", "La salle est dans le noir : la lumière revient seulement après."],
  ["L’auteur utilise le mot « comme » pour comparer. À quoi compare-t-il Joséphine quand elle ne bouge pas ?", "À une statue."],
  ["Trouve deux mots ou groupes de mots qui annoncent une surprise.", "« Tout à coup » et « brusquement ». On peut dire aussi « soudain »."],
  ["À la fin, Joséphine a envie de pleurer. Est-elle triste ? Explique.", "Non, elle est très heureuse et émue, parce que le public a aimé son travail."]]);
const langue = FR.typo(`<p>J’observe : <span class="k">Joséphine</span> joue une pièce. <span class="k">La jeune actrice</span> est émue. <span class="k">Elle</span> salue le public.</p><p>Ces trois groupes parlent de la même personne.</p><table class="tbl"><tr><th>Le groupe</th><th>Sa forme</th><th>Autres exemples</th></tr><tr><td>Joséphine</td><td>nom propre (avec une majuscule)</td><td>Yassine, Tunis, la Tunisie</td></tr><tr><td>la jeune actrice</td><td>déterminant + nom commun (ici avec un adjectif)</td><td>un pain, les gens, le boulanger</td></tr><tr><td>elle</td><td>pronom personnel</td><td>je, tu, il, nous, vous, ils, elles</td></tr></table><p>Le <b>déterminant</b> se place devant le nom : <b>le</b> four, <b>une</b> pelle, <b>des</b> clients.</p><p>Le <b>pronom</b> remplace un nom. Il prend le même genre et le même nombre : la pâte → <b>elle</b> ; les clients → <b>ils</b>.</p>`);
window.LESSON = FR.typo({
  short: "Apprentie comédienne",
  sheets: [["Fiche résumé en couleurs", "fiche-1.html"], ["Fiche d’exercices en couleurs", "fiche-2.html"], ["Fiche de lecture : texte et questions", "fiche-3.html"]],
  nass,
  prep: {qa, mots, langue: ["le groupe nominal et le pronom", langue], machine: {items: [["Joséphine salue.", ["Elle", "Il", "Ils"], 0, "est heureuse."], ["Les acteurs sont là.", ["Il", "Ils", "Elles"], 1, "saluent."], ["J’achète", ["le", "la", "les"], 1, "farine."], ["La pâte colle.", ["Elle", "Il", "Elles"], 0, "est molle."], ["Le boulanger rit.", ["Elle", "Il", "Ils"], 1, "est content."], ["Karim et moi lisons.", ["Vous", "Ils", "Nous"], 2, "aimons ce livre."]]}},
  cours: [
    ["Avant de lire", QR.card([["Titre", "Apprentie comédienne"], ["D’après", "Anne Mirman, « Marinier cherche marinière »"], ["Mon livre", "<b>Un pas de plus vers le collège</b>, module 1, texte n° 1, pages 11 et 12"], ["Mon cahier", "Cahier d’activités, pages 4 à 6, 9 et 10"]]) + `<p class="tip">📕 J’ouvre mon livre à la page 11. Je regarde seulement le titre et l’image, puis je réponds.</p><ol><li>Où est la jeune fille ?</li><li>Qui sont les personnes en bas de l’image ? Que font-elles ?</li><li>À mon avis, que va-t-il se passer ?</li></ol><p>J’écris mes idées sur une feuille. Après la lecture, je vérifie : est-ce que j’ai bien deviné ?</p>`],
    ["Les mots du texte", `<p>Je cherche chaque mot dans mon livre et je lis la phrase où il se trouve. Ensuite, je lis notre phrase.</p>` + QR.words(mots.map(r => [r[0] + " " + FR.dire(r[0]), ...r.slice(1)]))],
    ["Je lis et je comprends", `<ol><li><b>Première lecture :</b> je lis tout le texte en silence, sans m’arrêter.</li><li><b>Deuxième lecture :</b> je relis et je souligne au crayon les mots difficiles.</li><li><b>Troisième lecture :</b> je lis à voix haute, avec expression.</li></ol><p>Je réponds d’abord sur mon cahier, puis je clique sur la question pour comparer.</p>` + QR.qa(qa.map(([q, a], i) => [`${i + 1}. ${q}`, a]))],
    ["Je lis un autre texte : « Le premier pain »", `<p>Cette histoire parle aussi d’un premier jour de travail. Elle a trois parties : <b>le début</b>, <b>la suite</b> et <b>la fin</b>.</p>` + FR.dire(nass.parts.map(p => p[1]).join(" "), "J’écoute le texte") + QR.text(nass) + QR.qa(nass.qa.map(([q, a], i) => [`${i + 1}. ${q}`, a]))],
    ["La langue : le groupe nominal et le pronom", langue],
    ["J’écris sans répéter", `<p>Je compare ces deux textes :</p><div class="grid2"><p class="tip">❌ <b>Sonia</b> arrive au garage. <b>Sonia</b> met sa salopette. <b>Sonia</b> répare un moteur.</p><p class="tip">✅ <b>Sonia</b> arrive au garage. <b>Elle</b> met sa salopette. <b>La jeune mécanicienne</b> répare un moteur.</p></div><p><b>À moi d’écrire :</b> je raconte en 5 ou 6 phrases le premier jour de travail d’un personnage.</p><ol><li>Je choisis un métier et un prénom.</li><li>Le début : où et quand ? Que ressent le personnage ?</li><li>La suite : que fait-il ? Quel problème rencontre-t-il ?</li><li>La fin : comment l’histoire se termine-t-elle ?</li></ol><p>Des mots pour m’aider :</p><ul class="bank2"><li>un tablier</li><li>un outil</li><li>un client</li><li>réussir</li><li>fier, fière</li><li>soudain</li></ul><p><b>Je relis mon texte :</b></p><ul><li>☐ Mon histoire a un début, une suite et une fin.</li><li>☐ J’ai remplacé le prénom par un pronom ou un groupe nominal.</li><li>☐ J’ai mis les majuscules et les points.</li></ul><p>Un exemple de texte se trouve dans la correction, à l’exercice 6.</p>`]
  ],
  recap: {
    points: ["Un récit a trois parties : le début, la suite et la fin.", "Un nom propre commence par une majuscule : Joséphine, Tunis.", "Un déterminant se place devant un nom : la scène, un rideau.", "Un pronom personnel remplace un nom : Joséphine → elle.", "Pour ne pas répéter un prénom, j’utilise un pronom ou un autre groupe nominal.", "« Soudain », « tout à coup » et « brusquement » annoncent une surprise."],
    cards: [["Quel métier Joséphine apprend-elle ?", "comédienne"], ["Comment appelle-t-on une phrase dite par un acteur ?", "une réplique"], ["Quel mot veut dire « qui ne bouge pas » ?", "immobile"], ["Quel pronom remplace « les clients » ?", "ils"], ["Quel mot se place devant un nom ?", "un déterminant"], ["Donne un mot qui a le même sens que « tout à coup ».", "soudain"]],
    quiz: [["Joséphine joue au théâtre.", true, "Elle apprend le métier de comédienne."], ["À la fin, Joséphine pleure parce qu’elle est triste.", false, "Elle est émue et heureuse."], ["Dans « le rideau », le mot « le » est un déterminant.", true, "Il est placé devant le nom « rideau »."], ["Le pronom « elle » peut remplacer « le boulanger ».", false, "« Le boulanger » est masculin : on dit « il »."], ["« Yassine » est un nom commun.", false, "C’est un nom propre, avec une majuscule."], ["« Enfler » veut dire « grossir ».", true, "Un bruit qui enfle devient plus fort."]]
  },
  simT: "Je voyage dans le texte", stepsT: "Les moments de l’histoire",
  steps: [
    {e: "🎭", d: "", t: "La pièce est finie", x: "L’apprentie comédienne a dit sa dernière phrase.", bg: "scene"},
    {e: "🤫", d: "", t: "Le silence", x: "Personne ne parle. Joséphine ne bouge pas.", bg: "scene"},
    {e: "👂", d: "", t: "Un bruit étrange", x: "Elle ne sait pas d’où il vient. Il devient plus fort.", bg: "scene"},
    {e: "👏", d: "", t: "La surprise", x: "Elle comprend enfin : le public applaudit !", bg: "scene"},
    {e: "💡", d: "", t: "La lumière revient", x: "Joséphine découvre les visages contents des spectateurs.", bg: "salle"},
    {e: "🥹", d: "", t: "L’émotion", x: "Elle salue plusieurs fois. Elle est très heureuse.", bg: "salle"}],
  sort: {t: "Nom propre, groupe nominal ou pronom ?", bins: ["Nom propre", "Déterminant + nom", "Pronom personnel"], items: [["Joséphine", "Nom propre"], ["Tunis", "Nom propre"], ["le boulanger", "Déterminant + nom"], ["une réplique", "Déterminant + nom"], ["elle", "Pronom personnel"], ["nous", "Pronom personnel"]]},
  words: [["une apprentie", "une personne qui apprend un métier"], ["une réplique", "une phrase dite par un acteur"], ["immobile", "qui ne bouge pas"], ["un bruissement", "un bruit léger et continu"], ["enfler", "grossir, devenir plus fort"], ["s’embuer", "se remplir de larmes"]],
  memo: ["Joséphine → la jeune actrice → elle", "Je remplace le prénom pour ne pas le répéter."],
  exercises: [
    {type: "match", title: "Je relie chaque mot à son sens", items: [["immobile", "qui ne bouge pas"], ["une réplique", "une phrase dite par un acteur"], ["enfler", "grossir"]]},
    {type: "order", title: "Je mets l’histoire de Joséphine dans l’ordre", items: ["Joséphine dit sa dernière phrase.", "Elle entend un bruit étrange.", "Elle comprend que le public applaudit.", "Elle salue, très émue."], notes: ["le début", "la suite", "la suite", "la fin"]},
    {type: "fill", title: "Je complète avec le bon pronom", items: [["Joséphine est contente.", "Elle", "salue le public."], ["Les spectateurs se lèvent.", "Ils", "applaudissent."], ["Mon frère et moi aimons le théâtre.", "Nous", "y allons souvent."]]},
    {type: "tf", title: "Vrai ou faux ? Je relis « Le premier pain »", items: [["Yassine travaille dans un théâtre.", false, "Il travaille dans une boulangerie."], ["Le jeune apprenti pétrit la pâte plusieurs fois.", true, "La pâte colle à ses doigts, alors il recommence."], ["Une vieille dame achète le pain.", true, "Elle dit que le pain sent bon."]]},
    {type: "mcq", title: "Je choisis la bonne réponse", items: [{q: "Dans « la scène », le mot « la » est :", opts: ["un nom", "un déterminant", "un pronom"], a: 1, why: "Il est placé devant le nom « scène »."}, {q: "Quel groupe peut remplacer « Joséphine » ?", opts: ["la jeune actrice", "le boulanger", "les spectateurs"], a: 0, why: "Joséphine est une fille : le groupe est au féminin singulier."}, {q: "Quel est le nom propre ?", opts: ["théâtre", "rideau", "Yassine"], a: 2, why: "Il commence par une majuscule."}]},
    {type: "open", title: "Je réponds et j’écris", items: [["Quel métier voudrais-tu apprendre ? Pourquoi ?", "Réponse possible : Je voudrais être vétérinaire, parce que j’aime soigner les animaux."], ["Réécris sans répéter : « Karim ouvre la boutique. Karim range les fruits. »", "Réponse possible : Karim ouvre la boutique. Il range les fruits."], ["Raconte le premier jour de travail d’un personnage (5 ou 6 phrases, sur ton cahier).", "Réponse possible : Ce matin, Sonia arrive au garage. Elle met sa salopette bleue. La jeune mécanicienne est inquiète, car une voiture ne démarre pas. Soudain, elle trouve la panne : un fil est débranché. Elle le remet et le moteur tourne ! Son patron la félicite et Sonia est très fière."]]}]
});
}
