/* The alphabet: U to Z : Wonderland Junior A, p. 14 to 15 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  book: "Wonderland Junior A",
  u: "Starter: The alphabet",
  t: "The alphabet: U to Z",
  p: "14 to 15",
  bg: "city",
  talk: [
    ["Yasmine", "What's in the box?", "ماذا في الصندوق؟"],
    ["Adam", "A yoyo! Y is for yoyo.", "يويو! حرف Y لكلمة yoyo."],
    ["Yasmine", "And a red umbrella. U is for umbrella.", "ومطريّة حمراء. حرف U لكلمة umbrella."],
    ["Adam", "Look, Dad's wallet!", "أنظري، محفظة أبي!"],
    ["Yasmine", "W is for wallet. Give it to Dad!", "حرف W لكلمة wallet. أعطها لأبي!"],
    ["Adam", "Now I know A to Z!", "الآن أعرف الحروف من A إلى Z!"]],
  words: [
    ["☂️", "umbrella", "مطريّة"],
    ["x:vase", "vase", "مزهريّة"],
    ["👛", "wallet", "محفظة نقود"],
    ["📦", "box", "صندوق"],
    ["x:yoyo", "yoyo", "يويو"],
    ["x:zip", "zip", "سحّاب"]],
  say: [
    ["☂️", "U is for umbrella.", "حرف U في كلمة umbrella (مطريّة)."],
    ["x:vase", "V is for vase.", "حرف V في كلمة vase (مزهريّة)."],
    ["👛", "W is for wallet.", "حرف W في كلمة wallet (محفظة نقود)."],
    ["📦", "X is for box.", "حرف X في كلمة box (صندوق)."],
    ["x:yoyo", "Y is for yoyo.", "حرف Y في كلمة yoyo (يويو)."],
    ["x:zip", "Z is for zip.", "حرف Z في كلمة zip (سحّاب)."]],
  text: {t: "What's in the box?", parts: [
    "This is a big box. X is in the word box.",
    "Open the box! A blue vase. V is for vase.",
    "Look! A yoyo and an umbrella. Y is for yoyo. U is for umbrella."],
    qa: [["Is the box small?", "No, it's big."], ["What colour is the vase?", "It's blue."], ["What letter is for yoyo?", "Y is for yoyo."]]},
  gram: [
    "Big letters and small letters",
    [["Big", "Small", "Word"], ["U", "u", "umbrella"], ["V", "v", "vase"], ["W", "w", "wallet"], ["X", "x", "box"], ["Y", "y", "yoyo"], ["Z", "z", "zip"]],
    "حرف X في كلمة box نجده في آخر الكلمة. والحروف V و W و X و Z لها نفس الشكل كبيرةً وصغيرةً: V v, W w, X x, Z z."],
  sound: ["حرف v تهتزّ معه الشفة السفلى مع الأسنان، وليس فاءً. وحرف w مثل الواو.",[["box", "fox",true], ["zip", "ship",true], ["vase", "wallet",false]]],
  rhyme: ["U, V, W, X in a box,", "Who is inside? Is it a fox?", "Y for yoyo, up and down,", "Z for zip on my dressing gown!"],
  pair: [
    ["What letter is it? U, a…", "It's U. U is for umbrella."],
    ["What word begins with Y?", "Yoyo!"],
    ["Can you spell it?", "Yes: w - a - l - l - e - t."]],
  write: ["Copy the letters and write three words.", "أنقل الحروف الكبيرة والصغيرة ثمّ أكتب ثلاث كلمات.", "Uu, Vv, Ww: umbrella, vase, wallet"],
  sort: ["Big letter or small letter?",["Big letter", "Small letter"], [["U", "Big letter"], ["v", "Small letter"], ["W", "Big letter"], ["x", "Small letter"], ["Y", "Big letter"], ["uv", "Small letter"]]],
  points: ["Uu: umbrella [[مطريّة]]", "Vv: vase [[مزهريّة]]", "Ww: wallet [[محفظة نقود]]", "Xx: box [[صندوق]]", "Yy: yoyo [[يويو]]", "A name begins with a big letter: Adam, Lina [[الاسم يبدأ بحرف كبير]]"],
  quiz: [
    ["Umbrella begins with U.",true,"U is for umbrella."],
    ["Box begins with X.",false,"Box begins with B and ends with X."],
    ["The small letter of Y is y.",true,"Y, y"],
    ["Z is the last letter.",true,"X, Y, Z"],
    ["Vase begins with W.",false,"V is for vase."],
    ["A comes after Z.",false,"Z is the last letter."]],
  fill: [["U is for", "umbrella", "."], ["W is for", "wallet", "."], ["Y is for", "yoyo", "."]],
  tf: [
    ["The box is big.",true,"“This is a big box.”"],
    ["The vase is red.",false,"It's blue."],
    ["U is for umbrella.",true,"“U is for umbrella.”"]],
  mcq: [
    ["Which word begins with V?",["umbrella", "vase", "box"],1,"V is for vase."],
    ["What is the small letter of X?",["x", "w", "y"],0,"X and x"],
    ["What comes after W?",["U", "V", "X"],2,"U, V, W, X, Y, Z"]],
  drill: [
    ["Letters", "14", [
      ["☂️", "U is for ___.",["umbrella", "vase", "wallet"],0],
      ["x:vase", "V is for ___.",["vase", "wallet", "box"],0],
      ["👛", "W is for ___.",["wallet", "box", "yoyo"],0],
      ["📦", "X is for ___.",["box", "yoyo", "zip"],0],
      ["x:yoyo", "Y is for ___.",["yoyo", "zip", "umbrella"],0],
      ["x:zip", "Z is for ___.",["zip", "umbrella", "vase"],0]]],
    ["Words", "15", [
      ["☂️", "___mbrella",["u", "y", "w"],0],
      ["x:vase", "___ase",["w", "v", "z"],1],
      ["👛", "___allet",["v", "u", "w"],2],
      ["📦", "bo___",["x", "z", "y"],0],
      ["x:yoyo", "___oyo",["w", "y", "v"],1],
      ["x:zip", "___ip",["x", "v", "z"],2]]]]
});
