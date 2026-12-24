/* A day in the life of… : Prime English, p. 166 to 168 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 11: My activities", n: 33, t: "A day in the life of…", p: "166 to 168", bg: "school",
  talk: [
    ["Yasmine", "What does your brother do, Sam?", "ماذا يعمل أخوك يا سام؟"],
    ["Sam", "He's a baker. He gets up at three!", "هو خبّاز. ينهض على الثالثة!"],
    ["Yasmine", "At three in the morning?", "الثالثة صباحًا؟"],
    ["Sam", "Yes! He makes bread for the town.", "نعم! يصنع الخبز للمدينة."],
    ["Yasmine", "When does he go to bed?", "متى يذهب إلى الفراش؟"],
    ["Sam", "He goes to bed very early, at eight.", "ينام باكرًا جدًّا، على الثامنة."]],
  words: [
    ["⏰", "gets up", "ينهض / تنهض"],
    ["🧼", "washes", "يغسل / تغسل"],
    ["🍽️", "has lunch", "يتغدّى / تتغدّى"],
    ["🚶", "goes", "يذهب / تذهب"],
    ["📺", "watches", "يشاهد / تشاهد"],
    ["⚽", "plays", "يلعب / تلعب"],
    ["📚", "does homework", "ينجز الواجب"],
    ["🥖", "baker", "خبّاز"]],
  say: [
    ["⏰", "She gets up early.", "تنهض باكرًا."],
    ["🧼", "He washes his face.", "يغسل وجهه."],
    ["🚶", "She goes to school every day.", "تذهب إلى المدرسة كلّ يوم."],
    ["🍽️", "He has lunch at midday.", "يتغدّى في منتصف النهار."],
    ["⚽", "She plays football on Sunday.", "تلعب كرة القدم يوم الأحد."],
    ["📺", "He watches TV in the evening.", "يشاهد التلفاز مساءً."]],
  text: {t: "A day in the life of a fisherman", parts: [
    "Am Salah is a fisherman in Mahdia. He gets up at four in the morning. He drinks a coffee and goes to the port.",
    "He works on his blue boat. He catches fish. At nine o'clock, he sells his fish at the market.",
    "He has lunch with his family. In the afternoon, he washes his boat. In the evening, he tells stories to the children."],
    qa: [["What time does Am Salah get up?", "He gets up at four."], ["Where does he sell his fish?", "At the market."], ["What does he do in the evening?", "He tells stories to the children."]]},
  gram: ["he / she + verb + s", [["I, you, we, they", "he, she, it"], ["I play", "he plays"], ["I watch", "she watches"], ["I go", "he goes"], ["I have", "she has"]], "مع he وshe وit أضيف s للفعل: he plays. وإذا انتهى الفعل بـ ch أو sh أو o أضيف es: watches, washes, goes. وانتبه: have تصير has."],
  sound: ["في gets نسمع s مثل السين، وفي plays نسمعها مثل الزاي، وفي washes نزيد مقطعًا «إِز».", [["plays", "goes",true], ["watches", "washes",true], ["gets", "plays",false]]],
  rhyme: ["She gets up and she combs her hair,", "He has his breakfast on a chair!", "She goes to school, he goes there too,", "They meet the teacher, just like you!"],
  pair: [["What time does your brother get up?", "He gets up at seven."], ["Where does she go every day?", "She goes to school."], ["When does your mum watch TV?", "In the evening."]],
  write: ["Write about a day in your sister's, brother's or friend's life.", "أكتب عن يوم في حياة أختي أو أخي أو صديقي، ولا أنسى حرف s.", "My sister gets up at seven. She has breakfast, then she goes to school. In the afternoon, she plays with her friends."],
  sort: ["Add s or es?", ["s", "es"], [["get", "s"], ["play", "s"], ["read", "s"], ["go", "es"], ["watch", "es"], ["wash", "es"]]],
  points: [
    "He plays, she plays: add s. [[أضيف s مع he وshe]]",
    "go: goes, do: does [[أضيف es]]",
    "watch: watches, wash: washes [[أضيف es بعد ch وsh]]",
    "have: has [[شاذّ]]",
    "I play, they play: no s [[بلا s]]",
    "What time does he get up? [[السؤال بـ does]]"],
  quiz: [
    ["We say: She play tennis.",false,"She plays tennis."],
    ["We say: He goes to school.",true,"go + es"],
    ["“I has lunch” is correct.",false,"I have lunch. She has lunch."],
    ["watch + es = watches.",true,"ch: add es"],
    ["We say: They plays.",false,"They play: no s"],
    ["A baker makes bread.",true,"Baker: [[خبّاز]]"]],
  fill: [["Peter", "gets", "up at seven."], ["Kate", "has", "breakfast at eight."], ["Mike", "goes", "to school every morning."]],
  tf: [["Am Salah lives in Sfax.",false,"He's a fisherman in Mahdia."], ["His boat is blue.",true,"“He works on his blue boat.”"], ["He washes his boat in the afternoon.",true,"“In the afternoon, he washes his boat.”"]],
  mcq: [
    ["She … TV every evening.", ["watch", "watches", "watching"],1,"she: watch + es"],
    ["My brothers … football.", ["play", "plays", "playing"],0,"They: no s"],
    ["Tom … a big breakfast.", ["have", "haves", "has"],2,"he: has"]]
});
