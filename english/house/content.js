/* My house : Prime English, p. 144 to 148 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 10: In my house", n: 28, t: "My house", p: "144 to 148", bg: "city",
  talk: [
    ["Adam", "I'm home! Where's Mum?", "أنا في البيت! أين أمّي؟"],
    ["Dad", "She's in the garden.", "هي في الحديقة."],
    ["Adam", "And where's my sister?", "وأين أختي؟"],
    ["Dad", "She's in her bedroom.", "هي في غرفتها."],
    ["Adam", "I'm hungry! What's in the kitchen?", "أنا جائع! ماذا في المطبخ؟"],
    ["Dad", "A surprise! Come and see!", "مفاجأة! تعال وانظر!"]],
  words: [
    ["🏠", "house", "منزل"],
    ["🛏️", "bedroom", "غرفة نوم"],
    ["🍳", "kitchen", "مطبخ"],
    ["🛁", "bathroom", "حمّام"],
    ["🛋️", "living-room", "غرفة جلوس"],
    ["🍽️", "dining-room", "غرفة أكل"],
    ["🌳", "garden", "حديقة"]],
  say: [
    ["🏠", "This is my house.", "هذا منزلي."],
    ["❓", "Where's Dad?", "أين أبي؟"],
    ["🍳", "He's in the kitchen.", "هو في المطبخ."],
    ["🛏️", "She's in her bedroom.", "هي في غرفتها."],
    ["🌳", "We play in the garden.", "نلعب في الحديقة."],
    ["🛋️", "The living-room is big.", "غرفة الجلوس كبيرة."]],
  text: {t: "Hide and seek", parts: [
    "Yasmine and Rayan play hide and seek. Yasmine counts to twenty. “Eighteen, nineteen, twenty! I'm coming!”",
    "She looks in the kitchen. No! She looks in the bathroom. No! She looks in the living-room. No!",
    "“Where are you, Rayan?” Then she hears a little noise in the garden. Rayan is in a tree!"],
    qa: [["What do they play?", "They play hide and seek."], ["Who counts?", "Yasmine counts."], ["Where is Rayan?", "He's in the garden, in a tree."]]},
  gram: ["Where's…? He's / She's in…", [["Question", "Answer"], ["Where's Mum?", "She's in the living-room."], ["Where's Dad?", "He's in the garden."], ["Where are the children?", "They're in the bedroom."]], "أسأل بـ Where's للمفرد وWhere are للجمع. وأعوّض الاسم بضمير: Mum تصير She، وDad يصير He، وthe children تصير They."],
  sound: ["في kitchen نسمع tch مثل «تش»، وفي house نسمع ou مثل «أَوْ».", [["house", "mouse",true], ["room", "moon",true], ["kitchen", "bathroom",false]]],
  rhyme: ["In the kitchen, in the hall,", "Where's my little rubber ball?", "In the bathroom? In the shed?", "No, it's sleeping in my bed!"],
  pair: [["Where's your mum?", "She's in the kitchen."], ["Where's your brother?", "He's in his bedroom."], ["Where do you sleep?", "In my bedroom."]],
  write: ["Write where the people in your family are now.", "أكتب أين أفراد عائلتي الآن، كلّ شخص في مكان.", "Mum is in the living-room. Dad is in the garden. My sister is in her bedroom. I'm in the kitchen."],
  sort: ["In which room?", ["bedroom", "kitchen", "bathroom"], [["I sleep.", "bedroom"], ["My bed is here.", "bedroom"], ["We cook lunch.", "kitchen"], ["The plates are here.", "kitchen"], ["I wash my face.", "bathroom"], ["I brush my teeth.", "bathroom"]]],
  points: [
    "Where's Mum? She's in the kitchen. [[أين؟ في…]]",
    "Where are the children? They're in… [[الجمع]]",
    "bed + room = bedroom [[كلمة مركّبة]]",
    "bath + room = bathroom [[كلمة مركّبة]]",
    "his bedroom, her bedroom [[غرفته، غرفتها]]",
    "Who? = a person, Where? = a place [[من؟ أين؟]]"],
  quiz: [
    ["I sleep in the bedroom.",true,"bed + room"],
    ["We cook in the bathroom.",false,"We cook in the kitchen."],
    ["“Where” asks for a place.",true,"Where's Dad? In the garden."],
    ["Mum: “He's in the garden.”",false,"She's in the garden."],
    ["The trees are in the garden.",true,"Garden: [[حديقة]]"],
    ["We eat in the dining-room.",true,"dining = eating"]],
  fill: [["", "Where", "'s Dad? He's in the garden."], ["", "Who", "'s in the kitchen? Mum."], ["Where are the children?", "They", "'re in the bedroom."]],
  tf: [["Rayan counts to twenty.",false,"Yasmine counts."], ["Yasmine looks in the kitchen.",true,"“She looks in the kitchen.”"], ["Rayan is in a tree.",true,"“Rayan is in a tree!”"]],
  mcq: [
    ["Where's Hana?", ["She's ten.", "She's in her bedroom.", "She's my sister."],1,"Where: a place"],
    ["I wash my hands in the:", ["bathroom", "bedroom", "garage"],0,"Bathroom: water"],
    ["Mum and Dad … in the living-room.", ["is", "am", "are"],2,"Two people: are"]]
});
