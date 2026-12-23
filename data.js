/* ============================================================
   محتوى الموقع: كلّ المواد والدروس والأنشطة في هذا الملفّ فقط.
   Contenu du site : pour ajouter une leçon ou une activité,
   ouvrir suivi.html, remplir le formulaire, copier la ligne,
   puis la coller ici juste sous le repère « ⬇️ ».
   ============================================================ */
window.SITE = {
  repo: "rimdridi/rimdridi.github.io",

  // الإمضاء : يظهر آليًّا في كلّ صفحة وكلّ ورقة مطبوعة (signature automatique, voir site.js)
  teacher: {name: "ريم الدريدي", title: "الأستاذة", school: "مدرسة بلال الابتدائية – المنزه 6"},

  subjects: {
    math:      {name: "الرياضيات",       sub: "الأعداد والأشكال الهندسيّة", e: "🔢", c: "#ff6b6b"},
    science:   {name: "الإيقاظ العلمي",  sub: "نلاحظ ونجرّب ونكتشف",       e: "🔬", c: "#2ec4a6"},
    history:   {name: "التاريخ",         sub: "نسافر في الماضي",           e: "🏛️", c: "#ff9f1c"},
    geography: {name: "الجغرافيا",       sub: "نقرأ الخرائط ونعرف العالم", e: "🗺️", c: "#3a86ff"},
    civics:    {name: "التربية المدنيّة", sub: "مواطن صغير، حقوق وواجبات", e: "🤝", c: "#7c5cff"}
  },

  // ركن الفضوليّين : صفحات اكتشاف حرّة، خارج البرنامج. id = اسم المجلّد داخل decouvertes/
  discover: [
    {id: "robot",         icon: "🤖", c: "#0a7c86", kind: "روبوتيك", title: "أركّب روبوتي المتنقّل", desc: "من 12 سنة: أركّب روبوت أردوينو، أوصله، أبرمجه وأجرّبه في الحلبة."},
    {id: "espace",        icon: "🪐", c: "#5a3fd6", kind: "علوم",  title: "النظام الشمسي",      desc: "كواكب تدور أمامي، أحجامها، وعمري على كلّ كوكب."},
    {id: "plante",        icon: "🌱", c: "#1f8f79", kind: "علوم",  title: "كيف تنمو النبتة؟",   desc: "أسقي بذرة الفاصولياء وأضيئها وأتابع نموّها يومًا بيوم."},
    {id: "energie",       icon: "⚡", c: "#c76a00", kind: "علوم",  title: "مدينة الطاقة",       desc: "شمس، رياح، ماء أم غاز؟ أضيء المدينة ليلًا ونهارًا."},
    {id: "patrimoine",    icon: "🕌", c: "#d6457f", kind: "ثقافة", title: "كنوز تونس العالميّة", desc: "عشرة مواقع من التراث العالمي على خريطة تفاعليّة."},
    {id: "civilisations", icon: "🏺", c: "#2f6fd6", kind: "تاريخ", title: "حضارات مرّت بتونس",  desc: "رحلة من الحضارة القبصيّة إلى الحسينيّين في عجلة الزمن."}
  ],

  // أجزاء كلّ درس، بالترتيب
  parts: {
    cours:      {name: "الدرس",      e: "📖", file: "",                c: "#3a86ff"},
    rappel:     {name: "التذكير",    e: "🔁", file: "rappel.html",     c: "#d97b00"},
    exercices:  {name: "التمارين",   e: "✏️", file: "worksheet.html",  c: "#e34f4f"},
    correction: {name: "التصحيح",    e: "✅", file: "correction.html", c: "#1f8f79"},
    simulation: {name: "المحاكي",    e: "🎮", file: "simulator.html",  c: "#7c5cff"},
    mudhakkira: {name: "مذكّرة العمل", e: "📒", file: "mudhakkira.html", c: "#0a7c86"}
  },

  // dir   : مجلّد الدرس في الموقع (الأجزاء الستّة موجودة فيه)
  // links : أو روابط لكلّ جزء (PDF, Google Drive...). الجزء الناقص يظهر «قريبًا»
  // draft : true = درس نموذجيّ لم تراجعه المعلّمة بعد
  lessons: [
    // ⬇️ أضف درسًا جديدًا هنا
    {id: "muthallath", subject: "math", level: 6, icon: "🔺", title: "مساحة المثلّث", desc: "القاعدة والارتفاع: المثلّث نصف المستطيل.", date: "2026-12-23", dir: "math/muthallath/", draft: true},
    {id: "mutawazi", subject: "math", level: 6, icon: "🔷", title: "مساحة متوازي الأضلاع والمعيّن", desc: "أقصّ وألصق، وقطرا المعيّن، والبحث عن بُعد مجهول.", date: "2026-12-23", dir: "math/mutawazi/", draft: true},
    {id: "munharif", subject: "math", level: 6, icon: "🔶", title: "مساحة شبه المنحرف", desc: "القاعدتان والارتفاع، ونسخة مقلوبة تفسّر القانون.", date: "2026-12-23", dir: "math/munharif/", draft: true},
    {id: "muhit-murakkab", subject: "math", level: 6, icon: "🏟️", title: "محيط شكل مركّب", desc: "الخطّ الخارجي، الأضلاع الناقصة والأقواس.", date: "2026-12-23", dir: "math/muhit-murakkab/", draft: true},
    {id: "misaha-murakkab", subject: "math", level: 6, icon: "🧩", title: "مساحة شكل مركّب", desc: "أفكّك وأجمع، أو أكمل وأطرح.", date: "2026-12-23", dir: "math/misaha-murakkab/", draft: true},
    {id: "ashari", subject: "math", level: 6, icon: "🔢", title: "الكتابات المختلفة للأعداد العشريّة", desc: "الفاصلة والمراتب والتفكيك والكسر العشري.", date: "2026-12-23", dir: "math/ashari/", draft: true},
    {id: "kusur-ashari", subject: "math", level: 6, icon: "🎯", title: "الأعداد الكسريّة العشريّة", desc: "المقام 10 أو 100 أو 1000، والتحويل إلى عدد عشري.", date: "2026-12-23", dir: "math/kusur-ashari/", draft: true},
    {id: "himaya", subject: "history", level: 6, icon: "📜", title: "انتصاب الحماية الفرنسيّة بتونس", desc: "الأسباب والمراحل والمقاومة ونتائج الهيمنة الاستعماريّة، مع خريطة متحرّكة.", date: "2026-12-23", dir: "history/himaya/", draft: true},
    {id: "afril1938", subject: "history", level: 6, icon: "🕯️", title: "الحركة الوطنيّة وأحداث 9 أفريل 1938", desc: "من حركة الشباب التونسي إلى عيد الشهداء: الأحزاب والزعماء والمسيرات.", date: "2026-12-23", dir: "history/afril1938/", draft: true},
    {id: "tanasub", subject: "math", level: 5, icon: "⚖️", title: "التناسب الطردي وخصائصه", desc: "معامل التناسب والجدول والمستقيم، والبحث عن القيمة المجهولة.", date: "2026-12-23", dir: "math/tanasub/", draft: true},
    {id: "qabiliyya", subject: "math", level: 6, icon: "➗", title: "قابليّة القسمة على 2 و3 و5 و9", desc: "قواعد سريعة: رقم الآحاد ومجموع الأرقام، مع آلة الفحص وقطار الأعداد.", date: "2026-12-23", dir: "math/qabiliyya/", draft: true},
    {id: "utla", subject: "math", level: 5, icon: "🏖️", title: "كرّاس العطلة: وضعيّات للمراجعة", desc: "6 وضعيّات مع الإصلاح: وحدات المساحة، المستطيل، المال والتقسيط.", date: "2026-12-23", dir: "math/utla/", draft: true},
    {id: "nisba", subject: "math", level: 6, icon: "💯", title: "النسبة المائوية", desc: "توظيف التناسب لحساب الجزء والنسبة والكلّ، والتخفيض والزيادة والربح.", date: "2026-12-23", dir: "math/nisba/", draft: true},
    {id: "aghdhiya", subject: "science", level: 6, icon: "🥗", title: "الأغذية وأصنافها ودورها في الجسم", desc: "أغذية البناء والطاقة والوقاية، وشروط التغذية السليمة، وتركيب وجبة متوازنة.", date: "2026-12-23", dir: "science/aghdhiya/", draft: true},
    {id: "istiqlal", subject: "history", level: 6, icon: "🕊️", title: "تونس من الحماية إلى الاستقلال", desc: "معاهدة باردو، الحركة الوطنيّة، الاستقلال وإعلان الجمهوريّة.", date: "2026-12-23", dir: "history/istiqlal/", draft: true},
    {id: "kharita", subject: "geography", level: 6, icon: "🧭", title: "أقرأ الخريطة: الاتّجاهات والسلّم", desc: "عناصر الخريطة، الجهات الأصليّة والفرعيّة وحساب المسافات بالسلّم.", date: "2026-12-23", dir: "geography/kharita/", draft: true},
    {id: "intikhab", subject: "civics", level: 6, icon: "🗳️", title: "أنتخب من يمثّلني", desc: "معنى الانتخاب، شروطه ومراحله، وانتخاب مندوب القسم.", date: "2026-12-23", dir: "civics/intikhab/", draft: true},
    {id: "muhit", subject: "math", level: 6, icon: "⭕", title: "محيط الدائرة وأجزاء القرص", desc: "القطر والشعاع، حساب المحيط، نصف القرص وربعه وثلاثة أرباعه.", date: "2026-12-23", dir: "math/muhit/", draft: true},
    {id: "kusur", subject: "math", level: 6, icon: "🍰", title: "الأعداد الكسريّة", desc: "قراءة الكسور وتصنيفها، المقارنة والترتيب، الحصر، الجمع والطرح.", date: "2026-12-23", dir: "math/kusur/", draft: true},
    {id: "amaliyyat", subject: "math", level: 6, icon: "🧮", title: "العمليّات على الأعداد الصحيحة والعشريّة", desc: "الجمع والطرح والضرب والقسمة بالوضع العمودي.", date: "2026-12-23", dir: "math/amaliyyat/", draft: true},
    {id: "masail", subject: "math", level: 6, icon: "📝", title: "مسائل الثلاثي الأوّل", desc: "المضاعفات، المحيط والمساحة، السلّم، الزمن وحساب الأجزاء برسم بياني.", date: "2026-12-23", dir: "math/masail/", draft: true},
    {id: "kutla", subject: "math", level: 5, icon: "🚚", title: "وحدات الكتلة: الشاحنة والحمولة", desc: "التحويل بين الطنّ والقنطار والكيلوغرام وحلّ مسائل الحمولة.", date: "2026-12-23", dir: "math/kutla/", draft: true},
    {id: "darb-qisma", subject: "math", level: 5, icon: "✖️", title: "الضرب في ثلاثة أرقام والقسمة", desc: "الضرب في عدد ذي ثلاثة أرقام والقسمة على عدد ذي رقم أو رقمين.", date: "2026-12-23", dir: "math/darb-qisma/", draft: true},
    {id: "tanaffus", subject: "science", level: 6, icon: "🫁", title: "التنفّس والتبادل الغازي", desc: "الشهيق والزفير، مكوّنات الهواء، التبادل الغازي في الحويصلات الرئويّة.", date: "2026-12-23", dir: "science/tanaffus/", draft: true},
    {id: "ihtiraq", subject: "science", level: 6, icon: "🕯️", title: "احتراق الشمعة ومكوّنات الهواء", desc: "دور الأكسجين، مناطق اللهب، الاحتراق التامّ وغير التامّ.", date: "2026-12-23", dir: "science/ihtiraq/", draft: true},
    {id: "dam", subject: "science", level: 6, icon: "🩸", title: "الدّم ينقل الغذاء والغازات", desc: "تركيبة الدم، وظائف مكوّناته، القلب والأوعية الدمويّة ورحلة الدم في الجسم.", date: "2026-12-19", dir: "science/dam/"},
    {id: "parallelogramme", subject: "math", level: 6, icon: "📐", title: "متوازي الأضلاع وحالاته الخاصّة", desc: "المستطيل والمعيّن والمربّع: الأضلاع والزوايا والأقطار، والبناء بالمسطرة والبركار.", date: "2026-12-19", dir: "math/parallelogramme/"}
  ],

  // برنامج السنة (من المخطّط السنوي للأستاذة ريم): lesson = معرّف الدرس عندما يصبح جاهزًا
  planTitles: {math: "برنامج الثلاثي الثاني – السنة السادسة", history: "برنامج السنة السادسة"},
  plan: {
    math: [
      {e: "📐", unit: "هندسة", items: [
        {t: "قياس محيط الدائرة", lesson: "muhit"},
        {t: "قياس مساحة المثلّث", lesson: "muthallath"},
        {t: "قياس مساحة متوازي الأضلاع والمعيّن", lesson: "mutawazi"},
        {t: "قياس مساحة شبه المنحرف", lesson: "munharif"},
        {t: "قياس محيط شكل مركّب من الأشكال المدروسة", lesson: "muhit-murakkab"},
        {t: "قياس مساحة شكل مركّب من الأشكال المدروسة", lesson: "misaha-murakkab"}]},
      {e: "🔢", unit: "حساب", items: [
        {t: "الكتابات المختلفة للأعداد العشريّة", lesson: "ashari"},
        {t: "تفكيك وتركيب ومقارنة وترتيب الأعداد الكسريّة", lesson: "kusur"},
        {t: "الأعداد الكسريّة العشريّة", lesson: "kusur-ashari"},
        {t: "توظيف التناسب في إيجاد نسبة مائوية", lesson: "nisba"}]}
    ],
    history: [
      {unit: "تونس والمتوسّط من القرن 16 إلى القرن 18", items: [
        {t: "الصراع العثماني الإسباني في المتوسّط وانتصاب العثمانيّين بتونس"},
        {t: "الهجرة الأندلسيّة ونتائجها"},
        {t: "البلاد التونسيّة في عهد حمّودة باشا الحسيني"}]},
      {unit: "أزمة البلاد التونسيّة في القرن 19: محاولات الإصلاح والتحديث", items: [
        {t: "أزمة البلاد التونسيّة في القرن 19"},
        {t: "محاولات الإصلاح في القرن 19"}]},
      {unit: "المقاومة التونسيّة للاحتلال الفرنسي وبناء الدولة الحديثة", items: [
        {t: "انتصاب الحماية الفرنسيّة بتونس وردود الفعل الأولى", lesson: "himaya"},
        {t: "من الحركة الوطنيّة التونسيّة إلى أحداث 9 أفريل 1938", lesson: "afril1938"},
        {t: "الحركة الوطنيّة والمسيرة نحو الاستقلال من 1930 إلى 1956", lesson: "istiqlal"}]}
    ]
  },

  // أنشطة القسم: واجب، اختبار، مشروع، خرجة... (تظهر في الصفحة الرئيسيّة)
  activities: [
    // ⬇️ أضف نشاطًا جديدًا هنا
    {date: "2026-12-23", type: "دروس جديدة", subject: "math", text: "اكتملت دروس برنامج الثلاثي الثاني للسنة السادسة: 7 دروس جديدة", url: "math/"},
    {date: "2026-12-23", type: "درس جديد", subject: "history", text: "نُشر درس «الحركة الوطنيّة وأحداث 9 أفريل 1938»", url: "history/afril1938/"},
    {date: "2026-12-23", type: "درس جديد", subject: "history", text: "نُشر درس «انتصاب الحماية الفرنسيّة بتونس»", url: "history/himaya/"},
    {date: "2026-12-23", type: "درس جديد", subject: "math", text: "نُشر درس «التناسب الطردي وخصائصه»", url: "math/tanasub/"},
    {date: "2026-12-23", type: "مراجعة", subject: "math", text: "كرّاس العطلة للسنة الخامسة: 6 وضعيّات مع الإصلاح", url: "math/utla/"},
    {date: "2026-12-23", type: "درس جديد", subject: "math", text: "نُشر درس «قابليّة القسمة على 2 و3 و5 و9»", url: "math/qabiliyya/"},
    {date: "2026-12-23", type: "درس جديد", subject: "math", text: "نُشر درس «النسبة المائوية»", url: "math/nisba/"},
    {date: "2026-12-23", type: "أوراق عمل", subject: "math", text: "ورقتان جديدتان في الكسور: الأقراص وحصر الكسر", url: "math/kusur/worksheet.html"},
    {date: "2026-12-23", type: "أوراق عمل", subject: "science", text: "أوراق ملوّنة للطباعة في درس الدم", url: "science/dam/"},
    {date: "2026-12-23", type: "درس جديد", subject: "science", text: "نُشر درس «الأغذية وأصنافها ودورها في الجسم»", url: "science/aghdhiya/"},
    {date: "2026-12-23", type: "جديد", text: "ركن الروبوتيك: أركّب روبوت أردوينو وأبرمجه", url: "decouvertes/robot/"},
    {date: "2026-12-23", type: "جديد", text: "افتُتح «ركن الفضوليّين»: الفضاء، النبات، الطاقة، التراث والحضارات", url: "decouvertes/"},
    {date: "2026-12-19", type: "درس جديد", subject: "science", text: "نُشر درس «الدّم ينقل الغذاء والغازات»", url: "science/dam/"},
    {date: "2026-12-19", type: "درس جديد", subject: "math", text: "نُشر درس «متوازي الأضلاع وحالاته الخاصّة»", url: "math/parallelogramme/"}
  ]
};
