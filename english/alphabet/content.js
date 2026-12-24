/* The alphabet : Prime English, p. 17 to 21 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 1: I'm Tunisian", n: 2, t: "The alphabet", p: "17 to 21", bg: "school",
  talk: [
    ["Adam", "Hello! What's your name?", "مرحبا! ما اسمك؟"],
    ["Lina", "My name is Lina.", "اسمي لينا."],
    ["Adam", "Can you spell it, please?", "هل يمكنك أن تتهجّيه من فضلك؟"],
    ["Lina", "Yes! L, I, N, A.", "نعم! ل، ي، ن، ا."],
    ["Adam", "Thank you. I'm Adam: A, D, A, M.", "شكرًا. أنا آدم: ا، د، ا، م."],
    ["Lina", "A, D, A, M. That's easy!", "ا، د، ا، م. هذا سهل!"]],
  words: [
    ["🔤", "alphabet", "الأبجديّة"],
    ["🅰️", "letter", "حرف"],
    ["🐝", "B is for bee", "B من نحلة"],
    ["🐱", "C is for cat", "C من قطّ"],
    ["🐶", "D is for dog", "D من كلب"],
    ["🐟", "F is for fish", "F من سمكة"],
    ["📛", "name", "اسم"],
    ["🗣️", "spell", "أتهجّى"],
    ["🎵", "song", "أنشودة"]],
  say: [
    ["📛", "My name is Lina.", "اسمي لينا."],
    ["🔤", "Spell your name, please.", "تهجّ اسمك من فضلك."],
    ["🐝", "B is for bee.", "B من كلمة نحلة."],
    ["🐱", "C is for cat.", "C من كلمة قطّ."],
    ["🔠", "Write a big A.", "أكتب حرف A كبيرًا."],
    ["🎵", "I know my alphabet.", "أعرف الأبجديّة."]],
  text: {t: "The letter game", parts: [
    "The teacher says: “I spell a word. Listen! D, O, G.” Adam says: “Dog!”",
    "Now it's Lina's turn. “F, I, S, H,” says Lina. “Fish!” says Adam.",
    "“How many letters are there in the alphabet?” Yasmine knows: “Twenty-six!”"],
    qa: [["What word does the teacher spell?", "The teacher spells “dog”."], ["Who spells “fish”?", "Lina spells “fish”."], ["How many letters are there in the alphabet?", "There are twenty-six letters."]]},
  gram: ["my and your", [["I speak about me", "I speak about you"], ["My name is Lina.", "Your name is Adam."], ["Spell my name.", "Spell your name."], ["This is my book.", "This is your book."]], "my تعني «ي» كما في اسمي، وyour تعني «ك» كما في اسمك. الكلمة لا تتغيّر مع المذكّر والمؤنّث. الأصوات الخمسة A E I O U تسمّى vowels."],
  sound: ["انتبه إلى اسم الحرف: A يُنطق «إي» كما في name، و E يُنطق «إيـ» كما في bee، و I يُنطق «آي».", [["A", "play",true], ["B", "tree",true], ["I", "E",false]]],
  rhyme: ["A, B, C, sing with me,", "D and E and F and G!", "Spell your name and spell it well,", "L for Lina, B for bell!"],
  pair: [["Can you spell your name, please?", "Yes: S, A, M, I."], ["What is the first letter of “cat”?", "It's C."], ["How many letters are there in “bee”?", "Three letters."]],
  write: ["Spell your name and three words.", "أتهجّى اسمي وثلاث كلمات أعرفها.", "My name is Sami: S, A, M, I. Cat: C, A, T. Dog: D, O, G. Bee: B, E, E."],
  sort: ["Vowel or not?", ["Vowel", "Not a vowel"], [["A", "Vowel"], ["E", "Vowel"], ["O", "Vowel"], ["B", "Not a vowel"], ["K", "Not a vowel"], ["T", "Not a vowel"]]],
  points: [
    "There are 26 letters. [[في الأبجديّة 26 حرفًا]]",
    "The vowels are A, E, I, O, U. [[حروف العلّة]]",
    "my name [[اسمي]] ≠ your name [[اسمك]]",
    "Spell it, please. [[تهجّها من فضلك]]",
    "Names start with a big letter: Lina. [[تبدأ الأسماء بحرف كبير]]",
    "We write from left to right. [[نكتب من اليسار إلى اليمين]]"],
  quiz: [
    ["There are 26 letters in the English alphabet.",true,"From A to Z: 26."],
    ["O is a vowel.",true,"A, E, I, O, U"],
    ["“Dog” starts with B.",false,"D, O, G"],
    ["After C comes D.",true,"A, B, C, D"],
    ["We write: lina.",false,"A name starts with a big letter: Lina."],
    ["The last letter is Z.",true,"X, Y, Z"]],
  fill: [["I'm Lina. This is", "my", "book."], ["Hello, Adam! Spell", "your", "name, please."], ["The letter after A is", "B", "."]],
  tf: [["The teacher spells “cat”.",false,"The teacher spells “dog”."], ["Adam says “Fish!”.",true,"“Fish!” says Adam."], ["There are 26 letters in the alphabet.",true,"Yasmine says: “Twenty-six!”"]],
  mcq: [
    ["What letter comes after F?", ["E", "G", "H"],1,"E, F, G"],
    ["F, I, S, H is:", ["fish", "four", "five"],0,"F, I, S, H = fish"],
    ["Which name is correct?", ["adam", "aDam", "Adam"],2,"A big letter only at the start."]]
});
