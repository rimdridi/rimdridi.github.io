/* The alphabet: K to O : Wonderland Junior A, p. 10 to 11 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  book: "Wonderland Junior A",
  u: "Starter: The alphabet",
  t: "The alphabet: K to O",
  p: "10 to 11",
  bg: "sea",
  talk: [
    ["Adam", "Where is my key?", "أين مفتاحي؟"],
    ["Yasmine", "K is for key. Look in the notebook!", "حرف K لكلمة key. أنظر في الكرّاس!"],
    ["Adam", "No key. N is for notebook!", "لا مفتاح. حرف N لكلمة notebook!"],
    ["Yasmine", "Is it with the octopus?", "هل هو مع الأخطبوط؟"],
    ["Adam", "An octopus? In my notebook?", "أخطبوط؟ في كرّاسي؟"],
    ["Yasmine", "Yes! It's a picture. And here is the key!", "نعم! إنّها صورة. وهذا المفتاح!"]],
  words: [
    ["🔑", "key", "مفتاح"],
    ["🍋", "lemon", "ليمونة"],
    ["🐭", "mouse", "فأر"],
    ["📓", "notebook", "كرّاس"],
    ["🐙", "octopus", "أخطبوط"],
    ["🦁", "lion", "أسد"]],
  say: [
    ["🔑", "K is for key.", "حرف K في كلمة key (مفتاح)."],
    ["🍋", "L is for lemon.", "حرف L في كلمة lemon (ليمونة)."],
    ["🐭", "M is for mouse.", "حرف M في كلمة mouse (فأر)."],
    ["📓", "N is for notebook.", "حرف N في كلمة notebook (كرّاس)."],
    ["🐙", "O is for octopus.", "حرف O في كلمة octopus (أخطبوط)."],
    ["🔠", "I can say the letters.", "أستطيع أن أقول الحروف."]],
  text: {t: "The little mouse", parts: [
    "Look at the mouse. M is for mouse.",
    "The mouse has got a yellow lemon. L is for lemon.",
    "The mouse has got a key, too. K is for key."],
    qa: [["What animal is it?", "It's a mouse."], ["What colour is the lemon?", "It's yellow."], ["What letter is for key?", "K is for key."]]},
  gram: [
    "Big letters and small letters",
    [["Big", "Small", "Word"], ["K", "k", "key"], ["L", "l", "lemon"], ["M", "m", "mouse"], ["N", "n", "notebook"], ["O", "o", "octopus"]],
    "الحروف K و O لها نفس الشكل كبيرةً وصغيرةً تقريبًا: K k, O o. أمّا L و M و N فيتغيّر شكلها: l, m, n."],
  sound: ["كلمة key تُنطق «كي»، وحرف o في octopus قصير مفتوح.",[["key", "bee",true], ["mouse", "house",true], ["lemon", "notebook",false]]],
  rhyme: ["Little mouse, little mouse,", "Take the key, run to the house!", "Put the lemon in your cup,", "Drink it slowly, drink it up!"],
  pair: [
    ["What letter is it? K, a…", "It's K. K is for key."],
    ["What word begins with L?", "Lemon!"],
    ["Can you spell it?", "Yes: m - o - u - s - e."]],
  write: ["Copy the letters and write three words.", "أنقل الحروف الكبيرة والصغيرة ثمّ أكتب ثلاث كلمات.", "Kk, Ll, Mm: key, lemon, mouse"],
  sort: ["Big letter or small letter?",["Big letter", "Small letter"], [["K", "Big letter"], ["l", "Small letter"], ["M", "Big letter"], ["n", "Small letter"], ["O", "Big letter"], ["kl", "Small letter"]]],
  points: ["Kk: key [[مفتاح]]", "Ll: lemon [[ليمونة]]", "Mm: mouse [[فأر]]", "Nn: notebook [[كرّاس]]", "Oo: octopus [[أخطبوط]]", "A name begins with a big letter: Adam, Lina [[الاسم يبدأ بحرف كبير]]"],
  quiz: [
    ["Mouse begins with N.",false,"M is for mouse."],
    ["Octopus begins with O.",true,"O is for octopus."],
    ["The small letter of L is l.",true,"L, l"],
    ["Key begins with K.",true,"K is for key."],
    ["M comes after N.",false,"K, L, M, N, O"],
    ["A lemon is an animal.",false,"A lemon is a fruit."]],
  fill: [["K is for", "key", "."], ["M is for", "mouse", "."], ["O is for", "octopus", "."]],
  tf: [
    ["The mouse has got a lemon.",true,"“The mouse has got a yellow lemon.”"],
    ["The lemon is green.",false,"It's yellow."],
    ["K is for key.",true,"“K is for key.”"]],
  mcq: [
    ["Which word begins with L?",["key", "lemon", "notebook"],1,"L is for lemon."],
    ["What is the small letter of N?",["n", "m", "o"],0,"N and n"],
    ["What comes after M?",["K", "L", "N"],2,"K, L, M, N, O"]],
  drill: [
    ["Letters", "10", [
      ["🔑", "K is for ___.",["key", "lemon", "mouse"],0],
      ["🍋", "L is for ___.",["lemon", "mouse", "notebook"],0],
      ["🐭", "M is for ___.",["mouse", "notebook", "octopus"],0],
      ["📓", "N is for ___.",["notebook", "octopus", "key"],0],
      ["🐙", "O is for ___.",["octopus", "key", "lemon"],0],
      ["🔑", "The small letter of K is ___.",["k", "m", "n"],0]]],
    ["Words", "11", [
      ["🔑", "___ey",["k", "l", "n"],0],
      ["🍋", "___emon",["m", "l", "o"],1],
      ["🐭", "___ouse",["n", "o", "m"],2],
      ["📓", "___otebook",["n", "m", "k"],0],
      ["🐙", "___ctopus",["l", "o", "m"],1],
      ["🍋", "What's this?",["key", "mouse", "lemon"],2]]]]
});
