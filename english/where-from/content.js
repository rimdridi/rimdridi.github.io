/* Where are you from? : Prime English, p. 22 to 26 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 1: I'm Tunisian", n: 3, t: "Where are you from?", p: "22 to 26", bg: "city",
  talk: [
    ["Yasmine", "Hi, Sam! Where are you from?", "أهلًا سام! من أين أنت؟"],
    ["Sam", "I'm from England. I'm English.", "أنا من إنقلترا. أنا إنقليزي."],
    ["Yasmine", "I'm from Tunis. I'm Tunisian.", "أنا من تونس العاصمة. أنا تونسيّة."],
    ["Sam", "Is Lina Tunisian, too?", "هل لينا تونسيّة أيضًا؟"],
    ["Yasmine", "Yes! She's from Sfax.", "نعم! هي من صفاقس."],
    ["Sam", "Tunisia is beautiful!", "تونس جميلة!"]],
  words: [
    ["f:tn", "Tunisia", "تونس"],
    ["f:en", "England", "إنقلترا"],
    ["f:fr", "France", "فرنسا"],
    ["f:it", "Italy", "إيطاليا"],
    ["🌍", "country", "بلد"],
    ["🏙️", "town", "مدينة"]],
  say: [
    ["🌍", "Where are you from?", "من أين أنت؟"],
    ["🇹🇳", "I'm from Tunisia.", "أنا من تونس."],
    ["😊", "I'm Tunisian.", "أنا تونسي / تونسيّة."],
    ["🏙️", "I'm from Sousse.", "أنا من سوسة."],
    ["👦", "Sam is English.", "سام إنقليزي."],
    ["🍕", "Mario is from Italy.", "ماريو من إيطاليا."]],
  text: {t: "Friends around the sea", parts: [
    "Hello! I'm Lina. I'm from Sfax, in Tunisia. I'm Tunisian.",
    "This is Paul. He's from Paris, in France. He's French. And this is Gina. She's from Rome. She's Italian.",
    "Sam is from London. He's English. We are all friends!"],
    qa: [["Where is Lina from?", "She's from Sfax, in Tunisia."], ["Is Paul Italian?", "No, he's French."], ["Who is from Rome?", "Gina is from Rome."]]},
  gram: ["Country and nationality", [["Country", "Nationality"], ["Tunisia", "Tunisian"], ["England", "English"], ["France", "French"], ["Italy", "Italian"]], "أقول I'm from ثمّ البلد أو المدينة: I'm from Tunisia. وأقول I'm ثمّ الجنسيّة: I'm Tunisian. أسماء البلدان والجنسيّات تبدأ دائمًا بحرف كبير."],
  sound: ["في آخر English وFrench أصوات مختلفة: sh مثل الشين في English، و ch مثل «تش» في French.", [["French", "English",false], ["from", "Tom",true], ["name", "Spain",false]]],
  rhyme: ["Where are you from? From near or far?", "I'm from Sfax, I came by car!", "Where is Sam from? London town!", "Look at the map and write it down!"],
  pair: [["Where are you from?", "I'm from Bizerte."], ["Are you French?", "No, I'm Tunisian."], ["Where is Sam from?", "He's from England."]],
  write: ["Write three sentences about you and a friend.", "أكتب من أين أنا، وما جنسيّتي، ومن أين صديقي.", "I'm Amine. I'm from Nabeul. I'm Tunisian. My friend Gina is from Italy."],
  sort: ["Country or nationality?", ["Country", "Nationality"], [["Tunisia", "Country"], ["England", "Country"], ["Italy", "Country"], ["Tunisian", "Nationality"], ["French", "Nationality"], ["English", "Nationality"]]],
  points: [
    "Where are you from? [[أسأل عن البلد أو المدينة]]",
    "I'm from + place: I'm from Gafsa. [[أنا من…]]",
    "I'm + nationality: I'm Tunisian. [[أنا تونسي / تونسيّة]]",
    "France: French. England: English. [[البلد ثمّ الجنسيّة]]",
    "He is for a boy, she is for a girl. [[هو / هي]]",
    "Countries start with a big letter. [[حرف كبير دائمًا]]"],
  quiz: [
    ["Tunisia is a country.",true,"Tunis is a town, Tunisia is a country."],
    ["“French” is a country.",false,"France is the country."],
    ["Sam is from London. He is English.",true,"London is in England."],
    ["We write: tunisia.",false,"Tunisia, with a big T."],
    ["“Where” asks for a place.",true,"Where are you from?"],
    ["An Italian boy is from Italy.",true,"Italy: Italian"]],
  fill: [["Where are you", "from", "?"], ["Paul is from France. He's", "French", "."], ["I'm from Tunisia. I'm", "Tunisian", "."]],
  tf: [["Lina is from Tunis.",false,"She's from Sfax."], ["Paul is from Paris.",true,"“He's from Paris, in France.”"], ["Gina is Italian.",true,"She's from Rome."]],
  mcq: [
    ["Where are you from?", ["I'm fine.", "I'm from Kairouan.", "I'm Sam."],1,"The answer is a place."],
    ["Mario is from Italy. He's:", ["Italian", "Italy", "English"],0,"Italy: Italian"],
    ["Which sentence is correct?", ["I'm from Tunisian.", "I'm Tunisia.", "I'm from Tunisia."],2,"from + country"]]
});
