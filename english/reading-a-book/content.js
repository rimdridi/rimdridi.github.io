/* I'm reading a book : Prime English, p. 106 to 108 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 7: It's 6 o'clock", n: 21, t: "I'm reading a book", p: "106 to 108", bg: "city",
  talk: [
    ["Adam", "Hello, Sam! What are you doing?", "مرحبا سام! ماذا تفعل؟"],
    ["Sam", "I'm reading a book about lions.", "أقرأ كتابًا عن الأسود."],
    ["Adam", "And Ben? Is he sleeping?", "وبن؟ هل ينام؟"],
    ["Sam", "No, he's playing with the cat.", "لا، يلعب مع القطّ."],
    ["Adam", "I'm watching a football match.", "أشاهد مباراة كرة قدم."],
    ["Sam", "Great! I'm coming to your house!", "رائع! أنا قادم إلى بيتك!"]],
  words: [
    ["📖", "reading", "يقرأ"],
    ["✍️", "writing", "يكتب"],
    ["😴", "sleeping", "ينام"],
    ["📺", "watching TV", "يشاهد التلفاز"],
    ["🎹", "playing the piano", "يعزف على البيانو"],
    ["🚶", "going to school", "يذهب إلى المدرسة"],
    ["🎨", "drawing", "يرسم"],
    ["🏃", "running", "يركض"],
    ["🍽️", "eating", "يأكل"]],
  say: [
    ["❓", "What are you doing?", "ماذا تفعل؟"],
    ["📖", "I'm reading a book.", "أقرأ كتابًا."],
    ["😴", "She is sleeping.", "هي نائمة."],
    ["📺", "They are watching TV.", "هم يشاهدون التلفاز."],
    ["🎹", "He is playing the piano.", "هو يعزف على البيانو."],
    ["🏃", "We are running fast.", "نحن نركض بسرعة."]],
  text: {t: "Shh! The baby is sleeping", parts: [
    "It's four o'clock. The baby is sleeping. Dad is reading a newspaper. Mum is writing an e-mail.",
    "Lina is drawing a cat. Skander is playing the drum. Boom, boom, boom!",
    "Now the baby isn't sleeping. The baby is crying! “Skander!” say Mum and Dad."],
    qa: [["What is Dad doing?", "He's reading a newspaper."], ["What is Lina drawing?", "She's drawing a cat."], ["Why is the baby crying?", "Because Skander is playing the drum."]]},
  gram: ["am / is / are + verb + ing", [["Who?", "Verb", "Now"], ["I", "am", "reading"], ["he / she", "is", "playing"], ["we / you / they", "are", "watching"]], "أستعمل هذه الصيغة لما يحدث الآن. ألاحظ الكتابة: write تصير writing (يسقط حرف e) وrun تصير running (يتضاعف n)."],
  sound: ["في watching نسمع «تش»، وفي washing نسمع «ش».", [["watching", "washing",false], ["reading", "eating",true], ["running", "coming",true]]],
  rhyme: ["I am reading, you are too,", "The cat is sleeping in my shoe!", "Dad is cooking, Mum is singing,", "The door is open, the phone is ringing!"],
  pair: [["What are you doing?", "I'm writing a letter."], ["What is the baby doing?", "She's sleeping."], ["Are they playing tennis?", "No, they're reading."]],
  write: ["Look around you. What are people doing now?", "أنظر حولي وأكتب أربع جمل: ماذا يفعل الناس الآن؟", "The teacher is writing. Two girls are reading. Sami is drawing. I'm writing in English!"],
  sort: ["At school or at home?", ["At school", "At home"], [["listening to the teacher", "At school"], ["writing on the board", "At school"], ["playing in the playground", "At school"], ["sleeping in my bed", "At home"], ["helping Mum in the kitchen", "At home"], ["watching TV on the sofa", "At home"]]],
  points: [
    "What are you doing? [[ماذا تفعل الآن؟]]",
    "I am + reading [[أنا أقرأ الآن]]",
    "He is, she is + sleeping [[هو / هي]]",
    "They are, we are + watching [[هم، نحن]]",
    "write: writing, run: running [[أنتبه إلى الكتابة]]",
    "verb + ing = now [[الآن]]"],
  quiz: [
    ["“I'm reading” is about now.",true,"am + reading"],
    ["We say: They is playing.",false,"They are playing."],
    ["We write: writeing.",false,"writing: no e"],
    ["“She's sleeping” means she is in the playground.",false,"She's in bed."],
    ["“Running” has two n.",true,"run, running"],
    ["Question: What are you doing? Answer: I'm drawing.",true,"A good answer!"]],
  fill: [["She", "is", "watching TV."], ["They", "are", "playing basketball."], ["I", "am", "writing a letter."]],
  tf: [["Mum is writing an e-mail.",true,"“Mum is writing an e-mail.”"], ["Skander is sleeping.",false,"He's playing the drum."], ["At the end the baby is crying.",true,"“The baby is crying!”"]],
  mcq: [
    ["They have English. They are:", ["sleeping", "reading", "swimming"],1,"In English class we read."],
    ["What's he doing?", ["He's playing.", "He's tall.", "He's twelve."],0,"Doing: an action"],
    ["write + ing =", ["writeing", "writting", "writing"],2,"The e goes away."]]
});
