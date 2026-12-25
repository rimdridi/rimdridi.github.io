/* Module 1, lesson 1 : Family relationships (livre p. 7-9) */
N9.page({id: "m1-l1", pages: "pages 7 to 9",
  but: [
    ["describe a family: its size and its type;", "أصف عائلة: حجمها ونوعها."],
    ["say how parents and children get on;", "أعبّر عن العلاقة بين الوالدين والأبناء."],
    ["ask questions with who, what, when, where, how and why.", "أطرح أسئلة بكلمات السؤال who و what و when و where و how و why."]],

  avant: N9.R`Two questions help me to describe a family: **How many people are there?** and **Who lives in the house?**
[[سؤالان يساعدانني على وصف عائلة: كم عدد أفرادها؟ ومن يعيش في البيت؟]]

| Size الحجم | Type النوع |
| **small** صغيرة | **nuclear**: parents and children only (الوالدان والأبناء فقط) |
| **large** كبيرة | **extended**: also grandparents, uncles, aunts… (مع الأجداد والأعمام وغيرهم) |

! Size and type are different. A nuclear family can be **large**: two parents and seven children!
[[الحجم والنوع أمران مختلفان: يمكن أن تكون العائلة nuclear وكبيرة في الوقت نفسه، مثل والدين وسبعة أبناء.]]`,
  figs: [
    N9.famille("p m b", "A **small nuclear** family [[عائلة نووية صغيرة]]"),
    N9.famille("p m e f e f f", "A **large nuclear** family [[عائلة نووية كبيرة]]"),
    N9.famille("G M p m o t e f b", "A **large extended** family [[عائلة موسّعة كبيرة]]"),
    N9.famille("m e", "A **small** family: a mother and her son [[عائلة صغيرة: أمّ وابنها]]")],
  essai: [
    ["My father’s brother is my ___.", ["cousin", "uncle", "nephew"], 1, "**uncle** [[العمّ أو الخال. أمّا cousin فهو ابن العمّ أو ابن الخال.]]"],
    ["I live with my parents, my sister and my grandparents. My family is ___.", ["nuclear", "small", "extended"], 2, "The grandparents live with us, so it is **extended**. [[الأجداد يعيشون معنا، إذن العائلة موسّعة.]]"],
    ["She ___ two brothers.", ["has", "have", "is"], 0, "She **has**. [[مع he و she و it نقول has.]]"]],

  mots: [
    ["supportive", "səˈpɔːtɪv", "مساند، داعم", "My sister is supportive: she helps me when I am sad."],
    ["severe", "sɪˈvɪə", "صارم", "Our teacher is severe, but she is fair."],
    ["easy-going", "ˌiːzi ˈɡəʊɪŋ", "هادئ الطبع، متسامح", "My uncle is easy-going. He never gets angry."],
    ["true", "truː", "حقيقي، صحيح", "Is it a true story?"],
    ["magic", "ˈmædʒɪk", "سحر", "Children love the magic of the circus."],
    ["wisdom", "ˈwɪzdəm", "حكمة", "Everybody respects my grandfather for his wisdom."],
    ["to lean on", "ˈliːn ɒn", "يعتمد على، يستند إلى", "I can always lean on my best friend."],
    ["to see eye to eye", "ˌsiː ˌaɪ tu ˈaɪ", "يتّفق في الرأي", "My brother and I don’t see eye to eye about music."],
    ["to fight (fought)", "faɪt, fɔːt", "يتخاصم", "The two boys fought over a ball yesterday."],
    ["miserable", "ˈmɪzrəbl", "تعيس", "He felt miserable without his family."],
    ["divorce", "dɪˈvɔːs", "طلاق", "After the divorce, Adam lived with his mother."],
    ["orphanage", "ˈɔːfənɪdʒ", "دار أيتام", "This orphanage looks after forty children."],
    ["to afford", "əˈfɔːd", "يقدر على دفع الثمن", "We can’t afford a new car this year."],
    ["a fixed job", "ə ˌfɪkst ˈdʒɒb", "عمل قارّ", "My cousin has a fixed job in a bank."],
    ["on the move", "ˌɒn ðə ˈmuːv", "كثير التنقّل", "Drivers are always on the move."]],

  textes: [
    ["Three teenagers, three families (page 8)", N9.R`Read each text in your book first. Then use this table to check that you understood.
[[أقرأ كلّ نصّ في الكتاب أوّلا، ثمّ أتثبّت من فهمي بهذا الجدول.]]

| | Text 1 | Text 2 | Text 3 |
| Who? | Peter, 15 | Linda, 16 | Sally, 14 |
| The parents | together and in love | divorced | the mother is alone |
| Life before | happy | sad, many fights | in an orphanage |
| Life now | still happy | better | better, with her mother |
| Feeling | proud and safe | relieved | love, but she misses a father |`],
    ["Text 1: Peter", N9.R`Peter’s parents love each other very much. They help their children, but they can be strict when it is necessary. So the children are calm and happy, and they go to their parents for help and advice.
[[والدا بيتر متحابّان. يساندان الأبناء، ويكونان صارمين عند الحاجة. لذلك يعيش الأبناء في سعادة وهدوء، ويلجؤون إلى الوالدين طلبا للمساعدة والنصيحة.]]`],
    ["Text 2: Linda", N9.R`Linda’s parents did not agree. They had many arguments, for example about money. In the end they separated. Linda lives with her mother and visits her father at the end of the week. She feels better now, because the house is calm.
[[لم يكن والدا ليندا متّفقين، وكانا يتخاصمان كثيرا، مثلا بسبب المال. في النهاية انفصلا. تعيش ليندا مع أمّها وترى أباها في نهاية الأسبوع، وتحسّنت حياتها لأنّ الخصام انتهى.]]`],
    ["Text 3: Sally", N9.R`Sally does not know her father, and her mother does not like speaking about him. When Sally was very young, her mother did not have enough money, so Sally lived in a home for children. Today her mother has regular work and they live together. Sally loves her mother, but she would like to have a father too.
[[لا تعرف سالي أباها، وأمّها لا تحبّ الحديث عنه. في صغرها لم يكن لأمّها مال يكفي، فعاشت سالي في دار أيتام. اليوم للأمّ عمل قارّ وهما تعيشان معا. تحبّ سالي أمّها، لكنّها تتمنّى أن يكون لها أب.]]

? To find the main idea quickly, ask three questions: **Who** is speaking? **How** was life before? **How** is life now?
[[لأجد الفكرة العامّة بسرعة أطرح ثلاثة أسئلة: من يتكلّم؟ كيف كانت الحياة من قبل؟ وكيف هي الآن؟]]`]],

  regle: [
    ["1. Which question word?", N9.R`| Question word | I ask about | Answer |
| **Who** من | a person | My aunt. |
| **What** ما، ماذا | a thing, an action | A letter. |
| **When** متى | time | On Friday. |
| **Where** أين | a place | In Sousse. |
| **How** كيف | the manner | Slowly. |
| **Why** لماذا | the reason | Because I am tired. |

? I look at the **answer** first. If it starts with **because**, I ask **why**. If it is a place, I ask **where**.
[[أنظر إلى الجواب أوّلا. إذا بدأ بـ because أسأل بـ why، وإذا كان مكانا أسأل بـ where.]]`],
    ["2. The order of the words", N9.R`**Question word + helping verb + subject + verb … ?**
[[كلمة السؤال، ثمّ الفعل المساعد، ثمّ الفاعل، ثمّ الفعل.]]

| Question word | Helping verb | Subject | Verb |
| Where | **is** | your mother | going? |
| When | **does** | he | get up? |
| Where | **do** | they | live? |
| Why | **did** | Linda | cry? |

- With **is, are, was, were, can**: I put this verb **before** the subject. She is happy → Why **is she** happy?
- With other verbs: I need **do** or **does** (present), or **did** (past).

[[إذا كان في الجملة is أو are أو was أو were أو can، أضعه قبل الفاعل. ومع بقيّة الأفعال أحتاج إلى do أو does في الحاضر، وإلى did في الماضي.]]

> After **does** and **did**, the verb goes back to its base form: she work**s** → Where **does** she **work**? He **went** → Where **did** he **go**?
[[بعد does و did يرجع الفعل إلى أصله، دون s ودون صيغة الماضي.]]`],
    ["3. When “who” is the subject", N9.R`Sometimes I ask about **the person who does the action**. Then I do not need do, does or did.
[[أحيانا أسأل عن الشخص الذي يقوم بالفعل. هنا لا أحتاج إلى do أو does أو did.]]

- **Rania** cooks dinner. → **Who cooks** dinner? [[من يطبخ العشاء؟ رانيا هي الفاعل.]]
- Rania helps **her mother**. → **Who does** Rania **help**? [[من تساعد رانيا؟ الأمّ ليست الفاعل.]]`],
    ["4. Short and long adjectives", N9.R`I count the syllables: the “beats” of the word. This is useful for the next lesson, when I compare people.
[[أعدّ مقاطع الكلمة. سأحتاج إلى هذا في الدرس القادم، في المقارنة.]]

| Short adjectives | Long adjectives |
| tall, kind, strict (one beat) | sup-por-tive (three beats) |
| hap-py, ea-sy (two beats, ending in **y**) | won-der-ful (three beats) |`],
    ["5. Two sounds: /ə/ and /ɑː/", N9.R`- **/ə/** is very short and weak: ${"a"}**fford**, s**u**pportive, sist**er**. ${N9.son("afford")} ${N9.son("supportive")} ${N9.son("sister")}
- **/ɑː/** is long and open: **au**nt, h**ar**d, l**ar**ge. ${N9.son("aunt")} ${N9.son("hard")} ${N9.son("large")}
- In the word **father** I hear both: first /ɑː/, then /ə/. ${N9.son("father")}

[[الصوت /ə/ قصير وضعيف جدّا، والصوت /ɑː/ طويل ومفتوح. في كلمة father أسمع الصوتين معا.]]`.replace("a**fford**", "**a**fford")]],

  machine: [
    ["My aunt lives __in Kairouan__.", "Where", "does", "Where does your aunt live?", "الجواب مكان، إذن where. الفعل lives في الحاضر مع she، إذن does، ويفقد الفعل حرف s."],
    ["The baby is crying __because he is hungry__.", "Why", "is", "Why is the baby crying?", "الجواب سبب، إذن why. في الجملة is، فأضعه قبل الفاعل."],
    ["They visited their grandparents __last Sunday__.", "When", "did", "When did they visit their grandparents?", "الجواب زمان، إذن when. الفعل visited في الماضي، إذن did ثمّ visit."],
    ["__Yassine__ washes the dishes.", "Who", "no helper", "Who washes the dishes?", "أسأل عن الفاعل نفسه، إذن who دون فعل مساعد، ويبقى الفعل washes كما هو."],
    ["The children are drawing __a big house__.", "What", "are", "What are the children drawing?", "الجواب شيء، إذن what. في الجملة are، فأضعه قبل الفاعل."],
    ["My grandparents speak __softly__.", "How", "do", "How do your grandparents speak?", "الجواب يصف الطريقة، إذن how. الفعل speak في الحاضر مع they، إذن do."]],

  rep: [
    ["=", "Get ready"],
    ["Step 1", "7", "Compare the four families", "How many people are there? Can you see grandparents, or only parents and children? [[كم شخصا أرى؟ هل أرى أجدادا أم الوالدين والأبناء فقط؟]]",
      N9.R`| Picture | Size | Type | Why? |
| **1** | large | extended | many people, and adults of different ages |
| **2** | large | extended | many adults and many children |
| **3** | small | one parent | a mother and her son |
| **4** | small | nuclear | a father, a mother and their baby |

**A sentence to compare:** Family 1 is large **but** family 4 is small.
[[نخمّن من الصورة فقط، لذلك يمكن أن نقول: I think it is an extended family.]]`],
    ["Step 2", "7", "Describe my family to a classmate", "Three ideas are enough: size, people, type. [[ثلاث أفكار تكفي: الحجم، الأفراد، النوع.]]",
      N9.R`**Example:** My family is small. There are four of us: my father, my mother, my brother and me. It is a nuclear family. My grandparents live near our house and we visit them every week.
[[أبدّل المعلومات بما يناسب عائلتي.]]`],
    ["=", "Learn more about it"],
    ["Step 1", "8", "Understand the three texts", "Look for one key word in each text: is the family happy, separated or alone? [[أبحث عن كلمة مفتاح في كلّ نصّ.]]",
      N9.R`- **Peter** has a united family. His parents are kind and strict at the same time.
- **Linda** had a difficult time. Life improved after her parents separated.
- **Sally** lives with her mother only. Her mother’s regular job changed their life.

[[بيتر عائلته متماسكة، وليندا عرفت الخصام ثمّ تحسّنت حياتها، وسالي تعيش مع أمّها وحدها.]]`],
    ["Step 2", "9", "Ask about the four underlined words of text 3", "Is it a manner, a person or a place? Then find the verb: is it in the present or in the past? [[هل الكلمة طريقة أم شخص أم مكان؟ وهل الفعل في الحاضر أم في الماضي؟]]",
      N9.R`| Underlined word | It is… | My question |
| **pleasantly** | a manner → **how** | How does her mother react when Sally asks about her father? |
| **we** | the subject → **who** | Who is always on the move? |
| **orphanage** | a place → **where** | Where did Sally spend her first four years? |
| **her** | a person → **who** | Who does Sally really love? |

[[مع we أسأل عن الفاعل، فلا أستعمل do أو does. ومع orphanage الفعل في الماضي، فأستعمل did ثمّ spend.]]

! For **pleasantly**, the sentence in the text is negative: her mother does **not** react in a nice way.
[[الجملة في النصّ منفية: الأمّ لا تتصرّف بلطف عند هذا السؤال.]]`],
    ["=", "Brush up your grammar"],
    ["Step 1", "9", "Why do we use these six question words?", "Look at the underlined part of each answer in the table. [[أنظر إلى الجزء المسطّر في كلّ جواب.]]",
      N9.R`- **1. Who**: the underlined words say who the man is.
- **2. What**: the underlined words name a thing.
- **3. When**: they give a time. The verb is **has**, so the question takes **does … have**.
- **4. Where**: they give a place. The sentence has **is**, so **is** moves before the subject. **My** becomes **your**.
- **5. How**: the word says in what manner Sue works.
- **6. Why**: they give a reason, after **because**. The verb **ate** is in the past, so the question takes **did … eat**.

[[أتذكّر: my في الجواب تصبح your في السؤال، لأنّني أخاطب شخصا آخر.]]`]],

  trous: [
    ["“___ is the lady in the blue dress?” “She is my aunt.”", ["Who", "Where", "What"], 0, "The answer is a person. [[الجواب شخص.]]"],
    ["“___ do you visit your grandparents?” “On Sundays.”", ["Where", "When", "Who"], 1, "The answer is a time. [[الجواب زمان.]]"],
    ["“___ is Adam laughing?” “Because the film is funny.”", ["How", "What", "Why"], 2, "**Because** gives a reason. [[because تعطي السبب.]]"],
    ["“___ does your sister speak English?” “Very well.”", ["How", "When", "Who"], 0, "The answer is a manner. [[الجواب يصف الطريقة.]]"],
    ["“___ are you looking for?” “My keys.”", ["Who", "What", "Why"], 1, "The answer is a thing. [[الجواب شيء.]]"],
    ["“___ did they spend the holidays?” “In Tabarka.”", ["When", "How", "Where"], 2, "The answer is a place. [[الجواب مكان.]]"]],
  ordre: [
    ["Where / does / your father / work", "أين يعمل أبوك؟"],
    ["Why / was / Linda / sad", "لماذا كانت ليندا حزينة؟"],
    ["When / do / you / see / your aunt", "متى ترى خالتك؟"],
    ["Who / cooks / dinner / in your family", "من يطبخ العشاء في عائلتك؟"],
    ["How / did / they / solve / the problem", "كيف حلّوا المشكلة؟"],
    ["What / is / the baby / eating", "ماذا يأكل الرضيع؟"]],

  erreurs: [
    ["Where you live?", "Where **do** you live?", "في العربية نقول «أين تسكن؟» دون فعل مساعد. في الإنجليزية do ضرورية."],
    ["Where does she works?", "Where does she **work**?", "حرف s موجود في does، فلا نكرّره في الفعل."],
    ["Why he is sad?", "Why **is he** sad?", "في السؤال يأتي is قبل الفاعل."],
    ["Who does live with you?", "Who **lives** with you?", "أسأل عن الفاعل، فلا أستعمل does ويأخذ الفعل حرف s."],
    ["My parents are supportives.", "My parents are **supportive**.", "الصفة في الإنجليزية لا تأخذ s أبدا، حتّى مع الجمع."],
    ["They fighted over money.", "They **fought** over money.", "الفعل fight شاذّ: fight ثمّ fought في الماضي."]],

  resume: [
    ["Families", N9.R`| **small** صغيرة | **nuclear** (parents and children) نووية |
| **large** كبيرة | **extended** (with grandparents, uncles…) موسّعة |`],
    ["Key words", N9.R`| **supportive** مساند | **severe** صارم | **easy-going** هادئ الطبع |
| **wisdom** حكمة | **magic** سحر | **miserable** تعيس |
| **lean on** يعتمد على | **see eye to eye** يتّفق | **fight, fought** يتخاصم |
| **divorce** طلاق | **orphanage** دار أيتام | **afford** يقدر على الثمن |`],
    ["Question words", N9.R`| **who** (a person) من | **what** (a thing) ماذا | **when** (time) متى |
| **where** (a place) أين | **how** (manner) كيف | **why** (reason) لماذا |`],
    ["How to ask", N9.R`- **Question word + helping verb + subject + verb?** Where **does** your aunt **live**?
- **is, are, was, were, can** go before the subject: Why **is he** sad?
- Other verbs need **do** or **does** (present), **did** (past), then the base form: Where **did** she **go**?
- **Who** = the subject: no helping verb. **Who cooks** dinner?`],
    ["Be careful", N9.R`- <s>Where you live?</s> Where **do you live**?
- <s>Where does she works?</s> Where does she **work**?
- An adjective never takes **s**: **supportive** parents.`],
    ["To describe my family", N9.R`- There are four of us in my family. It is a small nuclear family.
- My mother is supportive, but she can be severe.
- When I have a problem, I can always lean on my parents.`]],

  quiz: [
    ["A family with only parents and children is ___.", ["extended", "nuclear", "easy-going"], 1, "**nuclear** [[عائلة نووية: الوالدان والأبناء فقط.]]"],
    ["My parents help me with everything. They are ___.", ["supportive", "miserable", "severe"], 0, "**supportive** [[يساندانني، إذن supportive.]]"],
    ["“They see eye to eye.” This means they ___.", ["look at each other", "fight", "agree"], 2, "They **agree**. [[يتّفقان في الرأي.]]"],
    ["That phone is too expensive. I can’t ___ it.", ["afford", "lean on", "fight"], 0, "**afford** [[لا أقدر على دفع ثمنه.]]"],
    ["___ does your grandmother live? In Gabes.", ["When", "Where", "Who"], 1, "A place: **where**. [[الجواب مكان.]]"],
    ["Where ___ you go yesterday?", ["do", "are", "did"], 2, "**Yesterday** is in the past: **did**. [[yesterday تدلّ على الماضي.]]"],
    ["When does he ___ home?", ["comes", "come", "came"], 1, "After **does**, the base form. [[بعد does يرجع الفعل إلى أصله.]]"],
    ["Which question is correct?", ["Who helps you?", "Who does helps you?", "Who you help?"], 0, "**Who** is the subject here: no helping verb. [[who هي الفاعل، فلا نحتاج إلى does.]]"],
    ["The past of “fight” is ___.", ["fighted", "fight", "fought"], 2, "fight, **fought** [[فعل شاذّ.]]"]],

  examen: {
    titre: "A family that stays together",
    texte: [
      "My name is Amine and I am fourteen. I live in Tunis with my parents, my two sisters and my grandmother, so our house is never quiet.",
      "My father is a bus driver. He leaves home at five in the morning and comes back tired, but he always finds time for us. My mother works in a small bakery. She is supportive, but she can be severe when we waste our time.",
      "Last year was difficult. My father lost his job and my parents could not afford to buy many things. They did not see eye to eye about money and they sometimes argued. One evening, my grandmother asked everybody to sit around the table. She spoke softly and said: “Money comes and goes, but a family stays.” After that, we all decided to help. My elder sister gave lessons to children, and I sold my old bicycle. Three months later, my father found a new job.",
      "Today life is much better. When I have a problem, I go to my grandmother first because she listens to me and gives me good advice. I lean on her, and she leans on me when she climbs the stairs!"],
    q: [
      ["=", "Reading comprehension فهم النصّ"],
      ["1. True or false? Justify from the text.", N9.R`- a. Amine lives in a nuclear family.
- b. The family had money problems last year.
- c. Amine’s mother is never strict.`,
        "For each sentence, find the paragraph first: 1, 3, then 2. [[أحدّد الفقرة أوّلا. والتعليل يكون بكلمات من النصّ نفسه.]]",
        N9.R`- a. **False.** “with my parents, my two sisters and **my grandmother**”
- b. **True.** “my parents **could not afford** to buy many things”
- c. **False.** “she can be **severe** when we waste our time”

[[التعليل هو نقل الجزء القصير الذي يثبت الجواب، لا نقل الفقرة كلّها.]]`],
      ["2. How did they help? Complete.", N9.R`- a. The elder sister …
- b. Amine …`,
        "Read the end of paragraph 3. [[أقرأ آخر الفقرة الثالثة.]]",
        N9.R`- a. The elder sister **gave lessons to children**.
- b. Amine **sold his old bicycle**.

[[في النصّ my old bicycle، وفي الجواب تصبح his لأنّنا نتحدّث عن أمين.]]`],
      ["3. Find in the text words that mean:", N9.R`- a. agree (paragraph 3)
- b. not easy (paragraph 3)
- c. words that help you decide what to do (paragraph 4)`,
        "The word must have the same nature: a verb for a verb, an adjective for an adjective. [[أبحث عن كلمة من النوع نفسه: فعل مقابل فعل، وصفة مقابل صفة.]]",
        N9.R`- a. **see eye to eye**
- b. **difficult**
- c. **advice**`],
      ["4. What do the words refer to?", N9.R`- a. “**He** leaves home at five” (paragraph 2)
- b. “**She** spoke softly” (paragraph 3)
- c. “**They** did not see eye to eye” (paragraph 3)`,
        "Look at the sentence just before the word. [[أنظر إلى الجملة السابقة مباشرة.]]",
        N9.R`- a. **Amine’s father**
- b. **the grandmother**
- c. **Amine’s parents**`],
      ["5. Your opinion", N9.R`The grandmother says that money comes and goes, but a family stays. Do you agree? Why?`,
        "Start with “Yes, I agree because…” or “No, I don’t agree because…”. [[أبدأ برأيي ثمّ أعطي سببا.]]",
        N9.R`**A possible answer:** Yes, I agree because my family helps me in difficult times. I can lose money and find it again, but I cannot replace my parents.`],
      ["=", "Language اللغة"],
      ["1. Fill in the blanks with words from the box.", N9.R`| because | wisdom | supportive | afford | fought | orphanage |

Nour’s parents are always (1) …… : they help her with her homework. Two years ago, they sometimes (2) …… over money (3) …… they could not (4) …… a bigger flat. Her grandfather helped them with his (5) …… . He grew up in an (6) …… , so for him a family is a treasure.`,
        "Decide what each blank needs: an adjective, a verb, a noun or a linking word? [[أحدّد نوع الكلمة الناقصة: صفة أم فعل أم اسم أم رابط؟]]",
        N9.R`- (1) **supportive**: an adjective after “are always”
- (2) **fought**: a verb in the past
- (3) **because**: it gives the reason
- (4) **afford**: base form after “could not”
- (5) **wisdom**: a noun after “his”
- (6) **orphanage**: a noun that starts with a vowel sound, after “an”`],
      ["2. Put the words in brackets in the right form.", N9.R`Last summer, my uncle (1. get) married. He now (2. live) in Sfax. His wife is a (3. wonder) cook. Look! She (4. make) a cake for us. We did not (5. see) them last week, but they (6. visit) us tomorrow.`,
        "Find the time words: last summer, now, look, tomorrow. [[أبحث عن الكلمات الدالّة على الزمن.]]",
        N9.R`- (1) **got**: last summer = past
- (2) **lives**: a fact in the present, with he
- (3) **wonderful**: an adjective before the noun “cook”
- (4) **is making**: look! = now
- (5) **see**: base form after “did not”
- (6) **will visit** (or **are visiting**): tomorrow = future`],
      ["3. Ask questions about the underlined words.", N9.R`- a. My mother works <u>in a small bakery</u>.
- b. My father was sad <u>because he lost his job</u>.
- c. I live with <u>my parents and my grandmother</u>.`,
        "Remember: my becomes your, and I becomes you. [[my تصبح your، و I تصبح you.]]",
        N9.R`- a. **Where does your mother work?**
- b. **Why was your father sad?**
- c. **Who do you live with?**`]],
    sujet: N9.R`Write a paragraph of 6 to 8 lines to describe **your family** to a new friend. Say who lives with you, what your parents are like, and why your family is important to you.
[[أكتب فقرة من 6 إلى 8 أسطر أصف فيها عائلتي لصديق جديد: من يعيش معي، وكيف هما والداي، ولماذا عائلتي مهمّة لي.]]`,
    etapes: [
      "**Start** with the size and the type of the family. [[أبدأ بحجم العائلة ونوعها.]]",
      "**Describe** two people: a job, and one or two adjectives. [[أصف شخصين: المهنة وصفة أو صفتان.]]",
      "**Give an example** of how they help you. [[أعطي مثالا على مساندتهم لي.]]",
      "**Finish** with your feelings. [[أختم بمشاعري.]]",
      "**Check** the s with he and she, the capital letters and the full stops. [[أراجع s مع he و she والحروف الكبيرة والنقاط.]]"],
    phrases: [
      ["There are five of us in my family.", "نحن خمسة أفراد في العائلة."],
      ["My mother is supportive, but she can be severe.", "أمّي مساندة، لكنّها قد تكون صارمة."],
      ["My father works hard to support us.", "يعمل أبي بجدّ لينفق علينا."],
      ["We sometimes argue, but we never stay angry.", "نتجادل أحيانا، لكنّنا لا نبقى غاضبين."],
      ["I can always lean on them.", "يمكنني دائما أن أعتمد عليهم."],
      ["My family is important to me because they love me.", "عائلتي مهمّة لي لأنّ أفرادها يحبّونني."]],
    modele: N9.R`I live in a small nuclear family. There are four of us: my father, my mother, my little brother and me. My father is a teacher. He is easy-going and he likes telling jokes. My mother is a nurse. She is very supportive, but she can be severe when I don’t do my homework. When I have a problem, my parents listen to me and give me good advice. My brother and I sometimes argue, but we never stay angry. My family is important to me because I can always lean on them.

**The plan:** size and type, father, mother, how they help, feelings.
[[الخطّة: الحجم والنوع، الأب، الأمّ، كيف يساعدانني، ثمّ مشاعري.]]`}
});
