/* Activity Book, module 1 : Family life (p. 7-33). Réponses et explications de nous ; jamais le texte du livre. */
{
const R = N9.R, S = w => `<span style="white-space:nowrap">${w} ${N9.son(w)}</span>`;
N9.activites({mod: 1,
  avant: R`Do the activity in your Activity Book first. Then open the answer and compare.
[[أنجز النشاط في كتابك أوّلا، ثمّ افتح الإجابة وقارن. إذا أخطأت، اقرأ السبب ثمّ أعد المحاولة.]]

> When the activity asks for **your** opinion or **your** family, our answer is only a model. Change it. [[حين يكون السؤال عن رأيك أو عائلتك، فإجابتنا نموذج فقط: غيّره ليناسبك.]]`,
  lecons: [

["l1", "Family relationships", "pages 7 to 10", [
  ["=", "Comprehension check"],
  ["Activity 1", 7, "Find words with the same meaning", R`Go back to page 8 of your Student’s Book. The name before each line tells you which text to read. [[ارجع إلى الصفحة 8 من كتاب التلميذ. الاسم المكتوب أمام كلّ جملة يدلّك على النصّ.]]`,
R`| | Expression | Meaning |
| **a** | supportive | they always help us [[مساندان]] |
| **b** | we lean on them | we depend on them [[نعتمد عليهما]] |
| **c** | they fought a lot | they had many arguments [[كانا يتخاصمان كثيرا]] |
| **d** | I didn’t know who my father is | he is a stranger to me [[لا أعرف أبي]] |
| **e** | she couldn’t afford to keep me | she had no money for me [[لم يكن لها ما يكفي من المال]] |`],
  ["Activity 2", 7, "Tick the best alternative", R`Find each expression in the text and read the sentence after it. [[ابحث عن العبارة في النصّ واقرأ الجملة التي بعدها.]]`,
R`- **a: 3.** When two people see eye to eye, they agree. [[يتّفقان في الرأي.]]
- **b: 1.** When you lean on a person, you depend on this person. [[تعتمد عليه.]]
- **c: 2.** Sally and her mother often change homes. [[تغيّران المسكن باستمرار.]]

! In another text, “on the move” can also mean “very active”. Here, Sally is speaking about homes. [[قد تعني العبارة «كثير النشاط» في نصّ آخر، لكنّ السياق هنا عن المسكن.]]`],
  ["=", "Language work"],
  ["Activity 1 a", 8, "Fill in the table about your family", R`Write one good quality and one weak point for each person. [[اكتب لكلّ شخص صفة حسنة ونقطة ضعف.]]`,
R`This is a model. Write about your own family. [[هذا نموذج، اكتب عن عائلتك.]]

| | Mother | Brother | You |
| **Name** | Salma | Adam | Ines |
| **Age** | 42 | 18 | 15 |
| **Occupation** | nurse ممرّضة | student | pupil |
| **Marital status** | married | single | single |
| **Quality** | kind | easy-going | friendly |
| **Weak point** | quick-tempered | moody | naughty |

> **Good:** easy-going (هادئ الطبع), friendly (ودود), kind (طيّب).
> **Not good:** aggressive (عدواني), quick-tempered (سريع الغضب), naughty (مشاكس), mean (بخيل أو لئيم), quarrelsome (كثير الخصام), moody (متقلّب المزاج).

! A **widow** is a woman and a **widower** is a man. [[widow أرملة، و widower أرمل.]]`],
  ["Activity 1 b", 8, "Write about one brother or sister", R`Five sentences: name and age, job, quality, weak point, your relationship. [[خمس جمل: الاسم والسنّ، المهنة، الصفة الحسنة، نقطة الضعف، علاقتكما.]]`,
R`**A model:**

- My brother Adam is eighteen years old.
- He is a student and he is single.
- He is easy-going, so everybody likes him.
- Sometimes he is moody and he doesn’t want to talk.
- But we get on well, because he always helps me with my homework.

[[أخي آدم عمره ثماني عشرة سنة. هو طالب وأعزب. طبعه هادئ فيحبّه الجميع. أحيانا يتعكّر مزاجه ولا يريد الكلام. لكنّنا متفاهمان لأنّه يساعدني دائما في واجباتي.]]`],
  ["=", "Pronunciation practice"],
  ["Activity 1", 9, "Add three words to each group", R`Say the model word slowly. Listen to the vowel in **bold** letters. [[انطق الكلمة النموذج ببطء وركّز على الحركة.]]`,
R`| Sound | Model | Three more words |
| **/ə/** | agree | ${S("about")} ${S("sister")} ${S("teacher")} |
| **/æ/** | cat | ${S("bag")} ${S("family")} ${S("happy")} |
| **/ɑː/** | car | ${S("father")} ${S("park")} ${S("garden")} |
| **/ʌ/** | but | ${S("mother")} ${S("brother")} ${S("uncle")} |

[[‏/ə/ صوت قصير وضعيف لا يحمل النبر أبدا. /ɑː/ طويل. /ʌ/ قصير. في /æ/ نفتح الفم أكثر.]]`],
  ["Activity 2", 9, "Which sound do you hear?", R`Listen to the four words, then choose. [[استمع إلى الكلمات الأربع ثمّ اختر.]]`,
R`| Word | Sound |
| ${S("supportive")} | **/ə/** (the first vowel) |
| ${S("orphanage")} | **/ə/** (the vowel in the middle) |
| ${S("pleasantly")} | **/e/** (the first vowel) |
| ${S("father")} | **/ə/** (the last vowel) |`],
  ["=", "Project and lighter side"],
  ["Project, step 1", 10, "Clothes of the past", R`Ask your grandparents for old photos. [[اطلب من أجدادك صورا قديمة.]]`,
R`Here are useful words for your labels. [[كلمات مفيدة لكتابة أسماء الملابس.]]

| My grandparents | My parents |
| a **safsari** (سفساري): a long white cloth for women | jeans |
| a **chechia** (شاشية): a red woollen hat | a long skirt |
| a **jebba** (جبّة): a long wide garment for men | a leather jacket |
| a **burnous** (برنوس): a warm woollen cloak | a woollen sweater |

My grandfather wore a red chechia and a white jebba. My mother wore long skirts.`],
  ["Lighter side", 10, "Proverb, saying and riddle", R`Cover the answer of the riddle first. [[أخف حلّ اللغز أوّلا.]]`,
R`- **The proverb** means: when many people work together, the work is easy. [[إذا تعاون الناس سهل العمل.]]
- **The saying** plays with two words. **Presence** means being there. **Presents** means gifts. Children need your time more than your gifts. [[يحتاج الأبناء إلى حضورك أكثر من هداياك.]]
- **The riddle:** clouds. [[السحاب: يطير بلا أجنحة.]]`]
]],

["l2", "Sharing family responsibilities", "pages 11 to 15", [
  ["=", "Comprehension check"],
  ["Activity 1", 11, "Listen and answer", R`You need the recording that your teacher uses in class. [[هذا النشاط يحتاج إلى التسجيل الذي تستعمله الأستاذة في القسم.]]`,
R`! The text of the recording is not in the two books. These answers come from page 11 of the Student’s Book. **Check them when you listen in class.** [[نصّ التسجيل غير موجود في الكتابين. استنتجنا هذه الإجابات من الصفحة 11 من كتاب التلميذ، فتثبّت منها عند الاستماع في القسم.]]

- **1.** John goes to work, and he looks after his children at home. [[يعمل خارج البيت ويعتني بأبنائه.]]
- **2.** He rocks the children to sleep. He gets up at night for them. [[يهدهد الأطفال حتّى يناموا، وينهض ليلا من أجلهم.]]
- **3.** It has probably become more difficult, because they have three young children. [[ربّما صارت أصعب، لأنّ لهما ثلاثة أطفال صغار.]]
- **4.** He probably sounds happy. Listen to his voice to be sure. [[يبدو سعيدا على الأرجح، ونبرة صوته هي الدليل.]]`],
  ["Activity 2", 12, "What do the expressions mean?", R`**Closer** comes from **close**, which means near. [[‏closer من close أي قريب.]]`,
R`- **A: b.** A closer relationship is a more intimate relationship. [[علاقة أمتن وأقرب.]]
- **B: b.** “I don’t mind” means that it is not a problem for me. [[لا يزعجني الأمر.]]

! “I don’t mind” is not the same as “I enjoy”. It is neutral. [[لا يعني «أستمتع»، بل «لا مانع عندي».]]`],
  ["=", "Language work"],
  ["Activity 1", 13, "Spot the differences", R`Compare the same thing in A and in B: the window, the hair, the prices, the dog. Use **-er than** or **more … than**. [[قارن الشيء نفسه في الصورتين: النافذة، الشعر، الأسعار، الكلب.]]`,
R`In picture B:
- The window is **bigger than** in picture A. [[النافذة أكبر.]]
- The seller’s hair is **shorter than** in picture A. [[شعر البائع أقصر.]]
- The customer’s hair is **darker than** in picture A. [[شعر الحريفة أدكن.]]
- The green vegetables are **more expensive than** in picture A. [[الخضر الخضراء أغلى.]]
- The dog’s tail is **thinner than** in picture A. [[ذيل الكلب أرقّ.]]

> Short adjective: **-er than**. Long adjective: **more … than**. [[صفة قصيرة نضيف -er، وصفة طويلة نضع قبلها more.]]`],
  ["Activity 2", 14, "Who does what at home?", R`Look at the words after the space. For example, which verb goes with **after**? [[انظر إلى الكلمات بعد الفراغ: أيّ فعل يأتي مع after؟]]`,
R`- My father **cooks** meals.
- My mother **digs** the garden.
- My sister **does** the shopping.
- My brother **looks** after my little sister.
- I **wash** the dishes.

> With **I**, no **s**. With **he** and **she**, add **s** or **es**. [[مع I لا نضيف شيئا، ومع he و she نضيف s أو es.]]

[[يعتني الأب بالطبخ والأمّ بالحديقة: كلّ أفراد العائلة يتقاسمون العمل، وهذا هو درس الصفحة.]]`],
  ["=", "Spelling"],
  ["Spelling", 14, "Write the comparative form", R`Look at the last three letters. Is there one vowel between two consonants? [[انظر إلى الحروف الثلاثة الأخيرة: هل توجد حركة واحدة بين حرفين ساكنين؟]]`,
R`| Adjective | Comparative | Rule |
| small | **smaller** | + er |
| tough قاس | **tougher** | + er |
| hard | **harder** | + er |
| warm | **warmer** | + er |
| hot | **hotter** | double t |
| fat | **fatter** | double t |
| slim رشيق | **slimmer** | double m |
| silly سخيف | **sillier** | y becomes i |

> **Slim** and **fat** end with one vowel and one consonant, so we double the last letter. **Silly** ends with y, so y becomes i. [[‏slim و fat: حركة واحدة ثمّ حرف ساكن واحد، فنضاعف الحرف الأخير. silly: تنتهي بـ y فتصبح i.]]`],
  ["=", "Writing one"],
  ["Writing one", 15, "Complete the dialogue", R`Read the **answer** first. It tells you what the question is. [[اقرأ الجواب أوّلا فهو يدلّك على السؤال.]]`,
R`- **Paul:** Where do you live?
- **Paul:** How many brothers and sisters do you have?
- **Sandra:** Two are older than me, and one is younger.
- **Paul:** How do you go to school?

[[جواب ساندرا الثالث حرّ، مثلا: They are all older than me.]]

! Do not forget **do** in the question: Where **do** you live? [[لا تنس do في السؤال.]]`],
  ["Lighter side", 15, "Proverb and riddle", R`It has cities and seas, but it is made of paper. [[فيه مدن وبحار، لكنّه من ورق.]]`,
R`- **The proverb** means: be kind to people, and they will be your friends. [[كن صديقا للناس يكونوا أصدقاءك.]]
- **The riddle:** a map. [[خريطة.]]`]
]],

["l3", "The generation gap", "pages 16 to 20", [
  ["=", "Comprehension check"],
  ["Activity 1", 16, "What happened to Jane?", R`Read Jane’s letter again on page 16 of the Student’s Book. Question 3 is in the second paragraph. [[أعد قراءة رسالة جاين في الصفحة 16 من كتاب التلميذ. جواب السؤال 3 في الفقرة الثانية.]]`,
R`- **1.** Because her father was coming to pick her up, and she was afraid to feel embarrassed in front of her friends. [[لأنّ أباها سيأتي ليأخذها، وخافت من الإحراج أمام أصدقائها.]]
- **2.** Her mother tried to explain how she and her husband felt. [[حاولت أن تشرح لها شعورهما.]]
- **3.** Because she wanted to show them that she was old enough to look after herself. [[لتثبت لهما أنّها كبرت وتستطيع الاعتناء بنفسها.]]
- Part B: Yes, I think they will forgive her, because parents love their children. But she must say sorry first. [[نعم، أظنّ أنّهما سيسامحانها، لكن عليها أن تعتذر أوّلا.]]`],
  ["Activity 2", 16, "Good advice for Jane", R`Does this action make the parents happy or angry? [[هل يرضي هذا التصرّف الوالدين أم يغضبهما؟]]`,
R`**Tick 1, 3, 6, 7 and 8.**

| Tick | Do not tick |
| **1** say sorry | **2** disobey عدم الطاعة |
| **3** promise to change | **4** forget why the rules exist |
| **6** explain that she didn’t want to anger them | **5** break the rules |
| **7** make them proud | |
| **8** respect the rules | |

[[2 و 4 و 5 تزيد الخلاف: المطلوب نصائح تحسّن العلاقة.]]`],
  ["=", "Language work"],
  ["Activity 1", 17, "Complete with compound adjectives", R`Put the describing word first, then a hyphen. After a number, the noun has no **s**. [[نبدأ بالكلمة التي تصف ثمّ المطّة. وبعد العدد لا نضيف s.]]`,
R`- **1.** a **curly-haired** boy [[ولد شعره مجعّد]]
- **2.** a **hard-working** pupil [[تلميذ مجتهد]]
- **3.** a **ten-dinar** note [[ورقة نقدية من عشرة دنانير]]
- **4.** a **badly-paid** worker [[عامل أجره ضعيف]]

! We say ten dinars, but a ten-**dinar** note: no **s**. [[نقول ten dinars لكن a ten-dinar note من دون s.]]`],
  ["Activity 2", 17, "Describe people and clothes", R`Is it a part of the body or of the clothes? Add **-ed**: hair, haired. [[مع أعضاء الجسم وأجزاء اللباس نضيف -ed.]]`,
R`- **1.** a **bald-headed** baby [[رضيع أصلع]]
- **2.** **narrow-bottomed** trousers [[سروال ضيّق من الأسفل]]
- **3.** a **tight-fitting** sweater [[كنزة ضيّقة]]
- **4.** a **long-haired** girl [[بنت شعرها طويل]]
- **5.** a **white-buttoned** jacket [[سترة أزرارها بيضاء]]

> Adjective + noun + **ed**: long-haired. Adjective + verb + **ing**: tight-fitting.`],
  ["Activity 3", "18 and 19", "Problems with parents: what to do", R`Each box is used once. First find the bad actions. Read the first word of each row in the table. [[كلّ جملة تستعمل مرّة واحدة. ابدأ بالتصرّفات الخاطئة.]]`,
R`| Parents | Do not | Do |
| **1** old-fashioned محافظون | **f** | **d** |
| **2** tight-fisted بخلاء | **g** (talk about your friends’ money) | **g** (work) |
| **4** quick-tempered سريعو الغضب | **h** | **a** |
| **5** violent عنيفون | **i** | **e** |
| **6** overprotective يخافون كثيرا | **c** | **b** |
| **7** your own parents: busy | shout at them | choose a quiet moment to talk |

[[توجد إجابات أخرى مقبولة، مثلا d مع السطر 6. المهمّ أن تبرّر اختيارك.]]

! In the book, the letter **g** is printed twice and there is no row 3. It is a printing mistake. [[في الكتاب حرف g مكرّر والسطر 3 غير موجود: خطأ مطبعي.]]

> If someone is violent with you, it is not your fault. Speak to an adult you trust: a relative or a teacher. [[إذا تعرّضت إلى العنف فالذنب ليس ذنبك. تحدّث إلى كبير تثق به: قريب أو أستاذ، أو مندوب حماية الطفولة في جهتك.]]`],
  ["=", "Pronunciation"],
  ["Part A", 19, "Letters that we do not say", R`Say the two words. Which letter is silent? [[انطق الكلمتين: أيّ حرف لا يسمع؟]]`,
R`- ${S("wrong")} We do not say the **w**. [[لا ننطق w قبل r.]]
- ${S("lamb")} We do not say the **b**. [[لا ننطق b بعد m في آخر الكلمة.]]`],
  ["Part B", 19, "Is b or w silent?", R`Listen to the six words. Do your lips make the sound /w/ or /b/? [[استمع: هل تسمع /w/ أو /b/؟]]`,
R`| Word | Silent letter? |
| ${S("worry")} | no, we say the w |
| ${S("bomb")} | **yes, the last b** |
| ${S("straw")} | **yes, the w** |
| ${S("clown")} | no: **ow** makes the sound /aʊ/ |
| ${S("draw")} | **yes, the w** |
| ${S("walk")} | no, we say the w. The silent letter is **l** |

[[في clown لا نسمع /w/ وحدها، بل تكوّن مع o الصوت /aʊ/. أمّا في walk فالحرف الصامت هو l.]]`],
  ["=", "Project and lighter side"],
  ["Project, step 2", 20, "Clothes that teenagers like", R`Give two reasons and one bad point. [[قدّم سببين ونقطة سلبية.]]`,
R`**A model:**

- Teenagers like trendy clothes because they want to look like their friends.
- Bright colours and new designs look more attractive.
- Sports shoes are also more comfortable than classic shoes.
- But fashionable clothes are often more expensive, and they are not always better.

[[يحبّ المراهقون الملابس العصرية ليشبهوا أصدقاءهم، ولأنّ ألوانها وأشكالها جذّابة، والأحذية الرياضية مريحة أكثر. لكنّها غالبا أغلى، وليست دائما أفضل.]]`],
  ["Lighter side", 20, "Proverb and brain teaser", R`Must a parent be a man? [[هل يجب أن يكون الوالد رجلا؟]]`,
R`- **The proverb** means: sons are often like their fathers. [[من شابه أباه فما ظلم.]]
- **The brain teaser:** the big Eskimo was the boy’s **mother**. [[كانت أمّه.]] 

[[اليوم نفضّل كلمة Inuit بدل Eskimo.]]`]
]],

["l4", "Pocket money", "pages 21 to 24", [
  ["=", "Comprehension check"],
  ["Activity 1", 21, "Complete the statements", R`Read page 21 of the Student’s Book for number 1, and page 22 for numbers 2 and 3. [[الجملة 1 في الصفحة 21 من كتاب التلميذ، و 2 و 3 في الصفحة 22.]]`,
R`- **1.** Robert’s father is complaining about **his son’s overspending**. [[يشكو من كثرة إنفاق ابنه.]]
- **2.** The writer advises him **to give Robert the same amount of money every week, and to explain how long it must last**. [[أن يعطيه مبلغا محدّدا كلّ أسبوع ويشرح له كم يجب أن يدوم.]]
- **3.** The writer advises him **to give Robert a packed lunch and no money**. [[أن يعطيه غداء جاهزا ولا يعطيه مالا.]]

> To advise somebody **to do** something. [[بعد advise والشخص نضع to ثمّ الفعل.]]`],
  ["=", "Language work"],
  ["Activity 1", 21, "Compare activities", R`Choose: **as … as** (equal) or **more … than** (different). [[اختر as … as للتساوي أو more … than للاختلاف.]]`,
R`Models. Give your own opinion. [[نماذج، عبّر عن رأيك.]]

- **1.** I think making donations is **more useful than** riding motorbikes. [[التبرّع أنفع من ركوب الدرّاجات النارية.]]
- **2.** I think listening to music is **as relaxing as** watching films. [[الاستماع إلى الموسيقى مريح مثل مشاهدة الأفلام.]]
- **3.** I think reading stories is **more interesting than** playing video games. [[قراءة القصص أمتع من ألعاب الفيديو.]]

! After **think**, the activity takes **-ing**: reading, playing, riding. [[يأتي النشاط في صيغة -ing.]]`],
  ["Activity 2", 22, "Compare the cost", R`Use **expensive** or **cheap**. **Cheap** is short, so we say **cheaper**. [[‏cheap قصيرة إذن cheaper، و expensive طويلة إذن more expensive.]]`,
R`- **1.** Going on holiday is **more expensive than** buying stationery. [[السفر في العطلة أغلى من شراء الأدوات المدرسية.]]
- **2.** Buying stationery is **cheaper than** using a mobile phone. [[شراء الأدوات أرخص من استعمال الهاتف.]]
- **3.** Playing video games is **as expensive as** using a mobile phone. [[ألعاب الفيديو مكلفة مثل الهاتف.]]
- **4.** Going on holiday is **the most expensive** of all. [[السفر هو الأغلى.]]

! The word **stationery** has no plural **s**. The book writes it with s. [[كلمة stationery لا تجمع في الإنجليزية، رغم أنّها مكتوبة بـ s في الكتاب.]]`],
  ["=", "Pronunciation"],
  ["Pronunciation", 22, "Which part is stressed?", R`Listen. One part of the word is stronger. [[استمع: مقطع واحد ينطق بقوّة أكبر.]]`,
R`| Listen | Stress |
| ${S("something")} | **SOME**-thing |
| ${S("recently")} | **RE**-cent-ly |
| ${S("expensive")} | ex-**PEN**-sive |
| ${S("purchase")} | **PUR**-chase |`],
  ["=", "Speaking"],
  ["Activity 1", 23, "Which solution is best?", R`Say your choice, then give a reason with **because**. [[قل اختيارك ثمّ السبب مع because.]]`,
R`> I think the first answer is better than the second one, because Robert will learn to manage his money. If he has no money at all, he will not learn anything.

[[أرى أنّ الحلّ الأوّل أفضل، لأنّ روبرت سيتعلّم التصرّف في ماله. أمّا إذا لم يأخذ أيّ مال فلن يتعلّم شيئا.]]`],
  ["Activity 2", 23, "Speak to Robert’s father", R`Start with **You should** or **Why don’t you**. [[ابدأ بـ You should أو Why don’t you.]]`,
R`**A model:**

- You should give Robert the same amount of money every week.
- You should explain to him what it is for.
- Why don’t you ask him to write what he buys in a small notebook?
- You could also open a savings account for him.

[[عليك أن تعطي روبرت المبلغ نفسه كلّ أسبوع وتشرح له فيم ينفقه. لم لا تطلب منه أن يسجّل ما يشتريه في كرّاس صغير؟ ويمكنك أن تفتح له حساب ادّخار.]]`],
  ["=", "Writing two"],
  ["Writing two", 23, "A complaint in your blog", R`Four parts: the problem, an example, your feeling, a solution. Stay polite. [[أربعة أجزاء: المشكلة، مثال، شعورك، حلّ. وحافظ على أدبك.]]`,
R`**A model:**

- Hello, friends!
- Today I want to talk about my pocket money.
- My parents give me five dinars a week, and it is not enough.
- I pay for my snack and for the bus, so on Thursday I have nothing left.
- Last Saturday my friends went to the cinema.
- I stayed at home because I had no money.
- I felt sad.
- I know that life is expensive, and my parents work hard.
- But I am older now, and I need more than last year.
- I would like to help at home and earn two more dinars a week.
- Do you have the same problem?
- What do you do?

[[مرحبا يا أصدقاء! أريد أن أتحدّث عن مصروفي. يعطيني والداي خمسة دنانير في الأسبوع وهي لا تكفي: أدفع ثمن اللمجة والحافلة، ويوم الخميس لا يبقى لي شيء.]]
[[يوم السبت الماضي ذهب أصدقائي إلى السينما وبقيت في البيت لأنّي بلا مال، فحزنت.]]
[[أعرف أنّ المعيشة غالية وأنّ والديّ يتعبان، لكنّي كبرت وحاجاتي زادت. أودّ أن أساعد في البيت وأكسب دينارين إضافيين في الأسبوع. هل عندكم المشكلة نفسها؟ ماذا تفعلون؟]]`],
  ["Lighter side", 24, "Proverb and riddle", R`This object is open at the bottom. [[هذا الشيء مفتوح من الأسفل.]]`,
R`- **The proverb** means: you can give people a chance, but you can’t force them to take it. [[يمكنك أن تعطي غيرك الفرصة، لكن لا يمكنك أن تجبره على اغتنامها.]]
- **The riddle:** a funnel. The water goes out at the bottom, so it is never full. [[قمع: يخرج الماء من أسفله فلا يمتلئ أبدا.]]`]
]],

["l5", "Safety at home", "pages 25 to 30", [
  ["=", "Comprehension check"],
  ["Activity 1", 25, "Find the equivalents", R`The text is on page 25 of the Student’s Book. The part is written next to each word. [[النصّ في الصفحة 25 من كتاب التلميذ، ورقم الفقرة مكتوب أمام كلّ كلمة.]]`,
R`| | Word | Arabic |
| **a** danger | hazard | خطر |
| **b** loneliness | isolation | عزلة |
| **c** happen | occur | يحدث |
| **d** watch | supervise | يراقب |`],
  ["Activity 2", 25, "Danger, people at risk, prevention", R`Prevention means: what can we do to stop the danger? [[الوقاية: ماذا نفعل لنتجنّب الخطر؟]]`,
R`| Danger | Who is at risk? | Prevention |
| dog bites عضّات الكلاب | people, especially children | **1.** Take good care of the dog. |
| | | **2.** Never leave a child alone with a dog. |`],
  ["Activity 3", 25, "Why is this dog aggressive?", R`All the reasons are in paragraph 2. [[كلّ الأسباب في الفقرة 2.]]`,
R`- It is a **male**. [[هو ذكر.]]
- It is **not well cared for**. [[لا يعتني به صاحبه جيّدا.]]
- It is **chained outdoors**. [[مربوط بسلسلة خارج البيت.]]
- It is **isolated**. [[يعيش في عزلة.]]

! The book writes A, B, A, B. It should be A, B, C, D. [[في الكتاب A و B مكرّران، والصواب A و B و C و D.]]`],
  ["=", "Language work"],
  ["Activity 1", "26 and 27", "Contrast with while and whereas", R`Find the picture that is the **opposite** of each sentence part. **Whereas** goes in the middle; **While** goes at the beginning, with a comma. [[ابحث عن الصورة التي تعبّر عن العكس. whereas في الوسط، و While في البداية مع فاصلة.]]`,
R`- **b, picture 1.** Parental love makes children happy **whereas** parental violence makes them suffer. [[حبّ الوالدين يسعد الأبناء بينما العنف يؤلمهم.]]
- **c, picture 2.** Eating healthy food keeps us fit **whereas** unhealthy food makes us ill. [[الغذاء الصحّي يحافظ على صحّتنا بينما غير الصحّي يمرضنا.]]
- **d, picture 3.** Saving money is wise **whereas** squandering it is foolish. [[ادّخار المال حكمة وتبذيره حماقة.]]
- **e, picture 5.** **While** spending money wisely is useful, overspending causes problems. [[الإنفاق بحكمة مفيد، أمّا الإفراط فيه فيسبّب المشاكل.]]
- **f, picture 8.** Eating at home is cheap **whereas** eating out is expensive. [[الأكل في البيت رخيص بينما خارجه غال.]]
- **g, picture 6.** **While** cosmetics make you look pretty, the overuse of them is bad for your skin. [[مواد التجميل تزيّن، لكنّ الإفراط فيها يضرّ البشرة.]]
- **h, picture 7.** Going out can be exciting **whereas** hanging out with bad friends can be dangerous. [[الخروج ممتع، لكنّ التسكّع مع رفاق السوء قد يكون خطيرا.]]

[[المثال a مع الصورة 4 محلول في الكتاب.]]`],
  ["=", "Spelling"],
  ["Spelling", 28, "Choose the correct plural", R`Look at the letter before **y**. [[انظر إلى الحرف الذي قبل y.]]`,
R`- baby: **babies**
- story: **stories**
- worry: **worries**

> Consonant + y: the plural is **-ies**. Vowel + y: only **s**, as in boy, boys. [[حرف ساكن ثمّ y تصبح -ies. أمّا إذا سبقتها حركة فنضيف s فقط: boys.]]`],
  ["=", "Writing three"],
  ["Step 1", 28, "Jane and Sue, before and now", R`Look at the hair and the body. Use **-er than before**. [[انظر إلى الشعر والجسم واستعمل -er than before.]]`,
R`**A model:**

- Jane is slimmer than before.
- Her hair looks different too.
- Sue’s hair is longer now than before, and its colour is darker.
- She was slimmer before.
- Both of them have changed, and both look nice.

[[جاين أنحف من قبل وتغيّر شعرها أيضا. شعر سو أطول من قبل ولونه أدكن، وكانت أنحف. تغيّرت كلتاهما، وكلتاهما جميلة.]]

! When you compare people, use kind words. [[عند المقارنة بين الناس نختار كلمات لطيفة.]]`],
  ["Step 2", 29, "Five safety rules about pets", R`Start with **Always**, **Never**, **Don’t** or **You should**. [[ابدأ بـ Always أو Never أو Don’t أو You should.]]`,
R`- **1.** Always give your pet clean water and good food. [[أعط حيوانك دائما ماء نظيفا وغذاء جيّدا.]]
- **2.** Take it to the vet for its vaccines. [[خذه إلى البيطري للتلقيح.]]
- **3.** Wash your hands after you touch it. [[اغسل يديك بعد لمسه.]]
- **4.** Never leave a small child alone with a dog. [[لا تترك طفلا صغيرا وحده مع كلب.]]
- **5.** Don’t touch an animal when it is eating. [[لا تلمس حيوانا وهو يأكل.]]

> If an animal bites or scratches you, wash the wound with soap and water for fifteen minutes, tell an adult, and go to hospital quickly. [[إذا عضّك حيوان أو خدشك، اغسل الجرح بالماء والصابون ربع ساعة، وأعلم كبيرا، واذهب إلى المستشفى بسرعة، بسبب خطر داء الكلب.]]`],
  ["=", "Project and lighter side"],
  ["Project, step 3", 29, "Compare the clothes of two generations", R`Say what changed, then say why. [[قل ما الذي تغيّر ثمّ لماذا.]]`,
R`**A model:**

- Good morning.
- Look at our two posters.
- In the past, people wore long, wide clothes, whereas teenagers today wear jeans and sports shoes.
- Traditional clothes were made by hand, so they lasted longer.
- Modern clothes are cheaper and easier to wash.
- Clothes have changed because life is faster now, and because we see new fashions on television and on the internet.
- But we still wear our traditional clothes at weddings, and we are proud of them.
- Thank you.

[[صباح الخير. انظروا إلى المعلّقتين. كان الناس يلبسون ملابس طويلة وواسعة، بينما يلبس المراهقون اليوم الجينز والأحذية الرياضية. كانت الملابس التقليدية تصنع باليد فتدوم أكثر، أمّا الحديثة فأرخص وأسهل في الغسل. تغيّرت الملابس لأنّ الحياة أسرع ولأنّنا نرى الموضة في التلفاز والإنترنت. لكنّنا ما زلنا نلبس لباسنا التقليدي في الأعراس ونفتخر به.]]`],
  ["Lighter side", 30, "Proverb and spelling", R`Add two letters to an adjective to make a comparison. [[أضف حرفين إلى صفة لتصبح للمقارنة.]]`,
R`- **The proverb** means: if you have fun, you must accept the cost. [[من أراد شيئا تحمّل ثمنه.]]
- **The spelling riddle:** the word **short**. Add **er** and it becomes **shorter**. [[كلمة short: نضيف er فتصبح shorter.]]`]
]],

["review", "Grandma’s corner and self-evaluation", "pages 31 to 33", [
  ["=", "Grandma’s corner"],
  ["Reading", "31 and 32", "Understand the story", R`Read the story once without a dictionary. Ask: who, where, what happened, how does it end? [[اقرأ القصّة مرّة دون قاموس، واسأل: من؟ أين؟ ماذا حدث؟ كيف انتهت؟]]`,
R`**The story in five sentences**
- Two children were at home without their parents. [[طفلان وحدهما في البيت.]]
- The younger one opened the door to a stranger, who was a robber. [[فتح الأصغر الباب لغريب، وكان لصّا.]]
- The robber tied their hands and locked them in the kitchen. [[قيّدهما وأغلق عليهما المطبخ.]]
- The children untied the rope, and the brother went out of the window to find the police. [[فكّا الحبل، وخرج الأخ من النافذة ليبلغ الشرطة.]]
- The police caught the man. [[قبضت الشرطة على اللصّ.]]

**New words**
| Word | Arabic |
| household | البيت وأهله |
| a salesman | بائع متجوّل |
| to tie up / to untie | يقيّد / يفكّ |
| valuables | أشياء ثمينة |
| a robber | لصّ |
| to scold | يوبّخ |

> **The lesson:** never open the door to strangers, and never say that you are alone. [[لا تفتح الباب لغريب أبدا، ولا تقل إنّك وحدك.]]`],
  ["=", "Self-evaluation"],
  ["Exercise 1", 33, "Make comparisons", R`One space: **-er** or **more**. Two spaces: **as … as**. [[فراغ واحد: -er أو more. فراغان: as … as.]]`,
R`| | Answer | Why |
| **1** | older | short adjective |
| **2** | more generous | long adjective |
| **3** | busier | y becomes i |
| **4** | more severe | **severer** is rare |
| **5** | best | good, better, best |
| **6** | as helpful as | equality |
| **7** | as easy as | negative: not as easy as |
| **8** | more warmly | adverb with -ly |
| **9** | faster | the adverb is also **fast** |
| **10** | harder | the adverb is also **hard** |

! Number 5 is a superlative: there is no **than** after the space. [[الجملة 5 تفضيل مطلق: لا توجد than بعد الفراغ.]]`],
  ["Exercise 2", 33, "Match A, B and C", R`Start with the nouns: which word goes with **shoes**? With **woman**? [[ابدأ بالأسماء: ماذا يناسب shoes؟ وماذا يناسب woman؟]]`,
R`- **1.** tight-fitting trousers [[سروال ضيّق]]
- **2.** high-heeled shoes [[حذاء ذو كعب عال]]
- **3.** a long-sleeved shirt [[قميص طويل الأكمام]]
- **4.** a kind-hearted woman [[امرأة طيّبة القلب]]
- **5.** short-cut hair [[شعر مقصوص قصيرا]]`]
]]
]});
}
