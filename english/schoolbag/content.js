/* My schoolbag : Prime English, p. 66 to 70 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 5: My school", n: 13, t: "My schoolbag", p: "66 to 70", bg: "school",
  talk: [
    ["Teacher", "What have you got in your bag, Sam?", "ماذا عندك في محفظتك يا سام؟"],
    ["Sam", "I've got two books and a notebook.", "عندي كتابان وكرّاس."],
    ["Teacher", "Have you got a ruler?", "هل عندك مسطرة؟"],
    ["Sam", "No, sorry. It's at home.", "لا، آسف. إنّها في البيت."],
    ["Yasmine", "I've got two rulers. Here you are!", "عندي مسطرتان. تفضّل!"],
    ["Sam", "Thank you, Yasmine!", "شكرًا يا ياسمين!"]],
  words: [
    ["🎒", "schoolbag", "محفظة"],
    ["📕", "book", "كتاب"],
    ["x:notebook", "notebook", "كرّاس"],
    ["🖊️", "pen", "قلم حبر"],
    ["✏️", "pencil", "قلم رصاص"],
    ["x:ruler", "ruler", "مسطرة"],
    ["x:eraser", "eraser", "ممحاة"],
    ["x:pencilcase", "pencil case", "مقلمة"]],
  say: [
    ["❓", "What have you got?", "ماذا عندك؟"],
    ["📕", "I've got two books.", "عندي كتابان."],
    ["✏️", "I've got a red pencil.", "عندي قلم رصاص أحمر."],
    ["🎒", "My schoolbag is new.", "محفظتي جديدة."],
    ["📚", "This book is old.", "هذا الكتاب قديم."],
    ["🤲", "Here you are!", "تفضّل!"]],
  text: {t: "A heavy bag", parts: [
    "Omar's schoolbag is very heavy. “What have you got in your bag?” asks his mum.",
    "“I've got three books, four notebooks, a pencil case and… a cat!” “A cat?”",
    "The little cat says “Miaow!” Mum laughs. “Cats don't go to school, Omar!”"],
    qa: [["How many books has Omar got?", "He's got three books."], ["What animal is in the bag?", "A cat is in the bag."], ["Is the bag heavy?", "Yes, it is very heavy."]]},
  gram: ["I've got…", [["Question", "Answer"], ["What have you got?", "I've got a bag."], ["What have you got in your bag?", "I've got two pens."], ["Have you got a ruler?", "Yes, I have. / No, I haven't."]], "أعبّر عن الملكيّة بـ I've got = I have got (عندي). للسؤال أقلب الترتيب: have you got؟ وعند العدّ أضيف s: two pens."],
  sound: ["حرف s في الجمع يُنطق سينًا في books ويُنطق زايًا في pens.", [["books", "pens",false], ["bag", "flag",true], ["pen", "ten",true]]],
  rhyme: ["I've got a pencil, I've got a pen,", "I've got some rulers, nine or ten!", "I've got a book and a bag that's blue,", "I've got an eraser for me and you!"],
  pair: [["What have you got in your bag?", "I've got three books."], ["Have you got an eraser?", "Yes, I have."], ["Is your schoolbag new?", "No, it's old."]],
  write: ["Open your bag and write what you've got.", "أفتح محفظتي وأكتب ماذا يوجد فيها: I've got…", "I've got four books, three notebooks and a pencil case. I've got two pens and an eraser."],
  sort: ["A or an?", ["a", "an", "two"], [["ruler", "a"], ["pencil", "a"], ["eraser", "an"], ["old book", "an"], ["pens", "two"], ["bags", "two"]]],
  points: [
    "What have you got? [[ماذا عندك؟]]",
    "I've got = I have got [[عندي]]",
    "one pen, two pens [[أضيف s]]",
    "an eraser, an old book [[an قبل حرف علّة]]",
    "new ≠ old [[جديد ≠ قديم]]",
    "Here you are! [[تفضّل!]]"],
  quiz: [
    ["I write with a pen.",true,"A pen is for writing."],
    ["“New” is the opposite of “old”.",true,"new ≠ old"],
    ["“I've got” means “I have got”.",true,"I've = I have"],
    ["We say: two pencil.",false,"two pencils"],
    ["I read with a ruler.",false,"I read a book."],
    ["We say: an eraser.",true,"E is a vowel."]],
  fill: [["What have you", "got", "in your bag?"], ["I've got", "an", "eraser."], ["I've got two", "pens", "and a ruler."]],
  tf: [["Omar's bag is heavy.",true,"“Omar's schoolbag is very heavy.”"], ["He's got four books.",false,"He's got three books and four notebooks."], ["There is a cat in the bag.",true,"“And… a cat!”"]],
  mcq: [
    ["I draw a line with a:", ["book", "ruler", "bag"],1,"A ruler is for lines."],
    ["Have you got a pen?", ["Yes, I have.", "Yes, I am.", "I'm fine."],0,"Have you…? Yes, I have."],
    ["My pencils are in my:", ["eraser", "ruler", "pencil case"],2,"A pencil case is for pencils."]]
});
