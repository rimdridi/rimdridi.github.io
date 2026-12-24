/* My family : Prime English, p. 42 to 45 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 3: My family", n: 7, t: "My family", p: "42 to 45", bg: "city",
  talk: [
    ["Yasmine", "Hi, Adam! This is my mother.", "أهلًا آدم! هذه أمّي."],
    ["Mum", "Hello, Adam! Nice to meet you.", "مرحبا يا آدم! تشرّفت بمعرفتك."],
    ["Adam", "Nice to meet you, too.", "تشرّفت بمعرفتك أيضًا."],
    ["Yasmine", "And this is my brother.", "وهذا أخي."],
    ["Adam", "What's his name?", "ما اسمه؟"],
    ["Yasmine", "His name is Rayan. He's seven.", "اسمه ريّان. عمره سبع سنوات."]],
  words: [
    ["👩", "mother", "أمّ"],
    ["👨", "father", "أب"],
    ["👧", "sister", "أخت"],
    ["👦", "brother", "أخ"],
    ["👨‍👩‍👧‍👦", "family", "عائلة"],
    ["🌳", "family tree", "شجرة العائلة"]],
  say: [
    ["👩", "This is my mother.", "هذه أمّي."],
    ["👨", "This is my father.", "هذا أبي."],
    ["👦", "His name is Rayan.", "اسمه ريّان."],
    ["👧", "Her name is Sarra.", "اسمها سارّة."],
    ["👨‍👩‍👧‍👦", "I love my family.", "أحبّ عائلتي."],
    ["❓", "What's her name?", "ما اسمها؟"]],
  text: {t: "Lina's family", parts: [
    "Hello! I'm Lina. This is my family. My mother is a teacher. Her name is Salma.",
    "My father is a doctor. His name is Karim. He is very kind.",
    "This is my sister. Her name is Nour. She's four. We play together every day!"],
    qa: [["What's Lina's mother's name?", "Her name is Salma."], ["Who is Karim?", "He's Lina's father."], ["How old is Nour?", "She's four."]]},
  gram: ["His or her?", [["Boy or man: his", "Girl or woman: her"], ["This is my brother.", "This is my sister."], ["His name is Rayan.", "Her name is Nour."], ["He is seven.", "She is four."]], "أنظر إلى صاحب الاسم: إذا كان ولدًا أو رجلًا أقول his، وإذا كانت بنتًا أو امرأة أقول her. This is للتقديم: This is my father."],
  sound: ["في mother و father و brother يُنطق th مثل الذال.", [["mother", "brother",true], ["his", "this",true], ["her", "here",false]]],
  rhyme: ["This is my mother, this is my dad,", "Here is my brother, he's never sad!", "This is my sister, she's only three,", "Five happy people in my family!"],
  pair: [["Who's this?", "This is my sister."], ["What's his name?", "His name is Youssef."], ["How old is your brother?", "He's nine."]],
  write: ["Present your family in four sentences.", "أقدّم عائلتي في أربع جمل: This is… ثمّ His / Her name is…", "This is my mother. Her name is Amel. This is my brother. His name is Sami."],
  sort: ["He or she?", ["He", "She"], [["my father", "He"], ["my brother", "He"], ["Adam", "He"], ["my mother", "She"], ["my sister", "She"], ["Yasmine", "She"]]],
  points: [
    "mother = mum, father = dad [[أمّ، أب]]",
    "This is my sister. [[This is للتقديم]]",
    "his name: for a boy or a man [[اسمه]]",
    "her name: for a girl or a woman [[اسمها]]",
    "he ≠ she [[هو ≠ هي]]",
    "I love my family! [[أحبّ عائلتي!]]"],
  quiz: [
    ["“Mum” means “mother”.",true,"mother = mum"],
    ["My sister: his name is Nour.",false,"Her name is Nour."],
    ["My father is a man. I say “he”.",true,"He is my father."],
    ["“Brother” is for a girl.",false,"Sister is for a girl."],
    ["“This is” presents a person.",true,"This is my family."],
    ["Dad = father.",true,"father = dad"]],
  fill: [["This is my father.", "His", "name is Karim."], ["This is my sister.", "Her", "name is Nour."], ["This is my", "brother", ". He's seven."]],
  tf: [["Lina's mother is a teacher.",true,"“My mother is a teacher.”"], ["Karim is Lina's brother.",false,"He's her father."], ["Nour is four.",true,"“She's four.”"]],
  mcq: [
    ["This is Adam. … name is Adam.", ["Her", "His", "My"],1,"Adam is a boy: his."],
    ["“Dad” is my:", ["father", "sister", "mother"],0,"dad = father"],
    ["Point to a girl. You say:", ["He's my sister.", "His name is Lina.", "She's my sister."],2,"Girl: she"]]
});
