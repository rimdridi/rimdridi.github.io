/* The alphabet: P to T : Wonderland Junior A, p. 12 to 13 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  book: "Wonderland Junior A",
  u: "Starter: The alphabet",
  t: "The alphabet: P to T",
  p: "12 to 13",
  bg: "palace",
  talk: [
    ["Lina", "I'm the queen! Q is for queen.", "أنا الملكة! حرف Q لكلمة queen."],
    ["Sam", "Hello, queen! Where's your ring?", "مرحبا يا ملكة! أين خاتمك؟"],
    ["Lina", "Oh no! My ring!", "يا إلهي! خاتمي!"],
    ["Sam", "Look at the parrot in the tree.", "أنظري إلى الببّغاء في الشجرة."],
    ["Lina", "P is for parrot… and R is for ring!", "حرف P لكلمة parrot… وحرف R لكلمة ring!"],
    ["Sam", "Thank you, parrot!", "شكرًا أيّها الببّغاء!"]],
  words: [
    ["🦜", "parrot", "ببّغاء"],
    ["👑", "queen", "ملكة"],
    ["💍", "ring", "خاتم"],
    ["☀️", "sun", "شمس"],
    ["🌳", "tree", "شجرة"],
    ["🐯", "tiger", "نمر"]],
  say: [
    ["🦜", "P is for parrot.", "حرف P في كلمة parrot (ببّغاء)."],
    ["👑", "Q is for queen.", "حرف Q في كلمة queen (ملكة)."],
    ["💍", "R is for ring.", "حرف R في كلمة ring (خاتم)."],
    ["☀️", "S is for sun.", "حرف S في كلمة sun (شمس)."],
    ["🌳", "T is for tree.", "حرف T في كلمة tree (شجرة)."],
    ["🔠", "I can say the letters.", "أستطيع أن أقول الحروف."]],
  text: {t: "The queen and the parrot", parts: [
    "This is a queen. She has got a ring. R is for ring.",
    "Look at the sun and the tree. S is for sun. T is for tree.",
    "A parrot is in the tree. It says: “Hello, queen!”"],
    qa: [["What has the queen got?", "A ring."], ["Where is the parrot?", "It's in the tree."], ["What does the parrot say?", "“Hello, queen!”"]]},
  gram: [
    "Big letters and small letters",
    [["Big", "Small", "Word"], ["P", "p", "parrot"], ["Q", "q", "queen"], ["R", "r", "ring"], ["S", "s", "sun"], ["T", "t", "tree"]],
    "بعد حرف q نكتب دائمًا u في كلمات درسنا: queen. وننتبه: p و q متعاكسان، فالخطّ في p على اليسار وفي q على اليمين."],
  sound: ["الحرفان qu في queen يُنطقان «كو» بسرعة. وحرف p نفخة خفيفة ليست باءً.",[["sun", "run",true], ["tree", "three",true], ["ring", "queen",false]]],
  rhyme: ["Sun, sun, in the sky,", "Parrot, parrot, fly up high!", "Take the ring from the tree,", "Give it to the queen for me!"],
  pair: [
    ["What letter is it? P, a…", "It's P. P is for parrot."],
    ["What word begins with Q?", "Queen!"],
    ["Can you spell it?", "Yes: r - i - n - g."]],
  write: ["Copy the letters and write three words.", "أنقل الحروف الكبيرة والصغيرة ثمّ أكتب ثلاث كلمات.", "Pp, Qq, Rr: parrot, queen, ring"],
  sort: ["Big letter or small letter?",["Big letter", "Small letter"], [["P", "Big letter"], ["q", "Small letter"], ["R", "Big letter"], ["s", "Small letter"], ["T", "Big letter"], ["pq", "Small letter"]]],
  points: ["Pp: parrot [[ببّغاء]]", "Qq: queen [[ملكة]]", "Rr: ring [[خاتم]]", "Ss: sun [[شمس]]", "Tt: tree [[شجرة]]", "A name begins with a big letter: Adam, Lina [[الاسم يبدأ بحرف كبير]]"],
  quiz: [
    ["Queen begins with Q.",true,"Q is for queen."],
    ["Sun begins with T.",false,"S is for sun."],
    ["The small letter of R is r.",true,"R, r"],
    ["S comes after R.",true,"P, Q, R, S, T"],
    ["Ring begins with P.",false,"R is for ring."],
    ["A parrot is a tree.",false,"A parrot is a bird."]],
  fill: [["P is for", "parrot", "."], ["R is for", "ring", "."], ["T is for", "tree", "."]],
  tf: [
    ["The queen has got a ring.",true,"“She has got a ring.”"],
    ["The parrot is in the bag.",false,"It's in the tree."],
    ["S is for sun.",true,"“S is for sun.”"]],
  mcq: [
    ["Which word begins with Q?",["parrot", "queen", "sun"],1,"Q is for queen."],
    ["What is the small letter of S?",["s", "r", "t"],0,"S and s"],
    ["What comes after R?",["P", "Q", "S"],2,"P, Q, R, S, T"]],
  drill: [
    ["Letters", "12", [
      ["🦜", "P is for ___.",["parrot", "queen", "ring"],0],
      ["👑", "Q is for ___.",["queen", "ring", "sun"],0],
      ["💍", "R is for ___.",["ring", "sun", "tree"],0],
      ["☀️", "S is for ___.",["sun", "tree", "parrot"],0],
      ["🌳", "T is for ___.",["tree", "parrot", "queen"],0],
      ["🦜", "The small letter of P is ___.",["p", "r", "s"],0]]],
    ["Words", "13", [
      ["🦜", "___arrot",["p", "q", "t"],0],
      ["👑", "___ueen",["p", "q", "r"],1],
      ["💍", "___ing",["s", "t", "r"],2],
      ["☀️", "___un",["s", "r", "p"],0],
      ["🌳", "___ree",["q", "t", "s"],1],
      ["☀️", "What's this?",["ring", "tree", "sun"],2]]]]
});
