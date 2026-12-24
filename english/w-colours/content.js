/* Colours : Wonderland Junior A, p. 17 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  book: "Wonderland Junior A",
  u: "Starter: Colours",
  t: "Colours",
  p: "17",
  bg: "school",
  talk: [
    ["Teacher", "What colour is this?", "ما هذا اللون؟"],
    ["Yasmine", "It's red.", "إنّه أحمر."],
    ["Teacher", "Good! And this?", "أحسنت! وهذا؟"],
    ["Adam", "It's blue. No! It's green.", "إنّه أزرق. لا! إنّه أخضر."],
    ["Teacher", "Yes, it's green. Now paint a house.", "نعم، إنّه أخضر. الآن لوّنوا منزلًا."],
    ["Yasmine", "A pink house with a purple door!", "منزل ورديّ بباب بنفسجيّ!"]],
  words: [
    ["c:#e33434", "red", "أحمر"],
    ["c:#35a853", "green", "أخضر"],
    ["c:#2f7de0", "blue", "أزرق"],
    ["c:#8b5a2b", "brown", "بنّيّ"],
    ["c:#ffd21f", "yellow", "أصفر"],
    ["c:#ff8c1a", "orange", "برتقاليّ"],
    ["c:#ffffff", "white", "أبيض"],
    ["c:#1b1b1b", "black", "أسود"],
    ["c:#ff8fc0", "pink", "ورديّ"],
    ["c:#7b3fb5", "purple", "بنفسجيّ"]],
  say: [
    ["🍎", "The apple is red.", "التفّاحة حمراء."],
    ["🌳", "The tree is green.", "الشجرة خضراء."],
    ["☀️", "The sun is yellow.", "الشمس صفراء."],
    ["🎨", "What colour is it?", "ما لونه؟"],
    ["💜", "It's purple.", "إنّه بنفسجيّ."],
    ["🐈‍⬛", "It's a black cat.", "إنّه قطّ أسود."]],
  text: {t: "My picture", parts: [
    "Look at my picture. The house is white and the door is blue.",
    "The tree is green and brown. The sun is yellow.",
    "A black cat is under the tree. Its ball is orange."],
    qa: [["What colour is the house?", "It's white."], ["What colour is the door?", "It's blue."], ["What colour is the cat?", "It's black."]]},
  gram: [
    "A red apple",
    [["It's + colour", "colour + name"], ["The apple is red.", "a red apple"], ["The cat is black.", "a black cat"], ["The box is blue.", "a blue box"]],
    "في الإنجليزيّة أضع اللون قبل الاسم: a red apple. واللون لا يتغيّر أبدًا مع الجمع: two red apples."],
  sound: ["في كلمة colour لا ننطق حرف o الثاني ولا u كاملين: نقول «كَلَر».",[["blue", "two",true], ["white", "kite",true], ["green", "red",false]]],
  rhyme: ["Red and yellow, pink and blue,", "One for me and one for you!", "Green and orange, black and white,", "Paint a picture, big and bright!"],
  pair: [
    ["What colour is the sun?", "It's yellow."],
    ["What colour is your bag?", "It's blue and red."],
    ["Is the apple green?", "No, it isn't. It's red."]],
  write: ["Write the colours of three things.", "أكتب لون ثلاثة أشياء من حولي.", "The board is white. My bag is blue. The tree is green."],
  sort: [
    "Fruit or animal? Read the colour!",
    ["Fruit", "Animal"],
    [["a yellow lemon", "Fruit"], ["a black cat", "Animal"], ["a red apple", "Fruit"], ["an orange fish", "Animal"], ["a yellow banana", "Fruit"], ["a brown dog", "Animal"]]],
  points: [
    "red, yellow, blue [[أحمر، أصفر، أزرق]]",
    "green, orange, purple [[أخضر، برتقاليّ، بنفسجيّ]]",
    "black, white, brown, pink [[أسود، أبيض، بنّيّ، ورديّ]]",
    "What colour is it? [[ما لونه؟]]",
    "It's red. [[إنّه أحمر]]",
    "a red apple [[اللون قبل الاسم]]"],
  quiz: [
    ["A lemon is yellow.",true,"a yellow lemon"],
    ["We say “a cat black”.",false,"We say: a black cat"],
    ["Blue and yellow make green.",true,"blue + yellow = green"],
    ["Snow is black.",false,"Snow is white."],
    ["Red and white make pink.",true,"red + white = pink"],
    ["We say “two reds apples”.",false,"two red apples"]],
  fill: [["The sun is", "yellow", "."], ["The tree is", "green", "and brown."], ["What", "colour", "is it?"]],
  tf: [
    ["The door is blue.",true,"“The door is blue.”"],
    ["The sun is red.",false,"The sun is yellow."],
    ["The ball is orange.",true,"“Its ball is orange.”"]],
  mcq: [
    ["What colour is it?",["It's a bag.", "It's pink.", "Yes, it is."],1,"The question asks for a colour."],
    ["Choose the right words.",["a box blue", "blue a box", "a blue box"],2,"The colour is before the name."],
    ["Red and yellow make ____.",["orange", "purple", "black"],0,"red + yellow = orange"]],
  drill: [
    ["Listen and say", "17", [
      ["c:#e33434", "What colour is it?",["red", "pink", "orange"],0],
      ["c:#8b5a2b", "What colour is it?",["black", "brown", "purple"],1],
      ["c:#7b3fb5", "What colour is it?",["blue", "pink", "purple"],2],
      ["c:#ffd21f", "What colour is it?",["yellow", "orange", "white"],0],
      ["c:#1b1b1b", "What colour is it?",["brown", "black", "blue"],1],
      ["c:#ff8fc0", "What colour is it?",["red", "white", "pink"],2]]],
    ["Find the picture", "17", [
      ["🍋", "It's a ___ lemon.",["yellow", "green"],0],
      ["🍏", "It's a ___ apple.",["red", "green"],1],
      ["🐈‍⬛", "It's a ___ cat.",["black", "white"],0],
      ["🐟", "It's a ___ fish.",["brown", "blue"],1],
      ["📙", "It's an ___ book.",["orange", "purple"],0],
      ["📗", "It's a ___ book.",["blue", "green"],1]]]]
});
