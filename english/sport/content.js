/* My favourite sport : Prime English, p. 170 to 173 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 12: My favourite sports and pets", n: 34, t: "My favourite sport", p: "170 to 173", bg: "land",
  talk: [
    ["Adam", "What's your favourite sport, Lina?", "ما رياضتك المفضّلة يا لينا؟"],
    ["Lina", "It's swimming. I swim every Saturday.", "السباحة. أسبح كلّ سبت."],
    ["Adam", "I like football. I play with my friends.", "أحبّ كرة القدم. ألعب مع أصدقائي."],
    ["Lina", "Is it your favourite sport?", "هل هي رياضتك المفضّلة؟"],
    ["Adam", "Yes, it is! And my sister likes handball.", "نعم! وأختي تحبّ كرة اليد."],
    ["Lina", "Let's all play together on Sunday!", "هيّا نلعب كلّنا معًا يوم الأحد!"]],
  words: [
    ["⚽", "football", "كرة القدم"],
    ["🏊", "swimming", "سباحة"],
    ["🏓", "table tennis", "كرة الطاولة"],
    ["🤾", "handball", "كرة اليد"],
    ["🏐", "volley-ball", "الكرة الطائرة"],
    ["🏃", "running", "ركض"],
    ["🏀", "basketball", "كرة السلّة"],
    ["🎾", "tennis", "تنس"]],
  say: [
    ["❓", "What's your favourite sport?", "ما رياضتك المفضّلة؟"],
    ["🏊", "My favourite sport is swimming.", "رياضتي المفضّلة هي السباحة."],
    ["⚽", "I like football.", "أحبّ كرة القدم."],
    ["🤾", "My sister likes handball.", "أختي تحبّ كرة اليد."],
    ["🏀", "We play basketball at school.", "نلعب كرة السلّة في المدرسة."],
    ["💪", "Sport is good for you.", "الرياضة مفيدة لك."]],
  text: {t: "Sports day", parts: [
    "It's sports day at school! Yasmine likes running. She runs very fast. One, two, three, go!",
    "Sam likes table tennis, but today he plays basketball. The ball goes up, up… and in the basket!",
    "Omar doesn't run and he doesn't jump. He claps and shouts: “Go, go, go!” Omar's favourite sport is… clapping!"],
    qa: [["What sport does Yasmine like?", "She likes running."], ["What does Sam play today?", "He plays basketball."], ["What does Omar do?", "He claps and shouts."]]},
  gram: ["I like / he likes", [["I, you, we, they", "he, she"], ["I like tennis.", "He likes tennis."], ["We like football.", "My sister likes handball."], ["They like running.", "Hatem likes swimming."]], "like تعني «أحبّ». مع he وshe أضيف s: he likes. وfavourite تعني «المفضّل»: My favourite sport is tennis = I like tennis very much."],
  sound: ["في favourite ننطق جزأين فقط: «فيفْرِت».", [["ball", "tall",true], ["running", "swimming",false], ["like", "bike",true]]],
  rhyme: ["Kick the ball and run, run, run,", "Football, handball, so much fun!", "Swim and jump and play all day,", "Sport is good, hip hip hooray!"],
  pair: [["What's your favourite sport?", "It's handball."], ["Do you like swimming?", "Yes, I do."], ["What sport does your dad like?", "He likes tennis."]],
  write: ["Write about the favourite sports in your family.", "أكتب عن الرياضات المفضّلة في عائلتي، وأنتبه: I like لكن he likes.", "I like basketball. My father likes football. My mother likes running. My brothers like swimming."],
  sort: ["With a ball or without a ball?", ["With a ball", "Without a ball"], [["football", "With a ball"], ["handball", "With a ball"], ["table tennis", "With a ball"], ["running", "Without a ball"], ["swimming", "Without a ball"], ["cycling", "Without a ball"]]],
  points: [
    "What's your favourite sport? [[ما رياضتك المفضّلة؟]]",
    "I like football. [[أحبّ كرة القدم]]",
    "He likes, she likes: add s. [[أضيف s]]",
    "My brothers like: no s [[الجمع: بلا s]]",
    "Is it your favourite sport? Yes, it is. [[سؤال وجواب]]",
    "Sport is good for me. [[الرياضة مفيدة لي]]"],
  quiz: [
    ["We play football with our feet.",true,"foot + ball"],
    ["We say: She like tennis.",false,"She likes tennis."],
    ["We play handball with our hands.",true,"hand + ball"],
    ["We swim in water.",true,"In the sea or in the pool"],
    ["“My brothers likes football” is correct.",false,"My brothers like football."],
    ["“Favourite” means “the one I like best”.",true,"My favourite sport"]],
  fill: [["What's your", "favourite", "sport?"], ["Hatem", "likes", "volley-ball."], ["My friends", "like", "football."]],
  tf: [["Yasmine runs very fast.",true,"“She runs very fast.”"], ["Sam plays handball today.",false,"He plays basketball."], ["Omar runs with Yasmine.",false,"Omar claps and shouts."]],
  mcq: [
    ["We need a pool for:", ["running", "swimming", "tennis"],1,"Pool: water"],
    ["What's your favourite sport?", ["I like handball.", "Yes, I do.", "It's twelve."],0,"The answer is a sport."],
    ["My mother … running.", ["like", "liking", "likes"],2,"she: likes"]]
});
