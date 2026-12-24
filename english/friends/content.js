/* My friends : Prime English, p. 62 to 64 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 4: Parts of the body", n: 12, t: "My friends", p: "62 to 64", bg: "school",
  talk: [
    ["Mum", "Who are these children, Yasmine?", "من هؤلاء الأطفال يا ياسمين؟"],
    ["Yasmine", "They are my friends, Adam and Sam.", "إنّهم صديقاي آدم وسام."],
    ["Mum", "Who is Adam? The tall boy?", "من هو آدم؟ الولد الطويل؟"],
    ["Yasmine", "No, Adam is short. Sam is tall.", "لا، آدم قصير. سام طويل."],
    ["Mum", "They are different!", "إنّهما مختلفان!"],
    ["Yasmine", "Yes, but they are very good friends.", "نعم، لكنّهما صديقان حميمان."]],
  words: [
    ["q:tall", "tall", "طويل القامة"],
    ["q:short", "short", "قصير القامة"],
    ["q:slim", "slim", "نحيف"],
    ["q:big", "big", "ضخم"],
    ["🧑‍🤝‍🧑", "friends", "أصدقاء"],
    ["c:#ffd76a", "blond", "أشقر"],
    ["💛", "kind", "لطيف"]],
  say: [
    ["🧑‍🤝‍🧑", "They are my friends.", "هم أصدقائي."],
    ["🦒", "Sam is very tall.", "سام طويل جدًّا."],
    ["🐧", "Adam is short.", "آدم قصير القامة."],
    ["👧", "She has long hair.", "شعرها طويل."],
    ["💛", "He is a kind boy.", "هو ولد لطيف."],
    ["🌈", "We are all different.", "كلّنا مختلفون."]],
  text: {t: "Best friends", parts: [
    "Salma and Ines are best friends. Salma is tall. Her hair is short and black.",
    "Ines is short. Her hair is long and brown. She is very funny.",
    "They are different, but they like the same things: books, music and football!"],
    qa: [["Who is tall?", "Salma is tall."], ["What colour is Ines's hair?", "It's brown."], ["What do they like?", "They like books, music and football."]]},
  gram: ["I am, you are, he is…", [["Who?", "Verb", "Example"], ["I", "am", "I am tall."], ["he / she / it", "is", "She is tall."], ["you / we / they", "are", "They are tall."]], "أغيّر الفعل حسب الضمير: am مع I، وis مع he وshe وit، وare مع you وwe وthey. أصف زميلي بكلمات لطيفة ولا أسخر من شكل أحد."],
  sound: ["في tall وball وsmall نسمع نفس الصوت.", [["tall", "small",true], ["short", "sport",true], ["slim", "time",false]]],
  rhyme: ["Tall or short, or big or small,", "We are friends, we like you all!", "Black hair, brown hair, long or curly,", "Come and play, but come here early!"],
  pair: [["Are you tall?", "Yes, I'm tall."], ["Who's your best friend?", "It's Mariem."], ["Is he short?", "No, he isn't. He's tall."]],
  write: ["Describe your best friend.", "أصف صديقي المفضّل: الاسم، القامة، الشعر، العينان، وصفة جميلة.", "My best friend is Youssef. He's tall and slim. His hair is black and his eyes are brown. He's very kind."],
  sort: ["He, she or they?", ["He", "She", "They"], [["my brother", "He"], ["Sam", "He"], ["my mother", "She"], ["Ines", "She"], ["my friends", "They"], ["Salma and Ines", "They"]]],
  points: [
    "I am, you are, he is, she is [[أنا، أنت، هو، هي]]",
    "we are, they are [[نحن، هم / هنّ]]",
    "tall ≠ short [[طويل ≠ قصير]]",
    "big ≠ slim [[ضخم ≠ نحيف]]",
    "They = two or more people [[شخصان أو أكثر]]",
    "We are different and we are friends. [[نحن مختلفون وأصدقاء]]"],
  quiz: [
    ["“Tall” is the opposite of “short”.",true,"tall ≠ short"],
    ["Adam and Sam: I say “he”.",false,"Two people: they"],
    ["We say: They is my friends.",false,"They are my friends."],
    ["“She” is for Yasmine.",true,"Yasmine is a girl."],
    ["“I am tall” is correct.",true,"I am"],
    ["It is kind to laugh at a friend.",false,"A good friend is kind."]],
  fill: [["Lina and I", "are", "friends."], ["Sam", "is", "very tall."], ["I", "am", "twelve."]],
  tf: [["Ines is tall.",false,"Ines is short."], ["Salma's hair is short.",true,"“Her hair is short and black.”"], ["They like football.",true,"“Books, music and football!”"]],
  mcq: [
    ["Paula and Mario … from Rome.", ["is", "are", "am"],1,"Two people: are"],
    ["A giraffe is:", ["tall", "short", "blond"],0,"A giraffe is very tall."],
    ["My sister is slim. … is slim.", ["He", "They", "She"],2,"Sister: she"]]
});
