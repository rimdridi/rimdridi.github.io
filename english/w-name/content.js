/* What's your name? : Wonderland Junior A, p. 20 to 21 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  book: "Wonderland Junior A",
  u: "Starter: What's your name?",
  t: "What's your name?",
  p: "20 to 21",
  bg: "school",
  talk: [
    ["Lina", "Hello! I'm Lina.", "مرحبا! أنا لينا."],
    ["Adam", "Hello, Lina!", "مرحبا يا لينا!"],
    ["Lina", "What's your name?", "ما اسمك؟"],
    ["Adam", "I'm Adam. A, D, A, M.", "أنا آدم."],
    ["Lina", "And you? What's your name?", "وأنت؟ ما اسمك؟"],
    ["Sam", "I'm Sam. Hello, Lina! Hello, Adam!", "أنا سام. مرحبا يا لينا! مرحبا يا آدم!"]],
  words: [["👋", "hello", "مرحبا"], ["🏷️", "name", "اسم"], ["🙋", "I'm", "أنا"], ["👉", "you", "أنت"], ["👍", "yes", "نعم"], ["👎", "no", "لا"]],
  say: [
    ["👋", "Hello! I'm Lina.", "مرحبا! أنا لينا."],
    ["❓", "What's your name?", "ما اسمك؟"],
    ["🙋", "I'm Adam.", "أنا آدم."],
    ["😊", "Hello, Adam!", "مرحبا يا آدم!"],
    ["🔠", "My name begins with A.", "اسمي يبدأ بحرف A."],
    ["🎲", "Is your name Tania?", "هل اسمك تانيا؟"]],
  text: {t: "Guess my name!", parts: [
    "Yasmine closes her eyes. “What's your name?” she asks.",
    "“T!” says a girl. “Tina?” “No! T, A.”",
    "“Tania?” “Yes!” Hello, Tania!"],
    qa: [["Who closes her eyes?", "Yasmine."], ["What letter begins the name?", "T."], ["What is the girl's name?", "Tania."]]},
  gram: ["What's = What is",[["Ask", "Answer"], ["What's your name?", "I'm Sam."], ["What's your name?", "My name's Lina."]],"What's مختصر What is، و I'm مختصر I am. بعد I'm أقول اسمي مباشرة، وأكتبه بحرف كبير."],
  sound: ["حرف h في hello يُنطق هاءً. وفي what لا ننطق h.",[["name", "game",true], ["yes", "no",false], ["you", "blue",true]]],
  rhyme: ["Hello, hello, one, two, three,", "What's your name? Come and see!", "I'm your friend and you're my friend,", "Hold my hand to the end!"],
  pair: [["What's your name?", "I'm Farah."], ["Hello! I'm Youssef.", "Hello, Youssef!"], ["Is your name Sami?", "No, I'm Karim."]],
  write: ["Write a short dialogue with a new friend.", "أكتب حوارًا قصيرًا مع صديق جديد.", "Hello! I'm Farah. What's your name? – I'm Sami. Hello, Farah!"],
  sort: [
    "I ask or I answer?",
    ["I ask", "I answer"],
    [["What's your name?", "I ask"], ["I'm Peggy.", "I answer"], ["Is your name Tina?", "I ask"], ["Yes!", "I answer"], ["No, I'm Tom.", "I answer"], ["What letter is it?", "I ask"]]],
  points: [
    "Hello! I'm Lina. [[أحيّي وأقدّم نفسي]]",
    "What's your name? [[ما اسمك؟]]",
    "I'm = I am [[أنا]]",
    "What's = What is [[ما هو]]",
    "A name begins with a big letter. [[الاسم بحرف كبير]]",
    "A question ends with “?”. [[السؤال ينتهي بـ ?]]"],
  quiz: [
    ["“What's” means “What is”.",true,"What's = What is"],
    ["We answer “What's your name?” with “I'm Sam”.",true,"I'm Sam."],
    ["We write: i'm sam.",false,"I'm Sam."],
    ["“Hello” is a colour.",false,"We say hello to a friend."],
    ["“I'm” means “I am”.",true,"I'm = I am"],
    ["A question ends with a full stop.",false,"A question ends with “?”."]],
  fill: [["Hello!", "I'm", "Sam."], ["What's your", "name", "?"], ["Hello! What's", "your", "name?"]],
  tf: [
    ["The game is about a name.",true,"“Guess my name!”"],
    ["The girl's name is Tina.",false,"Her name is Tania."],
    ["The name begins with T.",true,"“T!” says a girl."]],
  mcq: [
    ["What's your name?",["Hello!", "I'm Sara.", "It's blue."],1,"I say my name."],
    ["Hello! I'm Paul.",["Hello, Paul!", "It's a pen.", "Three."],0,"I say hello."],
    ["Choose the right sentence.",["I'm lina.", "i'm Lina.", "I'm Lina."],2,"Big letters for I and for the name"]],
  drill: [
    ["Dialogue", "20", [
      ["👋", "___! I'm Jane.",["Hello", "Name", "What"],0],
      ["❓", "What's your ___?",["hello", "name", "you"],1],
      ["🙋", "___ Paul.",["You", "What's", "I'm"],2],
      ["😊", "I'm Fred. – Hello, ___!",["Fred", "name", "I'm"],0],
      ["❓", "___ your name?",["I'm", "What's", "Hello"],1],
      ["🏷️", "What's your name?",["Hello, Sara!", "Yes!", "I'm Sara."],2]]],
    ["Name game", "21", [
      ["🔠", "The name begins with T. Is it…",["Tina", "Paul", "Sara"],0],
      ["🔠", "P, A, U, L. What's the name?",["Peggy", "Paul", "Pete"],1],
      ["🔠", "S, A, ___, A: Sara",["T", "N", "R"],2],
      ["🔠", "F, R, E, D. What's the name?",["Fred", "Farah", "Fadi"],0],
      ["🙋", "Tina? – ___! I'm Tania.",["Yes", "No"],1],
      ["🙋", "Tania? – ___! I'm Tania.",["Yes", "No"],0]]]]
});
