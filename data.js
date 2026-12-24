/* =====================================================   محتوى الموقع: كلّ المواد والدروس والأنشطة في هذا الملفّ فقط.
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

  // أوراق مفردة خاصّة بالسنة الخامسة (تظهر في صفحة annee-5/ فقط)
  sheets5: [
    {subject: "math",    icon: "🍰", title: "الكسور: تدريبات السنة الخامسة", desc: "ورقة تمارين ملوّنة مع الإجابات.", url: "math/kusur/fiche-6.html"}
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
  // level : المستوى الذي يُعرض فيه الدرس. 6 : الصفحة الرئيسيّة وصفحات المواد، 5 : صفحة السنة الخامسة (annee-5/) فقط
  // also  : [5] = درس للسنة السادسة يظهر أيضًا في صفحة السنة الخامسة
  // draft : true = درس نموذجيّ لم تراجعه المعلّمة بعد
  lessons: [
    // ⬇️ أضف درسًا جديدًا هنا
    {id: "jam-tarh", subject: "math", level: 6, icon: "🧮", title: "الجمع والطرح في مجموعة الأعداد العشريّة", desc: "الفاصلة تحت الفاصلة، التقدير قبل الحساب، البحث عن العدد الناقص وحلّ المسائل.", date: "2026-12-23", dir: "math/jam-tarh/", draft: true},
    {id: "wahdat-misaha", subject: "math", level: 6, icon: "🟩", title: "وحدات قيس المساحة", desc: "من المم² إلى الكم²، والآر والهكتار: التحويل بالجدول وحلّ مسائل الأراضي.", date: "2026-12-23", dir: "math/wahdat-misaha/", draft: true},
    {id: "binaat", subject: "math", level: 6, icon: "📏", title: "التعامد والتوازي ومنصّف الزاوية", desc: "الموسّط العمودي والمستقيم الموازي ومنصّف الزاوية بالمسطرة والبركار والكوس.", date: "2026-12-23", dir: "math/binaat/", draft: true},
    {id: "zaman", subject: "math", level: 6, icon: "⏰", title: "العمليّات على الأعداد التي تقيس الزمن", desc: "الجمع والطرح والضرب بالساعات والدقائق والثواني، وحساب المدّة وساعة الوصول.", date: "2026-12-23", dir: "math/zaman/", draft: true},
    {id: "zawaya", subject: "math", level: 6, icon: "📐", title: "بناء الزوايا: 90 و60 و45 و30 و15 و120", desc: "أبني زوايا مضبوطة بالمسطرة والبركار فقط، بالمثلّث المتقايس الأضلاع والمنصّف.", date: "2026-12-23", dir: "math/zawaya/", draft: true},
    {id: "binaa-muthallath", subject: "math", level: 6, icon: "🔺", title: "بناء مثلّث حسب أقيسة الأضلاع والزوايا", desc: "ثلاث حالات: ثلاثة أضلاع، ضلعان وزاوية، ضلع وزاويتان. ومتى يكون البناء ممكنًا؟", date: "2026-12-23", dir: "math/binaa-muthallath/", draft: true},
    {id: "shibh-munharif", subject: "math", level: 6, icon: "🔶", title: "شبه المنحرف: أتعرّفه وأرسمه", desc: "رباعي له ضلعان متوازيان فقط: القاعدتان والارتفاع، والقائم والمتقايس الضلعين.", date: "2026-12-23", dir: "math/shibh-munharif/", draft: true},
    {id: "mudaafat", subject: "math", level: 6, icon: "🐸", title: "المضاعفات المشتركة لعددين فأكثر", desc: "أبحث عن المضاعفات المشتركة وأصغرها المخالف للصفر، ومتى يلتقي الضفدعان؟", date: "2026-12-23", dir: "math/mudaafat/", draft: true},
    {id: "sullam", subject: "math", level: 6, icon: "🗺️", title: "توظيف التناسب في السلّم", desc: "البعد الحقيقي والبعد على التصميم والسلّم: أقرأ خريطة وأرسم تصميمًا.", date: "2026-12-23", dir: "math/sullam/", draft: true},
    {id: "kusur-mutasawiya", subject: "math", level: 6, icon: "🟰", title: "كتابة عدد كسري بطرق مختلفة والمقارنة", desc: "كسور متساوية، اختزال، توحيد المقامات، ثمّ مقارنة الأعداد الكسريّة وترتيبها.", date: "2026-12-23", dir: "math/kusur-mutasawiya/", draft: true},
    {id: "amaliyyat-kusur", subject: "math", level: 6, icon: "🧁", title: "الجمع والطرح والضرب على الأعداد الكسريّة", desc: "مقامات مختلفة، ضرب كسر في عدد صحيح، حساب كسر من كمّيّة والبحث عن الكلّ.", date: "2026-12-23", dir: "math/amaliyyat-kusur/", draft: true},
    {id: "misahat-qurs", subject: "math", level: 6, icon: "🟠", title: "مساحة القرص الدائري", desc: "الشعاع × الشعاع × 3,14: من تقطيع القرص إلى القانون، ونصف القرص والتاج.", date: "2026-12-23", dir: "math/misahat-qurs/", draft: true},
    {id: "sura", subject: "math", level: 6, icon: "🚴", title: "معدّل السرعة والمسافة والزمن", desc: "التناسب بين المسافة والزمن: أحسب السرعة والمسافة والمدّة وساعة الوصول.", date: "2026-12-23", dir: "math/sura/", draft: true},
    {id: "mujassamat", subject: "math", level: 6, icon: "📦", title: "متوازي المستطيلات والمكعّب", desc: "الأوجه والأحرف والرؤوس، ونشر المجسّم وطيّه وصنعه من الورق المقوّى.", date: "2026-12-23", dir: "math/mujassamat/", draft: true},
    {id: "misaha-janibiyya", subject: "math", level: 6, icon: "🎁", title: "المساحة الجانبيّة والمساحة الجمليّة", desc: "كم ورقًا لتغليف العلبة؟ محيط القاعدة × الارتفاع، ثمّ أضيف القاعدتين.", date: "2026-12-23", dir: "math/misaha-janibiyya/", draft: true},
    {id: "mawarid", subject: "geography", level: 6, icon: "⚡", title: "الموارد المنجميّة والطاقيّة وظروف الصناعة في تونس", desc: "الفسفاط والنفط والغاز، تشجيع الصناعة والاقتصاد في الطاقة.", date: "2026-12-23", dir: "geography/mawarid/", draft: true},
    {id: "sinaa-tunis", subject: "geography", level: 6, icon: "🏭", title: "توزّع الصناعة في تونس وتطوّر منتجاتها", desc: "الأقطاب الصناعيّة على الساحل، الصناعات التحويليّة والصناعات التقليديّة.", date: "2026-12-23", dir: "geography/sinaa-tunis/", draft: true},
    {id: "siyaha-manatiq", subject: "geography", level: 6, icon: "🏖️", title: "السياحة في تونس: الظروف والمناطق", desc: "البحر والصحراء والآثار: لماذا يأتي السيّاح؟ وإلى أين؟", date: "2026-12-23", dir: "geography/siyaha-manatiq/", draft: true},
    {id: "siyaha-tatawwur", subject: "geography", level: 6, icon: "🧳", title: "تطوّر السياحة وانعكاسها على المجال والاقتصاد", desc: "من 53 ألف سائح إلى أكثر من 11 مليونًا: المنافع والمشاكل.", date: "2026-12-23", dir: "geography/siyaha-tatawwur/", draft: true},
    {id: "tijara-tunis", subject: "geography", level: 6, icon: "🚢", title: "التجارة الخارجيّة: الصادرات والواردات والميزان التجاري", desc: "ماذا نبيع وماذا نشتري؟ ومع من؟ ولماذا يسجّل الميزان عجزًا؟", date: "2026-12-23", dir: "geography/tijara-tunis/", draft: true},
    {id: "sukkan-tunis", subject: "geography", level: 6, icon: "👨‍👩‍👧", title: "توزّع السكّان والهجرة في البلاد التونسيّة", desc: "خريطة الكثافات، أسباب التفاوت، والهجرة الداخليّة والخارجيّة.", date: "2026-12-23", dir: "geography/sukkan-tunis/", draft: true},
    {id: "muashirat", subject: "geography", level: 6, icon: "📊", title: "المؤشّرات الديمغرافيّة والاجتماعيّة في تونس", desc: "الولادات والوفيات وأمل الحياة والأمّيّة: كيف تغيّرت البلاد؟", date: "2026-12-23", dir: "geography/muashirat/", draft: true},
    {id: "zuruf-filaha", subject: "geography", level: 6, icon: "🚜", title: "ظروف النشاط الفلاحي في البلاد التونسيّة", desc: "المناخ والأمطار والماء، وتعصير الفلاحة ودور الفلّاحين.", date: "2026-12-23", dir: "geography/zuruf-filaha/", draft: true},
    {id: "intaj-filahi", subject: "geography", level: 6, icon: "🌾", title: "توزّع الإنتاج الفلاحي وتطوّره في تونس", desc: "خريطة الحبوب والزيتون والقوارص والتمور والصيد البحري، وتذبذب الإنتاج.", date: "2026-12-23", dir: "geography/intaj-filahi/", draft: true},
    {id: "mgh-ghidha", subject: "geography", level: 6, icon: "🍞", title: "الإنتاج الفلاحي والأمن الغذائي", desc: "تطوّر الإنتاج، العجز والتبعيّة الغذائيّة، وحلول لتحقيق الأمن الغذائي.", date: "2026-12-23", dir: "geography/mgh-ghidha/", draft: true},
    {id: "mgh-mawarid", subject: "geography", level: 6, icon: "⛏️", title: "الموارد المنجميّة والطاقيّة بالمغرب العربي", desc: "الفسفاط والحديد والنفط والغاز: أين توجد؟ وكيف نحافظ عليها؟", date: "2026-12-23", dir: "geography/mgh-mawarid/", draft: true},
    {id: "mgh-sinaa", subject: "geography", level: 6, icon: "🏭", title: "المجال الصناعي بالمغرب العربي", desc: "صناعات تجهيزيّة واستهلاكيّة، والمدن الصناعيّة، وأسباب تركّزها على الساحل.", date: "2026-12-23", dir: "geography/mgh-sinaa/", draft: true},
    {id: "mgh-naql", subject: "geography", level: 6, icon: "🚆", title: "شبكات النقل والمواصلات بالمغرب العربي", desc: "الطرقات والسكك الحديديّة والموانئ والمطارات، ومخطّط رحلات متحرّك.", date: "2026-12-23", dir: "geography/mgh-naql/", draft: true},
    {id: "mgh-tijara", subject: "geography", level: 6, icon: "🚢", title: "المبادلات التجاريّة لبلدان المغرب العربي", desc: "الصادرات والواردات والميزان التجاري والشركاء.", date: "2026-12-23", dir: "geography/mgh-tijara/", draft: true},
    {id: "mgh-kathafa", subject: "geography", level: 6, icon: "👥", title: "توزّع السكّان والمدن الكبرى بالمغرب العربي", desc: "عدد السكّان والكثافة السكّانيّة والمدن الكبرى، بأرقام حديثة.", date: "2026-12-23", dir: "geography/mgh-kathafa/", draft: true},
    {id: "mgh-awamil", subject: "geography", level: 6, icon: "🧭", title: "لماذا يتوزّع السكّان بهذا الشكل؟", desc: "العوامل الطبيعيّة والتاريخيّة والاقتصاديّة، وأختار مكانًا لمدينتي.", date: "2026-12-23", dir: "geography/mgh-awamil/", draft: true},
    {id: "mgh-filaha", subject: "geography", level: 6, icon: "🌾", title: "المجال الفلاحي بالمغرب العربي", desc: "الزراعات الكبرى والسقويّة وتربية الماشية والواحات والصيد البحري.", date: "2026-12-23", dir: "geography/mgh-filaha/", draft: true},
    {id: "mgh-mawqi", subject: "geography", level: 6, icon: "🌍", title: "المغرب العربي: الموقع والمساحة والبلدان", desc: "خمسة بلدان وعواصمها وأعلامها وحدودها، وميزان يقارن المساحات.", date: "2026-12-23", dir: "geography/mgh-mawqi/", draft: true},
    {id: "mgh-tabia", subject: "geography", level: 6, icon: "⛰️", title: "الخصائص الطبيعيّة للمغرب العربي", desc: "الجبال والسهول والمناخات الثلاثة والنبات، ورحلة من البحر إلى الصحراء.", date: "2026-12-23", dir: "geography/mgh-tabia/", draft: true},
    {id: "baladiyya", subject: "civics", level: 6, icon: "🏛️", title: "البلديّة", desc: "تعريفها ومجلسها وإدارتها ووظائفها، مع يوم في مكتب رئيس البلديّة.", date: "2026-12-23", dir: "civics/baladiyya/", draft: true},
    {id: "wilaya", subject: "civics", level: 6, icon: "🏢", title: "الولاية", desc: "الوالي والمجلس الجهوي وواجبات الولاية، مع جولة في الجهة.", date: "2026-12-23", dir: "civics/wilaya/", draft: true},
    {id: "idara", subject: "civics", level: 6, icon: "🤝", title: "علاقات المواطن بالإدارة", desc: "الخدمات العموميّة واحترام المؤسّسات والموظّفين والمكاسب.", date: "2026-12-23", dir: "civics/idara/", draft: true},
    {id: "hukuma", subject: "civics", level: 6, icon: "🧑‍💼", title: "رئيس الحكومة", desc: "التنسيق بين الوزارات والمسؤوليّة أمام رئيس الجمهوريّة.", date: "2026-12-23", dir: "civics/hukuma/", draft: true},
    {id: "raiis", subject: "civics", level: 6, icon: "🇹🇳", title: "رئيس الجمهوريّة ومهامّه", desc: "أربع مهامّ كبرى، ورحلة قانون من الفكرة إلى التطبيق.", date: "2026-12-23", dir: "civics/raiis/", draft: true},
    {id: "dawla-haditha", subject: "history", level: 6, icon: "🇹🇳", title: "تونس من 1956 إلى 1987: بناء الدولة الحديثة", desc: "الجمهوريّة والدستور والجلاء والتعليم وحقوق المرأة، وصعوبات الفترة.", date: "2026-12-23", dir: "history/dawla-haditha/", draft: true},
    {id: "khayreddine", subject: "history", level: 6, icon: "📖", title: "خير الدين باشا وأفكاره الإصلاحيّة", desc: "أقوم المسالك والمدرسة الصادقيّة وإصلاح الفلاحة والإدارة.", date: "2026-12-23", dir: "history/khayreddine/", draft: true},
    {id: "dustur1861", subject: "history", level: 6, icon: "⚖️", title: "عهد الأمان ودستور 1861", desc: "الحقوق الأولى والسلط الثلاث وأوّل دستور في العالم العربي.", date: "2026-12-23", dir: "history/dustur1861/", draft: true},
    {id: "ahmad-bay", subject: "history", level: 6, icon: "🎖️", title: "إصلاحات أحمد باي العسكريّة والاجتماعيّة", desc: "المدرسة الحربيّة بباردو وإلغاء الرقّ سنة 1846.", date: "2026-12-23", dir: "history/ahmad-bay/", draft: true},
    {id: "azma", subject: "history", level: 6, icon: "📉", title: "أزمة البلاد التونسيّة في القرن التاسع عشر", desc: "الحكم المطلق والديون وثورة علي بن غذاهم.", date: "2026-12-23", dir: "history/azma/", draft: true},
    {id: "husayniyya", subject: "history", level: 6, icon: "🌟", title: "الدولة الحسينيّة وعهد حمّودة باشا", desc: "من حسين بن علي سنة 1705 إلى ازدهار البلاد في عهد حمّودة باشا.", date: "2026-12-23", dir: "history/husayniyya/", draft: true},
    {id: "andalus", subject: "history", level: 6, icon: "🏰", title: "الهجرة الأندلسيّة ونتائجها", desc: "من سقوط غرناطة إلى تستور: الأسباب والمدن والآثار، مع خريطتين.", date: "2026-12-23", dir: "history/andalus/", draft: true},
    {id: "muradiyya", subject: "history", level: 6, icon: "🕌", title: "الدولة المراديّة وإنجازاتها", desc: "من مراد باي إلى سنة 1702: الحكم الوراثي والجوامع والمدارس.", date: "2026-12-23", dir: "history/muradiyya/", draft: true},
    {id: "uthmani", subject: "history", level: 6, icon: "⛵", title: "الصراع العثماني الإسباني وانتصاب الأتراك بتونس", desc: "من بربروس سنة 1534 إلى سنان باشا سنة 1574، مع خريطة المتوسّط.", date: "2026-12-23", dir: "history/uthmani/", draft: true},
    {id: "muthallath", subject: "math", level: 6, icon: "🔺", title: "مساحة المثلّث", desc: "القاعدة والارتفاع: المثلّث نصف المستطيل.", date: "2026-12-23", dir: "math/muthallath/", draft: true},
    {id: "mutawazi", subject: "math", level: 6, icon: "🔷", title: "مساحة متوازي الأضلاع والمعيّن", desc: "أقصّ وألصق، وقطرا المعيّن، والبحث عن بُعد مجهول.", date: "2026-12-23", dir: "math/mutawazi/", draft: true},
    {id: "munharif", subject: "math", level: 6, icon: "🔶", title: "مساحة شبه المنحرف", desc: "القاعدتان والارتفاع، ونسخة مقلوبة تفسّر القانون.", date: "2026-12-23", dir: "math/munharif/", draft: true},
    {id: "muhit-murakkab", subject: "math", level: 6, icon: "🏟️", title: "محيط شكل مركّب", desc: "الخطّ الخارجي، الأضلاع الناقصة والأقواس.", date: "2026-12-23", dir: "math/muhit-murakkab/", draft: true},
    {id: "misaha-murakkab", subject: "math", level: 6, icon: "🧩", title: "مساحة شكل مركّب", desc: "أفكّك وأجمع، أو أكمل وأطرح.", date: "2026-12-23", dir: "math/misaha-murakkab/", draft: true},
    {id: "ashari", subject: "math", level: 6, icon: "🔢", title: "الكتابات المختلفة للأعداد العشريّة", desc: "الفاصلة والمراتب والتفكيك والكسر العشري.", date: "2026-12-23", dir: "math/ashari/", draft: true},
    {id: "kusur-ashari", subject: "math", level: 6, icon: "🎯", title: "الأعداد الكسريّة العشريّة", desc: "المقام 10 أو 100 أو 1000، والتحويل إلى عدد عشري.", date: "2026-12-23", dir: "math/kusur-ashari/", draft: true},
    {id: "himaya", subject: "history", level: 6, icon: "📜", title: "انتصاب الحماية الفرنسيّة بتونس", desc: "الأسباب والمراحل والمقاومة ونتائج الهيمنة الاستعماريّة، مع خريطة متحرّكة.", date: "2026-12-23", dir: "history/himaya/", draft: true},
    {id: "afril1938", subject: "history", level: 6, icon: "🕯️", title: "الحركة الوطنيّة وأحداث 9 أفريل 1938", desc: "من حركة الشباب التونسي إلى عيد الشهداء: الأحزاب والزعماء والمسيرات.", date: "2026-12-23", dir: "history/afril1938/", draft: true},
    {id: "malayin", subject: "math", level: 5, icon: "🔢", title: "الأعداد ذات 7 أرقام فأكثر", desc: "الملايين والمليارات: التكوين والقراءة والكتابة والتفكيك والتركيب.", date: "2026-12-24", dir: "math/malayin/", draft: true},
    {id: "muqarana", subject: "math", level: 5, icon: "⚖️", title: "مقارنة الأعداد الكبيرة وترتيبها", desc: "أقارن من اليسار رقمًا برقم، أرتّب تصاعديًّا وتنازليًّا، وأحصر عددًا.", date: "2026-12-24", dir: "math/muqarana/", draft: true},
    {id: "shabaka", subject: "math", level: 5, icon: "🧭", title: "إحداثيّات عقدة على الشبكة", desc: "يمين وشمال، أمام ووراء: أصل إلى الكنز انطلاقًا من الأصل.", date: "2026-12-24", dir: "math/shabaka/", draft: true},
    {id: "tanadhur", subject: "math", level: 5, icon: "🦋", title: "التناظر المحوري على الشبكة", desc: "أرسم صورة شكل بالطيّ على المحور الأفقي أو العمودي، ومحاور تناظر الأشكال.", date: "2026-12-24", dir: "math/tanadhur/", draft: true},
    {id: "jam-tarh-darb", subject: "math", level: 5, icon: "🧮", title: "الجمع والطرح والضرب على الأعداد الصحيحة", desc: "الوضع العمودي خطوة بخطوة، التقدير، والبحث عن العدد الناقص.", date: "2026-12-24", dir: "math/jam-tarh-darb/", draft: true},
    {id: "daira", subject: "math", level: 5, icon: "⭕", title: "الدائرة والقرص الدائري", desc: "المركز والشعاع والقطر والوتر، ورسم المستطيل والمربّع والسداسي بالدائرة.", date: "2026-12-24", dir: "math/daira/", draft: true},
    {id: "muwassit", subject: "math", level: 5, icon: "📍", title: "الموسّط العمودي لقطعة مستقيم", desc: "أرسمه بالبركار أو بالكوس، وأكتشف سرّ نقاطه المتساوية البعد.", date: "2026-12-24", dir: "math/muwassit/", draft: true},
    {id: "qisma-3", subject: "math", level: 5, icon: "➗", title: "القسمة على عدد ذي 3 أرقام فأكثر", desc: "عدد أرقام الخارج، الصفر في الخارج، والتحقّق، خطوة بخطوة.", date: "2026-12-24", dir: "math/qisma-3/", draft: true},
    {id: "taamud", subject: "math", level: 5, icon: "📐", title: "المستقيمات المتعامدة والمستقيمات المتوازية", desc: "الرسم بالكوس وبالبركار، والبعد الثابت بين متوازيين.", date: "2026-12-24", dir: "math/taamud/", draft: true},
    {id: "misaha-5", subject: "math", level: 5, icon: "🟧", title: "وحدات قيس المساحة: المتر المربّع وأجزاؤه ومضاعفاته", desc: "من المم² إلى الكم² بالأعداد الصحيحة: 100 مرّة من وحدة إلى أخرى.", date: "2026-12-24", dir: "math/misaha-5/", draft: true},
    {id: "qiyas-zawaya", subject: "math", level: 5, icon: "📏", title: "رسم الزوايا وقيسها", desc: "المنقلة والدرجة، أنواع الزوايا، المتمّمة والمكمّلة.", date: "2026-12-24", dir: "math/qiyas-zawaya/", draft: true},
    {id: "munassif", subject: "math", level: 5, icon: "🍕", title: "رسم منصّف الزاوية", desc: "أقسم الزاوية إلى نصفين بالبركار أو بالمنقلة أو بالطيّ.", date: "2026-12-24", dir: "math/munassif/", draft: true},
    {id: "filahiyya", subject: "math", level: 5, icon: "🌾", title: "وحدات القيس الفلاحيّة", desc: "الهكتار والآر والسنتيار: مساحات الحقول والضيعات.", date: "2026-12-24", dir: "math/filahiyya/", draft: true},
    {id: "ashari-5", subject: "math", level: 5, icon: "🔍", title: "الأعداد العشريّة: تكوينها وكتابتها وتفكيكها", desc: "الأعشار والأجزاء المائويّة والألفيّة، وعدسة تكبّر المستقيم المدرّج.", date: "2026-12-24", dir: "math/ashari-5/", draft: true},
    {id: "muqarana-ashari", subject: "math", level: 5, icon: "🐸", title: "مقارنة الأعداد العشريّة وترتيبها وحصرها", desc: "رتبة برتبة، والعدد الأطول ليس دائمًا الأكبر.", date: "2026-12-24", dir: "math/muqarana-ashari/", draft: true},
    {id: "jam-ashari", subject: "math", level: 5, icon: "🧺", title: "جمع الأعداد العشريّة وطرحها", desc: "الفاصلة تحت الفاصلة، ودكّان الحيّ لحساب الثمن والباقي.", date: "2026-12-24", dir: "math/jam-ashari/", draft: true},
    {id: "wahdat-zaman", subject: "math", level: 5, icon: "⏰", title: "وحدات قيس الزمن: الساعة والدقيقة والثانية", desc: "قراءة الساعة والتحويل: 60 وليس 10.", date: "2026-12-24", dir: "math/wahdat-zaman/", draft: true},
    {id: "jam-zaman", subject: "math", level: 5, icon: "🚆", title: "الجمع والطرح على الأعداد التي تقيس الزمن", desc: "المدّة وساعة الانطلاق وساعة الوصول، مع رحلة القطار.", date: "2026-12-24", dir: "math/jam-zaman/", draft: true},
    {id: "tanasub", subject: "math", level: 5, icon: "⚖️", title: "التناسب الطردي وخصائصه", desc: "معامل التناسب والجدول والمستقيم، والبحث عن القيمة المجهولة.", date: "2026-12-23", dir: "math/tanasub/", draft: true},
    {id: "qabiliyya", subject: "math", level: 6, icon: "➗", title: "قابليّة القسمة على 2 و3 و5 و9", desc: "قواعد سريعة: رقم الآحاد ومجموع الأرقام، مع آلة الفحص وقطار الأعداد.", date: "2026-12-23", dir: "math/qabiliyya/", draft: true},
    {id: "utla", subject: "math", level: 5, icon: "🏖️", title: "كرّاس العطلة: وضعيّات للمراجعة", desc: "6 وضعيّات مع الإصلاح: وحدات المساحة، المستطيل، المال والتقسيط.", date: "2026-12-23", dir: "math/utla/", draft: true},
    {id: "nisba", subject: "math", level: 6, icon: "💯", title: "النسبة المائوية", desc: "توظيف التناسب لحساب الجزء والنسبة والكلّ، والتخفيض والزيادة والربح.", date: "2026-12-23", dir: "math/nisba/", draft: true},
    {id: "hawa-hayat", subject: "science", level: 6, icon: "🌬️", title: "الهواء ضروري للحياة", desc: "الإنسان والسمكة والنبتة: كلّ كائن حيّ يحتاج إلى الهواء، مع حوض أسماك متحرّك.", date: "2026-12-23", dir: "science/hawa-hayat/", draft: true},
    {id: "khasais-hawa", subject: "science", level: 6, icon: "🎈", title: "خاصّيات الهواء", desc: "الانضغاط والانتشار والتمدّد والكتلة، مع مخبر بثلاث تجارب.", date: "2026-12-23", dir: "science/khasais-hawa/", draft: true},
    {id: "mukawwinat-hawa", subject: "science", level: 6, icon: "🧪", title: "مكوّنات الهواء", desc: "النتروجين والأكسجين وثاني أكسيد الكربون وبخار الماء، وكيف نكشفها.", date: "2026-12-23", dir: "science/mukawwinat-hawa/", draft: true},
    {id: "jild", subject: "science", level: 6, icon: "🛡️", title: "الجلد يحمي جسمي", desc: "البشرة والأدمة: درع يمنع تسرّب الجراثيم، مع مشهد متحرّك للجلد السليم والمجروح.", date: "2026-12-23", dir: "science/jild/", draft: true},
    {id: "taaffun", subject: "science", level: 6, icon: "🔴", title: "التعفّن الجرثومي", desc: "علامات الالتهاب والقيح ومراحل التعفّن، و48 ساعة داخل الجرح.", date: "2026-12-23", dir: "science/taaffun/", draft: true},
    {id: "talaqih", subject: "science", level: 6, icon: "💉", title: "التلاقيح", desc: "كيف يدرّب اللقاح الجسم؟ المناعة الطبيعيّة والمكتسبة والأمراض التي يقي منها.", date: "2026-12-23", dir: "science/talaqih/", draft: true},
    {id: "muqawama", subject: "science", level: 6, icon: "⚔️", title: "مقاومة الجسم للجراثيم والأدوية", desc: "البلعمة وخطوط الدفاع والمصل والمضادّ الحيوي وإسعاف الجروح، مع لعبة الكريّة البيضاء.", date: "2026-12-23", dir: "science/muqawama/", draft: true},
    {id: "wajba", subject: "science", level: 6, icon: "🍽️", title: "الوجبة المتوازنة حسب السنّ والنشاط", desc: "صحن للطفل وصحن للرياضي وصحن للجدّة: أكوّن الوجبة المناسبة وأعلّل.", date: "2026-12-23", dir: "science/wajba/", draft: true},
    {id: "su-taghdhiya", subject: "science", level: 6, icon: "⚖️", title: "أمراض ناتجة عن سوء التغذية", desc: "الإسقربوط والكساح وفقر الدم والسمنة: الأسباب والوقاية، مع عيادة التغذية.", date: "2026-12-23", dir: "science/su-taghdhiya/", draft: true},
    {id: "zahra", subject: "science", level: 6, icon: "🌸", title: "الزهرة ومكوّناتها", desc: "الكأس والتويج والأسدية والمدقّة، مع زهرة كبيرة أكتشف أجزاءها بالضغط.", date: "2026-12-23", dir: "science/zahra/", draft: true},
    {id: "tabir", subject: "science", level: 6, icon: "🐝", title: "التأبير والإخصاب", desc: "النحل والرياح والإنسان ينقلون الطلع: من الزهرة إلى الثمرة والبذور.", date: "2026-12-23", dir: "science/tabir/", draft: true},
    {id: "dawrat-nabta", subject: "science", level: 6, icon: "🌱", title: "دورة حياة النبتة الزهريّة", desc: "الجلبان الحوليّ والزيتونة الدائمة: ثلاث سنوات في الحديقة.", date: "2026-12-23", dir: "science/dawrat-nabta/", draft: true},
    {id: "silsila", subject: "science", level: 6, icon: "🦅", title: "السلسلة الغذائيّة والتوازن البيئي", desc: "من يأكل من؟ أركّب السلسلة ثمّ أرى ماذا يحدث إذا اختفت حلقة.", date: "2026-12-23", dir: "science/silsila/", draft: true},
    {id: "talawwuth-ma", subject: "science", level: 6, icon: "🏭", title: "تلوّث الماء", desc: "مصادر التلوّث ونتائجه، مع وادٍ مريض أنقذه خطوة خطوة.", date: "2026-12-23", dir: "science/talawwuth-ma/", draft: true},
    {id: "amrad-ma", subject: "science", level: 6, icon: "🚰", title: "الأمراض المنقولة بالماء", desc: "الكوليرا والتيفوئيد وبوصفّير، وورشة لترسيب الماء وترشيحه وتعقيمه.", date: "2026-12-23", dir: "science/amrad-ma/", draft: true},
    {id: "tathir-harari", subject: "science", level: 6, icon: "🌡️", title: "التأثير الحراري للتيّار الكهربائي", desc: "لماذا تسخن المكواة ويتوهّج المصباح؟ دارة تفاعليّة ومحرار وقواعد السلامة.", date: "2026-12-23", dir: "science/tathir-harari/", draft: true},
    {id: "tathir-kimyai", subject: "science", level: 6, icon: "🫧", title: "التأثير الكيميائي للتيّار الكهربائي", desc: "التيّار يحلّل الماء إلى هيدروجين وأكسجين: تجربة افتراضيّة آمنة.", date: "2026-12-23", dir: "science/tathir-kimyai/", draft: true},
    {id: "maghnat", subject: "science", level: 6, icon: "🧲", title: "المغناطيس وما يجذبه", desc: "أتوقّع ثمّ أجرّب ثمانية أجسام: هل تنجذب كلّ المعادن؟", date: "2026-12-23", dir: "science/maghnat/", draft: true},
    {id: "qutba-maghnat", subject: "science", level: 6, icon: "↔️", title: "قطبا المغناطيس", desc: "شمال وجنوب، تجاذب وتنافر، وماذا يحدث إذا انكسر المغناطيس؟", date: "2026-12-23", dir: "science/qutba-maghnat/", draft: true},
    {id: "bousla", subject: "science", level: 6, icon: "🧭", title: "البوصلة", desc: "لماذا تتّجه الإبرة نحو الشمال؟ أقود المركب إلى الجزيرة حسب الجهات.", date: "2026-12-23", dir: "science/bousla/", draft: true},
    {id: "tathir-maghnatisi", subject: "science", level: 6, icon: "🏗️", title:"التأثير المغناطيسي للتيّار", desc: "أصنع مغناطيسًا كهربائيًّا أشغّله وأوقفه وأزيد قوّته.", date: "2026-12-23", dir: "science/tathir-maghnatisi/", draft: true},
    {id: "wazn", subject: "science", level: 6, icon: "⚖️", title: "الوزن والكتلة", desc: "نفس الجسم على الأرض والقمر والمرّيخ: ما الذي يتغيّر؟", date: "2026-12-23", dir: "science/wazn/", draft: true},
    {id: "aghdhiya", subject: "science", level: 6, icon: "🥗", title: "الأغذية وأصنافها ودورها في الجسم", desc: "أغذية البناء والطاقة والوقاية، وشروط التغذية السليمة، وتركيب وجبة متوازنة.", date: "2026-12-23", dir: "science/aghdhiya/", draft: true},
    {id: "istiqlal", subject: "history", level: 6, icon: "🕊️", title: "تونس من الحماية إلى الاستقلال", desc: "معاهدة باردو، الحركة الوطنيّة، الاستقلال وإعلان الجمهوريّة.", date: "2026-12-23", dir: "history/istiqlal/", draft: true},
    {id: "kharita", subject: "geography", level: 6, icon: "🧭", title: "أقرأ الخريطة: الاتّجاهات والسلّم", desc: "عناصر الخريطة، الجهات الأصليّة والفرعيّة وحساب المسافات بالسلّم.", date: "2026-12-23", dir: "geography/kharita/", draft: true},
    {id: "intikhab", subject: "civics", level: 6, icon: "🗳️", title: "أنتخب من يمثّلني", desc: "معنى الانتخاب، شروطه ومراحله، وانتخاب مندوب القسم.", date: "2026-12-23", dir: "civics/intikhab/", draft: true},
    {id: "muhit", subject: "math", level: 6, also: [5], icon: "⭕", title: "محيط الدائرة وأجزاء القرص", desc: "القطر والشعاع، حساب المحيط، نصف القرص وربعه وثلاثة أرباعه.", date: "2026-12-23", dir: "math/muhit/", draft: true},
    {id: "kusur", subject: "math", level: 6, also: [5], icon: "🍰", title: "الأعداد الكسريّة", desc: "قراءة الكسور وتصنيفها، المقارنة والترتيب، الحصر، الجمع والطرح.", date: "2026-12-23", dir: "math/kusur/", draft: true},
    {id: "amaliyyat", subject: "math", level: 6, icon: "🧮", title: "العمليّات على الأعداد الصحيحة والعشريّة", desc: "الجمع والطرح والضرب والقسمة بالوضع العمودي.", date: "2026-12-23", dir: "math/amaliyyat/", draft: true},
    {id: "kutla", subject: "math", level: 5, icon: "🚚", title: "وحدات الكتلة: الشاحنة والحمولة", desc: "التحويل بين الطنّ والقنطار والكيلوغرام وحلّ مسائل الحمولة.", date: "2026-12-23", dir: "math/kutla/", draft: true},
    {id: "darb-qisma", subject: "math", level: 5, icon: "✖️", title: "الضرب في ثلاثة أرقام والقسمة", desc: "الضرب في عدد ذي ثلاثة أرقام والقسمة على عدد ذي رقم أو رقمين.", date: "2026-12-23", dir: "math/darb-qisma/", draft: true},
    {id: "tanaffus", subject: "science", level: 6, icon: "🫁", title: "التنفّس والتبادل الغازي", desc: "الشهيق والزفير، مكوّنات الهواء، التبادل الغازي في الحويصلات الرئويّة.", date: "2026-12-23", dir: "science/tanaffus/", draft: true},
    {id: "ihtiraq", subject: "science", level: 6, icon: "🕯️", title: "احتراق الشمعة ومكوّنات الهواء", desc: "دور الأكسجين، مناطق اللهب، الاحتراق التامّ وغير التامّ.", date: "2026-12-23", dir: "science/ihtiraq/", draft: true},
    {id: "dam", subject: "science", level: 6, icon: "🩸", title: "الدّم ينقل الغذاء والغازات", desc: "تركيبة الدم، وظائف مكوّناته، القلب والأوعية الدمويّة ورحلة الدم في الجسم.", date: "2026-12-19", dir: "science/dam/"},
    {id: "parallelogramme", subject: "math", level: 6, icon: "📐", title: "متوازي الأضلاع وحالاته الخاصّة", desc: "المستطيل والمعيّن والمربّع: الأضلاع والزوايا والأقطار، والبناء بالمسطرة والبركار.", date: "2026-12-19", dir: "math/parallelogramme/"}
  ],

  // برنامج السنة (من المخطّط السنوي للأستاذة ريم): lesson = معرّف الدرس عندما يصبح جاهزًا
  planTitles: {science: "برنامج السنة السادسة – الإيقاظ العلمي", mathKitab: "برنامج كتاب الرياضيات – السنة السادسة", math5Kitab: "برنامج كتاب الرياضيات – السنة الخامسة", math: "برنامج الثلاثي الثاني – السنة السادسة", history: "برنامج السنة السادسة – التاريخ", geography: "برنامج السنة السادسة – الجغرافيا", civics: "برنامج السنة السادسة – التربية المدنيّة"},
  plan: {
    // برنامج كتاب الإيقاظ العلمي، انطلاقًا من الوحدة الثانية (ص 29)
    science: [
      {e: "🌬️", unit: "الهواء والتنفّس", items: [
        {t: "الهواء ضروري لحياة الإنسان والحيوان والنبات", p: 30, lesson: "hawa-hayat"},
        {t: "خاصّيات الهواء", p: 33, lesson: "khasais-hawa"},
        {t: "مكوّنات الهواء", p: 38, lesson: "mukawwinat-hawa"},
        {t: "الاحتراق في الهواء وأهمّية الأكسجين", p: 43, lesson: "ihtiraq"},
        {t: "التبادل الغازي في مستوى الرئتين", p: 47, lesson: "tanaffus"},
        {t: "العناصر المتدخّلة في الاحتراق والناتجة عنه", p: 52, lesson: "ihtiraq"},
        {t: "احتراق الشمعة", p: 56, lesson: "ihtiraq"}]},
      {e: "🩸", unit: "الدم والأمراض الجرثوميّة والتغذية", items: [
        {t: "تركيبة الدم", p: 62, lesson: "dam"},
        {t: "الدم ينقل الغذاء والغازات", p: 65, lesson: "dam"},
        {t: "أهمّية الجلد في منع تسرّب الجراثيم", p: 68, lesson: "jild"},
        {t: "التعفّن الجرثومي", p: 72, lesson: "taaffun"},
        {t: "التلاقيح", p: 76, lesson: "talaqih"},
        {t: "مقاومة الجسم للجراثيم والأدوية", p: 80, lesson: "muqawama"},
        {t: "المجموعات الغذائيّة", p: 84, lesson: "aghdhiya"},
        {t: "أغذية البناء والطاقة والوقاية", p: 87, lesson: "aghdhiya"},
        {t: "الوجبة المتوازنة حسب السنّ والنشاط", p: 90, lesson: "wajba"},
        {t: "أمراض ناتجة عن سوء التغذية", p: 93, lesson: "su-taghdhiya"}]},
      {e: "🌸", unit: "التكاثر الزهري والوسط البيئي", items: [
        {t: "الزهرة ومكوّناتها", p: 97, lesson: "zahra"},
        {t: "التأبير والإخصاب", p: 100, lesson: "tabir"},
        {t: "دورة حياة النبتة الزهريّة", p: 104, lesson: "dawrat-nabta"},
        {t: "السلسلة الغذائيّة", p: 108, lesson: "silsila"},
        {t: "تلوّث الأوساط المائيّة والمحافظة عليها", p: 112, lesson: "talawwuth-ma"},
        {t: "الأمراض الناتجة عن تلوّث المياه", p: 115, lesson: "amrad-ma"}]},
      {e: "⚡", unit: "الطاقة", items: [
        {t: "التأثير الحراري للتيّار الكهربائي", p: 119, lesson: "tathir-harari"},
        {t: "التأثير الكيميائي للتيّار الكهربائي", p: 122, lesson: "tathir-kimyai"},
        {t: "المغنط: أنواعه وأشكاله وقدرته على الجذب", p: 126, lesson: "maghnat"},
        {t: "قطبا المغنط", p: 129, lesson: "qutba-maghnat"},
        {t: "البوصلة", p: 132, lesson: "bousla"},
        {t: "التأثير المغناطيسي للتيّار الكهربائي", p: 135, lesson: "tathir-maghnatisi"},
        {t: "وزن الأجسام والسقوط الحرّ", p: 140, lesson: "wazn"}]}],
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
    // برنامج كتاب الرياضيات للسنة الخامسة (صفحة annee-5/)
    math5Kitab: [
      {e: "1️⃣", unit: "الفترة الأولى", items: [
        {t: "تكوين الأعداد ذات 7 أرقام فأكثر وكتابتها وقراءتها", p: 4, lesson: "malayin"},
        {t: "إحداثيّات عقدة على الشبكة", p: 8, lesson: "shabaka"},
        {t: "تفكيك الأعداد ذات 7 أرقام فأكثر وتركيبها", p: 11, lesson: "malayin"},
        {t: "مقارنة الأعداد ذات 7 أرقام فأكثر وترتيبها", p: 14, lesson: "muqarana"},
        {t: "صورة شكل على الشبكة بالتناظر المحوري", p: 19, lesson: "tanadhur"},
        {t: "الجمع والطرح والضرب على الأعداد الصحيحة الطبيعيّة", p: 23, lesson: "jam-tarh-darb"},
        {t: "القسمة على الأعداد الصحيحة الطبيعيّة", p: 26, lesson: "darb-qisma"},
        {t: "حلّ المسائل وتوظيف المكتسبات", p: 17, lesson: "masail-5"}]},
      {e: "2️⃣", unit: "الفترة الثانية", items: [
        {t: "القسمة على عدد ذي رقمين", p: 35, lesson: "darb-qisma"},
        {t: "وحدات قيس الكتل: القنطار والطنّ", p: 39, lesson: "kutla"},
        {t: "الدائرة والقرص الدائري", p: 42, lesson: "daira"},
        {t: "الموسّط العمودي لقطعة مستقيم", p: 48, lesson: "muwassit"},
        {t: "القسمة على عدد ذي 3 أرقام فأكثر", p: 51, lesson: "qisma-3"},
        {t: "توظيف الدائرة في البناءات الهندسيّة", p: 55, lesson: "daira"},
        {t: "المستقيمات المتعامدة والمستقيمات المتوازية", p: 57, lesson: "taamud"},
        {t: "حلّ المسائل وتوظيف المكتسبات", p: 47, lesson: "masail-5"}]},
      {e: "3️⃣", unit: "الفترة الثالثة", items: [
        {t: "الأعداد الصحيحة الطبيعيّة المتناسبة طردًا", p: 66, lesson: "tanasub"},
        {t: "تكوين الأعداد الكسريّة وكتابتها وقراءتها", p: 70, lesson: "kusur"},
        {t: "وحدات قيس المساحة: المتر المربّع وأجزاؤه", p: 76, lesson: "misaha-5"},
        {t: "وحدات قيس المساحة: المتر المربّع ومضاعفاته", p: 80, lesson: "misaha-5"},
        {t: "رسم الزوايا وقيسها", p: 84, lesson: "qiyas-zawaya"},
        {t: "رسم منصّف الزاوية", p: 87, lesson: "munassif"},
        {t: "وحدات القيس الفلاحيّة", p: 90, lesson: "filahiyya"},
        {t: "حلّ المسائل وتوظيف المكتسبات", p: 75, lesson: "masail-5"}]},
      {e: "4️⃣", unit: "الفترة الرابعة", items: [
        {t: "تكوين الأعداد العشريّة وكتابتها وقراءتها", p: 98, lesson: "ashari-5"},
        {t: "تفكيك الأعداد العشريّة وتركيبها", p: 102, lesson: "ashari-5"},
        {t: "مقارنة الأعداد العشريّة وترتيبها", p: 105, lesson: "muqarana-ashari"},
        {t: "التصرّف في الأعداد العشريّة", p: 110, lesson: "muqarana-ashari"},
        {t: "جمع الأعداد العشريّة وطرحها", p: 114, lesson: "jam-ashari"},
        {t: "وحدات قيس الزمن: الساعة والدقيقة والثانية", p: 118, lesson: "wahdat-zaman"},
        {t: "الجمع والطرح على الأعداد التي تقيس الزمن", p: 120, lesson: "jam-zaman"},
        {t: "حلّ المسائل وتوظيف المكتسبات", p: 108, lesson: "masail-5"}]},
      {e: "5️⃣", unit: "الفترة الخامسة", items: [
        {t: "ضرب عدد عشري في عدد صحيح", p: 128, lesson: "darb-ashari"},
        {t: "ضرب عدد عشري في عدد عشري", p: 131, lesson: "darb-ashari"},
        {t: "الجمع والطرح والضرب في مجموعة الأعداد العشريّة", p: 134, lesson: "darb-ashari"},
        {t: "قسمة عدد عشري على عدد صحيح طبيعي", p: 138, lesson: "qisma-ashari"},
        {t: "رسم المستطيل والمربّع بالقطرين ومحاور التناظر", p: 141, lesson: "mustatil-murabbaa"},
        {t: "قسمة عدد صحيح على عدد صحيح: الخارج عدد عشري", p: 149, lesson: "qisma-kharij"},
        {t: "قسمة قاسمها عدد عشري", p: 152, lesson: "qisma-kharij"},
        {t: "المثلّثات بأنواعها ورسمها", p: 154, lesson: "anwaa-muthallath"},
        {t: "ارتفاعات المثلّث ورسمها", p: 158, lesson: "irtifaat"},
        {t: "الضرب على الأعداد التي تقيس الزمن", p: 162, lesson: "darb-zaman"},
        {t: "حلّ المسائل وتوظيف المكتسبات", p: 136, lesson: "masail-5"}]}
    ],
    // برنامج كتاب الرياضيات للسنة السادسة، p : صفحة الدرس في الكتاب
    mathKitab: [
      {e: "1️⃣", unit: "الفترة الأولى", items: [
        {t: "الجمع والطرح في مجموعة الأعداد العشريّة", p: 4, lesson: "jam-tarh"},
        {t: "وحدات قيس المساحة", p: 8, lesson: "wahdat-misaha"},
        {t: "الضرب والقسمة في مجموعة الأعداد العشريّة", p: 10, lesson: "amaliyyat"},
        {t: "التعامد والتوازي ومنصّف الزاوية في البناءات الهندسيّة", p: 14, lesson: "binaat"},
        {t: "العمليّات على الأعداد التي تقيس الزمن", p: 16, lesson: "zaman"},
        {t: "بناء زوايا: 90 و45 و60 و30 و15 و120 درجة", p: 21, lesson: "zawaya"},
        {t: "بناء مثلّث حسب أقيسة الأضلاع والزوايا", p: 24, lesson: "binaa-muthallath"},
        {t: "شبه المنحرف: أتعرّفه وأرسمه", p: 27, lesson: "shibh-munharif"},
        {t: "التدرّب على حلّ المسائل", p: 19}]},
      {e: "2️⃣", unit: "الفترة الثانية", items: [
        {t: "المضاعفات المشتركة لعددين فأكثر", p: 35, lesson: "mudaafat"},
        {t: "توظيف التناسب في السلّم", p: 38, lesson: "sullam"},
        {t: "متوازيات الأضلاع وخاصّياتها", p: 42, lesson: "parallelogramme"},
        {t: "رسم متوازيات الأضلاع وبناؤها", p: 47, lesson: "parallelogramme"},
        {t: "تكوين الأعداد الكسريّة وكتابتها وقراءتها", p: 50, lesson: "kusur"},
        {t: "تفكيك الأعداد الكسريّة وتركيبها", p: 55, lesson: "kusur"},
        {t: "محيط الدائرة", p: 59, lesson: "muhit"}]},
      {e: "3️⃣", unit: "الفترة الثالثة", items: [
        {t: "محيط شكل مركّب من الأشكال المدروسة", p: 67, lesson: "muhit-murakkab"},
        {t: "قابليّة القسمة على 2 و5", p: 70, lesson: "qabiliyya"},
        {t: "قابليّة القسمة على 3 و9", p: 74, lesson: "qabiliyya"},
        {t: "كتابة عدد كسري بطرق مختلفة", p: 80, lesson: "kusur-mutasawiya"},
        {t: "مقارنة الأعداد الكسريّة وترتيبها", p: 85, lesson: "kusur-mutasawiya"},
        {t: "الأعداد الكسريّة العشريّة وكتابتها بطرق مختلفة", p: 90, lesson: "kusur-ashari"},
        {t: "التناسب في تعرّف النسبة المائوية", p: 93, lesson: "nisba"},
        {t: "مساحة المثلّث", p: 98, lesson: "muthallath"}]},
      {e: "4️⃣", unit: "الفترة الرابعة", items: [
        {t: "التناسب في حساب النسبة المائوية", p: 107, lesson: "nisba"},
        {t: "مساحة متوازي الأضلاع والمعيّن", p: 111, lesson: "mutawazi"},
        {t: "التصرّف في مجموعة الأعداد الكسريّة", p: 117, lesson: "kusur-mutasawiya"},
        {t: "مساحة شبه المنحرف", p: 122, lesson: "munharif"},
        {t: "جمع الأعداد الكسريّة وطرحها", p: 126, lesson: "amaliyyat-kusur"}]},
      {e: "5️⃣", unit: "الفترة الخامسة", items: [
        {t: "مساحة القرص الدائري", p: 133, lesson: "misahat-qurs"},
        {t: "ضرب عدد كسري في عدد صحيح", p: 136, lesson: "amaliyyat-kusur"},
        {t: "مساحة شكل مركّب من الأشكال المدروسة", p: 142, lesson: "misaha-murakkab"},
        {t: "التناسب في حساب معدّل السرعة والمسافة", p: 147, lesson: "sura"},
        {t: "التناسب في حساب معدّل السرعة والمسافة والزمن", p: 153, lesson: "sura"},
        {t: "متوازي المستطيلات والمكعّب: النشر والصنع", p: 157, lesson: "mujassamat"},
        {t: "الجمع والطرح والضرب على الأعداد الكسريّة", p: 163, lesson: "amaliyyat-kusur"},
        {t: "المساحة الجانبيّة والمساحة الجمليّة", p: 165, lesson: "misaha-janibiyya"}]}
    ],
    // p : صفحة الدرس في كتاب «المواد الاجتماعيّة» للسنة السادسة
    history: [
      {e: "⛵", unit: "تونس والمتوسّط من القرن 16 إلى القرن 18", items: [
        {t: "الصراع العثماني الإسباني على البلاد التونسيّة وانتصاب الأتراك بتونس", p: 5, lesson: "uthmani"},
        {t: "الدولة المراديّة وإنجازاتها", p: 11, lesson: "muradiyya"},
        {t: "الهجرة الأندلسيّة ونتائجها", p: 14, lesson: "andalus"},
        {t: "قيام الدولة الحسينيّة وأهمّ إنجازاتها (وعهد حمّودة باشا)", p: 19, lesson: "husayniyya"}]},
      {e: "⚖️", unit: "أزمة البلاد التونسيّة في القرن 19: محاولات الإصلاح والتحديث", items: [
        {t: "مظاهر الأزمة في البلاد التونسيّة في القرن التاسع عشر", p: 24, lesson: "azma"},
        {t: "إصلاحات أحمد باي العسكريّة والاجتماعيّة", p: 30, lesson: "ahmad-bay"},
        {t: "الإصلاحات السياسيّة: عهد الأمان ودستور 1861", p: 33, lesson: "dustur1861"},
        {t: "خير الدين باشا وأفكاره الإصلاحيّة", p: 36, lesson: "khayreddine"}]},
      {e: "🕊️", unit: "المقاومة التونسيّة للاحتلال الفرنسي وبناء الدولة الحديثة", items: [
        {t: "احتلال تونس وانتصاب الحماية الفرنسيّة", p: 41, lesson: "himaya"},
        {t: "الهيمنة الاستعماريّة الفرنسيّة على البلاد التونسيّة", p: 45, lesson: "himaya"},
        {t: "حركة الشباب التونسي", p: 48, lesson: "afril1938"},
        {t: "الحزب الحرّ الدستوري التونسي: البرنامج والنشاط", p: 51, lesson: "afril1938"},
        {t: "الحزب الحرّ الدستوري الجديد وتجذّر النضال الوطني (9 أفريل 1938)", p: 55, lesson: "afril1938"},
        {t: "تكتّل القوى الوطنيّة والحصول على الاستقلال", p: 59, lesson: "istiqlal"},
        {t: "تونس من 1956 إلى 1987", p: 64, lesson: "dawla-haditha"}]}
    ],
    geography: [
      {e: "🌍", unit: "مجال المغرب العربي", items: [
        {t: "الموقع والمساحة والتقسيم السياسي", p: 75, lesson: "mgh-mawqi"},
        {t: "الخصائص الطبيعيّة", p: 79, lesson: "mgh-tabia"}]},
      {e: "👥", unit: "توزّع السكّان بالمغرب العربي", items: [
        {t: "توزّع الكثافات السكّانيّة والمدن الكبرى", p: 90, lesson: "mgh-kathafa"},
        {t: "عوامل توزّع السكّان الجغرافي", p: 93, lesson: "mgh-awamil"}]},
      {e: "🌾", unit: "المجال الفلاحي بالمغرب العربي", items: [
        {t: "خصائص المجال الفلاحي", p: 98, lesson: "mgh-filaha"},
        {t: "الإنتاج الفلاحي والأمن الغذائي", p: 101, lesson: "mgh-ghidha"}]},
      {e: "🏭", unit: "المجال الصناعي بالمغرب العربي", items: [
        {t: "خريطة الموارد المنجميّة والطاقيّة", p: 108, lesson: "mgh-mawarid"},
        {t: "خصائص المجال الصناعي", p: 111, lesson: "mgh-sinaa"}]},
      {e: "🚢", unit: "النقل والمواصلات والمبادلات التجاريّة بالمغرب العربي", items: [
        {t: "شبكات النقل والمواصلات", p: 118, lesson: "mgh-naql"},
        {t: "المبادلات التجاريّة", p: 123, lesson: "mgh-tijara"}]},
      {e: "🧑‍🤝‍🧑", unit: "البلاد التونسيّة: السكّان", items: [
        {t: "التوزّع الجغرافي للسكّان والأدفاق الهجريّة", p: 131, lesson: "sukkan-tunis"},
        {t: "المؤشّرات الديمغرافيّة والاجتماعيّة", p: 138, lesson: "muashirat"}]},
      {e: "🐟", unit: "الفلاحة والصيد البحري في البلاد التونسيّة", items: [
        {t: "ظروف النشاط الفلاحي الطبيعيّة والبشريّة", p: 146, lesson: "zuruf-filaha"},
        {t: "توزّع الإنتاج الفلاحي وتطوّره", p: 150, lesson: "intaj-filahi"}]},
      {e: "⚙️", unit: "الصناعة بالبلاد التونسيّة", items: [
        {t: "ظروف النشاط الصناعي: الموارد والظروف البشريّة", p: 159, lesson: "mawarid"},
        {t: "التوزّع الجغرافي للصناعة وتطوّر أهمّ منتجاتها", p: 165, lesson: "sinaa-tunis"}]},
      {e: "🏖️", unit: "السياحة بالبلاد التونسيّة", items: [
        {t: "ظروف النشاط السياحي والمناطق السياحيّة", p: 175, lesson: "siyaha-manatiq"},
        {t: "تطوّر القطاع السياحي وانعكاسه على المجال والاقتصاد", p: 179, lesson: "siyaha-tatawwur"}]},
      {e: "💱", unit: "التجارة الخارجيّة التونسيّة", items: [
        {t: "الصادرات والواردات والميزان التجاري", p: 187, lesson: "tijara-tunis"}]}
    ],
    civics: [
      {e: "🏛️", unit: "هياكل قريبة من المواطن", items: [
        {t: "البلديّة: تعريفها وتنظيمها الإداري ووظائفها", p: 197, lesson: "baladiyya"},
        {t: "الولاية: تعريفها وواجباتها نحو المواطن", p: 207, lesson: "wilaya"},
        {t: "علاقات المواطن بالإدارة: الخدمات العموميّة واحترام المؤسّسات", p: 218, lesson: "idara"}]},
      {e: "🗳️", unit: "هياكل وطنيّة والانتخابات", items: [
        {t: "رئيس الحكومة (في الكتاب: الوزير الأوّل)", p: 241, lesson: "hukuma"},
        {t: "رئيس الجمهوريّة ومهامّه", p: 249, lesson: "raiis"},
        {t: "الانتخابات: مفهومها وشروط الناخب وأنواعها", p: 265, lesson: "intikhab"}]}
    ]
  },

  // أنشطة القسم: واجب، اختبار، مشروع، خرجة... (تظهر في الصفحة الرئيسيّة)
  activities: [
    // ⬇️ أضف نشاطًا جديدًا هنا
    {date: "2026-12-24", type: "درس جديد", subject: "math", text: "الدرس الأوّل من الكتاب: الجمع والطرح في مجموعة الأعداد العشريّة", url: "math/jam-tarh/"},
    {date: "2026-12-24", type: "دروس جديدة", subject: "math", text: "🔢 السنة الخامسة: دروس الفترة الرابعة: الأعداد العشريّة ومقارنتها وجمعها وطرحها، وحدات الزمن وعمليّاته", url: "annee-5/#kitab-math"},
    {date: "2026-12-24", type: "دروس جديدة", subject: "math", text: "🧮 السنة الخامسة: دروس الفترة الثالثة: وحدات المساحة، قيس الزوايا، منصّف الزاوية، الوحدات الفلاحيّة", url: "annee-5/#kitab-math"},
    {date: "2026-12-24", type: "دروس جديدة", subject: "math", text: "4 دروس للسنة الخامسة: الدائرة والقرص، الموسّط العمودي، القسمة على عدد ذي 3 أرقام، التعامد والتوازي", url: "annee-5/#kitab-math"},
    {date: "2026-12-24", type: "دروس جديدة", subject: "math", text: "5 دروس للسنة الخامسة: الأعداد ذات 7 أرقام، مقارنتها، الشبكة، التناظر المحوري، الجمع والطرح والضرب", url: "annee-5/#kitab-math"},
    {date: "2026-12-24", type: "جديد", subject: "math", text: "برنامج كتاب الرياضيات للسنة الخامسة، مع رابط كلّ درس", url: "annee-5/#kitab-math"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "science", text: "علوم السنة السادسة: 7 دروس في تأثيرات التيّار الكهربائي والمغناطيس والبوصلة والوزن", url: "science/#plan"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "math", text: "4 دروس للسنة السادسة: مساحة القرص، معدّل السرعة، المجسّمات ونشرها، المساحة الجانبيّة والجمليّة", url: "math/#kitab"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "math", text: "4 دروس للسنة السادسة: المضاعفات المشتركة، السلّم، الكسور المتساوية، العمليّات على الكسور", url: "math/#kitab"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "science", text: "علوم السنة السادسة: 6 دروس في الزهرة والتأبير ودورة النبات والسلسلة الغذائيّة وتلوّث الماء", url: "science/#plan"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "geography", text: "جغرافيا المغرب العربي: 10 دروس من الموقع إلى المبادلات التجاريّة", url: "geography/#plan"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "geography", text: "اكتملت دروس جغرافيا البلاد التونسيّة: الموارد والصناعة والسياحة والتجارة الخارجيّة", url: "geography/#plan"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "math", text: "3 دروس بناء هندسي للسنة السادسة: الزوايا، المثلّث، شبه المنحرف", url: "math/#kitab"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "science", text: "محور الأمراض الجرثوميّة والتغذية: ستّة دروس جديدة (الجلد، التعفّن، التلاقيح، المقاومة، الوجبة المتوازنة، سوء التغذية)", url: "science/#plan"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "math", text: "الفترة الأولى من كتاب الرياضيات: وحدات المساحة، التعامد والتوازي، حساب الزمن", url: "math/#kitab"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "civics", text: "اكتمل برنامج التربية المدنيّة للسنة السادسة: 5 دروس جديدة", url: "civics/"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "geography", text: "جغرافيا البلاد التونسيّة: السكّان والمؤشّرات والفلاحة والصيد البحري", url: "geography/#plan"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "science", text: "محور الهواء: ثلاثة دروس جديدة (ضرورته، خاصّياته، مكوّناته)", url: "science/#plan"},
    {date: "2026-12-23", type: "جديد", subject: "math", text: "برنامج كتاب الرياضيات للسنة السادسة، مع رابط كلّ درس", url: "math/#kitab"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "history", text: "اكتملت دروس التاريخ للسنة السادسة: 9 دروس جديدة من سنة 1534 إلى سنة 1987", url: "history/"},
    {date: "2026-12-23", type: "درس جديد", subject: "history", text: "نُشر درس «الصراع العثماني الإسباني وانتصاب الأتراك بتونس»", url: "history/uthmani/"},
    {date: "2026-12-23", type: "جديد", text: "برنامج السنة السادسة في التاريخ والجغرافيا والتربية المدنيّة", url: "history/#plan"},
    {date: "2026-12-23", type: "دروس جديدة", subject: "math", text: "اكتملت دروس برنامج الثلاثي الثاني للسنة السادسة: 7 دروس جديدة", url: "math/"},
    {date: "2026-12-23", type: "درس جديد", subject: "history", text: "نُشر درس «الحركة الوطنيّة وأحداث 9 أفريل 1938»", url: "history/afril1938/"},
    {date: "2026-12-23", type: "درس جديد", subject: "history", text: "نُشر درس «انتصاب الحماية الفرنسيّة بتونس»", url: "history/himaya/"},
    {date: "2026-12-23", type: "درس جديد", subject: "math", text: "نُشر درس «التناسب الطردي وخصائصه» (السنة الخامسة)", url: "math/tanasub/"},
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
