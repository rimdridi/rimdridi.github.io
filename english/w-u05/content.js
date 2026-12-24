/* I've got six eyes : Wonderland Junior A, p. 50 to 55 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  book: "Wonderland Junior A",
  u: "Unit 5: I've got six eyes",
  n: 5,
  t: "I've got six eyes",
  p: "50 to 55",
  bg: "lab",
  talk: [
    ["Sam", "I'm a monster! I've got six eyes.", "أنا وحش! عندي ستّ عيون."],
    ["Lina", "Have you got big teeth?", "هل عندك أسنان كبيرة؟"],
    ["Sam", "Yes, I have. I've got twenty teeth!", "نعم. عندي عشرون سنًّا!"],
    ["Lina", "Have you got hair?", "هل عندك شعر؟"],
    ["Sam", "No, I haven't. My head is green.", "لا. رأسي أخضر."],
    ["Lina", "You haven't got shoes. Mum is coming!", "ليس عندك حذاء. أمّي قادمة!"]],
  words: [
    ["👾", "a monster", "وحش"],
    ["b:head", "a head", "رأس"],
    ["x:hair", "hair", "شعر"],
    ["🦷", "teeth", "أسنان"],
    ["n:16", "sixteen", "ستّة عشر"],
    ["n:17", "seventeen", "سبعة عشر"],
    ["n:18", "eighteen", "ثمانية عشر"],
    ["n:19", "nineteen", "تسعة عشر"],
    ["n:20", "twenty", "عشرون"]],
  say: [
    ["👀", "I've got two eyes.", "عندي عينان."],
    ["🦷", "I haven't got big teeth.", "ليس عندي أسنان كبيرة."],
    ["❓", "Have you got a kite?", "هل عندك طائرة ورقيّة؟"],
    ["👍", "Yes, I have.", "نعم، عندي."],
    ["👎", "No, I haven't.", "لا، ليس عندي."],
    ["x:hair", "You've got black hair.", "شعرك أسود."]],
  text: {t: "Momo the monster", parts: [
    "Hello! I'm Momo. I'm a monster. I've got a big blue head.",
    "I've got three eyes and nineteen teeth. I haven't got hair.",
    "I haven't got a nose, but I've got a big heart. Have you got a friend? I'm your friend!"],
    qa: [["What colour is Momo's head?", "It's blue."], ["How many teeth has Momo got?", "Nineteen."], ["Has Momo got a nose?", "No."]]},
  gram: [
    "I've got / I haven't got",
    [["Yes (+)", "No (–)", "Ask (?)"], ["I've got a car.", "I haven't got a car.", "Have I got a car?"], ["You've got a doll.", "You haven't got a doll.", "Have you got a doll?"]],
    "I've got تعني عندي، وأصلها I have got. للنفي أقول haven't got، وللسؤال أبدأ بـ Have: Have you got…?"],
  sound: ["في الأعداد من 16 إلى 19 أمدّ teen في آخر الكلمة.",[["hair", "bear",true], ["head", "red",true], ["teeth", "tooth",false]]],
  rhyme: ["I've got one nose, I've got no hair,", "I've got a hat for you to wear!", "I've got twenty teeth to show,", "Stamp your feet and off we go!"],
  pair: [
    ["Have you got a teddy bear?", "Yes, I have."],
    ["Have you got green hair?", "No, I haven't."],
    ["What have you got?", "I've got a red ball."]],
  write: ["You are a monster. Write four sentences.", "أنا وحش مضحك: أكتب أربع جمل عن نفسي.", "I'm a monster. I've got five eyes. I haven't got hair. I've got yellow teeth."],
  sort: [
    "I've got or I haven't got? (a child)",
    ["I've got", "I haven't got"],
    [["two eyes", "I've got"], ["six ears", "I haven't got"], ["a nose", "I've got"], ["three heads", "I haven't got"], ["a mouth", "I've got"], ["nine mouths", "I haven't got"]]],
  points: ["I've got = I have got [[عندي]]", "You've got = You have got [[عندك]]", "I haven't got [[ليس عندي]]", "Have you got…? [[هل عندك…؟]]", "Yes, I have. / No, I haven't. [[جواب قصير]]", "sixteen to twenty [[من 16 إلى 20]]"],
  quiz: [
    ["“I've got” means “I have got”.",true,"I've = I have"],
    ["We ask: You have got a ball?",false,"Have you got a ball?"],
    ["Twenty comes after nineteen.",true,"nineteen, twenty"],
    ["The short answer is “Yes, I have”.",true,"Yes, I have. / No, I haven't."],
    ["We say “I not have got”.",false,"I haven't got"],
    ["Sixteen comes after seventeen.",false,"fifteen, sixteen, seventeen"]],
  fill: [["I've", "got", "a big mouth."], ["Have", "you", "got blue eyes?"], ["No, I", "haven't", "."]],
  tf: [
    ["Momo has got a red head.",false,"“a big blue head”"],
    ["Momo has got three eyes.",true,"“three eyes and nineteen teeth”"],
    ["Momo has got a lot of hair.",false,"“I haven't got hair.”"]],
  mcq: [
    ["Have you got a train?",["Yes, it is.", "Yes, I am.", "Yes, I have."],2,"Have you…? → I have"],
    ["eighteen, ____, twenty",["nineteen", "seventeen", "sixteen"],0,"eighteen, nineteen, twenty"],
    ["Choose the right sentence.",["I got have a kite.", "I've got a kite.", "I've a got kite."],1,"I've got + thing"]],
  drill: [
    ["5a", "50-51", [
      ["b:head", "What's this?",["a head", "a foot", "a hand"],0],
      ["🦷", "I've got white ___.",["hair", "teeth", "eyes"],1],
      ["n:17", "What number is it?",["seven", "sixteen", "seventeen"],2],
      ["n:20", "What number is it?",["twenty", "twelve", "ten"],0],
      ["n:16", "What number is it?",["six", "sixteen", "fifteen"],1],
      ["x:hair", "I've got brown ___.",["mouth", "nose", "hair"],2]]],
    ["5b", "52-53", [
      ["👁️", "I've got one ___.",["eye", "ear", "nose"],0],
      ["👾", "I'm a ___.",["princess", "monster", "boat"],1],
      ["🐰", "I've got long ___.",["eyes", "teeth", "ears"],2],
      ["🤡", "I've got a red ___.",["nose", "head", "eye"],0],
      ["🐟", "I haven't got ___.",["eyes", "hair", "a mouth"],1],
      ["🦈", "I've got big ___.",["hair", "ears", "teeth"],2]]],
    ["5c", "54-55", [
      ["", "I ___ got a big mouth. ✔",["have", "haven't"],0],
      ["", "I ___ got yellow teeth. ✘",["have", "haven't"],1],
      ["", "___ you got a doll?",["Are", "Have", "Is"],1],
      ["", "Have you got a lion? – No, I ___.",["haven't", "have", "isn't"],0],
      ["", "Have you got a pen? – Yes, I ___.",["am", "is", "have"],2],
      ["", "You ___ got a pink face. ✘",["haven't", "have"],0]]]]
});
