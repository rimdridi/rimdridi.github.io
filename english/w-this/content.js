/* What's this? : Wonderland Junior A, p. 22 to 23 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  book: "Wonderland Junior A",
  u: "Starter: What's this?",
  t: "What's this?",
  p: "22 to 23",
  bg: "school",
  talk: [
    ["Teacher", "What's this, Adam?", "ما هذا يا آدم؟"],
    ["Adam", "It's a pen, Miss.", "إنّه قلم حبر يا آنسة."],
    ["Teacher", "Good! And what's this?", "أحسنت! وما هذا؟"],
    ["Yasmine", "It's a pencil. No! It's a rubber.", "إنّه قلم رصاص. لا! إنّها ممحاة."],
    ["Teacher", "Yes, a rubber. It looks like a pencil!", "نعم، ممحاة. إنّها تشبه قلم الرصاص!"],
    ["Adam", "A funny rubber!", "ممحاة مضحكة!"]],
  words: [
    ["👩‍🏫", "teacher", "معلّمة"],
    ["🧒", "pupil", "تلميذ"],
    ["x:eraser", "rubber", "ممحاة"],
    ["📕", "book", "كتاب"],
    ["🖊️", "pen", "قلم حبر"],
    ["✏️", "pencil", "قلم رصاص"],
    ["x:desk", "desk", "طاولة القسم"],
    ["🎒", "school bag", "محفظة"]],
  say: [
    ["❓", "What's this?", "ما هذا؟"],
    ["📕", "It's a book.", "إنّه كتاب."],
    ["🖊️", "It's a blue pen.", "إنّه قلم أزرق."],
    ["🎒", "This is my school bag.", "هذه محفظتي."],
    ["👩‍🏫", "She's my teacher.", "إنّها معلّمتي."],
    ["x:desk", "The desk is brown.", "الطاولة بنّيّة."]],
  text: {t: "What's in the bag?", parts: [
    "This is a school bag. It's purple and yellow.",
    "What's this? It's a green book. And this? It's a pencil.",
    "And look! A small white mouse. “Hello, Miss!” says the mouse. It's a toy!"],
    qa: [["What colour is the school bag?", "It's purple and yellow."], ["What colour is the book?", "It's green."], ["Is the mouse a toy?", "Yes, it is."]]},
  gram: ["What's this? It's a…",[["Ask", "Answer"], ["What's this?", "It's a pen."], ["What's this?", "It's a school bag."]],"أشير إلى الشيء وأسأل: What's this? وأجيب بـ It's a ثمّ اسم الشيء. ولا أنسى a قبل الاسم."],
  sound: ["صوت th في this: لساني بين أسناني مثل حرف الذال.",[["pen", "ten",true], ["book", "look",true], ["desk", "this",false]]],
  rhyme: ["What's this? What's this? Look and say!", "It's a pen and it's a book today!", "In my bag and on my desk,", "Close my eyes and have a rest!"],
  pair: [["What's this?", "It's a rubber."], ["Is it a pen?", "No, it's a pencil."], ["What colour is your school bag?", "It's red."]],
  write: ["Write three sentences about your desk.", "أكتب ثلاث جمل عن أدواتي.", "This is a book. It's green. This is a pencil."],
  sort: ["Person or thing?",["Person", "Thing"], [["teacher", "Person"], ["pen", "Thing"], ["pupil", "Person"], ["desk", "Thing"], ["book", "Thing"], ["friend", "Person"]]],
  points: ["What's this? [[ما هذا؟]]", "It's a pen. [[إنّه قلم]]", "book, pen, pencil, rubber [[أدواتي]]", "desk, school bag [[الطاولة والمحفظة]]", "teacher, pupil [[المعلّمة والتلميذ]]", "this = near me [[this للقريب منّي]]"],
  quiz: [
    ["We write with a pen.",true,"a pen"],
    ["A rubber is a person.",false,"A rubber is a thing."],
    ["We answer “What's this?” with “It's a…”.",true,"It's a book."],
    ["We say “It's pen”.",false,"It's a pen."],
    ["A pupil learns at school.",true,"a pupil"],
    ["A school bag is a book.",false,"Books go in the school bag."]],
  fill: [["What's", "this", "?"], ["It's", "a", "pencil."], ["My books are in my school", "bag", "."]],
  tf: [
    ["The book is green.",true,"“It's a green book.”"],
    ["The school bag is black.",false,"It's purple and yellow."],
    ["The mouse is a toy.",true,"“It's a toy!”"]],
  mcq: [
    ["What's this?",["I'm Sam.", "It's a desk.", "Five."],1,"It's a… + thing"],
    ["I write with a ____.",["pencil", "rubber", "desk"],0,"I write with a pencil or a pen."],
    ["Who is in the classroom?",["a tree", "a fish", "a teacher"],2,"The teacher and the pupils"]],
  drill: [
    ["Listen and say", "22", [
      ["👩‍🏫", "Who is it?",["a teacher", "a pupil"],0],
      ["x:eraser", "What's this?",["a pen", "a rubber", "a book"],1],
      ["📕", "What's this?",["a desk", "a pencil", "a book"],2],
      ["✏️", "What's this?",["a pencil", "a rubber", "a desk"],0],
      ["x:desk", "What's this?",["a book", "a desk", "a pen"],1],
      ["🎒", "What's this?",["a pupil", "a book", "a school bag"],2]]],
    ["Ask a friend", "22", [
      ["🖊️", "___ this?",["What's", "It's", "I'm"],0],
      ["📕", "___ a book.",["What's", "It's", "You"],1],
      ["🖊️", "It's a pen, ___!",["Desk", "Book", "Miss"],2],
      ["✏️", "Is it a pen?",["No, it's a pencil.", "Yes, it's a desk."],0],
      ["x:desk", "It's ___ desk.",["an", "a"],1],
      ["x:eraser", "It's a ___.",["pupil", "teacher", "rubber"],2]]]]
});
