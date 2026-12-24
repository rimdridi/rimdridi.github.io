/* The alphabet: A to E : Wonderland Junior A, p. 4 to 7 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  book: "Wonderland Junior A",
  u: "Starter: The alphabet",
  t: "The alphabet: A to E",
  p: "4 to 7",
  bg: "school",
  talk: [
    ["Yasmine", "Hello! I've got a bag.", "مرحبا! عندي حقيبة."],
    ["Adam", "An apple! A is for apple.", "تفّاحة! حرف A لكلمة apple."],
    ["Yasmine", "And E is for egg.", "وحرف E لكلمة egg."],
    ["Adam", "Look, a cat! C is for cat.", "أنظر، قطّ!"],
    ["Yasmine", "Where is my egg?", "أين بيضتي؟"],
    ["Adam", "Oh no! The dog!", "يا إلهي! الكلب!"]],
  words: [
    ["🍎", "apple", "تفّاحة"],
    ["👜", "bag", "حقيبة"],
    ["🐱", "cat", "قطّ"],
    ["🐶", "dog", "كلب"],
    ["🥚", "egg", "بيضة"],
    ["👋", "hello", "مرحبا"]],
  say: [
    ["🍎", "A is for apple.", "حرف A في كلمة apple (تفّاحة)."],
    ["👜", "B is for bag.", "حرف B في كلمة bag (حقيبة)."],
    ["🐱", "C is for cat.", "حرف C في كلمة cat (قطّ)."],
    ["🐶", "D is for dog.", "حرف D في كلمة dog (كلب)."],
    ["🥚", "E is for egg.", "حرف E في كلمة egg (بيضة)."],
    ["🔠", "I can say the letters.", "أستطيع أن أقول الحروف."]],
  text: {t: "The bag", parts: [
    "This is a bag. B is for bag.",
    "Look! An apple and an egg. A is for apple. E is for egg.",
    "Hello, cat! Hello, dog!"],
    qa: [["What is this?", "It's a bag."], ["What letter is for egg?", "E is for egg."], ["How many animals are there?", "Two: a cat and a dog."]]},
  gram: [
    "Big letters and small letters",
    [["Big", "Small", "Word"], ["A", "a", "apple"], ["B", "b", "bag"], ["C", "c", "cat"], ["D", "d", "dog"], ["E", "e", "egg"]],
    "لكلّ حرف شكلان: كبير وصغير. أكتب الاسم بحرف كبير في أوّله: Adam. وتُكتب بقيّة الكلمات بحروف صغيرة: apple."],
  sound: ["حرف a في cat قصير، وحرف e في egg يُنطق بفم مفتوح قليلًا.",[["cat", "hat",true], ["dog", "egg",false], ["bag", "flag",true]]],
  rhyme: ["A for apple, B for bag,", "C for cat, with a flag!", "D for dog and E for egg,", "Hop, hop, hop on one leg!"],
  pair: [["What letter is it? A, a…", "It's A. A is for apple."], ["What word begins with B?", "Bag!"], ["Can you spell it?", "Yes: c - a - t."]],
  write: ["Copy the letters and write three words.", "أنقل الحروف الكبيرة والصغيرة ثمّ أكتب ثلاث كلمات.", "Aa, Bb, Cc: apple, bag, cat"],
  sort: ["Big letter or small letter?",["Big letter", "Small letter"], [["A", "Big letter"], ["b", "Small letter"], ["C", "Big letter"], ["d", "Small letter"], ["E", "Big letter"], ["ab", "Small letter"]]],
  points: ["Aa: apple [[تفّاحة]]", "Bb: bag [[حقيبة]]", "Cc: cat [[قطّ]]", "Dd: dog [[كلب]]", "Ee: egg [[بيضة]]", "A name begins with a big letter: Adam, Lina [[الاسم يبدأ بحرف كبير]]"],
  quiz: [
    ["Apple begins with A.",true,"A is for apple."],
    ["Dog begins with B.",false,"D is for dog."],
    ["The small letter of E is e.",true,"E, e"],
    ["C comes after D.",false,"A, B, C, D, E"],
    ["Cat begins with C.",true,"C is for cat."],
    ["We write a name like this: adam.",false,"A name begins with a big letter: Adam"]],
  fill: [["A is for", "apple", "."], ["C is for", "cat", "."], ["E is for", "egg", "."]],
  tf: [["B is for bag.",true,"“B is for bag.”"], ["The egg begins with A.",false,"E is for egg."], ["There is a cat.",true,"“Hello, cat!”"]],
  mcq: [
    ["Which word begins with B?",["apple", "bag", "dog"],1,"B is for bag."],
    ["What is the small letter of D?",["d", "c", "e"],0,"D and d"],
    ["What comes after C?",["A", "B", "D"],2,"A, B, C, D, E"]],
  drill: [
    ["Letters", "6", [
      ["🍎", "A is for ___.",["apple", "bag", "cat"],0],
      ["👜", "B is for ___.",["bag", "cat", "dog"],0],
      ["🐱", "C is for ___.",["cat", "dog", "egg"],0],
      ["🐶", "D is for ___.",["dog", "egg", "apple"],0],
      ["🥚", "E is for ___.",["egg", "apple", "bag"],0],
      ["🍎", "The small letter of A is ___.",["a", "c", "d"],0]]],
    ["Words", "7", [
      ["🍎", "___pple",["a", "e", "b"],0],
      ["👜", "___ag",["d", "b", "c"],1],
      ["🐱", "___at",["c", "a", "e"],0],
      ["🐶", "___og",["b", "e", "d"],2],
      ["🥚", "___gg",["e", "a", "c"],0],
      ["🐱", "What's this?",["dog", "cat", "bag"],1]]]]
});
