/* What's your phone number? : Prime English, p. 36 to 40 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 2: I'm 12", n: 6, t: "What's your phone number?", p: "36 to 40", bg: "city",
  talk: [
    ["Adam", "Lina, what's your phone number?", "لينا، ما رقم هاتفك؟"],
    ["Lina", "It's a secret! Ask my mum.", "إنّه سرّ! اسأل أمّي."],
    ["Adam", "OK. Hello! What's your phone number, please?", "حسنًا. مرحبا! ما رقم هاتفك من فضلك؟"],
    ["Mum", "It's one, two, three, oh, five, six.", "إنّه واحد، اثنان، ثلاثة، صفر، خمسة، ستّة."],
    ["Adam", "One, two, three, oh, five, six. Thank you!", "واحد، اثنان، ثلاثة، صفر، خمسة، ستّة. شكرًا!"],
    ["Mum", "You're welcome, Adam.", "على الرحب والسعة يا آدم."]],
  words: [
    ["📞", "phone", "هاتف"],
    ["🔢", "number", "رقم"],
    ["n:0", "zero", "صفر"],
    ["🪪", "school card", "بطاقة مدرسيّة"],
    ["🎈", "age", "العمر"],
    ["🚓", "police", "الشرطة"],
    ["🤫", "secret", "سرّ"]],
  say: [
    ["📞", "What's your phone number?", "ما رقم هاتفك؟"],
    ["🔢", "My number is one, two, three.", "رقمي هو واحد، اثنان، ثلاثة."],
    ["❓", "Can you say that again?", "هل يمكنك أن تعيد؟"],
    ["🐢", "More slowly, please.", "ببطء أكثر من فضلك."],
    ["🤫", "My number is a secret.", "رقمي سرّ."],
    ["🙏", "Thank you very much.", "شكرًا جزيلًا."]],
  text: {t: "The lost phone", parts: [
    "Sam finds a phone at school. “Whose phone is this?” he asks.",
    "The phone rings. “Hello! I'm Yasmine. This is my phone!” “Hi, Yasmine! I'm Sam. I'm in classroom six.”",
    "Yasmine is very happy. “Thank you, Sam! You're a good friend.”"],
    qa: [["Where does Sam find the phone?", "He finds it at school."], ["Whose phone is it?", "It's Yasmine's phone."], ["Where is Sam?", "He's in classroom six."]]},
  gram: ["What's your…?", [["I want to know…", "I ask"], ["the name", "What's your name?"], ["the number", "What's your phone number?"], ["the age", "How old are you?"]], "أسأل بـ What's your… عن الاسم والرقم، لكن أسأل عن العمر بـ How old. أقول رقم الهاتف رقمًا رقمًا، والصفر أقوله zero أو oh. مهمّ: لا أعطي رقم عائلتي لشخص لا أعرفه."],
  sound: ["في phone نكتب ph وننطق «ف».", [["phone", "fine",false], ["phone", "home",false], ["oh", "no",true]]],
  rhyme: ["Ring, ring, ring! Who's on the phone?", "It's my grandma, she's at home!", "One, two, three and four, five, six,", "Hello, Grandma! Talk to Chris!"],
  pair: [["What's your phone number?", "It's two, four, six, oh, one, nine."], ["Can you say that again, please?", "Yes: two, four, six, oh, one, nine."], ["Who's speaking?", "It's Adam."]],
  write: ["Complete your school card.", "أملأ بطاقتي المدرسيّة: الاسم، العمر، المدينة. وأخترع رقم هاتف.", "Name: Omar. Age: twelve. Town: Tunis. Phone number: one, two, three, four, five, six."],
  sort: ["What's the question?", ["What's your name?", "How old are you?", "What's your number?"], [["I'm Lina.", "What's your name?"], ["My name's Sam.", "What's your name?"], ["I'm twelve.", "How old are you?"], ["Eleven years old.", "How old are you?"], ["It's two, two, nine, oh.", "What's your number?"], ["Six, five, four, one.", "What's your number?"]]],
  points: [
    "What's your phone number? [[ما رقم هاتفك؟]]",
    "Say the number one by one: two, three, five. [[رقمًا رقمًا]]",
    "0 = zero or oh [[صفر]]",
    "ph sounds like f: phone. [[ph تُنطق «ف»]]",
    "Don't give your number to a stranger. [[لا أعطي رقمي لشخص غريب]]",
    "You're welcome! [[جواب «شكرًا»]]"],
  quiz: [
    ["In a phone number, 0 is “oh” or “zero”.",true,"0 = zero = oh"],
    ["“Phone” starts with the sound F.",true,"ph = f"],
    ["I give my number to everybody.",false,"Only to people I know, with my parents."],
    ["“What's your number?” asks for the age.",false,"How old are you? asks for the age."],
    ["“You're welcome” answers “Thank you”.",true,"Thank you! You're welcome."],
    ["We say phone numbers one by one.",true,"two, four, six, oh…"]],
  fill: [["What's your phone", "number", "?"], ["Can you say that", "again", ", please?"], ["Thank you! You're", "welcome", "."]],
  tf: [["Sam finds a bag.",false,"He finds a phone."], ["The phone is Yasmine's.",true,"“This is my phone!”"], ["Sam is in classroom ten.",false,"He's in classroom six."]],
  mcq: [
    ["How do you say 0 in a phone number?", ["one", "oh", "ten"],1,"0 = oh or zero"],
    ["Your friend speaks fast. You say:", ["More slowly, please.", "How old are you?", "I'm fine."],0,"Slowly = [[ببطء]]"],
    ["A stranger asks for your number. You say:", ["Yes, it's two, three…", "I'm twelve.", "Sorry, it's a secret."],2,"Keep your number safe."]]
});
