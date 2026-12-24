/* Parents and children : Prime English, p. 46 to 48 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 3: My family", n: 8, t: "Parents and children", p: "46 to 48", bg: "garden",
  talk: [
    ["Dad", "Hello! I'm Karim. These are my children.", "مرحبا! أنا كريم. هؤلاء أبنائي."],
    ["Teacher", "Nice to meet you! How many children?", "تشرّفت! كم طفلًا؟"],
    ["Dad", "Two: one son and one daughter.", "اثنان: ابن وبنت."],
    ["Teacher", "What are their names?", "ما اسماهما؟"],
    ["Dad", "My daughter is Lina and my son is Skander.", "ابنتي لينا وابني إسكندر."],
    ["Teacher", "They are lovely children!", "إنّهما طفلان لطيفان!"]],
  words: [
    ["👨‍👩‍👧", "parents", "الوالدان"],
    ["👦", "son", "ابن"],
    ["👧", "daughter", "ابنة"],
    ["🧒", "child", "طفل"],
    ["👧👦", "children", "أطفال"],
    ["👶", "baby", "رضيع"]],
  say: [
    ["👨‍👩‍👧", "These are my parents.", "هذان والداي."],
    ["👦", "This is my son.", "هذا ابني."],
    ["👧", "This is my daughter.", "هذه ابنتي."],
    ["🧒", "These are my children.", "هؤلاء أطفالي."],
    ["🔢", "I have two children.", "عندي طفلان."],
    ["👶", "This is a baby.", "هذا رضيع."]],
  text: {t: "A family photo", parts: [
    "This is my grandmother. Her name is Zohra. She is seventy.",
    "These are her children: my father and my aunt. My father is her son. My aunt is her daughter.",
    "And these are the little children: my brother, my sister and me! We are a big family."],
    qa: [["Who is Zohra?", "She's the grandmother."], ["Who is her son?", "The father is her son."], ["Is it a small family?", "No, it's a big family."]]},
  gram: ["This is / These are", [["One: this is", "Many: these are"], ["This is my son.", "These are my sons."], ["This is a child.", "These are children."], ["This is my brother.", "These are my parents."]], "للمفرد: This is، وللجمع: These are. انتبه: جمع child هو children وليس childs."],
  sound: ["في daughter لا ننطق gh: نقول «دوتر». وفي son نسمع «سَن» مثل sun.", [["son", "sun",true], ["this", "these",false], ["child", "children",false]]],
  rhyme: ["This is one and these are two,", "One for me and two for you!", "This is a child, a child at play,", "These are children, hip hip hooray!"],
  pair: [["Who are these people?", "These are my parents."], ["How many children are there?", "There are three children."], ["Is this your brother?", "Yes, this is my brother."]],
  write: ["Write four sentences about a family photo.", "أكتب أربع جمل عن صورة عائليّة: اثنتان بـ This is واثنتان بـ These are.", "This is my grandfather. These are my parents. This is my sister. These are my cousins."],
  sort: ["This is or these are?", ["This is", "These are"], [["my son", "This is"], ["a child", "This is"], ["my mother", "This is"], ["my parents", "These are"], ["children", "These are"], ["my sisters", "These are"]]],
  points: [
    "This is + one [[المفرد]]",
    "These are + many [[الجمع]]",
    "one child, two children [[جمع شاذّ]]",
    "son = boy, daughter = girl [[ابن، ابنة]]",
    "parents = mother and father [[الوالدان]]",
    "I'm my mother's child. [[أنا طفل أمّي]]"],
  quiz: [
    ["“Parents” means mother and father.",true,"parents = mum and dad"],
    ["We say: two childs.",false,"two children"],
    ["A son is a boy.",true,"son = boy, daughter = girl"],
    ["“These are my mother.”",false,"This is my mother."],
    ["“This” is for one.",true,"This is a book."],
    ["A daughter is a girl.",true,"Lina is Karim's daughter."]],
  fill: [["", "These", "are my parents."], ["One child, two", "children", "."], ["This", "is", "my son."]],
  tf: [["Zohra is seventy.",true,"“She is seventy.”"], ["The aunt is Zohra's son.",false,"The aunt is her daughter."], ["It is a big family.",true,"“We are a big family.”"]],
  mcq: [
    ["… are my sisters.", ["This", "These", "She"],1,"Sisters: many"],
    ["Karim is a father. Lina is his:", ["daughter", "son", "mother"],0,"Lina is a girl."],
    ["The plural of “child” is:", ["childs", "childes", "children"],2,"one child, two children"]]
});
