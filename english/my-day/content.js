/* My day : Prime English, p. 162 to 165 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 11: My activities", n: 32, t: "My day", p: "162 to 165", bg: "city",
  talk: [
    ["Sam", "What do you do in the afternoon, Lina?", "ماذا تفعلين بعد الظهر يا لينا؟"],
    ["Lina", "I do my homework, then I play.", "أنجز واجباتي ثمّ ألعب."],
    ["Sam", "And in the evening?", "وفي المساء؟"],
    ["Lina", "I have dinner with my family.", "أتناول العشاء مع عائلتي."],
    ["Sam", "Do you watch TV at night?", "هل تشاهدين التلفاز ليلًا؟"],
    ["Lina", "No, I don't. I sleep at night!", "لا. أنا أنام ليلًا!"]],
  words: [
    ["🌅", "morning", "صباح"],
    ["🕛", "midday", "منتصف النهار"],
    ["🌤️", "afternoon", "بعد الظهر"],
    ["🌆", "evening", "مساء"],
    ["🌙", "night", "ليل"],
    ["🥣", "breakfast", "فطور الصباح"],
    ["🥗", "lunch", "غداء"],
    ["🍲", "dinner", "عشاء"]],
  say: [
    ["🌅", "I have breakfast in the morning.", "أتناول الفطور صباحًا."],
    ["🕛", "I have lunch at midday.", "أتناول الغداء في منتصف النهار."],
    ["🌤️", "I play in the afternoon.", "ألعب بعد الظهر."],
    ["🌆", "We have dinner in the evening.", "نتناول العشاء مساءً."],
    ["🌙", "I sleep at night.", "أنام ليلًا."],
    ["📚", "I do my homework every day.", "أنجز واجباتي كلّ يوم."]],
  text: {t: "A day with the owl", parts: [
    "Hello! I'm Hiba the owl. In the morning, you get up. But I go to bed!",
    "At midday, you have lunch. I'm sleeping. In the afternoon, you play. Shh! I'm sleeping.",
    "In the evening, I get up. At night, I fly and I look for my breakfast. Good night, children! Good morning, Hiba!"],
    qa: [["What does Hiba do in the morning?", "She goes to bed."], ["What do you do at midday?", "I have lunch."], ["When does Hiba fly?", "At night."]]},
  gram: ["in the… / at…", [["in the", "at"], ["in the morning", "at night"], ["in the afternoon", "at midday"], ["in the evening", "at six o'clock"]], "أقول in the مع morning وafternoon وevening. وأقول at مع night وmidday ومع الساعة. وللوجبات أقول I have: I have lunch."],
  sound: ["في night لا ننطق gh. وفي afternoon نضغط على الجزء الأخير noon.", [["night", "white",true], ["noon", "moon",true], ["lunch", "dinner",false]]],
  rhyme: ["In the morning, up I get,", "At midday the table's set!", "In the evening, home so bright,", "Close your eyes and sleep at night!"],
  pair: [["What do you do in the afternoon?", "I play football."], ["When do you have lunch?", "At midday."], ["When do you do your homework?", "In the evening."]],
  write: ["Write an e-mail about your Sunday.", "أكتب رسالة إلى صديقي عن يوم الأحد: الصباح، بعد الظهر، المساء.", "Hi, Tom! On Sunday, I get up late. In the afternoon, I visit my grandma. In the evening, I have dinner and I read. Love, Aya"],
  sort: ["In the or at?", ["in the", "at"], [["morning", "in the"], ["afternoon", "in the"], ["evening", "in the"], ["night", "at"], ["midday", "at"], ["nine o'clock", "at"]]],
  points: [
    "in the morning, in the afternoon, in the evening [[صباحًا، بعد الظهر، مساءً]]",
    "at night, at midday [[ليلًا، في منتصف النهار]]",
    "breakfast, lunch, dinner [[الوجبات الثلاث]]",
    "I have lunch. [[أتناول الغداء]]",
    "every morning, every day [[كلّ صباح، كلّ يوم]]",
    "Midday = twelve o'clock [[الثانية عشرة]]"],
  quiz: [
    ["Lunch is in the middle of the day.",true,"At midday"],
    ["We say: in the night, I sleep. “At night” is also right and shorter.",true,"The usual form is “at night”."],
    ["Dinner is in the morning.",false,"Breakfast is in the morning."],
    ["We say: at the evening.",false,"in the evening"],
    ["Midday is twelve o'clock.",true,"12:00"],
    ["Most owls sleep at night.",false,"Most owls sleep in the day."]],
  fill: [["I have breakfast in the", "morning", "."], ["I sleep at", "night", "."], ["We have", "lunch", "at midday."]],
  tf: [["Hiba is a cat.",false,"Hiba is an owl."], ["Hiba sleeps in the afternoon.",true,"“Shh! I'm sleeping.”"], ["Hiba gets up in the evening.",true,"“In the evening, I get up.”"]],
  mcq: [
    ["When do you see the moon and the stars?", ["at midday", "at night", "in the morning"],1,"The sky is dark at night."],
    ["I have … at seven in the morning.", ["breakfast", "lunch", "dinner"],0,"The first meal"],
    ["I play sport … afternoon.", ["at", "on the", "in the"],2,"in the afternoon"]]
});
