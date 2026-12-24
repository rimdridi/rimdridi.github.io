/* The alphabet: F to J : Wonderland Junior A, p. 8 to 9 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  book: "Wonderland Junior A",
  u: "Starter: The alphabet",
  t: "The alphabet: F to J",
  p: "8 to 9",
  bg: "garden",
  talk: [
    ["Lina", "Look, Sam! A big hat.", "أنظر يا سام! قبّعة كبيرة."],
    ["Sam", "H is for hat!", "حرف H لكلمة hat!"],
    ["Lina", "Oh! An insect in the hat.", "أوه! حشرة في القبّعة."],
    ["Sam", "I is for insect.", "حرف I لكلمة insect."],
    ["Lina", "And where is my jelly?", "وأين حلوى الجيلي؟"],
    ["Sam", "Look at the goat!", "أنظري إلى الماعز!"]],
  words: [
    ["🐟", "fish", "سمكة"],
    ["🐐", "goat", "ماعز"],
    ["👒", "hat", "قبّعة"],
    ["🐞", "insect", "حشرة"],
    ["🍮", "jelly", "جيلي"],
    ["🦛", "hippo", "فرس النهر"]],
  say: [
    ["🐟", "F is for fish.", "حرف F في كلمة fish (سمكة)."],
    ["🐐", "G is for goat.", "حرف G في كلمة goat (ماعز)."],
    ["👒", "H is for hat.", "حرف H في كلمة hat (قبّعة)."],
    ["🐞", "I is for insect.", "حرف I في كلمة insect (حشرة)."],
    ["🍮", "J is for jelly.", "حرف J في كلمة jelly (جيلي)."],
    ["🔠", "I can say the letters.", "أستطيع أن أقول الحروف."]],
  text: {t: "The goat and the hat", parts: [
    "This is a goat. G is for goat.",
    "The goat has got a hat. H is for hat.",
    "Look! A small insect is on the hat. I is for insect."],
    qa: [["What animal is it?", "It's a goat."], ["What has the goat got?", "A hat."], ["Is the insect big?", "No, it's small."]]},
  gram: [
    "Big letters and small letters",
    [["Big", "Small", "Word"], ["F", "f", "fish"], ["G", "g", "goat"], ["H", "h", "hat"], ["I", "i", "insect"], ["J", "j", "jelly"]],
    "أنتبه: حرف G الكبير لا يشبه g الصغير. والحرفان i و j عليهما نقطة عندما يكونان صغيرين فقط."],
  sound: ["حرف g في goat يُنطق مثل «ڨ» في «ڨابس»، وحرف j في jelly يُنطق «دج».",[["hat", "cat",true], ["fish", "dish",true], ["goat", "jelly",false]]],
  rhyme: ["Goat, goat, where's my hat?", "Is it here? Is it with the cat?", "Fish, fish, jump up high,", "Jelly for me and bye, bye, bye!"],
  pair: [["What letter is it? F, a…", "It's F. F is for fish."], ["What word begins with G?", "Goat!"], ["Can you spell it?", "Yes: h - a - t."]],
  write: ["Copy the letters and write three words.", "أنقل الحروف الكبيرة والصغيرة ثمّ أكتب ثلاث كلمات.", "Ff, Gg, Hh: fish, goat, hat"],
  sort: ["Big letter or small letter?",["Big letter", "Small letter"], [["F", "Big letter"], ["g", "Small letter"], ["H", "Big letter"], ["i", "Small letter"], ["J", "Big letter"], ["fg", "Small letter"]]],
  points: ["Ff: fish [[سمكة]]", "Gg: goat [[ماعز]]", "Hh: hat [[قبّعة]]", "Ii: insect [[حشرة]]", "Jj: jelly [[جيلي]]", "A name begins with a big letter: Adam, Lina [[الاسم يبدأ بحرف كبير]]"],
  quiz: [
    ["Fish begins with F.",true,"F is for fish."],
    ["The small letter of G is g.",true,"G, g"],
    ["Hat begins with J.",false,"H is for hat."],
    ["I comes after H.",true,"F, G, H, I, J"],
    ["Jelly begins with G.",false,"J is for jelly."],
    ["A goat is an insect.",false,"A goat is a big animal."]],
  fill: [["F is for", "fish", "."], ["H is for", "hat", "."], ["J is for", "jelly", "."]],
  tf: [
    ["G is for goat.",true,"“G is for goat.”"],
    ["The goat has got a bag.",false,"The goat has got a hat."],
    ["The insect is small.",true,"“A small insect”"]],
  mcq: [
    ["Which word begins with G?",["fish", "goat", "insect"],1,"G is for goat."],
    ["What is the small letter of I?",["i", "h", "j"],0,"I and i"],
    ["What comes after H?",["F", "G", "I"],2,"F, G, H, I, J"]],
  drill: [
    ["Letters", "8", [
      ["🐟", "F is for ___.",["fish", "goat", "hat"],0],
      ["🐐", "G is for ___.",["goat", "hat", "insect"],0],
      ["👒", "H is for ___.",["hat", "insect", "jelly"],0],
      ["🐞", "I is for ___.",["insect", "jelly", "fish"],0],
      ["🍮", "J is for ___.",["jelly", "fish", "goat"],0],
      ["🐟", "The small letter of F is ___.",["f", "h", "i"],0]]],
    ["Words", "9", [
      ["🐟", "___ish",["f", "h", "j"],0],
      ["🐐", "___oat",["f", "g", "i"],1],
      ["👒", "___at",["j", "f", "h"],2],
      ["🐞", "___nsect",["i", "h", "g"],0],
      ["🍮", "___elly",["g", "j", "i"],1],
      ["🐐", "What's this?",["insect", "fish", "goat"],2]]]]
});
