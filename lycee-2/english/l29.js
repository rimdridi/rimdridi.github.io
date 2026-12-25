/* Lesson 29 : Time for a song (manuel p. 160-161) */
EL.page({id: "l29", pages: "page 160",
  but: ["listen to a love song and find the missing words;", "recognise a **simile**;", "write your first poem in English."],
  mots: [
    ["lyrics", "ˈlɪrɪks", "كلمات الأغنية", "I don’t understand the lyrics.", "لا أفهم كلمات الأغنية."],
    ["tune", "tjuːn", "لحن", "He whistled a tune.", "صفّر لحنا."],
    ["melody", "ˈmelədi", "لحن، نغم", "The melody is beautiful.", "اللحن جميل."],
    ["composer", "kəmˈpəʊzə", "ملحّن", "Mozart was a great composer.", "كان موتسارت ملحّنا كبيرا."],
    ["stanza", "ˈstænzə", "مقطع شعريّ", "The poem has three stanzas.", "في القصيدة ثلاثة مقاطع."],
    ["rhyme", "raɪm", "قافية", "“Cat” and “hat” rhyme.", "كلمتا cat و hat على قافية واحدة."],
    ["simile", "ˈsɪməli", "تشبيه", "“As white as snow” is a simile.", "«أبيض كالثلج» تشبيه."],
    ["senses", "ˈsensɪz", "الحواسّ", "Music touches our senses.", "تلامس الموسيقى حواسّنا."],
    ["desert", "ˈdezət", "صحراء", "The nights are cold in the desert.", "الليالي باردة في الصحراء."],
    ["drown", "draʊn", "يغرق", "He nearly drowned in the river.", "كاد يغرق في النهر."]],
  texte: {avant: "Before you listen", titre: "Understand the song", intro: "The song is “Annie’s Song”, written by the American singer John Denver for his wife. We can’t print the lyrics here because they are protected, but we explain them.",
    idee: LY.R`The singer tells the woman he loves that she fills his life like the beauty of **nature**.

[[يقول المغنّي لحبيبته إنّها تملأ حياته كما يملؤها جمال الطبيعة.]]`,
    parties: [
      ["First stanza: pictures of nature", LY.R`He compares his feeling to beautiful places and moments: a forest at the end of the day, mountains when flowers come, a walk in wet weather, a dry land and a calm sea. All of them are strong and natural.

[[يشبّه شعوره بمشاهد من الطبيعة: غابة عند حلول الظلام، وجبال في فصل الأزهار، ونزهة تحت المطر، وصحراء، وبحر هادئ.]]`],
      ["Second stanza: a promise", LY.R`He asks her to accept his love, and he wants to stay with her for all his life.

[[يطلب منها أن تقبل حبّه، ويريد أن يبقى معها طول العمر.]]`]],
    astuce: LY.R`? Before you listen, guess the missing word. It must be a **noun**, a verb or an adjective, and it must fit the picture: forest, mountains, rain.
[[قبل الاستماع خمّن نوع الكلمة الناقصة ومعناها من الصورة التي قبلها.]]`},
  regle: LY.R`# The simile: compare with like or as
| Form | Example |
| **like** + noun | She sings **like a bird**. |
| **as** + adjective + **as** + noun | He is **as brave as a lion**. |

[[التشبيه: نقارن شيئين بأداة like أو as… as.]]

# Simile or metaphor?
| Figure | Example | How? |
| simile | Your smile is **like** the sun. | with like or as |
| metaphor | Your smile **is** the sun. | without like |
| personification | The sun **is smiling**. | a thing acts like a person |

[[التشبيه بأداة، والاستعارة من دون أداة، والتشخيص يعطي الشيء صفات الإنسان.]]

# Lie or lay?
| Verb | Past | Meaning |
| **lie** | **lay** | to be flat: I **lie** on the bed. |
| **lay** | **laid** | to put something: I **lay** the book on the table. |

> Songs often break the rules. In this song, you will hear **lay** where grammar needs **lie**.

# Common mistakes
| Wrong | Right |
| She sings as a bird. | She sings **like** a bird. |
| He is like brave a lion. | He is **as** brave **as** a lion. |
| a dessert of sand | a **desert** of sand |`,
  rep: [
    ["=", "Stage One"],
    ["Exercise 1", "160", "Words related to songs", "The first letters are given.",
      LY.R`**Hi**ts, **Alb**ums, **Mel**odies (or melody), **Lyr**ics, **Tu**nes, **Comp**osers.`],
    ["Exercise 2", "160", "When do you sing?", "Use the present simple and when.",
      LY.R`An example: I sing when I take a shower and when I am happy. I never sing when I have problems.`],
    ["=", "Stage Two: Listening"],
    ["Exercise 1", "160", "The missing words of stanza one", "Think of time (when is it dark? when do flowers come?) and of places.",
      LY.R`In the order of the gaps: **senses**, **night**, **springtime**, **walk**, **desert**, **sleepy**, **senses**, **again**.`],
    ["Exercise 2", "161", "The original words of stanza two", "One of them is the opposite of death. Another one is the sound of joy.",
      LY.R`| In the book | In the song |
| love (first one) | **life** |
| love (second one) | **laughter** |
| lie (in your arms) | **die** |
| lie (down) | **lay** |
| all | **always** |
| Don’t leave | **Come love** |`],
    ["Exercise 3", "161", "The repeated structure", "Which short word begins most of the lines?",
      LY.R`- **a and b.** The structure is **like + noun**.
- **c.** It expresses **a similarity**.
- **d.** It is called **a simile**.`],
    ["=", "Stage Three"],
    ["Writing", "161", "Your first poem", "Start with Love is like… and finish each line with a picture.",
      LY.R`**An easy method:**

- Choose a theme: love, friendship, your mother, the sea.
- Write five lines that begin with **like**.
- Finish with one line that says your feeling.

Rhyme is beautiful, but you don’t need it.`]],
  ecrire: {
    sujet: LY.R`Write a poem of 8 to 10 lines about a person you love: **your mother, a friend, a grandparent**. Use at least three similes.

[[اكتب قصيدة قصيرة عن شخص تحبّه واستعمل ثلاثة تشبيهات على الأقلّ.]]`,
    etapes: ["**Choose** the person.", "**Write** five words about this person.", "**Find** a picture in nature for each word.", "**Join** them with like or as… as.", "**Read** your poem aloud and listen to the music of the words."],
    phrases: [
      ["Your voice is like a quiet river.", "صوتك كنهر هادئ."],
      ["You are as bright as the morning.", "أنت مشرق كالصباح."],
      ["Your hands are as warm as bread.", "يداك دافئتان كالخبز."],
      ["Without you, I am like a bird without wings.", "من دونك أنا كطائر بلا جناحين."]],
    modele: LY.R`**My mother**

Your voice is like a quiet river,

Your smile is like the summer sun.

Your hands are as warm as fresh bread,

They work until the day is done.

When I am sad, you are like a garden,

When I am lost, you are like a star.

I may travel as far as the ocean,

But my home will be where you are.`},
  resume: [
    ["The song", LY.R`A man compares his love to the beauty of **nature**. He uses many **similes**.`],
    ["Key words", LY.R`| lyrics كلمات الأغنية | tune لحن | composer ملحّن |
| stanza مقطع | rhyme قافية | simile تشبيه |
| senses الحواسّ | desert صحراء | drown يغرق |`],
    ["Figures", LY.R`- **Simile:** like a bird, as brave as a lion.
- **Metaphor:** Your smile **is** the sun.
- **Personification:** The sun is **smiling**.`]],
  quiz: [
    ["“She runs like the wind” is:", ["a metaphor", "a simile", "a personification"], 1, "There is **like**."],
    ["“The wind was singing” is:", ["a personification", "a simile", "a comparison of superiority"], 0, "The wind acts like a person."],
    ["“My brother is a lion” is:", ["a simile", "a personification", "a metaphor"], 2, "There is no **like**."],
    ["He is as strong ___ a horse.", ["like", "as", "than"], 1, "**as**… **as**."],
    ["She swims ___ a fish.", ["like", "as", "than"], 0, "**like** + noun."],
    ["The words of a song are the:", ["tunes", "hits", "lyrics"], 2, "The tune is the music."],
    ["A “composer”:", ["dances", "writes music", "sells records"], 1, "Mozart was a composer."],
    ["The Sahara is a:", ["desert", "dessert", "forest"], 0, "One **s**. A dessert is a sweet dish."],
    ["In the song, the singer compares his love to:", ["a city", "a school", "nature"], 2, "Forests, mountains, rain, ocean."]]});
