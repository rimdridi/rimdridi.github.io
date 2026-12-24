/* In my house : Prime English, p. 149 to 152 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 10: In my house", n: 29, t: "In my house", p: "149 to 152", bg: "city",
  talk: [
    ["Lina", "Welcome to my house, Yasmine!", "مرحبا بك في منزلي يا ياسمين!"],
    ["Yasmine", "It's lovely! What's there in the living-room?", "إنّه جميل! ماذا يوجد في غرفة الجلوس؟"],
    ["Lina", "There's a sofa and a big carpet.", "فيها أريكة وزربيّة كبيرة."],
    ["Yasmine", "And in your bedroom?", "وفي غرفتك؟"],
    ["Lina", "There are two beds and a desk.", "فيها سريران ومكتب."],
    ["Yasmine", "And a cat on the desk!", "وقطّ فوق المكتب!"]],
  words: [
    ["🛋️", "sofa", "أريكة"],
    ["x:carpet", "carpet", "زربيّة"],
    ["x:fridge", "fridge", "ثلّاجة"],
    ["🛏️", "bed", "سرير"],
    ["📺", "TV set", "جهاز تلفاز"],
    ["x:table", "table", "طاولة"],
    ["x:cooker", "cooker", "موقد الطبخ"],
    ["💡", "lamp", "مصباح"]],
  say: [
    ["❓", "What's there in the kitchen?", "ماذا يوجد في المطبخ؟"],
    ["🧊", "There's a big fridge.", "توجد ثلّاجة كبيرة."],
    ["🛏️", "There are two beds.", "يوجد سريران."],
    ["🛋️", "The cat is on the sofa.", "القطّ على الأريكة."],
    ["💡", "There's a lamp on the table.", "يوجد مصباح على الطاولة."],
    ["🏠", "My house is small but nice.", "منزلي صغير لكنّه جميل."]],
  text: {t: "The upside-down house", parts: [
    "Mr Topsy has a funny house. There's a bed in the kitchen. He sleeps next to the fridge!",
    "There's a cooker in the bathroom and there are three sofas in the garden.",
    "And the carpet? It isn't on the floor. It's on the ceiling! “It's my house and I like it!” says Mr Topsy."],
    qa: [["Where is the bed?", "It's in the kitchen."], ["How many sofas are there in the garden?", "There are three sofas."], ["Where is the carpet?", "It's on the ceiling."]]},
  gram: ["There's a… / There are…", [["One", "Many"], ["There's a bed.", "There are two beds."], ["There's a table.", "There are four chairs."], ["There's a sofa in the living-room.", "There are plates in the kitchen."]], "There's = There is للمفرد. There are للجمع مع s في آخر الاسم. للسؤال: What's there in…? (ماذا يوجد في…؟)."],
  sound: ["في table وable نسمع نفس النهاية. وفي sofa نسمع o طويلة.", [["bed", "red",true], ["fridge", "bridge",true], ["table", "carpet",false]]],
  rhyme: ["There's a sofa, soft and blue,", "There's a chair for me and you!", "There's a carpet on the floor,", "There's a cat behind the door!"],
  pair: [["What's there in your bedroom?", "There's a bed and a desk."], ["Is there a TV set in the kitchen?", "No, there isn't."], ["How many chairs are there?", "There are six chairs."]],
  write: ["Describe your bedroom.", "أصف غرفتي في أربع جمل باستعمال There's وThere are.", "My bedroom is small. There's a bed and a desk. There are two chairs. There's a blue carpet on the floor."],
  sort: ["Where is it?", ["living-room", "kitchen", "bedroom"], [["a sofa", "living-room"], ["a TV set", "living-room"], ["a fridge", "kitchen"], ["a cooker", "kitchen"], ["a bed", "bedroom"], ["a pillow", "bedroom"]]],
  points: [
    "There's a fridge. [[يوجد (مفرد)]]",
    "There are two beds. [[يوجد (جمع)]]",
    "What's there in…? [[ماذا يوجد في…؟]]",
    "in the kitchen, on the floor [[في، على]]",
    "Is there a TV? Yes, there is. [[سؤال وجواب]]",
    "sofa, carpet, table, lamp, fridge, cooker [[الأثاث]]"],
  quiz: [
    ["The fridge is cold inside.",true,"Milk and meat are in the fridge."],
    ["We say: There's two beds.",false,"There are two beds."],
    ["We cook on the cooker.",true,"cook, cooker"],
    ["The carpet is usually on the ceiling.",false,"It's on the floor."],
    ["“There's” means “There is”.",true,"There's = There is"],
    ["I sleep in a table.",false,"I sleep in a bed."]],
  fill: [["", "There's", "a sofa in the living-room."], ["", "There", "are two beds."], ["The milk is in the", "fridge", "."]],
  tf: [["The bed is in the bedroom.",false,"It's in the kitchen."], ["There are three sofas in the garden.",true,"“Three sofas in the garden”"], ["Mr Topsy likes his house.",true,"“It's my house and I like it!”"]],
  mcq: [
    ["What's there in the kitchen?", ["It's big.", "There's a cooker.", "She's cooking."],1,"What's there: a thing"],
    ["There … four chairs.", ["are", "is", "am"],0,"Four: many"],
    ["We sit together on the:", ["lamp", "fridge", "sofa"],2,"A sofa is for sitting."]]
});
