/* Every day I… : Prime English, p. 158 to 161 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 11: My activities", n: 31, t: "Every day I…", p: "158 to 161", bg: "city",
  talk: [
    ["Teacher", "What time do you get up, Yasmine?", "على أيّ ساعة تنهضين يا ياسمين؟"],
    ["Yasmine", "I get up at six thirty.", "أنهض على السادسة والنصف."],
    ["Teacher", "What do you do then?", "ثمّ ماذا تفعلين؟"],
    ["Yasmine", "I wash my face and I have breakfast.", "أغسل وجهي وأتناول فطوري."],
    ["Teacher", "Do you brush your teeth?", "هل تنظّفين أسنانك؟"],
    ["Yasmine", "Yes, every day, after breakfast!", "نعم، كلّ يوم، بعد الفطور!"]],
  words: [
    ["⏰", "get up", "أنهض"],
    ["🧼", "wash my face", "أغسل وجهي"],
    ["💇", "comb my hair", "أمشط شعري"],
    ["🥣", "have breakfast", "أتناول الفطور"],
    ["🪥", "brush my teeth", "أنظّف أسناني"],
    ["🎒", "go to school", "أذهب إلى المدرسة"],
    ["🐓", "early", "باكرًا"],
    ["🦉", "late", "متأخّرًا"],
    ["🛏️", "go to bed", "أذهب إلى الفراش"]],
  say: [
    ["⏰", "I get up early.", "أنهض باكرًا."],
    ["🧼", "I wash my face.", "أغسل وجهي."],
    ["🥣", "I have breakfast at seven.", "أتناول الفطور على السابعة."],
    ["🪥", "I brush my teeth every day.", "أنظّف أسناني كلّ يوم."],
    ["🎒", "I go to school at eight.", "أذهب إلى المدرسة على الثامنة."],
    ["🦉", "On Sunday, I get up late.", "يوم الأحد أنهض متأخّرًا."]],
  text: {t: "Adam is late", parts: [
    "Every day, I get up at six thirty. I wash my face, I comb my hair and I have breakfast.",
    "But today I get up at seven forty-five! I have no time. I put on my clothes and I run to school.",
    "My friends laugh. “Adam, look at your feet!” Oh no! I'm wearing one black shoe and one red sneaker!"],
    qa: [["What time does Adam get up every day?", "At six thirty."], ["What time does he get up today?", "At seven forty-five."], ["What is on his feet?", "One black shoe and one red sneaker."]]},
  gram: ["Every day, I get up", [["Every day", "Now"], ["I wash my face every day.", "I'm washing my face now."], ["I drink milk every day.", "I'm drinking milk now."], ["I go to school every day.", "I'm going to school now."]], "للعادة اليوميّة (every day) أستعمل الفعل بلا am وبلا ing: I wash. ولما يحدث الآن أستعمل I'm washing. وانتبه: one tooth, two teeth."],
  sound: ["في comb لا ننطق b: نقول «كُوم».", [["face", "late",true], ["comb", "home",true], ["wash", "watch",false]]],
  rhyme: ["I get up early, I wash my face,", "I put each thing in the right place!", "I brush my teeth, I comb my hair,", "I say hello to my teddy bear!"],
  pair: [["What time do you get up?", "I get up at six thirty."], ["When do you brush your teeth?", "After breakfast."], ["What time do you go to bed?", "At nine o'clock."]],
  write: ["Write what you do every morning.", "أكتب ماذا أفعل كلّ صباح، مرتّبًا، باستعمال then (ثمّ).", "Every day, I get up at six. I wash my face, then I have breakfast. I brush my teeth. Then I go to school."],
  sort: ["Before school or after school?", ["Before school", "After school"], [["I get up.", "Before school"], ["I wash my face.", "Before school"], ["I have breakfast.", "Before school"], ["I do my homework.", "After school"], ["I have dinner.", "After school"], ["I go to bed.", "After school"]]],
  points: [
    "Every day, I get up early. [[كلّ يوم]]",
    "early ≠ late [[باكرًا ≠ متأخّرًا]]",
    "I wash (every day) ≠ I'm washing (now) [[عادة ≠ الآن]]",
    "one tooth, two teeth [[جمع شاذّ]]",
    "then = [[ثمّ]]",
    "after breakfast, before school [[بعد، قبل]]"],
  quiz: [
    ["“Early” is the opposite of “late”.",true,"early ≠ late"],
    ["“Every day, I'm wash my face” is correct.",false,"Every day, I wash my face."],
    ["One tooth, two teeth.",true,"A special plural"],
    ["I comb my teeth.",false,"I brush my teeth. I comb my hair."],
    ["“Then” helps to put actions in order.",true,"I get up, then I wash."],
    ["10 o'clock is early for school.",false,"School starts at eight. It's late!"]],
  fill: [["I", "brush", "my teeth every day."], ["I", "comb", "my hair."], ["I", "drink", "my milk at breakfast."]],
  tf: [["Every day Adam gets up at six thirty.",true,"“Every day, I get up at six thirty.”"], ["Today Adam has breakfast.",false,"He has no time."], ["He's wearing two black shoes.",false,"One black shoe and one red sneaker"]],
  mcq: [
    ["I … my face with water.", ["comb", "wash", "drink"],1,"Water and soap: wash"],
    ["Every day, I:", ["go to school", "going to school", "am go to school"],0,"Every day: no am, no ing"],
    ["The first action of the day:", ["go to bed", "have dinner", "get up"],2,"First, I get up."]]
});
