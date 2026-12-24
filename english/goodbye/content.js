/* Goodbye! I know a lot : Prime English, p. 200 to 205 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Goodbye", n: 0, t: "Goodbye! I know a lot", p: "200 to 205", bg: "school",
  talk: [
    ["Teacher", "The year is over! What can you say in English?", "انتهت السنة! ماذا تستطيعون أن تقولوا بالإنجليزيّة؟"],
    ["Yasmine", "I can say my name, my age and my town!", "أستطيع أن أقول اسمي وعمري ومدينتي!"],
    ["Teacher", "Very good! And you, Adam?", "جيّد جدًّا! وأنت يا آدم؟"],
    ["Adam", "I can count to one hundred!", "أستطيع أن أعدّ إلى مئة!"],
    ["Teacher", "Well done! Enjoy your summer!", "أحسنتم! استمتعوا بصيفكم!"],
    ["Adam", "Thank you! See you in September!", "شكرًا! إلى اللقاء في سبتمبر!"]],
  words: [
    ["n:70", "seventy", "سبعون"],
    ["n:80", "eighty", "ثمانون"],
    ["n:90", "ninety", "تسعون"],
    ["n:100", "one hundred", "مئة"],
    ["n:101", "one hundred and one", "مئة وواحد"],
    ["n:200", "two hundred", "مئتان"],
    ["👋", "goodbye", "إلى اللقاء"],
    ["🏖️", "holidays", "عطلة"],
    ["🎓", "well done", "أحسنت"]],
  say: [
    ["🙋", "I'm Yasmine and I'm twelve.", "أنا ياسمين وعمري اثنا عشر عامًا."],
    ["🏠", "I live in Tunis.", "أسكن في تونس العاصمة."],
    ["👨‍👩‍👧", "I've got two brothers.", "عندي أخوان."],
    ["⭐", "My favourite season is summer.", "فصلي المفضّل هو الصيف."],
    ["🏊", "I can swim and play.", "أستطيع أن أسبح وألعب."],
    ["👋", "See you in September!", "إلى اللقاء في سبتمبر!"]],
  text: {t: "A letter to the summer", parts: [
    "Dear summer, my name is Adam. I'm twelve. I get up early every day and I go to school. I'm a little tired!",
    "I like you because the sea is blue, the ice-cream is cold and my friends are here. In July, I visit my grandpa in Tabarka.",
    "I can swim, but I can't dive. Please help me! See you very soon. Love, Adam"],
    qa: [["How old is Adam?", "He's twelve."], ["Where does his grandpa live?", "He lives in Tabarka."], ["What can't Adam do?", "He can't dive."]]},
  gram: ["Six questions I know", [["Question word", "Example"], ["What…?", "What's your name?"], ["Who…?", "Who's this?"], ["Where…?", "Where do you live?"], ["When…?", "When is your birthday?"], ["How old…?", "How old are you?"], ["How many…?", "How many sisters have you got?"]], "أراجع أدوات السؤال: What ماذا، Who من، Where أين، When متى، How old كم العمر، How many كم العدد. وللأعداد فوق المئة أضيف and: one hundred and three."],
  sound: ["في goodbye نضغط على الجزء الأخير bye.", [["bye", "my",true], ["ninety", "nineteen",false], ["eighty", "eighteen",false]]],
  rhyme: ["Goodbye, school, and goodbye, chairs,", "Goodbye, blackboard, goodbye, stairs!", "Hello, summer, hello, sea,", "See you in September, friends and me!"],
  pair: [["How many brothers have you got?", "I've got one brother."], ["What are your hobbies?", "I like reading and swimming."], ["When is your birthday?", "It's in February."]],
  write: ["Write all about you: six sentences.", "أكتب ستّ جمل عن نفسي: الاسم، العمر، المدينة، العائلة، الهواية، ما أستطيع فعله.", "I'm Hedi. I'm twelve. I live in Gabes. I've got two sisters. I like chess. I can swim very well."],
  sort: ["Which family of words?", ["My school", "My house", "My clothes"], [["ruler", "My school"], ["blackboard", "My school"], ["fridge", "My house"], ["sofa", "My house"], ["trousers", "My clothes"], ["socks", "My clothes"]]],
  points: [
    "What, who, where, when, how old, how many [[أدوات السؤال]]",
    "seventy, eighty, ninety, one hundred [[70، 80، 90، 100]]",
    "one hundred and two [[أضيف and بعد المئة]]",
    "I can… / I can't… [[أستطيع / لا أستطيع]]",
    "Every day I go. Now I'm going. [[عادة ≠ الآن]]",
    "Goodbye! See you! [[إلى اللقاء!]]"],
  quiz: [
    ["“Where” asks for a place.",true,"Where do you live? In Tunis."],
    ["Eighty is 18.",false,"Eighteen is 18. Eighty is 80."],
    ["We say: one hundred and two.",true,"hundred + and"],
    ["“Goodbye” is for hello.",false,"Goodbye: when we leave"],
    ["We say: She like summer.",false,"She likes summer."],
    ["After ninety-nine comes one hundred.",true,"99, 100"]],
  fill: [["", "How", "old are you?"], ["", "Where", "do you live? In Sfax."], ["", "When", "is your birthday? In May."]],
  tf: [["Adam gets up late every day.",false,"“I get up early every day.”"], ["Adam likes summer.",true,"“I like you because the sea is blue…”"], ["Adam can swim.",true,"“I can swim, but I can't dive.”"]],
  mcq: [
    ["96 is:", ["sixty-nine", "ninety-six", "ninety-nine"],1,"ninety + six"],
    ["What are your hobbies?", ["I like music.", "I'm twelve.", "In June."],0,"Hobbies: things I like"],
    ["It's the last day of school. You say:", ["Good morning!", "How much is it?", "Goodbye! See you in September!"],2,"The holidays are here."]]
});
