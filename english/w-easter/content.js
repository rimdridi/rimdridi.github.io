/* Easter : Wonderland Junior A, p. 106 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  book: "Wonderland Junior A",
  u: "Festivals: Easter",
  t: "Easter",
  p: "106",
  bg: "garden",
  talk: [
    ["Sam", "It's spring! Look at the flowers.", "إنّه الربيع! أنظري إلى الأزهار."],
    ["Lina", "What are the children doing in this picture?", "ماذا يفعل الأطفال في هذه الصورة؟"],
    ["Sam", "They're looking for chocolate eggs.", "يبحثون عن بيض من الشوكولاطة."],
    ["Lina", "Where are the eggs?", "أين البيض؟"],
    ["Sam", "One is on the wall and two are under the table.", "واحدة فوق الحائط واثنتان تحت الطاولة."],
    ["Lina", "And one is in the rabbit's mouth!", "وواحدة في فم الأرنب!"]],
  words: [
    ["🥚", "chocolate egg", "بيضة شوكولاطة"],
    ["🧱", "wall", "حائط"],
    ["🍬", "sweets", "حلوى"],
    ["🐰", "rabbit", "أرنب"],
    ["🌷", "flower", "زهرة"],
    ["🧺", "basket", "سلّة"]],
  say: [
    ["🥚", "The egg is under the flower.", "البيضة تحت الزهرة."],
    ["🐰", "The rabbit can jump.", "الأرنب يستطيع القفز."],
    ["🍬", "Do you like sweets?", "هل تحبّ الحلوى؟"],
    ["🧱", "It's on the wall.", "إنّها فوق الحائط."],
    ["👀", "They're looking for eggs.", "يبحثون عن البيض."],
    ["🌷", "The flowers are purple.", "الأزهار بنفسجيّة."]],
  text: {t: "The egg hunt", parts: [
    "In England, some children have an egg hunt in spring. Tom has got a big basket.",
    "He's looking under the table. One egg! He's looking on the wall. Two eggs!",
    "But where is the big chocolate egg? His little sister is sitting in the flowers. Her mouth is brown!"],
    qa: [["What has Tom got?", "A big basket."], ["Where is Tom looking first?", "Under the table."], ["Who has got the big egg?", "His little sister. It's in her mouth!"]]},
  gram: [
    "Where is the egg?",
    [["Where?", "Say"], ["in", "It's in the basket."], ["on", "It's on the wall."], ["under", "It's under the table."]],
    "أراجع كلمات المكان in, on, under لأبحث عن البيض. وأستعمل looking for لأقول «يبحث عن». نتعلّم هنا كيف يحتفل أطفال في بلدان أخرى."],
  sound: ["في Easter ننطق ea «إي» طويلة، مثل eat.",[["egg", "leg",true], ["wall", "ball",true], ["sweets", "sweater",false]]],
  rhyme: ["Little rabbit, hop to me,", "Is there an egg behind the tree?", "One in the basket, one in the sun,", "Let's all share them, every one!"],
  pair: [
    ["Do you like chocolate?", "Yes, I do."],
    ["Where's the rabbit?", "It's in the garden."],
    ["What are you looking for?", "I'm looking for an egg."]],
  write: ["Hide three eggs in a drawing and say where they are.", "أرسم حديقة وأخفي فيها ثلاث بيضات ثمّ أكتب أين هي.", "One egg is on the wall. One egg is under the chair. One egg is in the box."],
  sort: [
    "Can we eat it?",
    ["Yes, we can", "No, we can't"],
    [["chocolate egg", "Yes, we can"], ["wall", "No, we can't"], ["sweets", "Yes, we can"], ["basket", "No, we can't"], ["banana", "Yes, we can"], ["chair", "No, we can't"]]],
  points: [
    "egg, chocolate egg [[بيضة، بيضة شوكولاطة]]",
    "rabbit, flower [[أرنب، زهرة]]",
    "wall, basket [[حائط، سلّة]]",
    "sweets: not every day! [[الحلوى: ليس كلّ يوم]]",
    "Easter is in spring. [[في الربيع]]",
    "I'm looking for… [[أبحث عن]]"],
  quiz: [
    ["Easter is in spring.",true,"March or April"],
    ["A rabbit has got long ears.",true,"long ears"],
    ["We say “an chocolate egg”.",false,"a chocolate egg, an egg"],
    ["“Looking for” means “eating”.",false,"looking for: I want to find it"],
    ["A flower can run.",false,"A rabbit can run."],
    ["Too many sweets are bad for our teeth.",true,"Sweets: only sometimes"]],
  fill: [["Do you", "like", "chocolate?"], ["I'm", "looking", "for an egg."], ["A rabbit", "can", "jump."]],
  tf: [
    ["Tom has got a small box.",false,"He's got a big basket."],
    ["One egg is under the table.",true,"“under the table. One egg!”"],
    ["His sister's mouth is brown.",true,"“Her mouth is brown!”"]],
  mcq: [
    ["Where are the eggs?",["Yes, I do.", "They're in the basket.", "It's chocolate."],1,"Where…? → in the basket"],
    ["A rabbit has got long ____.",["ears", "fingers", "hands"],0,"long ears"],
    ["Do you like sweets?",["Yes, I am.", "Yes, they are.", "Yes, I do."],2,"Do…? → do"]],
  drill: [
    ["Listen and say", "106", [
      ["🐰", "What's this?",["a rabbit", "a mouse", "a cat"],0],
      ["🌷", "What's this?",["a tree", "a flower", "an egg"],1],
      ["🍬", "What are these?",["flowers", "eggs", "sweets"],2],
      ["🧱", "What's this?",["a wall", "a basket", "a table"],0],
      ["🧺", "What's this?",["a box", "a basket", "a bag"],1],
      ["🍫", "I like ___.",["cheese", "bread", "chocolate"],2]]],
    ["Look and answer", "106", [
      ["p:on", "The ball is ___ the box.",["on", "under"],0],
      ["p:under", "The ball is ___ the table.",["in", "under"],1],
      ["p:in", "The ball is ___ the box.",["in", "on"],0],
      ["🐰", "The rabbit is ___.",["jumping", "reading"],0],
      ["", "Do you like sweets? ✘ No, I ___.",["do", "don't"],1],
      ["", "They're looking ___ eggs.",["for", "in"],0]]]]
});
