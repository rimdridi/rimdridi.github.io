/* Lesson A9 : Keeping a diary (manuel p. 133-135) */
EL.page({id: "a09", pages: "page 133",
  but: ["write a **diary entry** about your day;", "express **opinions** in the present;", "write about your **hopes and dreams**."],
  mots: [
    ["diary", "ˈdaɪəri", "دفتر يوميّات", "She keeps a diary.", "تكتب يوميّاتها في دفتر."],
    ["entry", "ˈentri", "ما يُكتب في يوم واحد من اليوميّات", "Today’s entry is short.", "ما كتبته اليوم قصير."],
    ["event", "ɪˈvent", "حدث", "The party was a big event.", "كان الحفل حدثا كبيرا."],
    ["feeling", "ˈfiːlɪŋ", "شعور", "I can’t describe my feelings.", "لا أستطيع وصف مشاعري."],
    ["ordinary", "ˈɔːdnri", "عاديّ", "It was an ordinary day.", "كان يوما عاديّا."],
    ["amusing", "əˈmjuːzɪŋ", "مسلّ، مضحك", "He told us an amusing story.", "روى لنا قصّة مسلّية."],
    ["belief", "bɪˈliːf", "اعتقاد", "Respect the beliefs of others.", "احترم معتقدات الآخرين."],
    ["ambition", "æmˈbɪʃn", "طموح", "Her ambition is to be a surgeon.", "طموحها أن تصبح جرّاحة."],
    ["fluent", "ˈfluːənt", "طليق في اللغة", "He is fluent in Italian.", "يتكلّم الإيطاليّة بطلاقة."],
    ["someday", "ˈsʌmdeɪ", "يوما ما", "I will visit Japan someday.", "سأزور اليابان يوما ما."]],
  texte: {
    idee: LY.R`A diary is a book where you write what happened and what you felt. You can write about the **past**, the **present** and the **future**.

[[دفتر اليوميّات تكتب فيه ما حدث لك وما شعرت به، في الماضي والحاضر والمستقبل.]]`,
    parties: [
      ["What is an entry?", LY.R`An entry is what you write in one day. It begins with the **day and the date**, for example: Monday, May 4.

[[يبدأ نصّ كلّ يوم بذكر اليوم والتاريخ.]]`],
      ["Three types of entries", LY.R`| You write about | Tense |
| what happened | past simple |
| what you think | present simple |
| what you hope | want to, would like to, I wish, I hope |

[[ثلاثة أنواع: ما حدث (الماضي)، ورأيك (الحاضر)، وأحلامك (المستقبل).]]`]],
    astuce: LY.R`? Nobody corrects a diary. Write five lines every evening without fear of mistakes: it is the best way to make progress in English.
[[لا أحد يصحّح يوميّاتك. اكتب خمسة أسطر كلّ مساء دون خوف من الخطأ، فهذه أفضل طريقة للتقدّم.]]`},
  regle: LY.R`# Tell your day: the past simple
| Time word | Example |
| **First**, | First, I **got up** late. |
| **Then**, **After that**, | Then I **missed** the bus. |
| **While**, **when** | I was waiting **when** my friend **arrived**. |
| **In the end**, | In the end, we **laughed**. |

# Give your opinion
In my opinion, … / If you ask me, … / As far as I’m concerned, … / It seems to me that…

[[عبارات للتعبير عن الرأي: في رأيي، إن سألتني، بالنسبة إليّ، يبدو لي أنّ.]]

# Too much, too many, not enough
- **too much** + uncountable: too much noise
- **too many** + plural: too many cars
- **not enough** + noun: not enough time

# Want, would like, wish, hope
| Form | Meaning | Example |
| **I want to** + verb | an ambition | I want to be a surgeon. |
| **I’d like to** + verb | a desire | I’d like to visit Rome. |
| **I wish** + past | not true now | I wish I **had** a car. |
| **I hope** + present | possible in the future | I hope I **pass**. |

[[بعد I wish نستعمل الماضي لأنّ الأمر غير موجود الآن: «ليت لي سيّارة».]]

> After **I wish**, we use **were** for all persons: I wish I **were** taller.

# Common mistakes
| Wrong | Right |
| I wish I have a car. | I wish I **had** a car. |
| too much people | too **many** people |
| I want be a doctor. | I want **to** be a doctor. |
| I like to visit Rome someday. | I **would like** to visit Rome someday. |`,
  rep: [
    ["=", "Activity 1: past events"],
    ["Diary entry", "133", "Write about a day", "Answer the questions of the book in order. One question, one sentence.",
      LY.R`An example:

**Sunday, January 12.** Yesterday began badly. I woke up late and there was no coffee. I felt angry. But at ten o’clock, the phone rang: my cousin from Italy was at the airport! It was a wonderful surprise. We spent the afternoon at the beach. All in all, it was a very good day.`],
    ["=", "Activity 2: opinions"],
    ["Five topics", "134", "Give your opinion", "Use a different expression for each topic.",
      LY.R`- **Olive oil:** In my opinion, olive oil is the best oil for our health.
- **Friendship:** It seems to me that a real friend is a treasure.
- **Part-time jobs:** I think that students should not work too many hours.
- **Travelling:** If you ask me, there isn’t enough time to see the whole world!
- **English classes:** As far as I’m concerned, we don’t speak enough in class.`],
    ["Sentence patterns", "134", "Want, would like, wish", "Three sentences for each job. Watch the verb after I wish.",
      LY.R`| Ambition | Desire | Not true now |
| I want to be a pop singer. | I would like to be a pop singer. | I wish I **were** a pop singer. |

Do the same with: a famous footballer, a teacher of English, a heart surgeon, a ballet dancer.`],
    ["=", "Activity 3: hopes and dreams"],
    ["The four questions", "135", "Answer them", "The book gives the first word of each answer.",
      LY.R`- **Next summer** I want to be in Djerba with my family.
- **I** would like to visit Canada **some day**.
- **I wish** I had a horse.
- **I hope** my brother finds a job. (hope + present)`]],
  ecrire: {
    sujet: LY.R`Write a **diary entry** (8 to 10 sentences) about today. Say what happened, what you think, and what you hope for tomorrow.

[[اكتب يوميّة عن يومك: ماذا حدث، وما رأيك، وماذا تتمنّى للغد؟]]`,
    etapes: ["**Write** the day and the date.", "**The beginning** of the day.", "**The important event.**", "**Your feelings.**", "**Your opinion** about it.", "**A hope** for tomorrow."],
    phrases: [
      ["Today was a strange day.", "كان اليوم غريبا."],
      ["Something funny happened at school.", "حدث شيء مضحك في المدرسة."],
      ["I felt proud of myself.", "شعرت بالفخر بنفسي."],
      ["All in all, it was a good day.", "إجمالا كان يوما جيّدا."],
      ["I hope tomorrow is better.", "أتمنّى أن يكون الغد أفضل."]],
    modele: LY.R`**Thursday, February 13, 9 p.m.**

Today was a strange day. In the morning, I had a maths test and I didn’t feel ready. While I was writing, the lights went out! We waited in the dark for ten minutes, and everybody laughed. In the end, the teacher gave us more time. In the afternoon, I got my English homework back: 17 out of 20! I felt really proud of myself. It seems to me that writing every evening helps a lot. I wish I were good at maths too! I hope I get a good mark on Monday. Now I am going to sleep, because I am too tired to write more.`},
  resume: [
    ["A diary entry", LY.R`Day and date → what happened → what I felt → what I think → what I hope.`],
    ["Key words", LY.R`| diary دفتر يوميّات | entry يوميّة | event حدث |
| feeling شعور | ambition طموح | fluent طليق |`],
    ["Hopes and wishes", LY.R`- I **want to** be… / I **would like to** visit…
- I **wish** I **had**… (not true now)
- I **hope** she **comes**. (possible)`],
    ["Opinions", LY.R`In my opinion / If you ask me / As far as I’m concerned / It seems to me that`]],
  quiz: [
    ["I wish I ___ a big garden.", ["have", "will have", "had"], 2, "I wish + past."],
    ["There are ___ mistakes in this text.", ["too many", "too much", "too"], 0, "Mistakes is countable."],
    ["I hope it ___ tomorrow.", ["didn’t rain", "doesn’t rain", "not rain"], 1, "hope + present."],
    ["I would like ___ a poet.", ["being", "be", "to be"], 2, "would like **to** + verb."],
    ["“I wish I were rich” means:", ["I am rich", "I am not rich", "I was rich"], 1, "It is not true now."],
    ["A diary “entry” is:", ["what you write in one day", "a door", "the title of a book"], 0, "It begins with the date."],
    ["“Fluent in English” means that you:", ["hate English", "speak it easily", "teach it"], 1, "You speak without stopping."],
    ["Which one gives an opinion?", ["It seems to me that…", "Yesterday, …", "In the end, …"], 0, "The others give the time."],
    ["To tell the events of yesterday, use:", ["the present simple", "the future", "the past simple"], 2, "The day is finished."]]});
