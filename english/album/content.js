/* My photo album : Prime English, p. 49 to 52 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 3: My family", n: 9, t: "My photo album", p: "49 to 52", bg: "city",
  talk: [
    ["Sam", "What's this, Yasmine?", "ما هذا يا ياسمين؟"],
    ["Yasmine", "It's my photo album. Look!", "إنّه ألبوم صوري. انظر!"],
    ["Sam", "Who's this?", "من هذه؟"],
    ["Yasmine", "It's my grandma. She's on a camel!", "إنّها جدّتي. إنّها على جمل!"],
    ["Sam", "Wow! And who's this baby?", "يا سلام! ومن هذا الرضيع؟"],
    ["Yasmine", "It's me! I'm one year old.", "إنّه أنا! عمري سنة واحدة."]],
  words: [
    ["📸", "photo", "صورة"],
    ["📔", "album", "ألبوم"],
    ["👧", "girl", "بنت"],
    ["👦", "boy", "ولد"],
    ["🚲", "bike", "درّاجة"],
    ["✈️", "plane", "طائرة"],
    ["👵", "grandma", "جدّة"],
    ["👴", "grandpa", "جدّ"]],
  say: [
    ["❓", "Who's this?", "من هذا / من هذه؟"],
    ["👵", "It's my grandma.", "إنّها جدّتي."],
    ["❔", "What's this?", "ما هذا؟"],
    ["🚲", "It's his bike.", "إنّها درّاجته."],
    ["📸", "Look at this photo.", "انظر إلى هذه الصورة."],
    ["👧", "She is a little girl.", "هي بنت صغيرة."]],
  text: {t: "Grandpa's photo", parts: [
    "Adam looks at an old photo. “Who's this boy, Mum?”",
    "“It's your grandpa! He's ten. And this is his bike.” The bike is very big and Grandpa is very small.",
    "“And what's this?” “It's a cat! His cat's name is Simsim.”"],
    qa: [["Who is the boy in the photo?", "He's Adam's grandpa."], ["How old is Grandpa in the photo?", "He's ten."], ["What's the cat's name?", "It's Simsim."]]},
  gram: ["Who or what?", [["A person: who", "A thing: what"], ["Who's this?", "What's this?"], ["It's my father.", "It's a bike."], ["It's Yasmine.", "It's an album."]], "أسأل عن شخص بـ Who (من؟) وأسأل عن شيء بـ What (ما؟). والجواب في الحالتين: It's… = It is…"],
  sound: ["في who لا ننطق w: نقول «هو» مثل حرف h.", [["who", "you",true], ["bike", "like",true], ["boy", "bike",false]]],
  rhyme: ["Who's this? It's Jane!", "What's this? It's a plane!", "Who's this? It's Mike!", "What's this? It's a bike!"],
  pair: [["Who's this?", "It's my grandpa."], ["What's this?", "It's a plane."], ["What's her name?", "Her name is Zohra."]],
  write: ["Describe a photo in three sentences.", "أصف صورة في ثلاث جمل: من هذا؟ ما هذا؟", "This is my brother. He's six. This is his new bike."],
  sort: ["Who or what?", ["Who?", "What?"], [["my father", "Who?"], ["Yasmine", "Who?"], ["a little girl", "Who?"], ["a bike", "What?"], ["a plane", "What?"], ["an album", "What?"]]],
  points: [
    "Who's this? asks for a person. [[من؟]]",
    "What's this? asks for a thing. [[ما؟]]",
    "It's = It is [[إنّه / إنّها]]",
    "his bike: the bike of a boy [[درّاجته]]",
    "her bike: the bike of a girl [[درّاجتها]]",
    "grandma, grandpa [[جدّة، جدّ]]"],
  quiz: [
    ["“Who” asks for a person.",true,"Who's this? It's my dad."],
    ["“What's this? It's my sister.” is correct.",false,"Who's this? It's my sister."],
    ["A plane is a thing.",true,"What's this? It's a plane."],
    ["“His bike” is the bike of a girl.",false,"Her bike"],
    ["“Grandpa” is an old man in my family.",true,"grandpa = grandfather"],
    ["“It's” means “It is”.",true,"It's = It is"]],
  fill: [["", "Who", "'s this? It's my mum."], ["", "What", "'s this? It's an album."], ["This is Mike and this is", "his", "bike."]],
  tf: [["The photo is old.",true,"“Adam looks at an old photo.”"], ["Grandpa is very big in the photo.",false,"The bike is big and Grandpa is small."], ["Simsim is a cat.",true,"“It's a cat!”"]],
  mcq: [
    ["… this? It's my teacher.", ["What's", "Who's", "Where's"],1,"A teacher is a person."],
    ["What's this?", ["It's a plane.", "It's my brother.", "She's ten."],0,"What: a thing"],
    ["This is Amira and this is … plane.", ["his", "he", "her"],2,"Amira is a girl."]]
});
