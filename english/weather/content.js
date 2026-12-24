/* Is it cold? : Prime English, p. 135 to 142 (titre et page seulement). Dialogue, texte, comptine et exercices originaux. */
window.LESSON = EN.lesson({
  u: "Unit 9: Months and seasons", n: 27, t: "Is it cold?", p: "135 to 142", bg: "land", bgs: ["land", "sea", "land", "garden", "desert", "city"],
  talk: [
    ["Lina", "Hello, Sam! Is it cold in London?", "مرحبا سام! هل الطقس بارد في لندن؟"],
    ["Sam", "Yes, it is. It's cold and rainy.", "نعم. الطقس بارد وممطر."],
    ["Lina", "It's sunny here in Tunis!", "الطقس مشمس هنا في تونس!"],
    ["Sam", "Lucky you! Is it hot?", "يا لحظّك! هل الطقس حارّ؟"],
    ["Lina", "No, it isn't. It's nice and fine.", "لا. الطقس جميل ومعتدل."],
    ["Sam", "I'm coming to Tunis tomorrow!", "سآتي إلى تونس غدًا!"]],
  words: [
    ["🥶", "cold", "بارد"],
    ["🥵", "hot", "حارّ"],
    ["☀️", "sunny", "مشمس"],
    ["☁️", "cloudy", "غائم"],
    ["🌧️", "rainy", "ممطر"],
    ["💨", "windy", "عاصف (ريح)"],
    ["❄️", "snowy", "مثلج"],
    ["⬆️", "north", "شمال"],
    ["⬇️", "south", "جنوب"]],
  say: [
    ["🥶", "It's cold today.", "الطقس بارد اليوم."],
    ["☀️", "It's hot and sunny.", "الطقس حارّ ومشمس."],
    ["🌧️", "Take your umbrella, please.", "خذ مطريّتك من فضلك."],
    ["❓", "Is it windy?", "هل هناك ريح؟"],
    ["🏜️", "Tozeur is in the south.", "توزر في الجنوب."],
    ["⬆️", "Bizerte is in the north.", "بنزرت في الشمال."]],
  text: {t: "The weather in Tunisia", parts: [
    "Good morning! Here is the weather. It's January. In the north, in Bizerte, it's rainy and windy.",
    "In Ain Draham it's very cold. It's snowy! The trees are white. Take your coat and your hat.",
    "In the south, in Tozeur, it's sunny. It isn't hot, but it's nice. Have a good day!"],
    qa: [["What's the weather like in Bizerte?", "It's rainy and windy."], ["Where is it snowy?", "In Ain Draham."], ["Where is Tozeur?", "It's in the south."]]},
  gram: ["Is it…? Yes, it is. / No, it isn't.", [["Question", "Yes", "No"], ["Is it cold?", "Yes, it is.", "No, it isn't."], ["Is it sunny?", "Yes, it is.", "No, it's rainy."], ["Is it hot in winter?", "", "No, it's cold."]], "أتحدّث عن الطقس بـ It's: It's cold. وللسؤال أقلب: Is it cold? وأصنع الصفة من الاسم بإضافة y: rain تصير rainy، وsun تصير sunny (يتضاعف n)."],
  sound: ["حرف y في آخر rainy, sunny, windy يُنطق «إي».", [["cold", "old",true], ["sunny", "funny",true], ["hot", "cold",false]]],
  rhyme: ["Rainy, windy, cloudy, grey,", "I can't go outside to play!", "Sunny, sunny, hip hooray!", "Let's go to the beach today!"],
  pair: [["Is it cold today?", "Yes, it is."], ["What's the weather like in summer?", "It's hot and sunny."], ["Where is Tataouine?", "It's in the south."]],
  write: ["Write the weather for your town today.", "أكتب نشرة الطقس لمدينتي اليوم: الشهر، الطقس، وماذا نلبس.", "It's December. In Tunis it's cloudy and cold. It isn't snowy. I'm wearing a coat and a pullover."],
  sort: ["What do we wear?", ["It's cold", "It's hot"], [["a coat", "It's cold"], ["a warm pullover", "It's cold"], ["a woolly hat and gloves", "It's cold"], ["shorts", "It's hot"], ["a T-shirt and a sun cap", "It's hot"], ["sunglasses", "It's hot"]]],
  points: [
    "Is it cold? Yes, it is. / No, it isn't. [[سؤال وجواب قصير]]",
    "It's sunny, cloudy, rainy, windy, snowy. [[حالات الطقس]]",
    "cold ≠ hot [[بارد ≠ حارّ]]",
    "in the north, in the south [[في الشمال، في الجنوب]]",
    "in winter, in summer [[in مع الفصل]]",
    "rain + y = rainy [[من الاسم إلى الصفة]]"],
  quiz: [
    ["In winter it's cold.",true,"I wear a coat."],
    ["“Hot” is the opposite of “cold”.",true,"hot ≠ cold"],
    ["Tataouine is in the north.",false,"It's in the south."],
    ["When it's rainy, I take an umbrella.",true,"Umbrella: [[مطريّة]]"],
    ["“Is it sunny?” “Yes, it isn't.”",false,"Yes, it is. / No, it isn't."],
    ["Snow is white and cold.",true,"It's snowy."]],
  fill: [["Is it cold? Yes, it", "is", "."], ["Is it hot in winter? No, it", "isn't", "."], ["The sun is shining. It's", "sunny", "."]],
  tf: [["It's July in the text.",false,"It's January."], ["It's snowy in Ain Draham.",true,"“It's snowy!”"], ["It's sunny in Tozeur.",true,"“In Tozeur, it's sunny.”"]],
  mcq: [
    ["The sky is grey but there is no rain. It's:", ["snowy", "cloudy", "sunny"],1,"Clouds: cloudy"],
    ["Is it windy?", ["Yes, it is.", "Yes, he is.", "It's in March."],0,"Is it…? Yes, it is."],
    ["Bizerte is:", ["in the south", "in England", "in the north"],2,"Look at the map of Tunisia."]]
});
