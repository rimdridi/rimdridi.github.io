/* My school day : Prime English, p. 110 to 114 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 8: Days of the week", n: 22, t: "My school day", p: "110 to 114", bg: "school",
  talk: [
    ["Lina", "What day is it today?", "أيّ يوم هو اليوم؟"],
    ["Adam", "It's Friday!", "إنّه الجمعة!"],
    ["Lina", "When is the party?", "متى الحفلة؟"],
    ["Adam", "It's on Saturday, at three o'clock.", "يوم السبت على الساعة الثالثة."],
    ["Lina", "And on Sunday?", "ويوم الأحد؟"],
    ["Adam", "Sunday is a holiday. I sleep late!", "الأحد عطلة. أنام إلى وقت متأخّر!"]],
  words: [
    ["1️⃣", "Monday", "الاثنين"],
    ["2️⃣", "Tuesday", "الثلاثاء"],
    ["3️⃣", "Wednesday", "الأربعاء"],
    ["4️⃣", "Thursday", "الخميس"],
    ["5️⃣", "Friday", "الجمعة"],
    ["6️⃣", "Saturday", "السبت"],
    ["7️⃣", "Sunday", "الأحد"],
    ["🎉", "party", "حفلة"],
    ["🏖️", "holiday", "عطلة"]],
  say: [
    ["📅", "What day is it today?", "أيّ يوم هو اليوم؟"],
    ["1️⃣", "Today is Monday.", "اليوم هو الاثنين."],
    ["❓", "When is the match?", "متى المباراة؟"],
    ["⚽", "It's on Wednesday.", "يوم الأربعاء."],
    ["🏖️", "Sunday is a holiday.", "الأحد عطلة."],
    ["7️⃣", "There are seven days in a week.", "في الأسبوع سبعة أيّام."]],
  text: {t: "Sam's week", parts: [
    "On Monday, Sam plays football. On Tuesday, he reads at the library.",
    "On Wednesday, he plays the guitar. On Thursday, he swims. On Friday, he helps his mum.",
    "On Saturday, he goes to the cinema. And on Sunday? On Sunday, Sam sleeps!"],
    qa: [["When does Sam play football?", "On Monday."], ["What does Sam do on Thursday?", "He swims."], ["When does he go to the cinema?", "On Saturday."]]},
  gram: ["on + day", [["Question", "Answer"], ["When is the film?", "It's on Tuesday."], ["When is the party?", "It's on Saturday."], ["What day is it today?", "It's Thursday."]], "أستعمل on قبل اليوم: on Monday. وأيّام الأسبوع تبدأ دائمًا بحرف كبير. When تعني «متى؟»."],
  sound: ["في Wednesday لا ننطق الحرف d الأوّل: نقول «وِنزدي».", [["Sunday", "Monday",true], ["Tuesday", "Thursday",false], ["day", "play",true]]],
  rhyme: ["Monday, Tuesday, work and play,", "Wednesday is a sunny day!", "Thursday, Friday, Saturday too,", "On Sunday I have fun with you!"],
  pair: [["What day is it today?", "It's Tuesday."], ["When is your English lesson?", "It's on Friday."], ["What's your favourite day?", "It's Sunday."]],
  write: ["Write what you do on three days.", "أكتب ماذا أفعل في ثلاثة أيّام مختلفة، وأستعمل on.", "On Monday, I go to school. On Wednesday, I play football. On Sunday, I visit my grandma."],
  sort: ["School day or holiday?", ["School day", "Holiday"], [["We write on the board.", "School day"], ["The teacher is here.", "School day"], ["We play in the playground at ten.", "School day"], ["We sleep late.", "Holiday"], ["We go to the beach.", "Holiday"], ["The school is closed.", "Holiday"]]],
  points: [
    "There are seven days in a week. [[في الأسبوع سبعة أيّام]]",
    "on Monday, on Friday [[on قبل اليوم]]",
    "Days start with a big letter. [[حرف كبير]]",
    "When? = [[متى؟]]",
    "Today is… [[اليوم هو…]]",
    "A holiday = no school [[عطلة]]"],
  quiz: [
    ["After Tuesday comes Wednesday.",true,"Tuesday, Wednesday"],
    ["We write: monday.",false,"Monday, with a big M"],
    ["We say: on Friday.",true,"on + day"],
    ["There are six days in a week.",false,"There are seven days."],
    ["“When” asks for a person.",false,"“Who” asks for a person."],
    ["Friday is before Saturday.",true,"Friday, Saturday"]],
  fill: [["The party is", "on", "Saturday."], ["Monday, Tuesday,", "Wednesday", "."], ["", "When", "is the match? On Sunday."]],
  tf: [["Sam plays football on Monday.",true,"“On Monday, Sam plays football.”"], ["He swims on Friday.",false,"He swims on Thursday."], ["He sleeps on Sunday.",true,"“On Sunday, Sam sleeps!”"]],
  mcq: [
    ["What comes before Thursday?", ["Friday", "Wednesday", "Monday"],1,"Wednesday, Thursday"],
    ["When is the film?", ["On Tuesday.", "At the cinema.", "It's a film."],0,"When: a day or a time"],
    ["Which is correct?", ["on saturday", "in Saturday", "on Saturday"],2,"on + big letter"]]
});
