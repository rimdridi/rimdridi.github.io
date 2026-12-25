/* Lesson E5 : Business letters, notification and warning (manuel p. 84-85) */
EL.page({id: "e05", pages: "page 84",
  but: ["use the words of **banking**;", "understand a letter of **warning**;", "recognise the **tone** of a letter."],
  mots: [
    ["account", "əˈkaʊnt", "حساب", "I opened a bank account.", "فتحت حسابا بنكيّا."],
    ["cheque", "tʃek", "صكّ", "Can I pay by cheque?", "هل يمكنني الدفع بالصكّ؟"],
    ["cash", "kæʃ", "نقود حاضرة", "He paid in cash.", "دفع نقدا."],
    ["loan", "ləʊn", "قرض", "They need a loan to buy a house.", "يحتاجون إلى قرض لشراء منزل."],
    ["lender", "ˈlendə", "مقرض", "The bank is the lender.", "البنك هو المقرض."],
    ["credit", "ˈkredɪt", "أجل للدفع، قرض", "The shop gives us credit.", "يمنحنا الدكّان أجلا للدفع."],
    ["overdue", "ˌəʊvəˈdjuː", "متأخّر عن أجله", "Your library book is overdue.", "تأخّرت عن إرجاع كتاب المكتبة."],
    ["warning", "ˈwɔːnɪŋ", "إنذار، تحذير", "This is my last warning.", "هذا آخر إنذار."],
    ["extend", "ɪkˈstend", "يمدّد", "They extended the holiday.", "مدّدوا العطلة."],
    ["attorney", "əˈtɜːni", "محام (أمريكيّة)", "Ask your attorney.", "اسأل محاميك."],
    ["legal action", "ˌliːɡl ˈækʃn", "إجراء قانونيّ", "He took legal action.", "رفع قضيّة."]],
  texte: {
    idee: LY.R`A customer has not paid a bill of £15,000 for a long time. The company sends a **last warning**: pay in fifteen days, or we go to court.

[[حريف لم يدفع فاتورة بقيمة 15000 جنيه منذ مدّة. ترسل الشركة إنذارا أخيرا: ادفع خلال 15 يوما أو نذهب إلى المحكمة.]]`,
    parties: [
      ["Paragraph 1: what we have tried", LY.R`The company has already proposed several solutions: more time, smaller payments, help from a bank, a discussion. Charles has not answered.

[[اقترحت الشركة حلولا كثيرة: مهلة أطول، أقساط أصغر، مساعدة من مقرض، نقاش.]]`],
      ["Paragraph 2: the lawyer", LY.R`The company has asked a lawyer. There are legal ways to get the money.

[[استشارت الشركة محاميا، وهناك طرق قانونيّة لاسترداد المال.]]`],
      ["Paragraphs 3 and 4: the last chance", LY.R`The company does not like courts, so it gives fifteen more days. The cheque must arrive before 19 February 2005.

[[لا تحبّ الشركة المحاكم، فتمنحه 15 يوما إضافيّة، أي إلى 19 فيفري 2005.]]`]],
    astuce: LY.R`? The **tone** of a letter is like the tone of a voice. Look at the verbs: **must** is firm, **could you please** is gentle.
[[نبرة الرسالة كنبرة الصوت: must حازمة، و could you please لطيفة.]]`},
  regle: LY.R`# Remind, insist, warn
| Letter | Sentence |
| 1. a friendly reminder | **We would like to remind you that** your bill is not paid. |
| 2. a firm letter | **You must pay** before 10 May. |
| 3. a warning | **If you do not pay, we will take** legal action. |

[[ثلاث درجات: تذكير لطيف، ثمّ رسالة حازمة، ثمّ إنذار.]]

# If + present, will: a real condition
| Condition | Result |
| **If** you **don’t pay**, | we **will go** to court. |
| **If** you **pay** today, | we **will forget** the problem. |

[[شرط ممكن: بعد if الحاضر، وفي النتيجة will.]]

**Unless** = if not: **Unless you pay**, we will go to court.

# To avoid…
**To avoid** legal action, please pay now.

# Borrow and lend
- I **lend** you money. (I give it, and you will give it back.)
- You **borrow** money **from** me. (You receive it.)

# Common mistakes
| Wrong | Right |
| If you will not pay… | If you **do not pay**… |
| Can you borrow me a pen? | Can you **lend** me a pen? |
| Unless you don’t pay… | Unless you **pay**… |
| to pay cash money | to pay **in cash** |`,
  rep: [
    ["=", "Stage One"],
    ["Exercise 1", "84", "The banking spidergram", "Count the dots: each dot is one letter. Write cheque in the American way.",
      LY.R`**ch**eck (British: cheque), **pay**ment, **dep**osit, **acc**ount, **ca**sh, **len**der, **cr**edit, **lo**an.`],
    ["=", "Stage Two: Reading"],
    ["Question a", "85", "Complete the table", "The name under the signature is the sender.",
      LY.R`| Question | Answer |
| Sender | David Goldstein, financial advisor, for **Samsung Corporation** |
| Receiver | **Charles**, a customer |
| Object | a **bill** that is not paid (£15,000) |
| Tone | **firm** and serious, but polite |`],
    ["Question b", "85", "The final decision", "Read paragraph 3. How many days?",
      LY.R`To give Charles **fifteen more days** to pay, until 19 February 2005.`],
    ["Question c", "85", "What may happen to Charles?", "To avoid… what?",
      LY.R`The company may **go to court** and use the law to get its money.`],
    ["Question d", "85", "The attitude of the corporation", "You can choose more than one adjective, but you need a proof for each.",
      LY.R`- **flexible**: it proposed smaller payments and gives more time.
- **firm**: Charles **must** send the cheque before a precise date.
- **threatening**: it speaks about an attorney and legal action.

It is not indifferent, and not permissive.`]],
  ecrire: {
    sujet: LY.R`You are a librarian. A pupil has kept three books for two months. Write a letter of **warning** (6 to 8 sentences).

[[أنت أمين مكتبة، وتلميذ احتفظ بثلاثة كتب منذ شهرين. اكتب إليه رسالة إنذار.]]`,
    etapes: ["**Greet** the pupil by name.", "**Remind** the facts: what and when.", "**Say** what you have already done.", "**Give** a last date.", "**Warn:** If you do not…, we will…", "**Polite end.**"],
    phrases: [
      ["We would like to remind you that…", "نودّ تذكيرك بأنّ…"],
      ["You borrowed three books in January.", "استعرت ثلاثة كتب في جانفي."],
      ["We have already sent you two messages.", "سبق أن أرسلنا إليك رسالتين."],
      ["Please return them before Friday.", "الرجاء إرجاعها قبل يوم الجمعة."],
      ["If you do not, you will not be able to borrow other books.", "وإلّا فلن تتمكّن من استعارة كتب أخرى."]],
    modele: LY.R`12 March 2025

Dear Anis,

We would like to remind you that you borrowed three books from the school library on 10 January. They were due two weeks later, so they are now long overdue.

We have already sent you two messages, but you have not answered. Other pupils are waiting for these books.

You must return them before Friday, 21 March. If you do not, you will not be able to borrow other books this year, and we will have to contact your parents.

If you have a problem, please come and see me. We can find a solution together.

Yours sincerely,

The school librarian`},
  resume: [
    ["The letter", LY.R`A bill is not paid. The company gives **15 more days**, then it will take **legal action**. The tone is firm.`],
    ["Key words", LY.R`| account حساب | cheque صكّ | loan قرض |
| lender مقرض | overdue متأخّر | warning إنذار |
| extend يمدّد | attorney محام | cash نقدا |`],
    ["Real condition", LY.R`- **If** you **don’t pay**, we **will go** to court.
- **Unless** you **pay**, we will go to court.`],
    ["Lend, borrow", LY.R`I **lend** to you. You **borrow** from me.`]],
  quiz: [
    ["If you ___ now, you will catch the bus.", ["will leave", "leave", "left"], 1, "If + **present**, will."],
    ["Unless you ___ , you will fail.", ["work", "don’t work", "will work"], 0, "Unless already means if not."],
    ["Can you ___ me your pen, please?", ["borrow", "loan of", "lend"], 2, "You give it: **lend**."],
    ["I ___ this book from the library.", ["borrowed", "lent", "gave"], 0, "I received it: **borrow from**."],
    ["Which sentence is a warning?", ["Thank you for your visit.", "Could you help me?", "If you are late again, you will be punished."], 2, "If…, you will…"],
    ["An “overdue” bill is:", ["paid", "late", "small"], 1, "The date has passed."],
    ["A “loan” is money that you:", ["must give back", "win", "find"], 0, "With interest, in general."],
    ["How much time does the company give?", ["five days", "one year", "fifteen days"], 2, "Until 19 February."],
    ["The tone of the letter is:", ["funny", "firm", "indifferent"], 1, "Look at **must**."]]});
