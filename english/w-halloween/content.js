/* Halloween : Wonderland Junior A, p. 104 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  book: "Wonderland Junior A",
  u: "Festivals: Halloween",
  t: "Halloween",
  p: "104",
  bg: "city",
  talk: [
    ["Lina", "Look at this picture. Is it a party?", "أنظر إلى هذه الصورة. هل هي حفلة؟"],
    ["Sam", "Yes. It's Halloween in England.", "نعم. إنّه الهالوين في إنجلترا."],
    ["Lina", "What's the girl wearing?", "ماذا تلبس البنت؟"],
    ["Sam", "She's wearing a black hat. She's a witch!", "تلبس قبّعة سوداء. إنّها ساحرة!"],
    ["Lina", "And who's this green monster?", "ومن هذا الوحش الأخضر؟"],
    ["Sam", "It's a boy with a mask!", "إنّه ولد يضع قناعًا!"]],
  words: [
    ["🧙‍♂️", "wizard", "ساحر"],
    ["🧙‍♀️", "witch", "ساحرة"],
    ["👻", "ghost", "شبح"],
    ["🎭", "mask", "قناع"],
    ["🎃", "pumpkin", "قرع"],
    ["🍏", "apple", "تفّاحة"],
    ["🎩", "hat", "قبّعة"]],
  say: [
    ["🎭", "I've got a yellow mask.", "عندي قناع أصفر."],
    ["🧙‍♀️", "She's wearing a black hat.", "تلبس قبّعة سوداء."],
    ["🎃", "The pumpkin is orange.", "القرع برتقاليّ."],
    ["👻", "Is it a ghost?", "هل هو شبح؟"],
    ["😂", "No, it's my brother!", "لا، إنّه أخي!"],
    ["📅", "Halloween is in October.", "الهالوين في شهر أكتوبر."]],
  text: {t: "The party in Oxford", parts: [
    "Tom and Beth live in England. Today is the last day of October. It's Halloween.",
    "Tom is wearing a white sheet. He's a ghost! Beth has got a green mask and a big hat.",
    "They've got an orange pumpkin with a funny face. A candle is in the pumpkin. How pretty!"],
    qa: [["Where do Tom and Beth live?", "In England."], ["What is Tom?", "He's a ghost."], ["What colour is the pumpkin?", "It's orange."]]},
  gram: [
    "Who is it?",
    [["Look", "Say"], ["a mask", "He's got a mask."], ["a hat", "She's wearing a hat."], ["no face", "It hasn't got a face."]],
    "لأصف شخصًا متنكّرًا أستعمل has got لما عنده، و is wearing لما يلبسه. نتعلّم هنا كيف يحتفل أطفال في بلدان أخرى."],
  sound: ["في ghost لا ننطق حرف h. وفي witch ننطق «ويتش».",[["witch", "which",true], ["ghost", "toast",true], ["mask", "make",false]]],
  rhyme: ["Orange pumpkin, funny face,", "Put a candle in its place!", "Is it a ghost? Boo, boo, boo!", "No, it's Tom, and he sees you!"],
  pair: [["Who's this?", "It's a wizard."], ["Has the ghost got hair?", "No, it hasn't."], ["What are you wearing?", "I'm wearing a green mask."]],
  write: ["Draw a mask and describe it.", "أرسم قناعًا وأصفه بثلاث جمل.", "This is my mask. It's green. It's got one big eye."],
  sort: ["Person or thing?",["Person", "Thing"], [["witch", "Person"], ["mask", "Thing"], ["wizard", "Person"], ["pumpkin", "Thing"], ["boy", "Person"], ["candle", "Thing"]]],
  points: [
    "witch, wizard, ghost [[ساحرة، ساحر، شبح]]",
    "mask, hat [[قناع، قبّعة]]",
    "pumpkin [[قرع]]",
    "Halloween is on the last day of October. [[31 أكتوبر]]",
    "He's got a mask. [[عنده قناع]]",
    "She's wearing a hat. [[تلبس قبّعة]]"],
  quiz: [
    ["A pumpkin is an animal.",false,"A pumpkin is a big fruit."],
    ["Halloween is in October.",true,"on the last day of October"],
    ["We wear a mask on the face.",true,"mask: face"],
    ["We say “She wearing a hat”.",false,"She's wearing a hat."],
    ["A pumpkin can be orange.",true,"an orange pumpkin"],
    ["A witch is a man.",false,"A witch is a woman. A wizard is a man."]],
  fill: [["The pumpkin", "is", "orange."], ["She's", "wearing", "a black hat."], ["He's", "got", "a yellow mask."]],
  tf: [
    ["Tom and Beth live in Tunisia.",false,"They live in England."],
    ["Beth has got a green mask.",true,"“a green mask and a big hat”"],
    ["The candle is in the pumpkin.",true,"“A candle is in the pumpkin.”"]],
  mcq: [
    ["Who's this?",["It's orange.", "It's a ghost.", "It's in October."],1,"Who…? → a person"],
    ["We wear a mask on the ____.",["face", "foot", "hand"],0,"mask: face"],
    ["A witch and a ____",["window", "winter", "wizard"],2,"witch / wizard"]],
  drill: [
    ["Listen and say", "104", [
      ["🎃", "What's this?",["a pumpkin", "a mask", "a hat"],0],
      ["👻", "Who's this?",["a wizard", "a ghost", "a witch"],1],
      ["🎭", "What's this?",["an apple", "a hat", "a mask"],2],
      ["🧙‍♀️", "Who's this?",["a witch", "a ghost", "a fairy"],0],
      ["🍏", "What colour is the apple?",["orange", "green", "black"],1],
      ["🧙‍♂️", "Who's this?",["a pirate", "a cowboy", "a wizard"],2]]],
    ["Who is it?", "104", [
      ["", "I've got one big red eye and a green face. I'm a…",["monster", "pumpkin"],0],
      ["", "I haven't got a mouth or ears. I'm white. I'm a…",["witch", "ghost"],1],
      ["", "I've got a black hat. I'm a…",["witch", "ghost"],0],
      ["", "I'm orange. I've got a candle. I'm a…",["mask", "pumpkin"],1],
      ["", "I ___ got two eyes. ✘",["have", "haven't"],1],
      ["", "He's ___ a blue hat.",["wearing", "wear"],0]]]]
});
