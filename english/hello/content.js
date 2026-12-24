/* Hello, I'm… : Prime English, p. 12 to 16 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 1: I'm Tunisian", n: 1, t: "Hello, I'm…", p: "12 to 16", bg: "school",
  talk: [
    ["Yasmine", "Hello! I'm Yasmine.", "مرحبا! أنا ياسمين."],
    ["Adam", "Hi, Yasmine! My name's Adam.", "أهلًا يا ياسمين! اسمي آدم."],
    ["Yasmine", "Nice to meet you, Adam.", "تشرّفت بمعرفتك يا آدم."],
    ["Adam", "Nice to meet you, too.", "وأنا أيضًا."],
    ["Yasmine", "How are you?", "كيف حالك؟"],
    ["Adam", "I'm fine, thank you. And you?", "أنا بخير، شكرًا. وأنت؟"]],
  words: [
    ["👋", "hello", "مرحبا"],
    ["🙋", "my name", "اسمي"],
    ["😊", "fine", "بخير"],
    ["🙏", "thank you", "شكرًا"],
    ["🤝", "nice to meet you", "تشرّفت بمعرفتك"],
    ["🧑‍🤝‍🧑", "friend", "صديق / صديقة"]],
  say: [
    ["👋", "Hello! I'm Yasmine.", "مرحبا! أنا ياسمين."],
    ["🙋", "My name is Adam.", "اسمي آدم."],
    ["❓", "What's your name?", "ما اسمك؟"],
    ["😊", "How are you?", "كيف حالك؟"],
    ["👍", "I'm fine, thank you.", "أنا بخير، شكرًا."],
    ["🤝", "Nice to meet you, too.", "تشرّفت بمعرفتك أيضًا."]],
  text: {t: "The new pupil", parts: [
    "Hello! My name is Sam. I'm a new pupil.",
    "This is Lina. She is my friend. “Hi, Lina! How are you?”",
    "“I'm fine, thanks,” says Lina. “Nice to meet you, Sam!”"],
    qa: [["What is the boy's name?", "His name is Sam."], ["Who is Lina?", "Lina is Sam's friend."], ["How is Lina?", "She's fine."]]},
  gram: ["I'm = I am", [["Long", "Short"], ["I am Adam.", "I'm Adam."], ["My name is Adam.", "My name's Adam."], ["What is your name?", "What's your name?"]], "عندما نتكلّم نختصر: I am تصير I'm و What is تصير What's. الفاصلة العليا ’ تعوّض الحرف المحذوف."],
  sound: ["حرف h في أوّل الكلمة نسمعه مثل الهاء: hello, hi, how.", [["hi", "I",false], ["name", "game",true], ["fine", "nine",true]]],
  rhyme: ["Hello, hello, what's your name?", "My name is Sam, let's play a game!", "How are you? I'm fine today!", "Come with me, let's sing and play!"],
  pair: [["What's your name?", "My name's Farah."], ["How are you?", "I'm fine, thank you."], ["Hello, nice to meet you!", "Nice to meet you, too."]],
  write: ["Write three sentences about you.", "أكتب ثلاث جمل: أحيّي، أقول اسمي، وأقول كيف حالي.", "Hello! My name is Farah. I'm fine, thank you."],
  sort: ["Question or answer?", ["Question", "Answer"], [["What's your name?", "Question"], ["How are you?", "Question"], ["And you?", "Question"], ["I'm fine.", "Answer"], ["My name's Sam.", "Answer"], ["I'm Lina.", "Answer"]]],
  points: [
    "Hello = Hi [[مرحبا]]",
    "I'm = I am [[أنا]]",
    "To ask a name: What's your name? [[لأسأل عن الاسم]]",
    "To ask “how are you”, I answer: I'm fine, thank you. [[أجيب عن الحال]]",
    "Nice to meet you! [[أقولها عند أوّل لقاء]]",
    "I is always a big letter. [[الضمير I يُكتب دائمًا بحرف كبير]]"],
  quiz: [
    ["“Hi” means “Hello”.",true,"Hi = Hello"],
    ["“I'm” means “I am”.",true,"I'm = I am"],
    ["“How are you?” asks for your name.",false,"What's your name? asks for the name."],
    ["A question ends with “?”.",true,"What's your name?"],
    ["We write: i'm Adam.",false,"I is always a big letter: I'm Adam."],
    ["We say “Nice to meet you” to a new friend.",true,"We say it the first time."]],
  fill: [["Hello! What's your", "name", "?"], ["I'm fine,", "thank", "you."], ["Nice to", "meet", "you."]],
  tf: [["Sam is a new pupil.",true,"“I'm a new pupil.”"], ["Lina is a teacher.",false,"Lina is Sam's friend."], ["Lina is fine.",true,"“I'm fine, thanks.”"]],
  mcq: [
    ["How are you?", ["I'm Adam.", "I'm fine, thanks.", "Hello!"],1,"The question is about how you feel."],
    ["What's your name?", ["My name's Lina.", "Nice to meet you.", "I'm fine."],0,"The question is about the name."],
    ["Nice to meet you.", ["What's your name?", "I'm Sam.", "Nice to meet you, too."],2,"We add “too”."]]
});
