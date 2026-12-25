/* Lesson E8 : The budget dollar (manuel p. 123-124) */
EL.page({id: "e08", pages: "page 123",
  but: ["read a **circle graph** (a pie chart);", "compare **percentages**;", "describe a budget in English."],
  mots: [
    ["budget", "ˈbʌdʒɪt", "ميزانيّة", "We have a small budget.", "ميزانيّتنا صغيرة."],
    ["tax", "tæks", "ضريبة", "Everybody pays taxes.", "الجميع يدفع الضرائب."],
    ["income tax", "ˈɪnkʌm tæks", "ضريبة على الدخل", "Income tax depends on your salary.", "تتوقّف الضريبة على الدخل على أجرك."],
    ["excise tax", "ˈeksaɪz tæks", "ضريبة على سلع معيّنة", "There is an excise tax on petrol.", "هناك ضريبة خاصّة على البنزين."],
    ["fiscal year", "ˈfɪskl jɪə", "سنة ماليّة", "The fiscal year starts in October.", "تبدأ السنة الماليّة في أكتوبر."],
    ["debt", "det", "دين", "The country has a big debt.", "على البلد دين كبير."],
    ["insurance", "ɪnˈʃʊərəns", "تأمين", "You need car insurance.", "تحتاج إلى تأمين للسيّارة."],
    ["veteran", "ˈvetərən", "محارب قديم", "The veterans received medals.", "نال المحاربون القدامى أوسمة."],
    ["account for", "əˈkaʊnt fə", "يمثّل (نسبة)", "Exports account for 30% of sales.", "تمثّل الصادرات 30٪ من المبيعات."],
    ["proportion", "prəˈpɔːʃn", "نسبة", "A large proportion of pupils passed.", "نجحت نسبة كبيرة من التلاميذ."]],
  texte: {
    avant: "Words for money", titre: "Understand the graphs", intro: "There is no text in this lesson. There are two circle graphs about the money of the American government in 2004.",
    idee: LY.R`The first graph shows **where the money comes from**, and the second one shows **where it goes**. Imagine that the whole budget is one dollar: 1% is one cent.

[[الرسم الأوّل يبيّن مصادر أموال الدولة، والثاني يبيّن أوجه إنفاقها. تخيّل أنّ الميزانيّة كلّها دولار واحد: كلّ 1٪ يساوي سنتا.]]`,
    parties: [
      ["Graph 1: the income", LY.R`| Source | Share |
| taxes on people’s income | 46% |
| social insurance | 23% |
| taxes on companies | 19% |
| taxes on special goods | 8% |
| other | 4% |

[[نحو نصف المداخيل يأتي من ضرائب الأفراد.]]`],
      ["Graph 2: the spending", LY.R`| Use | Share |
| national defence | 41% |
| insurance and trust funds | 22% |
| war | 13% |
| education and social programs | 12% |
| other | 11% |
| interest | 6% |
| veterans | 4% |
| international aid | 2% |
| debt reduction | 2% |

! If you add these numbers, you get **113**, not 100. The 13% for war is probably a part of the 41% for defence. Use the numbers as they are in the book.

[[مجموع هذه النسب 113 وليس 100، والأرجح أنّ نسبة الحرب 13٪ محسوبة ضمن نسبة الدفاع 41٪.]]`]],
    astuce: LY.R`? Before you read a graph, look at **the title, the year and the unit** (%, millions, dollars).
[[قبل قراءة أيّ رسم انظر إلى العنوان والسنة والوحدة.]]`},
  regle: LY.R`# Read percentages
- 46% = forty-six **per cent** (American spelling: percent).
- 46% **of** the income comes **from** taxes.
- Taxes **account for** 46% of the income.

[[بعد النسبة نستعمل of، والرمز ٪ يُقرأ per cent.]]

# Compare quantities
| Expression | Example |
| **more than** | They spend **more** on defence **than** on education. |
| **less than** | They spend **less** on aid **than** on war. |
| **half as much as** | 23% is **half as much as** 46%. |
| **twice as much as** | 46% is **twice as much as** 23%. |
| **the largest** | Defence is **the largest** part. |

[[‏half as much as تعني «نصف»، و twice as much as تعني «ضعف».]]

# Enough
- The money was **enough to pay** the teachers.
- The money was **enough for** the schools.

# Spend money on
We spend money **on** something: They spent 12% **on** education.

# Common mistakes
| Wrong | Right |
| spend money for books | spend money **on** books |
| 50 per cents | 50 **per cent** |
| twice more than | **twice as much as** |
| the taxes account 19% | taxes account **for** 19% |`,
  rep: [
    ["=", "Stage One"],
    ["Odd man out", "123", "Cross the odd word", "a: which one do you not receive each month? c: which one must you pay back?",
      LY.R`- **a. savings**: the others are money that you receive for work.
- **b. investment**: the others are money that you have. An investment is a use of money.
- **c. debt**: the others are gifts or help.
- **d. banking**: the others are about the money of the State.
- **e. loan**: the others are promises and protection.`],
    ["=", "Stage Two"],
    ["Exercise 1", "124", "Complete the sentences", "Use the first graph. Half of 46 is…",
      LY.R`- The largest source is **individual income taxes**.
- **Forty-six** per cent came from them.
- Corporations accounted for **19** per cent.
- Social insurance (23%) was half as much as **individual income taxes** (46%).`],
    ["Exercise 2", "124", "Answer the questions", "Use the second graph. One per cent of a dollar is one cent.",
      LY.R`- National defence: **41%**.
- War: **13 cents** of each dollar.
- Debt reduction: **2 cents** of each dollar.
- Education and social programs received **less** than war: 12 cents and 13 cents.`],
    ["Exercise 3", "124", "Are these statements true?", "The book says “answer the questions”, but these are statements. Compare the numbers of the two graphs.",
      LY.R`- **a. False:** 8% is less than 12%.
- **b. True:** 46% is more than 41%.
- **c. False:** 4% is less than 11%.
- **d. True:** 4% and 4%.`],
    ["=", "Stage Three"],
    ["Language practice", "124", "Define a circle graph", "What is its shape? What does one slice show?",
      LY.R`It is a **circle** representing the total of some specific **information**. A piece of it represents a **proportion** of the total.`]],
  ecrire: {
    sujet: LY.R`Your family has 1,000 dinars a month: food 40%, rent 30%, transport 10%, school 10%, savings 10%. **Describe this budget** (6 to 8 sentences).

[[ميزانيّة عائلة 1000 دينار في الشهر: الغذاء 40٪، الإيجار 30٪، النقل 10٪، الدراسة 10٪، الادّخار 10٪. صف هذه الميزانيّة.]]`,
    etapes: ["**Say** what the graph shows.", "**Begin** with the largest part.", "**Compare** two parts.", "**Give** the smallest parts.", "**Finish** with a comment."],
    phrases: [
      ["This graph shows the budget of a family.", "يبيّن هذا الرسم ميزانيّة عائلة."],
      ["The largest part goes to food.", "الجزء الأكبر يُصرف على الغذاء."],
      ["Rent accounts for 30% of the budget.", "يمثّل الإيجار 30٪ من الميزانيّة."],
      ["They spend the same amount on transport and school.", "ينفقون المبلغ نفسه على النقل والدراسة."],
      ["They save 100 dinars a month.", "يدّخرون 100 دينار في الشهر."]],
    modele: LY.R`This circle graph shows the monthly budget of a family. The total income is 1,000 dinars. The largest part goes to food, which accounts for 40% of the budget, or 400 dinars. The family spends less on rent than on food: 30%, or 300 dinars. They spend the same amount on transport and on school, 100 dinars each. Finally, they save 10% of their income, or 100 dinars a month. In my opinion, this is a good budget, because the family can pay its expenses and still save some money.`},
  resume: [
    ["The two graphs", LY.R`**Income:** the largest source is individual income taxes, 46%. **Spending:** the largest part is national defence, 41%.`],
    ["Key words", LY.R`| budget ميزانيّة | tax ضريبة | income دخل |
| debt دين | insurance تأمين | proportion نسبة |`],
    ["Describe a graph", LY.R`- This graph **shows**…
- X **accounts for** 20% **of** the total.
- The **largest** part, the **smallest** part.
- **half as much as**, **twice as much as**
- They spend money **on**…`]],
  quiz: [
    ["Rent ___ 30% of the budget.", ["accounts on", "counts of", "accounts for"], 2, "account **for**."],
    ["They spend a lot of money ___ books.", ["on", "for", "in"], 0, "spend money **on**."],
    ["40% is ___ 20%.", ["half as much as", "twice as much as", "less than"], 1, "20 × 2 = 40."],
    ["10% is ___ 20%.", ["twice as much as", "more than", "half as much as"], 2, "20 divided by 2 is 10."],
    ["We read 15%:", ["fifteen per cent", "fifteen per cents", "fifteen the cent"], 0, "No **s**."],
    ["Money that you must pay back is:", ["a donation", "a debt", "a salary"], 1, "The **b** is silent."],
    ["A “tax” is money that you pay to:", ["your friends", "a shop", "the State"], 2, "The State uses it for schools and hospitals."],
    ["In graph 1, the largest source is:", ["taxes on people’s income", "taxes on companies", "other"], 0, "46%."],
    ["A circle graph is good to show:", ["a story", "the parts of a total", "a map"], 1, "Each slice is a proportion."]]});
