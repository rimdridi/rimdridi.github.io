/* What time is it? : Prime English, p. 96 to 101 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 7: It's 6 o'clock", n: 19, t: "What time is it?", p: "96 to 101", bg: "city",
  talk: [
    ["Mum", "Adam! Wake up!", "آدم! استيقظ!"],
    ["Adam", "What time is it, Mum?", "كم الساعة يا أمّي؟"],
    ["Mum", "It's seven o'clock.", "إنّها السابعة."],
    ["Adam", "Seven o'clock? School is at eight!", "السابعة؟ المدرسة على الساعة الثامنة!"],
    ["Mum", "Yes! Breakfast is ready.", "نعم! فطور الصباح جاهز."],
    ["Adam", "OK, I'm coming!", "حسنًا، أنا قادم!"]],
  words: [
    ["t:1:00", "one o'clock", "الواحدة"],
    ["t:3:00", "three o'clock", "الثالثة"],
    ["t:6:00", "six o'clock", "السادسة"],
    ["t:9:00", "nine o'clock", "التاسعة"],
    ["t:12:00", "twelve o'clock", "الثانية عشرة"],
    ["🥣", "breakfast", "فطور الصباح"],
    ["⏰", "wake up", "أستيقظ"],
    ["🕰️", "clock", "ساعة حائط"],
    ["🥱", "lazy", "كسول"]],
  say: [
    ["🕕", "It's six o'clock.", "إنّها الساعة السادسة."],
    ["❓", "What time is it, please?", "كم الساعة من فضلك؟"],
    ["🕗", "School is at eight o'clock.", "المدرسة على الثامنة."],
    ["🥣", "Breakfast is ready.", "فطور الصباح جاهز."],
    ["⏰", "Wake up, please!", "استيقظ من فضلك!"],
    ["🙅", "No, it isn't five o'clock.", "لا، ليست الخامسة."]],
  text: {t: "The lazy clock", parts: [
    "Grandpa has an old clock. It's a lazy clock! “What time is it?” asks Lina.",
    "“It's three o'clock,” says the clock. But Lina looks at the sun. It isn't three o'clock. It's six o'clock!",
    "“Wake up, lazy clock!” says Lina. Ding, dong! Now it's six o'clock on the clock, too."],
    qa: [["Whose clock is it?", "It's Grandpa's clock."], ["What time does the clock say first?", "It says three o'clock."], ["What is the real time?", "It's six o'clock."]]},
  gram: ["It's … o'clock", [["Question", "Answer"], ["What time is it?", "It's four o'clock."], ["Is it five o'clock?", "Yes, it is."], ["Is it two o'clock?", "No, it isn't."]], "o'clock تُستعمل للساعة الكاملة فقط (العقرب الطويل على 12). أبدأ دائمًا بـ It's، ولا أقول hours."],
  sound: ["في o'clock نربط الكلمات: «سِكسو كلوك».", [["time", "nine",false], ["eight", "late",true], ["six", "six o'clock",true]]],
  rhyme: ["Tick, tock, tick, tock, what's the time?", "It's one o'clock, so say a rhyme!", "Tick, tock, tick, tock, look at me!", "It's four o'clock, it's time for tea!"],
  pair: [["What time is it, please?", "It's ten o'clock."], ["What time is school?", "It's at eight o'clock."], ["Is it twelve o'clock?", "Yes, it is."]],
  write: ["Draw three clocks and write the time.", "أرسم ثلاث ساعات وأكتب الوقت تحت كلّ واحدة.", "It's two o'clock. It's five o'clock. It's eleven o'clock."],
  sort: ["Morning or evening?", ["Morning", "Evening"], [["Breakfast is ready!", "Morning"], ["Wake up!", "Morning"], ["The sun is coming up.", "Morning"], ["Good night!", "Evening"], ["The moon is in the sky.", "Evening"], ["I'm going to bed.", "Evening"]]],
  points: [
    "What time is it? [[كم الساعة؟]]",
    "It's six o'clock. [[إنّها السادسة]]",
    "o'clock: the long hand is on 12. [[الساعة الكاملة]]",
    "Is it five o'clock? Yes, it is. / No, it isn't. [[جواب قصير]]",
    "At eight o'clock [[على الساعة الثامنة]]",
    "Please is polite. [[من فضلك]]"],
  quiz: [
    ["The long hand on 12: it's … o'clock.",true,"o'clock: the exact hour"],
    ["“What time is it?” asks for a day.",false,"It asks for the time."],
    ["After three o'clock comes four o'clock.",true,"3, 4"],
    ["We say: It's six hours.",false,"It's six o'clock."],
    ["Breakfast is in the morning.",true,"Breakfast: فطور الصباح"],
    ["“It isn't” means “It is”.",false,"It isn't = It is not"]],
  fill: [["What", "time", "is it, please?"], ["It's nine", "o'clock", "."], ["Is it one o'clock? No, it", "isn't", "."]],
  tf: [["The clock is new.",false,"“Grandpa has an old clock.”"], ["The real time is six o'clock.",true,"“It's six o'clock!”"], ["Lina looks at the sun.",true,"“But Lina looks at the sun.”"]],
  mcq: [
    ["The short hand is on 7, the long hand is on 12:", ["It's twelve o'clock.", "It's seven o'clock.", "It's six o'clock."],1,"The short hand shows the hour."],
    ["Is it four o'clock?", ["Yes, it is.", "Yes, I am.", "Yes, he is."],0,"Is it…? Yes, it is."],
    ["Breakfast is:", ["at night", "in the evening", "in the morning"],2,"Breakfast is the first meal."]]
});
