/* Module 3, lesson 4 : Save the Earth (livre p. 70-74) */
N9.page({id: "m3-l4", pages: "pages 70 to 74",
  but: [
    ["give advice: should, ought to;", "أقدّم نصيحة بـ should و ought to."],
    ["warn and forbid: don’t, mustn’t;", "أحذّر وأمنع بـ don’t و mustn’t."],
    ["read a poem and find its message.", "أقرأ قصيدة وأجد رسالتها."]],

  avant: N9.R`The **Earth** is our only home. Forests give us air, and thousands of animals live in them. But every year people cut down or burn many trees.
[[الأرض بيتنا الوحيد. تعطينا الغابات الهواء وتعيش فيها آلاف الحيوانات، لكنّ الناس يقطعون أو يحرقون أشجارا كثيرة كلّ سنة.]]

There are three ways to speak to people who harm nature:

| Way | Example |
| advice نصيحة | You **should** use a bin. |
| order أمر | You **must** put out the fire. |
| prohibition منع | **Don’t** cut this tree! |`,
  essai: [
    ["You look tired. You ___ go to bed.", ["should", "shouldn’t", "don’t"], 0, "Good advice: **should** [[نصيحة.]]"],
    ["___ throw paper on the grass!", ["Doesn’t", "Not", "Don’t"], 2, "An order in the negative: **Don’t** [[نهي.]]"],
    ["A person who hunts animals is a ___.", ["farmer", "hunter", "painter"], 1, "hunt, **hunter** [[صيّاد.]]"]],

  mots: [
    ["the Earth", "ði ˈɜːθ", "الأرض", "The Earth goes round the sun."],
    ["to save", "seɪv", "ينقذ", "The doctor saved his life."],
    ["logging", "ˈlɒɡɪŋ", "قطع الأشجار", "Logging destroys the homes of birds."],
    ["to destroy", "dɪˈstrɔɪ", "يدمّر", "The fire destroyed three houses."],
    ["to prevent", "prɪˈvent", "يمنع وقوع", "Good brakes prevent accidents."],
    ["to prohibit", "prəˈhɪbɪt", "يحظر", "The law prohibits hunting here."],
    ["to punish", "ˈpʌnɪʃ", "يعاقب", "The judge punished the thief."],
    ["an offender", "ən əˈfendə", "مخالف", "Offenders must pay money."],
    ["a fine", "ə ˈfaɪn", "خطيّة مالية", "She paid a fine of thirty dinars."],
    ["contaminated", "kənˈtæmɪneɪtɪd", "ملوّث", "Don’t drink contaminated water."],
    ["a creature", "ə ˈkriːtʃə", "مخلوق", "The whale is a huge creature."],
    ["to swallow", "ˈswɒləʊ", "يبلع", "Drink water when you swallow the pill."],
    ["a hunter", "ə ˈhʌntə", "صيّاد", "The hunter lost his way in the forest."],
    ["regret", "rɪˈɡret", "ندم", "He spoke with regret about his mistake."],
    ["free", "friː", "حرّ", "The bird is free again."]],

  textes: [
    ["What destroys forests? (page 71)", N9.R`| Problem | What must be done |
| forest fires حرائق الغابات | clean the forest, watch it in summer, never light a fire |
| logging قطع الأشجار | prohibit it, make offenders pay a fine, plant new trees |

? **What must be done?** is a question about a solution. Answer with **We must …** or **People must …**
[[السؤال يطلب الحلّ، فأجيب بـ We must أو People must.]]`],
    ["The poem about the elephant (page 72)", N9.R`An elephant asks a question to the other animals: why must they always run away? The answer is in the poem: the danger is the **hunter**. At the end, the poet speaks to human beings, and above all to children.
[[يسأل فيل بقيّة الحيوانات: لماذا نهرب دائما؟ الخطر هو الإنسان الصيّاد. وفي النهاية يخاطب الشاعر البشر، وخاصّة الأطفال.]]

- **The feeling:** fear, then hope. [[الخوف ثمّ الأمل.]]
- **The message:** animals have the right to live free and safe. [[للحيوانات حقّ في أن تعيش حرّة آمنة.]]
- **The surprise:** people have modern planes, but they still kill. [[للناس طائرات حديثة لكنّهم ما زالوا يقتلون.]]

! In a poem, “Man” with a capital letter means all human beings.
[[‏Man بحرف كبير تعني البشر جميعا.]]`]],

  regle: [
    ["1. Should and ought to: advice", N9.R`| Form | Example |
| **should** + base form | You **should** eat fruit. |
| **ought to** + base form | You **ought to** eat fruit. |
| **shouldn’t** + base form | You **shouldn’t** drink this milk. |

[[الاثنان للنصيحة: من الأفضل أن… ومع ought نضيف to.]]`],
    ["2. Must: an order", N9.R`**Must** is stronger than should: it is necessary.
- You **must** put out the fire before you leave. [[يجب أن تطفئ النار قبل الرحيل.]]
- We **must** punish offenders. [[يجب أن نعاقب المخالفين.]]`],
    ["3. Don’t and mustn’t: prohibition", N9.R`- **Don’t** litter! [[لا ترم القمامة!]]
- You **mustn’t** pick flowers here. [[ممنوع قطف الأزهار هنا.]]

! Warning: **Be careful!** / **Watch out!** or **If you …, you will …** [[للتحذير.]]`],
    ["4. What does the sentence do?", N9.R`| Function | Example |
| opinion رأي | **I think** this is good. |
| desire رغبة | **I would like to** travel. |
| advice نصيحة | You **should** rest. |
| refusing permission رفض الإذن | He **doesn’t let** me go out. |

[[لأعرف وظيفة الجملة أبحث عن الكلمة المفتاح.]]

> **let + person + base form**: She lets me **use** her phone. [[تسمح لي باستعمال هاتفها.]]`],
    ["5. Letters we don’t hear", N9.R`- **should** ${N9.son("should")}, **could** ${N9.son("could")}: no l
- **ought** ${N9.son("ought")}, **night** ${N9.son("night")}: no gh
- **mustn’t** ${N9.son("mustn’t")}: no first t

[[حروف تكتب ولا تنطق.]]`]],

  outil: ["The advice machine آلة النصيحة والمنع", "هل الفعل جيّد أم سيّئ أم ممنوع بالقانون؟ ثمّ أختار الكلمة.", "What is this action? ما نوع هذا الفعل؟", ["a good idea", "a bad idea", "forbidden by law"], "Which word? أيّ كلمة؟", ["should", "shouldn’t", "mustn’t"]],
  machine: [
    ["Advise your friend: __walk to school__.", "a good idea", "should", "You should walk to school.", "فكرة جيّدة: should."],
    ["Advise your brother: __eat sweets at midnight__.", "a bad idea", "shouldn’t", "You shouldn’t eat sweets at midnight.", "فكرة سيّئة: shouldn’t."],
    ["A sign with a fine: __hunt in the park__.", "forbidden by law", "mustn’t", "You mustn’t hunt in the park.", "ممنوع وعليه خطيّة: mustn’t."],
    ["Advise your class: __turn off the lights__.", "a good idea", "should", "We should turn off the lights.", "فكرة جيّدة: should."],
    ["The law: __cut down trees in this forest__.", "forbidden by law", "mustn’t", "You mustn’t cut down trees in this forest.", "القانون يمنع: mustn’t."],
    ["Advise your sister: __leave the tap open__.", "a bad idea", "shouldn’t", "You shouldn’t leave the tap open.", "تبذير للماء: shouldn’t."]],

  rep: [
    ["=", "Get ready"],
    ["Step 1", "70", "Right or wrong?", "Say: I agree, because… or I disagree, because… [[أوافق أو لا أوافق مع السبب.]]",
      N9.R`- **a. Right.** The classroom stays clean. [[صواب: يبقى القسم نظيفا.]]
- **b. Right.** The grass can grow. [[صواب: ينمو العشب.]]
- **c. Wrong.** The flowers belong to everybody. [[خطأ: الأزهار ملك للجميع.]]`],
    ["Step 2", "70", "Give advice", "Three actions are bad, one is good. [[ثلاثة أفعال سيّئة وواحد جيّد.]]",
      N9.R`- You shouldn’t smoke in non-smoking areas. [[لا تدخّن في الأماكن الممنوعة.]]
- We should clean the river. [[ينبغي أن ننظّف النهر.]]
- You shouldn’t swallow live fish. [[لا تبلع سمكا حيّا.]]
- People shouldn’t fish in contaminated rivers. [[لا ينبغي الصيد في الأنهار الملوّثة.]]`],
    ["=", "Learn more about it"],
    ["Step 1", "71", "Forests", "Two problems and two solutions. [[مشكلتان وحلّان.]]",
      N9.R`**What destroys forests?** Forest fires and logging. [[الحرائق وقطع الأشجار.]]

**What must be done?** We must prohibit logging and punish offenders. We must also teach people to be careful with fire.
[[يجب أن نمنع قطع الأشجار ونعاقب المخالفين ونعلّم الناس الحذر من النار.]]`],
    ["Step 2", "72", "The poem", "Look at the words **brothers** and **Hunter**. [[أنظر إلى الكلمتين.]]",
      N9.R`- **Who is the elephant talking to?** To the other animals, his brothers. [[إلى بقيّة الحيوانات، إخوته.]]
- **Who is he afraid of? Why?** He is afraid of man, because man hunts and kills animals. [[يخاف الإنسان لأنّه يصطاد الحيوانات ويقتلها.]]
- **What should children remember?** They should remember that animals want to live free, and they should protect them. [[أنّ الحيوانات تريد أن تعيش حرّة وأن نحميها.]]`],
    ["=", "Brush up your grammar"],
    ["Step 1", "73", "Advice, warning, prohibition", "Good for you, or forbidden? [[مفيد أم ممنوع؟]]",
      N9.R`- You **should** (or ought to, must) stop smoking. [[ينبغي أن تقلع.]]
- People **should** (or ought to) eat a lot of fruit. [[ينبغي أن نأكل الغلال.]]
- **Don’t** litter! [[لا ترم القمامة!]]`],
    ["Step 2", "74", "Match the sentences and the functions", "Find the key word in each sentence. [[أجد الكلمة المفتاح.]]",
      N9.R`- **1: d.** “I think” gives an opinion. [[رأي.]]
- **2: b.** “don’t let” refuses permission. [[رفض الإذن.]]
- **3: c.** “I would like” gives a desire. [[رغبة.]]
- **4: a.** “should” gives advice. [[نصيحة.]]`]],

  trous: [
    ["You ought ___ save water.", ["to", "for", "at"], 0, "ought **to** + base form"],
    ["We must ___ the forests.", ["protecting", "to protect", "protect"], 2, "**must** + base form"],
    ["___ feed the animals in the zoo!", ["No", "Don’t", "Doesn’t"], 1, "**Don’t** + base form"],
    ["The hunter had to pay a ___.", ["creature", "fine", "regret"], 1, "**a fine** [[خطيّة مالية.]]"],
    ["My mother lets me ___ my friends.", ["visit", "to visit", "visiting"], 0, "let + person + **base form**"],
    ["Clean forests ___ fires.", ["swallow", "hunt", "prevent"], 2, "**prevent** [[تمنع وقوع.]]"]],
  ordre: [
    ["You / should / eat / more / fruit.", "ينبغي أن تأكل غلالا أكثر."],
    ["Don’t / throw / rubbish / in / the forest!", "لا ترم القمامة في الغابة!"],
    ["We / ought to / save / the Earth.", "ينبغي أن ننقذ الأرض."],
    ["What / should / we / do / to help", "ماذا ينبغي أن نفعل لنساعد؟"],
    ["Why / is / the elephant / afraid", "لماذا الفيل خائف؟"],
    ["Offenders / must / pay / a fine.", "على المخالفين أن يدفعوا خطيّة."]],

  erreurs: [
    ["You should to rest.", "You should **rest**.", "بعد should لا نضع to."],
    ["You ought rest.", "You ought **to** rest.", "مع ought لا بدّ من to."],
    ["He shoulds help.", "He **should** help.", "لا نضيف s إلى should."],
    ["Don’t to litter!", "**Don’t litter**!", "بعد don’t أصل الفعل دون to."],
    ["She lets me to go.", "She lets me **go**.", "بعد let + شخص أصل الفعل دون to."],
    ["You don’t must smoke.", "You **mustn’t** smoke.", "النفي بـ mustn’t لا بـ don’t must."]],

  resume: [
    ["Key words", N9.R`| **save** ينقذ | **destroy** يدمّر | **prevent** يمنع وقوع |
| **prohibit** يحظر | **punish** يعاقب | **offender** مخالف |
| **a fine** خطيّة | **logging** قطع الأشجار | **contaminated** ملوّث |
| **creature** مخلوق | **hunter** صيّاد | **free** حرّ |`],
    ["Advice, order, prohibition", N9.R`| advice | **should**, **ought to** | You ought to rest. |
| order | **must** | You must stop. |
| prohibition | **don’t**, **mustn’t** | Don’t litter! |`],
    ["Functions", N9.R`- **I think** … opinion [[رأي]]
- **I would like to** … desire [[رغبة]]
- **He doesn’t let me** … refusing permission [[رفض الإذن]]`],
    ["Be careful", N9.R`- should <s>to</s> rest, ought **to** rest
- lets me <s>to</s> go
- <s>don’t must</s> **mustn’t**`],
    ["Ideas to save the Earth", N9.R`- We should plant a tree every year.
- We must protect wild animals.
- Don’t light fires in the forest.`]],

  quiz: [
    ["“You ought to sleep” gives ___.", ["advice", "a prohibition", "an apology"], 0, "**advice** [[نصيحة.]]"],
    ["Which sentence is correct?", ["You should to go.", "You should go.", "You should going."], 1, "should + **base form**"],
    ["“Logging” means ___.", ["planting trees", "climbing trees", "cutting down trees"], 2, "**cutting down trees** [[قطع الأشجار.]]"],
    ["An “offender” ___ the law.", ["writes", "breaks", "loves"], 1, "breaks the law [[يخالف القانون.]]"],
    ["Which letter is silent in “should”?", ["s", "d", "l"], 2, "We don’t hear the **l**."],
    ["“I would like to help” expresses ___.", ["desire", "prohibition", "refusal"], 0, "**desire** [[رغبة.]]"],
    ["My father doesn’t let me ___ late.", ["to stay", "stay", "staying"], 1, "let + person + **base form**"],
    ["In the poem of page 72, the elephant is ___.", ["proud", "angry with children", "afraid"], 2, "He is **afraid** of the hunter. [[خائف.]]"],
    ["“To prevent a fire” means to ___.", ["stop it before it starts", "light it", "watch it"], 0, "[[منع الحريق قبل وقوعه.]]"]],

  examen: {
    titre: "The man who listens to trees",
    texte: [
      "Am Bechir has worked as a forest guard near Tabarka for thirty years. He knows every path and every spring. “You should listen to the forest,” he tells visitors. “When the birds stop singing, something is wrong.”",
      "One afternoon in August, the birds stopped singing. Am Bechir climbed a hill and saw a thin line of smoke. Four boys had made a small fire to cook their lunch. They had left without putting it out, and the dry grass was already burning. He phoned the firefighters and began to cover the flames with earth.",
      "The firemen arrived in twenty minutes. That day the forest lost about sixty trees; without the guard’s call, it could have lost thousands. The police found the boys the next morning. Their parents had to pay a fine, but Am Bechir asked for something else too.",
      "Every Sunday that winter, the four boys came to the burnt hill with him. They cleaned the ground and planted two hundred young pines. At first they hardly spoke. By spring, they were giving names to the trees. The youngest boy now wants to be a guard. “You mustn’t light fires here,” he says very seriously to anyone who opens a picnic basket."],
    q: [
      ["=", "Reading comprehension فهم النصّ"],
      ["1. Put the events in the right order.", N9.R`- a. The boys planted young pines.
- b. The birds stopped singing.
- c. The parents paid a fine.
- d. The guard phoned the firefighters.`,
        "Follow the paragraphs. [[أتبع ترتيب الفقرات.]]",
        N9.R`**b, d, c, a.** [[توقّف الطيور، الاتّصال بالحماية المدنية، الخطيّة، غرس الأشجار.]]`],
      ["2. Answer the questions.", N9.R`- a. Why did the boys make a fire?
- b. How many trees did the forest lose?`,
        "Look in paragraphs 2 and 3. [[أبحث في الفقرتين 2 و 3.]]",
        N9.R`- a. They wanted **to cook their lunch**.
- b. It lost **about sixty trees**.`],
      ["3. True or false? Justify from the text.", N9.R`- a. The boys put out their fire.
- b. The guard used earth against the fire.
- c. The boys talked a lot from the first day.`,
        "Look in paragraphs 2 and 4. [[أبحث في الفقرتين 2 و 4.]]",
        N9.R`- a. **False.** “They had left **without putting it out**”
- b. **True.** “began to **cover the flames with earth**”
- c. **False.** “At first they **hardly spoke**”`],
      ["4. Find in the text a word that means:", N9.R`- a. money you pay when you break the law (paragraph 3)
- b. not old (paragraph 4)`,
        "The second word is before **pines**. [[الكلمة الثانية قبل pines.]]",
        N9.R`- a. **a fine** [[خطيّة مالية.]]
- b. **young** [[صغير السنّ.]]`],
      ["5. Your opinion", N9.R`Which punishment was more useful: the fine or the work in the forest? Why?`,
        "What did the boys learn? [[ماذا تعلّم الأولاد؟]]",
        N9.R`**A possible answer:** The work was more useful, because the boys repaired their mistake with their own hands. They learned to love the forest. A fine is paid once and then forgotten.`],
      ["=", "Language اللغة"],
      ["1. Give advice or forbid. Use the words given.", N9.R`- a. My tooth hurts. (ought / see a dentist)
- b. The river is contaminated. (mustn’t / swim)
- c. I want to help nature. (should / plant a tree)`,
        "Only one of them needs **to**. [[واحد منها فقط يحتاج إلى to.]]",
        N9.R`- a. You **ought to see** a dentist.
- b. You **mustn’t swim** in it.
- c. You **should plant** a tree.`],
      ["2. Match the sentences with their functions.", N9.R`| Sentence | Function |
| 1. I’d like to visit Ichkeul. | a. giving advice |
| 2. Don’t touch this wire! | b. expressing an opinion |
| 3. You should wear a hat. | c. expressing a desire |
| 4. I think zoos are sad places. | d. prohibiting |`,
        "Find the key words. [[أبحث عن الكلمات المفاتيح.]]",
        N9.R`- **1: c** (I’d like)
- **2: d** (Don’t)
- **3: a** (should)
- **4: b** (I think)`],
      ["3. Fill in the blanks with words from the box.", N9.R`| destroy | creatures | prevent | offenders | free | prohibits |

Ichkeul is a national park. Thousands of birds and other (1) …… live there. The law (2) …… hunting, and (3) …… must pay a fine. Guards work day and night to (4) …… fires, which can (5) …… everything. In the park, the animals are (6) …… and safe.`,
        "Verbs in 2, 4 and 5. [[أفعال في 2 و 4 و 5.]]",
        N9.R`- (1) **creatures**
- (2) **prohibits**: a verb with s
- (3) **offenders**: people
- (4) **prevent**: stop before it starts
- (5) **destroy**
- (6) **free**: an adjective`]],
    sujet: N9.R`Your class is preparing a poster called “Save our forest”. Write its text in 6 to 8 lines. **Say why forests are important, and give advice and rules to visitors.**
[[يعدّ قسمي معلّقة عنوانها «أنقذوا غابتنا». أكتب نصّها في 6 إلى 8 أسطر: أهمّية الغابات ونصائح وقواعد للزائرين.]]`,
    etapes: [
      "**Begin** with a question or a strong sentence. [[أبدأ بسؤال أو جملة قويّة.]]",
      "**Say** why forests are important. [[أهمّية الغابات.]]",
      "**Give** two pieces of advice with should. [[نصيحتان بـ should.]]",
      "**Give** two rules with don’t or mustn’t. [[قاعدتان بـ don’t أو mustn’t.]]",
      "**Finish** with a call to action. [[أختم بنداء.]]"],
    phrases: [
      ["Do you like clean air? Thank a tree!", "هل تحبّ الهواء النقيّ؟ اشكر شجرة!"],
      ["Forests are the home of thousands of animals.", "الغابات بيت آلاف الحيوانات."],
      ["You should take your rubbish home.", "ينبغي أن تأخذ قمامتك معك."],
      ["Never light a fire in the forest.", "لا تشعل نارا في الغابة أبدا."],
      ["You mustn’t cut branches or pick flowers.", "ممنوع قطع الأغصان وقطف الأزهار."],
      ["Together we can save our forest!", "معا نستطيع أن ننقذ غابتنا!"]],
    modele: N9.R`**SAVE OUR FOREST**

Do you like clean air? Thank a tree! Forests give us air and shade, and they are the home of thousands of animals. But one small fire can destroy them in one hour. When you visit the forest, you should take your rubbish home, and you should stay on the paths. Never light a fire, even a small one. You mustn’t cut branches or pick flowers. If you see smoke, you must call 198 at once. Together we can save our forest!

**The plan:** a question, why forests matter, the danger, advice, rules, a call.
[[الخطّة: سؤال، أهمّية الغابة، الخطر، النصائح، القواعد، النداء. و 198 رقم الحماية المدنية في تونس.]]`}
});
