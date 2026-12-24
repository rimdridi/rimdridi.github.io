/* Welcome to English B : Prime English, p. 7 to 9 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Welcome to English", n: 0, t: "Welcome to English B", p: "7 to 9", bg: "school",
  talk: [
    ["Teacher", "Good morning! Stand up, please.", "صباح الخير! قفوا من فضلكم."],
    ["Sam", "Good morning, teacher!", "صباح الخير يا معلّمتي!"],
    ["Teacher", "Now sit down and open your books.", "والآن اجلسوا وافتحوا كتبكم."],
    ["Lina", "What page, please?", "أيّ صفحة من فضلك؟"],
    ["Teacher", "Page eight. Work in pairs.", "الصفحة الثامنة. اعملوا مثنى مثنى."],
    ["Sam", "OK! Lina, let's work together.", "حسنًا! لينا، هيّا نعمل معًا."]],
  words: [
    ["🧍", "stand up", "أقف"],
    ["x:chair", "sit down", "أجلس"],
    ["📖", "open your book", "أفتح كتابي"],
    ["📕", "close your book", "أغلق كتابي"],
    ["🚪", "open the door", "أفتح الباب"],
    ["👤", "alone", "وحدي"],
    ["👥", "in pairs", "مثنى مثنى"],
    ["👨‍👩‍👧‍👦", "in groups", "في مجموعات"],
    ["🙌", "all together", "كلّنا معًا"]],
  say: [
    ["🧍", "Stand up, please.", "قف من فضلك."],
    ["🪑", "Sit down, please.", "اجلس من فضلك."],
    ["📖", "Open your book.", "افتح كتابك."],
    ["📕", "Close your notebook.", "أغلق كرّاسك."],
    ["👥", "Work in pairs.", "اعملوا مثنى مثنى."],
    ["🙌", "Sing all together!", "غنّوا كلّكم معًا!"]],
  text: {t: "A good morning", parts: [
    "Good morning, class! Stand up. Say hello. Sit down, please.",
    "Sam, close the door. Lina, open the window. Thank you!",
    "Open your books at page eight. Work in pairs, then sing all together."],
    qa: [["Who closes the door?", "Sam closes the door."], ["What does Lina open?", "She opens the window."], ["What page is the lesson?", "It's page eight."]]},
  gram: ["Opposites", [["Action", "Opposite"], ["Stand up.", "Sit down."], ["Open the door.", "Close the door."], ["Work alone.", "Work in pairs."]], "أحفظ الفعل مع ضدّه: open ضدّها close و stand up ضدّها sit down. وأضيف please في الأوّل أو في الآخر."],
  sound: ["حرف s في كلمة close (الفعل) يُنطق مثل الزاي. وفي كلمة sit يُنطق سينًا.", [["door", "four",true], ["book", "look",true], ["sit", "sing",false]]],
  rhyme: ["Stand up, sit down, clap, clap, clap!", "Open your book and find the map!", "Close the door and close the book,", "All together, look, look, look!"],
  pair: [["Can you open the door, please?", "Yes, of course!"], ["What page, please?", "Page eight."], ["Alone or in pairs?", "In pairs!"]],
  write: ["Write three classroom rules with “please”.", "أكتب ثلاث تعليمات مؤدّبة للقسم باستعمال please.", "Sit down, please. Close the door, please. Listen to your friend, please."],
  sort: ["One pupil, two pupils or many?", ["One", "Two", "Many"], [["alone", "One"], ["Adam works alone.", "One"], ["in pairs", "Two"], ["Sam and Lina", "Two"], ["all together", "Many"], ["the class", "Many"]]],
  points: [
    "stand up ≠ sit down [[أقف ≠ أجلس]]",
    "open ≠ close [[أفتح ≠ أغلق]]",
    "alone = one pupil [[تلميذ واحد]]",
    "in pairs = two pupils [[تلميذان]]",
    "in groups = three, four or more [[ثلاثة تلاميذ أو أكثر]]",
    "Good morning! [[نقولها في الصباح]]"],
  quiz: [
    ["“Close” is the opposite of “open”.",true,"open ≠ close"],
    ["“In pairs” means one pupil.",false,"In pairs = two pupils."],
    ["We say “Good morning” in the morning.",true,"Morning = [[صباح]]"],
    ["“Stand up” means “sit down”.",false,"They are opposites."],
    ["“Alone” means one pupil.",true,"Alone = one."],
    ["“Please” is a polite word.",true,"Sit down, please."]],
  fill: [["Good morning!", "Stand", "up, please."], ["Open your", "book", "at page eight."], ["Two pupils work in", "pairs", ", not alone."]],
  tf: [["Sam opens the door.",false,"Sam closes the door."], ["Lina opens the window.",true,"“Lina, open the window.”"], ["The pupils sing at the end.",true,"“Then sing all together.”"]],
  mcq: [
    ["The opposite of “open” is:", ["sit", "close", "stand"],1,"open ≠ close"],
    ["Four pupils work together. They work:", ["in a group", "alone", "in pairs"],0,"Four pupils make a group."],
    ["The teacher says “Sit down”. I:", ["open the door", "stand up", "take my chair and sit"],2,"Sit down = [[أجلس]]"]]
});
