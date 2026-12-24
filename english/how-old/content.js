/* How old are you? : Prime English, p. 32 to 35 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 2: I'm 12", n: 5, t: "How old are you?", p: "32 to 35", bg: "school",
  talk: [
    ["Lina", "Hi, Sam! How old are you?", "أهلًا سام! كم عمرك؟"],
    ["Sam", "I'm twelve. And you?", "عمري اثنا عشر عامًا. وأنت؟"],
    ["Lina", "I'm eleven.", "عمري أحد عشر عامًا."],
    ["Sam", "Look, this is my brother, Ben.", "انظري، هذا أخي بن."],
    ["Lina", "Hello, Ben! How old is he?", "مرحبا يا بن! كم عمره؟"],
    ["Sam", "He's five. He's very funny!", "عمره خمس سنوات. هو مضحك جدًّا!"]],
  words: [
    ["🎈", "how old", "كم العمر"],
    ["n:12", "twelve", "اثنا عشر"],
    ["n:11", "eleven", "أحد عشر"],
    ["👶", "young", "صغير السنّ"],
    ["👵", "old", "كبير السنّ / قديم"],
    ["➕", "too", "أيضًا"],
    ["🏠", "live", "أسكن"],
    ["📧", "e-mail", "بريد إلكتروني"]],
  say: [
    ["❓", "How old are you?", "كم عمرك؟"],
    ["🎈", "I'm twelve years old.", "عمري اثنا عشر عامًا."],
    ["👦", "He is five years old.", "عمره خمس سنوات."],
    ["👧", "She is eleven, too.", "عمرها أحد عشر عامًا أيضًا."],
    ["🏠", "I live in Tunis.", "أسكن في تونس العاصمة."],
    ["📧", "This is my e-mail.", "هذا بريدي الإلكتروني."]],
  text: {t: "An e-mail from Tom", parts: [
    "Hi! My name's Tom. I'm eleven years old. I'm from England.",
    "I live in Oxford. It's an old town, but it's very nice.",
    "How old are you? Where do you live? Please write soon! Love, Tom"],
    qa: [["How old is Tom?", "He's eleven years old."], ["Where does Tom live?", "He lives in Oxford."], ["Is Oxford a new town?", "No, it's an old town."]]},
  gram: ["Say your age", [["Who?", "Question", "Answer"], ["you", "How old are you?", "I'm twelve."], ["he", "How old is he?", "He's five."], ["she", "How old is she?", "She's eleven."]], "انتبه! في الإنجليزيّة نستعمل am / is / are للعمر: I am twelve. ولا نقول I have كما في الفرنسيّة (J'ai 12 ans)."],
  sound: ["في old نسمع حرف O باسمه: «أُوْلد». ومثلها go و no.", [["old", "cold",true], ["ten", "pen",true], ["five", "fifteen",false]]],
  rhyme: ["How old are you? Tell me, do!", "I'm eleven, just like you!", "Seven and four, or six and five,", "Eleven bees in one big hive!"],
  pair: [["How old are you?", "I'm twelve."], ["How old is your friend?", "She's eleven."], ["Where do you live?", "I live in Tunis."]],
  write: ["Write an e-mail to Tom.", "أكتب رسالة إلكترونيّة قصيرة إلى Tom: الاسم، العمر، البلد، أين أسكن.", "Hi, Tom! My name's Nour. I'm twelve. I'm from Tunisia and I live in Sousse. It's a big town. Love, Nour"],
  sort: ["Name, age or place?", ["Name", "Age", "Place"], [["My name's Tom.", "Name"], ["He is Ben.", "Name"], ["I'm twelve.", "Age"], ["She's five years old.", "Age"], ["I live in Oxford.", "Place"], ["I'm from Sfax.", "Place"]]],
  points: [
    "How old are you? [[كم عمرك؟]]",
    "I'm twelve = I'm twelve years old. [[عمري 12 عامًا]]",
    "Say “I am twelve”, not “I have twelve”. [[نستعمل am ولا نستعمل have]]",
    "He is five. She is six. [[عمره / عمرها]]",
    "I live in + town. [[أسكن في…]]",
    "too = also [[أيضًا]]"],
  quiz: [
    ["“How old are you?” asks for the age.",true,"Answer: I'm twelve."],
    ["We say: I have twelve years.",false,"I'm twelve years old."],
    ["“She's ten” is correct.",true,"She is ten."],
    ["“I live in Tunis” gives a place.",true,"Tunis is a place."],
    ["For a boy we say: How old is she?",false,"How old is he?"],
    ["I'm ten, my friend is ten, too. We are the same age.",true,"Too = also."]],
  fill: [["How", "old", "are you?"], ["Ben", "is", "five years old."], ["I", "live", "in Sfax."]],
  tf: [["Tom is twelve.",false,"He's eleven years old."], ["Tom is from England.",true,"“I'm from England.”"], ["Oxford is an old town.",true,"“It's an old town, but it's very nice.”"]],
  mcq: [
    ["How old is your brother?", ["He's from Tunis.", "He's nine.", "I'm nine."],1,"Brother: he is nine."],
    ["Which sentence is correct?", ["I am twelve.", "I have twelve.", "I are twelve."],0,"Age: I am"],
    ["Where do you live?", ["I'm fine.", "I'm eleven.", "In Monastir."],2,"Where: a place"]]
});
