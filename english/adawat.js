/* english/adawat.js : طبقة دروس الإنجليزيّة (السنة السادسة : Prime English، السنة الخامسة : Wonderland Junior A في المجلّدات w-…). يحمّلها المولّد بعد reading/adawat.js في كلّ صفحة من english/.
   Interface en anglais simple, de gauche à droite, avec une aide en arabe. DICO traduit les libellés arabes des moteurs communs ; tools/check.js signale ce qui reste.
   المساعدة العربيّة : [[نصّ عربي]] في أيّ نصّ (عنوان، سؤال، بطاقة، ورقة) يصير نصًّا عربيًّا معزولًا. EN.ar("...") فقرة عربيّة.
   EN.lesson({…}) construit LESSON (modèle : english/hello/content.js) :
     u وحدة الكتاب, n رقم الدرس, t العنوان, p صفحات الكتاب, bg خلفيّة الحوار (DR.BG), talk [[متكلّم, جملة, معناها] × 6], words [[صورة, كلمة, معنى] × 6 أو أكثر],
     say [[emoji, جملة, معناها] × 6] (تُستعمل في القطار والورقة), text {t, parts [3], qa [3]}, gram [العنوان, [[صفّ الجدول]…], شرح عربي], sound [شرح عربي, [[كلمة, كلمة, نفس الصوت؟] × 3]],
     rhyme [4 أسطر], pair [[سؤال, جواب] × 3], write [التعليمة, بالعربيّة, نموذج], sort [عنوان, أصناف, [[نصّ, صنف] × 6]], quiz, points, fill, tf (على النصّ), mcq [[سؤال, اختيارات, رقم الصواب, لماذا] × 3]
     اختياري : book اسم الكتاب (Prime English إن غاب), drill [[رمز الجزء, الصفحات, [[صورة, سؤال فيه ___ أو بدونه, اختيارات, رقم الصواب] × 6]] × 1 إلى 4] : لعبة «كتابي صفحة بصفحة» في المحاكي (أسئلة من تأليفنا على ترتيب الكتاب)
   الصورة : emoji, أو "c:#e33" لون, "t:8:30" ساعة, "n:7" عدد, "s:circle" شكل, "f:tn" علم, "b:knee" جزء من الجسم, "x:desk" رسم, "p:under" مكان, "q:tall" شخص.
   EN.fiche({…}) : مذكّرة العمل. EN.games() : في sim.js : الحوار، البالونات، تركيب الكلمة، قطار الجملة، القراءة بالمؤشّر.
   الحوارات والنصوص والأناشيد من تأليفنا : من الكتاب نذكر العنوان والصفحة فقط. */
window.EN = (() => {
  const DICO = {
    "إعداد الأستاذة ريم الدريدي": "By Rim Dridi", "الأستاذة ريم الدريدي": "Rim Dridi", "ريم الدريدي": "Rim Dridi", "مدرسة بلال الابتدائية – المنزه 6": "Bilel Primary School – El Menzah 6",
    "الإنجليزيّة": "English", "السنة السادسة ابتدائي": "Year 6", "السنة السادسة": "Year 6", "السنة الخامسة ابتدائي": "Year 5", "السنة الخامسة": "Year 5", "الدائرة: أريانة": "District: Ariana", "أجزاء الدرس": "Parts of the lesson", "الأستاذة": "Teacher", "فضاء الأستاذة ريم الدريدي": "Rim Dridi’s page",
    "أقرأ، ألاحظ وأفهم": "Look, listen and learn [[أنظر، أسمع وأتعلّم]]", "أهمّ ما في الدرس في دقائق": "The lesson in a few minutes [[أهمّ ما في الدرس]]", "أجيب على الشاشة أو أطبع الورقة": "Answer here or print the sheet [[أجيب هنا أو أطبع الورقة]]", "أحاول أوّلًا، ثمّ أقارن إجاباتي": "Try first, then check [[أحاول أوّلًا ثمّ أتثبّت]]", "ألعب، أجرّب وأكتشف": "Play and learn [[ألعب وأتعلّم]]", "وضعيّات استكشافيّة، استنتاج وتدريبات للاختيار": "A lesson plan with choices",
    "الدرس": "Lesson", "التذكير": "Remember", "التمارين": "Exercises", "التصحيح": "Answers", "المحاكي": "Games", "مذكّرة العمل": "Lesson plan",
    "ما يجب أن أحفظه": "I remember [[أحفظ]]", "بطاقات الذاكرة": "Memory cards [[بطاقات الذاكرة]]", "أقرأ السؤال، أجيب في ذهني، ثمّ أضغط على البطاقة لأتحقّق.": "Read, think, then click the card. [[أقرأ، أفكّر، ثمّ أضغط على البطاقة]]", "أختبر ذاكرتي": "True or false? [[صحيح أم خطأ؟]]", "أتحقّق": "Check", "صحيح": "True", "خطأ": "False",
    "ممتاز يا بطل!": "Excellent!", "أحسنت، راجع ما بقي بالأحمر": "Good! Look at the red answers again. [[راجع ما بقي بالأحمر]]", "أعد قراءة الدرس وحاول من جديد": "Read the lesson and try again. [[أعد قراءة الدرس وحاول من جديد]]",
    "أطبع الورقة": "Print", "ورقة عمل:": "Worksheet:", "الاسم واللقب": "Name", "القسم": "Class", "الفراغ": "Gap", "أضغط على التمرين لأرى الإصلاح.": "Click an exercise to see the answers. [[أضغط على التمرين لأرى الإصلاح]]", "أفتح كلّ الإصلاح": "Show all answers",
    "مذكّرة عمل:": "Lesson plan:", "في كلّ مرحلة 3 أو 6 اقتراحات. أختار ما يناسب قسمي بالأرقام، وأعدّل أيّ نصّ بالضغط عليه، ثمّ أطبع. التعديلات للطباعة فقط ولا تُحفظ.": "Each stage has 3 or 6 ideas. Choose with the numbers, click a text to change it, then print. [[في كلّ مرحلة 3 أو 6 اقتراحات: أختار بالأرقام، أعدّل بالضغط على النصّ، ثمّ أطبع. التعديلات للطباعة فقط ولا تُحفظ.]]",
    "أظهر الإجابات": "Show answers", "أخفي الإجابات": "Hide answers", "اختيار سريع": "Quick choice", "أطبع المذكّرة": "Print the plan", "الفترة": "Period", "اليوم": "Day", "المحتوى": "Content", "كفاية المجال": "Domain competence", "كفاية المادّة": "Subject competence", "الهدف المميّز": "Specific objective", "هدف الحصّة": "Lesson objective", "التمشّي البيداغوجي": "Procedure",
    "المراحل": "Stages", "نشاط المعلّم": "Teacher", "نشاط المتعلّم": "Pupils", "المهارة المستهدفة": "Skill", "المهارة": "Skill", "الوسائل": "Materials", "اقتراحات": "Ideas:",
    "يطرح أسئلة قصيرة:": "Asks short questions:", "يقدّم وضعيّة ويحثّ على العمل الفرقي:": "Presents a situation, pupils work in groups:", "يطرح أسئلة لبناء القاعدة:": "Asks questions to build the rule:", "يقترح تمارين فرديّة:": "Gives practice:", "يقترح وضعيّة مركّبة:": "Gives a communication task:", "يقترح تمرينًا تقييميًّا:": "Gives a short test:",
    "نقل أثر التعلّم": "Use what we know", "حلّ المشكلات": "Solve a problem", "التشارك": "Work together", "التفاوض / بناء المعرفة": "Discuss and build the rule", "تعلّم كيفيّة التعلّم": "Learn to learn", "القدرة على الإنجاز الفردي": "Work alone", "الألواح": "Slates", "السبّورة + كرّاسات المحاولات": "Board + rough books", "الحوار / السبّورة": "Dialogue + board", "كرّاسات القسم": "Copybooks", "نسبة نجاح الدرس من خلال التمرين التقييمي": "Success rate in the test", "القرار البيداغوجي": "Decision",
    "أقرأ مع المؤشّر": "Read with the guide [[أقرأ مع المؤشّر]]", "سرعة القراءة": "Reading speed", "بطيئة": "Slow", "متوسّطة": "Medium", "سريعة": "Fast", "أبدأ": "Start", "أواصل": "Go on", "توقّف": "Stop", "أقرأ وحدي وأقيس سرعتي": "I read alone", "أختار السرعة ثمّ أقرأ بصوت مسموع مع الكلمة الملوّنة.": "Choose a speed, then read aloud with the coloured word. [[أختار السرعة ثمّ أقرأ بصوت مسموع]]", "أجرّب الآن وحدي.": "Now read alone. [[أقرأ الآن وحدي]]", "أتممت النصّ مع المؤشّر:": "You finished the text:",
    "توقّفت. أضغط على «أواصل» عندما أكون جاهزًا.": "Click “Go on” when you are ready.", "أقرأ بصوت مسموع، وأحترم علامات الوقف.": "Read aloud. Stop at each full stop. [[أتوقّف عند كلّ نقطة]]", "أقرأ النصّ كاملًا، ثمّ أضغط على «أتممت القراءة».": "Read all the text, then click “I finished”. [[أقرأ النصّ كاملًا ثمّ أضغط]]", "أتممت القراءة": "I finished", "انتهيت بسرعة كبيرة! هل قرأت النصّ كاملًا؟ أعيد المحاولة.": "That was very fast! Try again. [[سريع جدًّا! أعيد القراءة]]", "كلمة في الدقيقة. الأهمّ أن أفهم وأحترم الوقف.": "words a minute. Understanding is more important than speed. [[الفهم أهمّ من السرعة]]", "أقرأ النصّ قراءة معبّرة": "Read the text aloud [[أقرأ بصوت مسموع]]", "أجيب عن الأسئلة": "Answer the questions [[أجيب عن الأسئلة]]",
    "مشهد المحطّة": "Picture of the step", "محطّات الدرس مرتّبة من اليمين إلى اليسار": "The steps, from left to right", "السابق": "Back", "التالي": "Next", "أشاهد": "Watch", "من يجيب أسرع؟": "Quick questions [[أسئلة سريعة]]", "من جديد": "Play again", "أقرأ البطاقة وأختار صنفها.": "Read the card and choose its group. [[أقرأ البطاقة وأختار مجموعتها]]", "ليس هنا. أفكّر وأحاول من جديد.": "Not here. Try again. [[ليس هنا، أحاول من جديد]]", "صنّفت كلّ البطاقات!": "All the cards are in the right group!", "من المحاولة الأولى.": "right the first time.", "أحسنت:": "Well done:", "ليس هذا الجواب. أحاول مرّة أخرى.": "No. Try again. [[أحاول مرّة أخرى]]", "انتهت الأسئلة:": "Finished:", "السؤال التالي": "Next question", "أختار الجواب الصحيح.": "Choose the right answer. [[أختار الجواب الصحيح]]",
    "الخلاصة": "Remember", "كلمات أتعلّمها": "My words", "ألاحظ": "Look", "أحفظ وأتذكّر": "I remember", "أتدرّب:": "Practice:"
  };
  const RX = [[/التمرين (\d+):/g, "Exercise $1:"], [/قرأت (\d+) كلمة في (\d+) ثانية، أي نحو (\d+)/g, "You read $1 words in $2 seconds: about $3"], [/(\d+) كلمة\./g, "$1 words."], [/(\d+) من (\d+)/g, "$1 of $2"], [/ ← /g, " → "]];
  const K = Object.keys(DICO).sort((a, b) => b.length - a.length), AR = /[ء-ي]/, SKIP = ".topbar,footer,script,style,[lang=ar]", BR = /(\[\[[^\]]*\]\])/;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
  // une traduction peut contenir [[…]] : on ne retraduit jamais ce qui est entre crochets
  const one = t => { if (!AR.test(t)) return t; RX.forEach(([r, v]) => t = t.replace(r, v)); for (const k of K) if (t.includes(k)) return t.split(k).map(one).join(DICO[k]); return t; };
  const tr = t => AR.test(t) ? t.split(BR).map((x, i) => i % 2 ? x : one(x)).join("") : t;
  const typo = x => typeof x === "string" ? x.replace(/'/g, "’") : Array.isArray(x) ? x.map(typo) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, typo(v)])) : x;
  // كلمة إنجليزيّة داخل شرح عربي : معزولة وملوّنة
  const mixed = t => esc(t).replace(/[A-Za-z](?:[A-Za-z0-9’' ,.!?…+-]*[A-Za-z0-9!?’…])?/g, (m, i, s) => /&$/.test(s.slice(0, i)) ? m : `<bdi dir="ltr" class="en-k">${m}</bdi>`);
  const span = t => `<span class="en-ar" lang="ar" dir="rtl">${mixed(t)}</span>`, ar = t => `<p class="en-p" lang="ar" dir="rtl">${mixed(typo(t))}</p>`;
  const node = n => {
    if (n.nodeType === 3) {
      const p = n.parentElement; if (!p || p.closest(SKIP)) return; let t = tr(n.data);
      if (t.includes("[[")) {
        if (p.matches("option,text,title,textarea")) { if (p.matches("option") && !p.hasAttribute("value")) p.value = n.data; t = t.replace(/\[\[|\]\]/g, ""); if (AR.test(t)) p.lang = "ar"; n.data = t; return; }
        const h = document.createElement("template"); h.innerHTML = t.split(BR).map((x, i) => i % 2 ? span(x.slice(2, -2)) : esc(x)).join(""); n.replaceWith(h.content); return;
      }
      if (t !== n.data) n.data = t;
    } else if (n.nodeType === 1 && !n.closest(SKIP)) for (const a of ["aria-label", "data-l"]) { const v = n.getAttribute(a); if (v && AR.test(v)) n.setAttribute(a, tr(v).replace(/\s*\[\[[^\]]*\]\]/g, "")); }
  };
  const walk = r => { if (r.nodeType !== 1) return node(r); const w = document.createTreeWalker(r, 5), a = [r]; while (w.nextNode()) a.push(w.currentNode); a.forEach(node); };
  new MutationObserver(m => m.forEach(x => x.type === "childList" ? x.addedNodes.forEach(n => n.isConnected && walk(n)) : node(x.target))).observe(document.documentElement, {childList: true, subtree: true, characterData: true});

  document.head.insertAdjacentHTML("beforeend", `<style>
    .remember::before{content:"💡 Remember"}.remember .en-ar,.remember .en-k{color:inherit}.nass p{line-height:1.9}.eq{direction:ltr}.crumbs span{unicode-bidi:plaintext}
    .en-ar{display:inline-block;color:#7a4d00;font-weight:600;font-size:.86em;margin-inline-start:.4em}.en-k{color:#b32d66;font-weight:800}.en-p{color:#5a3a00;background:#fff8e3;border-radius:14px;padding:8px 16px;margin:10px 0}
    .l-hero .en-ar{display:block;margin:0}.a4 .top{height:auto;min-height:122px}.a4 .top h1{font-size:24px}#drt>div{min-width:0;overflow-wrap:anywhere}
    .dire{display:none;border:0;background:#efeaff;border-radius:50%;width:44px;height:44px;font-size:20px;cursor:pointer;vertical-align:middle;flex:none}.dire.l{width:auto;border-radius:99px;padding:0 18px;font-weight:800;color:var(--ink)}.voix .dire{display:inline-block}
    .pic{display:inline-grid;place-items:center;width:84px;height:84px;font-size:58px;line-height:1}.pic svg{width:100%;height:100%}
    .wgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}.wcard{background:#fff;border:3px solid #d7ecfa;border-radius:20px;padding:12px 8px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:4px}.wcard b{font-size:21px;line-height:1.3}.wcard .en-ar{margin:0}
    .tk{display:flex;align-items:flex-start;gap:10px;margin:10px 0}.tk .who{flex:none;min-width:108px;font-weight:800;border-radius:99px;padding:4px 12px;color:#fff;text-align:center}.tk details{flex:1;background:#f6faff;border:2px solid #c7daf0;border-radius:16px;padding:6px 14px}.tk summary{cursor:pointer;font-weight:700;font-size:20px}
    .rhy{background:#fff0f6;border-radius:18px;padding:12px 22px;font-size:21px;font-weight:700;line-height:1.8}.model{background:#eefaf4;border-radius:16px;padding:12px 18px}.gram{width:100%}.gram td{font-weight:700}
    .hop{animation:enh .45s ease-in-out infinite alternate}@keyframes enh{to{transform:translateY(-9px)}}.mouth{transform-box:fill-box;transform-origin:center}.hop .mouth{animation:enm .2s linear infinite alternate}@keyframes enm{to{transform:scaleY(3)}}
    .bub{background:#fff;border:4px solid var(--ink);border-radius:22px;padding:12px 18px;margin:12px 0;min-height:76px;text-align:center;font-size:22px;font-weight:800}.bub .en-ar{display:block;margin:0}
    .sky{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 8px;background:linear-gradient(#bfe8ff,#f2fbff);border-radius:18px;padding:20px 8px 26px}
    .bal{border:0;min-width:0;width:100%;background:none;cursor:pointer;padding:0;display:grid;place-items:center;animation:enb 3s ease-in-out infinite alternate}.bal:nth-child(2n){animation-duration:3.7s}.bal i{font-style:normal;display:grid;place-items:center;width:min(100%,124px);aspect-ratio:8/9;border-radius:50% 50% 48% 48%/56% 56% 44% 44%;background:radial-gradient(circle at 35% 25%,#fff 0 8%,transparent 26%),var(--b);box-shadow:inset -10px -12px 0 rgba(0,0,0,.09)}.bal .pic{width:58%;height:auto;aspect-ratio:1;font-size:clamp(28px,7vw,46px);background:rgba(255,255,255,.88);border-radius:50%;padding:8px}
    .bal::after{content:"";width:3px;height:26px;background:#8a83a3}.bal.pop0{animation:enp .4s forwards;pointer-events:none}.bal.no,.tile.no{animation:ens .4s}@keyframes enb{to{transform:translateY(-12px)}}@keyframes enp{40%{transform:scale(1.25)}to{transform:scale(0);opacity:0}}@keyframes ens{25%,75%{translate:7px 0}50%{translate:-7px 0}}
    .slots2{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:10px 0;min-height:56px}.slots2 span{width:46px;height:54px;display:grid;place-items:center;border-radius:12px;border:3px dashed #b9b0d6;background:#fff;font-size:28px;font-weight:800}.slots2 span.f{border-style:solid;border-color:#2ec4a6;background:#e2f8f1;animation:enq .25s}.slots2 span.sp{border:0;background:none;width:16px}@keyframes enq{from{transform:scale(.3)}}
    .tile{font:inherit;font-weight:800;font-size:22px;min-width:50px;min-height:50px;border:3px solid var(--ink);border-radius:14px;background:#ffe27a;color:var(--ink);cursor:pointer;padding:2px 14px}.tile:disabled{opacity:.25;cursor:default}
    .trn{display:flex;flex-wrap:wrap;align-items:flex-end;gap:6px;min-height:92px;border-bottom:8px dashed #8a83a3;padding:8px 4px;background:linear-gradient(#e3f5ff,#fff);border-radius:16px 16px 0 0;transition:transform 1.6s ease-in,opacity .4s 1.3s}.trn .loc{font-size:60px;line-height:1.1}.trn .wag{background:var(--w);color:#fff;font-weight:800;font-size:21px;border-radius:10px 10px 4px 4px;padding:10px 14px;position:relative;margin-bottom:12px;animation:enq .3s}.trn .wag::after{content:"";position:absolute;left:12px;right:12px;bottom:-11px;height:14px;background:radial-gradient(circle at 7px 7px,#2b2350 6px,transparent 7px) left/14px 14px no-repeat,radial-gradient(circle at 7px 7px,#2b2350 6px,transparent 7px) right/14px 14px no-repeat}.trn.go{transform:translateX(-110%);opacity:0}.trw{overflow:hidden}
    @media (max-width:560px){.tk{flex-wrap:wrap}.tk details{flex:1 1 200px}.wgrid{grid-template-columns:1fr 1fr}}
    @media (prefers-reduced-motion:reduce){.bal,.hop,.hop .mouth{animation:none}}
  </style>`);
  addEventListener("DOMContentLoaded", () => {
    const D = document, s = D.documentElement.style, by = "By Rim Dridi"; s.setProperty("--teacher", '"Rim Dridi"'); s.setProperty("--by", `"${by}"`);
    D.title = D.title.replace(/ – [^–]*[ء-ي][^–]*$/, ""); const a = D.querySelector("meta[name=author]"); if (a) a.content = "Rim Dridi";
    if (window.UI) D.head.append(Object.assign(D.createElement("style"), {textContent: `@page{@bottom-center{content:"${by} · Bilel Primary School – El Menzah 6"}}`}));
    D.querySelectorAll(".topbar,footer").forEach(e => { e.lang = "ar"; e.dir = "rtl"; });
  });

  // voix anglaise de l'appareil ; sans voix, les jeux passent à l'écrit
  const syn = window.speechSynthesis; let voice, tk = 0;
  const find = () => { const v = syn.getVoices().filter(v => /^en/i.test(v.lang)); voice = v.find(x => /GB/i.test(x.lang)) || v[0]; document.documentElement.classList.toggle("voix", !!voice); };
  if (syn) { find(); syn.addEventListener?.("voiceschanged", find); }
  // speak(texte, fin, ton) : appelle fin() une seule fois, même si la voix se bloque
  const speak = (t, end, pitch = 1) => {
    const k = ++tk; let done = 0; const fin = () => { if (done || k !== tk) return; done = 1; end?.(); }, len = 900 + t.length * 85;
    if (voice) { syn.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = voice; u.lang = voice.lang; u.rate = .8; u.pitch = pitch; u.onend = fin; syn.speak(u); setTimeout(fin, len * 2.5); } else setTimeout(fin, len);
  };
  const hush = () => { tk++; if (voice) syn.cancel(); };
  addEventListener("click", e => { const b = e.target.closest?.(".dire"); if (b) speak(b.dataset.t); });
  const dire = (t, label) => `<button type="button" class="dire${label ? " l" : ""}" data-t="${esc(t)}" aria-label="Listen: ${esc(t.slice(0, 40))}">🔊${label ? " " + label : ""}</button>`;

  // ---------- صور ----------
  const I = "#2b2350", svg = g => `<svg viewBox="0 0 100 100" aria-hidden="true">${g}</svg>`, B = (d, f, w = 4) => `<path d="${d}" fill="${f}" stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const clock = (h, m) => { const a = (deg, r) => `${50 + r * Math.sin(deg * Math.PI / 180)} ${50 - r * Math.cos(deg * Math.PI / 180)}`; return svg(`<circle cx="50" cy="50" r="45" fill="#fff" stroke="${I}" stroke-width="5"/>${[...Array(12)].map((_, i) => { const x = 50 + 35 * Math.sin((i + 1) * Math.PI / 6), y = 50 - 35 * Math.cos((i + 1) * Math.PI / 6); return `<text x="${x}" y="${y + 4}" font-size="11" font-weight="700" text-anchor="middle" fill="${I}">${i + 1}</text>`; }).join("")}<path d="M50 50L${a(m * 6, 30)}" stroke="#3a86ff" stroke-width="4" stroke-linecap="round"/><path d="M50 50L${a(h % 12 * 30 + m / 2, 19)}" stroke="#e34f4f" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="${I}"/>`); };
  const spot = {head: [50, 17, 15], shoulder: [36, 38, 9], arm: [27, 49, 11], hand: [21, 62, 8], fingers: [19, 66, 7], leg: [43, 76, 13], knee: [43, 77, 7], foot: [40, 94, 8], toes: [35, 95, 6], body: [50, 52, 40]};
  const kid = (h = 1, w = 1, c = "#3a86ff") => `<g transform="translate(50 98) scale(${w} ${h}) translate(-50 -98)"><path d="M43 62V92h-6M57 62V92h6" stroke="#2f4f8f" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M37 38L22 62M63 38L78 62" stroke="#e8b48c" stroke-width="8" stroke-linecap="round"/><path d="M36 34h28l3 32H33Z" fill="${c}"/><circle cx="50" cy="18" r="14" fill="#f0c19c"/><path d="M36 17q1-15 14-15t14 15q-14-9-28 0Z" fill="#4a2f1a"/><circle cx="45" cy="19" r="1.800" fill="${I}"/><circle cx="55" cy="19" r="1.800" fill="${I}"/><path d="M45 25q5 4 10 0" stroke="${I}" stroke-width="1.800" fill="none"/></g>`;
  const box = `<path d="M18 46h64v40H18Z" fill="#ffc27a" stroke="${I}" stroke-width="4"/>`, ball = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e34f4f" stroke="${I}" stroke-width="4"/>`, bld = (x, c) => `<path d="M${x} 82V44h24v38Z" fill="${c}" stroke="${I}" stroke-width="3"/>`;
  const X = {
    eraser: B("M14 62L52 30l34 20-38 32Z", "#ff9fb8") + B("M14 62l20-17 34 20-20 17Z", "#5aa9ff"), pencilcase: B("M12 34h76q6 16 0 34H12q-6-18 0-34Z", "#7c5cff") + B("M16 44h66", "none") + `<circle cx="80" cy="44" r="5" fill="#ffc93c"/>`,
    desk: B("M8 36h84v10H8Z", "#d99a5b") + B("M16 46v44M84 46v44M56 46h28v22H56Z", "#f0c78e"), blackboard: B("M8 16h84v54H8Z", "#1f6f5c") + `<text x="50" y="50" font-size="24" fill="#fff" text-anchor="middle">Aa</text>` + B("M30 70l-8 22M70 70l8 22", "none"),
    window: B("M20 12h60v76H20Z", "#bfe3ff") + B("M50 12v76M20 50h60", "none"), chair: B("M30 10v80M30 52h38v38M30 14h8v36", "none", 7), table: B("M6 40h88v10H6Z", "#c98a4c") + B("M18 50v40M82 50v40", "none", 7), ruler: B("M8 40h84v22H8Z", "#ffd76a") + B("M20 40v10M32 40v7M44 40v10M56 40v7M68 40v10M80 40v7", "none", 3), notebook: B("M22 10h58v80H22Z", "#5aa9ff") + B("M32 10v80M14 24h14M14 42h14M14 60h14M14 78h14M44 30h26M44 44h26", "none"),
    fridge: B("M26 6h48v84H26Z", "#e9f3fb") + B("M26 36h48M34 18v10M34 46v18", "none"), cooker: B("M18 28h64v62H18Z", "#eceaf5") + B("M30 52h40v28H30Z", "#4a4566") + B("M24 22h20M56 22h20", "none", 6) + `<g fill="#e34f4f"><circle cx="32" cy="40" r="4"/><circle cx="50" cy="40" r="4"/><circle cx="68" cy="40" r="4"/></g>`, carpet: B("M18 34h64l12 40H6Z", "#d6457f") + B("M28 42h44l6 24H22Z", "#ffc93c"),
    pullover: B("M34 16l-24 14 8 26 12-5v35h40V51l12 5 8-26-24-14q-16 12-32 0Z", "#ff9f1c") + B("M31 60h38M31 70h38", "none", 3), jacket: B("M34 14l-22 14 6 34 12-3v28h40V59l12 3 6-34-22-14-16 14Z", "#a8703f") + B("M50 28v58", "none"), skirt: B("M34 20h32l20 62H14Z", "#d6457f") + B("M34 30h32M42 32l-8 48M58 32l8 48", "none", 3), shirt: B("M34 14l-24 14 8 24 12-5v41h40V47l12 5 8-24-24-14-16 12Z", "#fff") + B("M50 26v60M34 14l8 18 8-6 8 6 8-18", "none", 3) + `<g fill="${I}"><circle cx="55" cy="44" r="2"/><circle cx="55" cy="58" r="2"/><circle cx="55" cy="72" r="2"/></g>`,
    doll: B("M30 92l10-40h20l10 40Z", "#ff8fb8") + B("M40 56L20 70M60 56l20 14", "none", 6) + `<circle cx="50" cy="32" r="19" fill="#f0c19c" stroke="${I}" stroke-width="3"/><path d="M30 34q0-24 20-24t20 24q-10-12-20-12T30 34Z" fill="#c9571f"/><circle cx="26" cy="40" r="7" fill="#c9571f"/><circle cx="74" cy="40" r="7" fill="#c9571f"/><circle cx="43" cy="34" r="2.500" fill="${I}"/><circle cx="57" cy="34" r="2.500" fill="${I}"/><path d="M44 42q6 4 12 0" stroke="${I}" stroke-width="2" fill="none"/>`,
    kite: B("M50 6L80 38 50 74 20 38Z", "#ffc93c") + B("M50 6v68M20 38h60", "none", 3) + B("M50 74q14 8 2 14t6 8", "none", 3), yoyo: B("M50 6v42", "none", 3) + `<circle cx="50" cy="64" r="27" fill="#e34f4f" stroke="${I}" stroke-width="4"/><circle cx="50" cy="64" r="12" fill="#ffc93c"/>`, zip: B("M30 6h40v88H30Z", "#8fc4ff") + `<path d="M50 40v54" stroke="${I}" stroke-width="8" stroke-dasharray="4 4"/><path d="M34 6l16 34L66 6Z" fill="#fff" stroke="${I}" stroke-width="3"/>` + B("M44 36h12v14l-6 14-6-14Z", "#ffc93c", 3),
    peas: B("M6 40q44 50 88 0-6 48-44 48T6 40Z", "#5fb84a") + `<g fill="#a8e07a" stroke="${I}" stroke-width="3"><circle cx="26" cy="54" r="9"/><circle cx="42" cy="62" r="10"/><circle cx="60" cy="62" r="10"/><circle cx="76" cy="54" r="9"/></g>`,
    vase: B("M36 10h28q-2 14 2 20 16 14 12 34-4 20-14 26H36Q26 84 22 64q-4-20 12-34 4-6 2-20Z", "#5aa9ff") + B("M24 56h52", "none", 3), cupboard: B("M16 8h68v84H16Z", "#d99a5b") + B("M50 8v84M43 48v8M57 48v8", "none"), trousers: B("M30 10h40l8 82H56L50 40 44 92H22Z", "#a8703f") + B("M31 20h38", "none", 3), hair: `<path d="M22 92Q12 10 50 10t28 82H64V46q-14-2-20-12-2 10-10 14v44Z" fill="#8a4b1f" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`, near: B("M8 50h34M30 38l14 12-14 12", "none", 6) + `<circle cx="64" cy="50" r="17" fill="#e34f4f" stroke="${I}" stroke-width="4"/>`, far: B("M4 50h26M20 40l12 10-12 10", "none", 6) + `<path d="M38 50h34" stroke="${I}" stroke-width="4" stroke-dasharray="3 7"/><circle cx="85" cy="50" r="10" fill="#e34f4f" stroke="${I}" stroke-width="4"/>`,
    playground: B("M14 88L30 26h44l14 62", "none", 5) + B("M40 26v38h20V26", "none", 3) + B("M36 64h28", "none", 7), post: B("M24 22q26-18 52 0v64H24Z", "#e34f4f") + B("M34 40h32", "none", 6) + `<path d="M36 54h28v18H36Zl14 10 14-10" fill="#fff" stroke="${I}" stroke-width="3"/>`
  };
  const P = {in: `<path d="M18 26h64v60H18Z" fill="#fff3df"/>` + ball(50, 68) + `<path d="M18 26v60h64V26" fill="none" stroke="#c97a1c" stroke-width="8" stroke-linejoin="round"/>`, on: box + ball(50, 31), under: B("M10 30h80v10H10ZM18 40v50M82 40v50", "#d99a5b") + ball(50, 76), "next to": `<g transform="translate(-14 0)">${box.replace("h64", "h46").replace("H18Z", "H18Z")}</g>` + ball(82, 73), between: bld(4, "#bfe3ff") + bld(72, "#ffd76a") + ball(50, 69), left: B("M92 38H44V18L8 50l36 32V62h48Z", "#3a86ff"), right: B("M8 38h48V18l36 32-36 32V62H8Z", "#2ec4a6")};
  const SH = {circle: `<circle cx="50" cy="50" r="38" fill="#3a86ff"/>`, square: `<path d="M16 16h68v68H16Z" fill="#2ec4a6"/>`, triangle: `<path d="M50 12L90 84H10Z" fill="#ff9f1c"/>`, rectangle: `<path d="M6 28h88v46H6Z" fill="#d6457f"/>`};
  const FL = {tn: `<path d="M4 20h92v60H4Z" fill="#e70013"/><circle cx="50" cy="50" r="18" fill="#fff"/><circle cx="51" cy="50" r="13" fill="#e70013"/><circle cx="55" cy="50" r="10.500" fill="#fff"/><path transform="translate(55 50) rotate(-90)" d="M0-8L1.900-2.500 7.600-2.500 3-1 4.700 6.500 0 3-4.700 6.500-3-1-7.600-2.500-1.900-2.500Z" fill="#e70013"/>`, en: `<path d="M4 20h92v60H4Z" fill="#fff"/><path d="M50 20v60M4 50h92" stroke="#d0142c" stroke-width="13"/>`, fr: `<path d="M4 20h31v60H4Z" fill="#1f3a93"/><path d="M35 20h30v60H35Z" fill="#fff"/><path d="M65 20h31v60H65Z" fill="#e1000f"/>`, it: `<path d="M4 20h31v60H4Z" fill="#009246"/><path d="M35 20h30v60H35Z" fill="#fff"/><path d="M65 20h31v60H65Z" fill="#ce2b37"/>`};
  const pic = k => { const [t, ...r] = k.split(":"), v = r.join(":"); if (!v) return `<span class="pic" aria-hidden="true">${k}</span>`;
    const g = {c: () => svg(`<path d="M50 8C66 32 82 46 82 64a32 28 0 0 1-64 0C18 46 34 32 50 8Z" fill="${v}" stroke="${I}" stroke-width="4"/>`), t: () => clock(...v.split(":").map(Number)), n: () => svg(`<circle cx="50" cy="50" r="44" fill="#fff6d8" stroke="#ffc93c" stroke-width="6"/><text x="50" y="${v.length > 2 ? 62 : 66}" font-size="${v.length > 2 ? 34 : 46}" font-weight="800" text-anchor="middle" fill="${I}">${v}</text>`),
      s: () => svg(SH[v]), f: () => svg(FL[v]), x: () => svg(X[v]), p: () => svg(P[v]), b: () => svg(kid() + (v === "body" ? "" : `<circle cx="${spot[v][0]}" cy="${spot[v][1]}" r="${spot[v][2]}" fill="#ffc93c" fill-opacity=".35" stroke="#e34f4f" stroke-width="4"/>`)),
      q: () => svg({tall: kid(1, .9), short: kid(.55, .8, "#2ec4a6"), slim: kid(.9, .55, "#7c5cff"), big: kid(.95, 1.25, "#ff9f1c")}[v])}[t]; return `<span class="pic">${g()}</span>`; };

  // ---------- درس كامل من محتوى قصير ----------
  const WHO = {Yasmine: ["#d6457f", "#3b2416", 1.35], Adam: ["#3a86ff", "#2b1d12", 1.15], Lina: ["#7c5cff", "#7a4a22", 1.4], Sam: ["#1f8f79", "#c98a3a", 1.1], Teacher: ["#b35a00", "#3b2416", 1], Mum: ["#a83279", "#4a2f1a", 1.05], Dad: ["#2f4f8f", "#2b1d12", .7], Grandma: ["#6b5a8e", "#cfcbd8", .95], Seller: ["#14735f", "#2b1d12", .75]};
  const col = w => (WHO[w] || ["#5d557e"])[0], mix = (a, s = 3) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const toks = s => s.split(" ");
  const jumble = s => { let m = mix(toks(s), s.length); if (m.join() === toks(s).join()) m = m.reverse(); return m.join(" / "); };
  const lesson = o => {
    o = typo(o); const n = {title: o.text.t, short: o.text.t, parts: o.text.parts.map((p, i) => [["Part one", "Part two", "Part three"][i], p]), qa: o.text.qa}, long = o.say.map(s => s[1]).filter(s => toks(s).length > 2), W = o.words;
    const say = l => `<div class="tk"><span class="who" style="background:${col(l[0])}">${l[0]}</span><details><summary>${esc(l[1])}</summary>${span(l[2])}</details>${dire(l[1])}</div>`;
    return {...o, short: o.t, nass: n, sheets: [["My words and sentences", "fiche-1.html"], ["Exercise sheet", "fiche-2.html"], ["Reading sheet", "fiche-3.html"]],
      cours: [
        ["Look and listen [[أنظر وأسمع]]", QR.card([["My book", `<b>${o.book || "Prime English"}</b>, page${/\D/.test(o.p) ? "s" : ""} ${o.p}`], ["Unit", o.u], ["Lesson", o.n ? `${o.n}. ${o.t}` : o.t]]) + ar("أفتح كتابي على الصفحة المذكورة وأشاهد الصور. ثمّ أقرأ هذا الحوار: أضغط على الجملة لأرى معناها، وعلى 🔊 لأسمعها.") + o.talk.map(say).join("")],
        ["New words [[كلمات جديدة]]", ar("أنظر إلى الصورة، أسمع الكلمة، وأعيدها بصوت مسموع ثلاث مرّات.") + `<div class="wgrid">${W.map(w => `<div class="wcard">${pic(w[0])}<b>${esc(w[1])}</b>${span(w[2])}${dire(w[1])}</div>`).join("")}</div>`],
        [`Grammar: ${o.gram[0]} [[القاعدة]]`, `<div class="vocw"><table class="tbl gram">${o.gram[1].map((r, i) => `<tr>${r.map(c => i ? `<td>${c}</td>` : `<th>${c}</th>`).join("")}</tr>`).join("")}</table></div>` + ar(o.gram[2])],
        [`Read: ${n.title} [[أقرأ وأفهم]]`, ar("أقرأ النصّ مرّتين: مرّة في صمت، ومرّة بصوت مسموع. ثمّ أجيب، وأضغط على السؤال لأرى الجواب.") + dire(o.text.parts.join(" "), "Listen to the text") + QR.text(n) + QR.qa(n.qa.map(([q, a], i) => [`${i + 1}. ${q}`, a]))],
        ["Say it well [[أنطق جيّدًا]]", ar(o.sound[0]) + `<table class="tbl gram"><tr><th colspan="2">Same sound? [[نفس الصوت؟]]</th><th></th></tr>${o.sound[1].map(([a, b, s]) => `<tr><td>${a} ${dire(a)}</td><td>${b} ${dire(b)}</td><td>${s ? "= same" : "≠ different"}</td></tr>`).join("")}</table><p><b>A little rhyme</b> ${span("أنشودة قصيرة: أصفّق مع الإيقاع")} ${dire(o.rhyme.join(". "))}</p><p class="rhy">${o.rhyme.map(esc).join("<br>")}</p>`],
        ["Speak and write [[أتكلّم وأكتب]]", ar("أعمل مع زميلي: واحد يسأل والآخر يجيب عن نفسه، ثمّ نتبادل الأدوار.") + `<table class="tbl gram"><tr><th>I ask [[أسأل]]</th><th>You answer [[تجيب]]</th></tr>${o.pair.map(([q, a]) => `<tr><td>${esc(q)} ${dire(q)}</td><td>${esc(a)}</td></tr>`).join("")}</table><p><b>${esc(o.write[0])}</b></p>${ar(o.write[1])}<div class="model"><b>Example</b> ${span("مثال")}<br>${esc(o.write[2])}</div>`]],
      simT: "I can say [[أستطيع أن أقول]]", stepsT: "I can say", steps: o.say.map(([e, t, a], i) => ({e, d: "", t, x: `[[${a}]]`, bg: o.bgs?.[i] || o.bg || "school"})), long,
      sort: {t: `${o.sort[0]} [[أصنّف البطاقات]]`, bins: o.sort[1], items: o.sort[2]}, words: W.slice(0, 6).map(w => [w[1], `[[${w[2]}]]`]), pics: W,
      recap: {points: o.points, quiz: o.quiz, cards: [...W.slice(-3).map(w => [`Say it in English: [[${w[2]}]]`, w[1]]), ...o.pair]},
      memo: [o.say[0][1], o.say[1][1]],
      exercises: [
        {type: "match", title: "Match the word and its meaning [[أصل الكلمة بمعناها]]", items: [0, 2, 4].map(i => [W[i][1], `[[${W[i][2]}]]`])},
        {type: "order", title: "Put the dialogue in order [[أرتّب الحوار]]", items: o.talk.slice(0, 4).map(l => `${l[0]}: ${l[1]}`)},
        {type: "fill", title: "Complete the sentences [[أكمل الجمل]]", items: o.fill},
        {type: "tf", title: `True or false? Read “${n.title}” [[أقرأ النصّ ثمّ أجيب: صحيح أم خطأ؟]]`, items: o.tf},
        {type: "mcq", title: "Choose the right answer [[أختار الجواب الصحيح]]", items: o.mcq.map(([q, opts, a, why]) => ({q, opts, a, why}))},
        {type: "open", title: "Write [[أكتب]]", items: [[`Answer: ${o.pair[0][0]}`, `Example: ${o.pair[0][1]}`], [`Put the words in order: ${jumble(long[0])}`, long[0]], [`${o.write[0]} [[${o.write[1]}]]`, `Example: ${o.write[2]}`]]}]};
  };
  const fiche = o => typo({names: {rev: "Warm-up", explore: "Discovery", conclude: "Rule", practice: "Practice", integ: "Communication", assess: "Test"}, ...o});

  // ---------- ألعاب ----------
  const rnd = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const again = '<button type="button" class="btn small blue" data-new="1">🔄 Play again</button>';
  const head = (w, x, big) => { const [c, h] = WHO[w] || ["#5d557e", "#3b2416"], girl = /Yasmine|Lina|Teacher|Mum|Grandma/.test(w); return `<g transform="translate(${x} 0)"><g class="act" data-w="${w}"><g transform="translate(0 300) scale(${big ? 1.12 : 1}) translate(0 -300)">${girl ? `<path d="M-44 168q-4-58 44-58t44 58q2 36-10 52h-68q-12-16-10-52Z" fill="${h}"/>` : ""}<path d="M-62 320q0-88 62-88t62 88Z" fill="${c}"/><rect x="-11" y="206" width="22" height="34" fill="#dda37c"/><circle cy="172" r="40" fill="#f0c19c"/><path d="M-41 168q2-46 41-46t41 46q-16-24-41-24t-41 24Z" fill="${h}"/><circle cx="-14" cy="172" r="4.500" fill="${I}"/><circle cx="14" cy="172" r="4.500" fill="${I}"/><ellipse class="mouth" cy="193" rx="10" ry="3" fill="#b03a48"/></g></g><rect x="-58" y="284" width="116" height="30" rx="15" fill="#fff" stroke="${c}" stroke-width="3"/><text y="306" font-size="20" font-weight="800" text-anchor="middle" fill="${I}">${w}</text></g>`; };
  const talkGame = box => {
    const L = window.LESSON, T = L.talk, who = [...new Set(T.map(l => l[0]))], $ = s => box.querySelector(s); let i = -1, me = "", run = 0;
    box.insertAdjacentHTML("beforeend", `<h2>Play the dialogue [[أمثّل الحوار]]</h2><div class="stage" id="ent"><svg viewBox="0 0 900 320" role="img" aria-label="${who.join(" and ")} are talking"><rect width="900" height="320" fill="#cbeaff"/>${(DR.BG[L.bg] || DR.BG.school)()}${who.map((w, k) => head(w, 900 * (k + 1) / (who.length + 1), /Mum|Dad|Teacher|Grandma|Seller/.test(w))).join("")}</svg><div class="bub" aria-live="polite"></div>
      <div class="ctrl"><button type="button" class="btn small" data-r="">▶ Listen</button>${who.slice(0, 3).map(w => `<button type="button" class="btn small alt" data-r="${w}">🎭 I am ${w}</button>`).join("")}<button type="button" class="btn small mint" id="enk" hidden>✔ I said it</button></div></div>`);
    const act = w => box.querySelectorAll("#ent .act").forEach(g => g.classList.toggle("hop", g.dataset.w === w)), bub = h => $("#ent .bub").innerHTML = h, key = $("#enk");
    const rest = () => { run = 0; act(""); key.hidden = true; };
    const next = () => { key.hidden = true; if (++i >= T.length) { rest(); return bub(`🏆 Well done! ${span("أحسنت! أختار دورًا آخر وأعيد")}`); }
      const [w, t, a] = T[i], mine = w === me, r = run; act(w); bub(`${mine ? "🎤 Your turn, say: " : ""}${esc(t)}${span(a)}`); if (mine) key.hidden = false; else speak(t, () => r === run && setTimeout(() => r === run && next(), 500), (WHO[w] || [])[2]); };
    key.onclick = next; bub(`Choose: listen, or play a role. ${span("أختار: أسمع الحوار، أو أمثّل دورًا")}`);
    box.querySelectorAll("#ent [data-r]").forEach(b => b.onclick = () => { me = b.dataset.r; i = -1; run = Date.now() + Math.random(); hush(); next(); });
  };
  const balloons = box => {
    const W = window.LESSON.pics, C = ["#ff8f8f", "#8fc4ff", "#8fe3c8", "#ffd36b", "#c9b5ff", "#ffb3d6"], $ = s => box.querySelector(s); let set, z, ok, first;
    box.insertAdjacentHTML("beforeend", `<h2>Listen and pop the balloon [[أسمع وأفرقع البالون]]</h2><div class="stage" id="enb"><p class="feedback" id="ebq"></p><div class="sky"></div><div class="say" id="ebm" aria-live="polite"></div></div>`);
    const say = h => $("#ebm").innerHTML = h, word = () => W[z[0]][1];
    const ask = (go = true) => { first = true; $("#ebq").innerHTML = voice ? `${dire(word(), "Listen")} <button type="button" class="btn small alt" data-see="1">👀 Read the word</button>` : `Find: <span class="k">${esc(word())}</span>`; if (voice && go) speak(word()); };
    const start = go => { set = rnd(W.map((_, i) => i)).slice(0, 6); z = rnd(set); ok = 0; $("#enb .sky").innerHTML = set.map((k, i) => `<button type="button" class="bal" data-k="${k}" style="--b:${C[i]}" aria-label="${esc(W[k][2])}"><i>${pic(W[k][0])}</i></button>`).join(""); box.querySelectorAll("#enb .bal").forEach(b => b.lang = "ar"); say(`Find the right picture. ${span("أجد الصورة المناسبة للكلمة")}`); ask(go); };
    $("#enb").onclick = e => { const b = e.target.closest("button"); if (!b || b.matches(".dire")) return; if (b.dataset.new) return start(true); if (b.dataset.see) { b.outerHTML = `<span class="k">${esc(word())}</span>`; return; } if (!b.dataset.k) return;
      if (+b.dataset.k !== z[0]) { first = false; b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); return say(`❌ No, this is: ${esc(W[b.dataset.k][1])}. Try again.`); }
      if (first) ok++; b.classList.add("pop0"); b.disabled = true; const w = W[z.shift()]; say(z.length ? `✅ ${esc(w[1])} ${span(w[2])}` : `🏆 All the balloons! ${ok} of 6 right the first time.`); if (z.length) ask(); else $("#ebq").innerHTML = again; };
    start(false);
  };
  const speller = box => {
    const W = window.LESSON.pics.filter(w => /^[A-Za-z][A-Za-z ’-]{1,13}$/.test(w[1])), $ = s => box.querySelector(s), ch = c => /[A-Za-z]/.test(c); if (W.length < 3) return; let z, w, at, n;
    box.insertAdjacentHTML("beforeend", `<h2>Build the word [[أركّب الكلمة]]</h2><div class="stage" id="ens" style="text-align:center"><div id="esp"></div><div class="slots2" dir="ltr"></div><div class="ctrl" id="est"></div><div class="say" id="esm" aria-live="polite"></div></div>`);
    const say = h => $("#esm").innerHTML = h, skip = () => { while (at < w[1].length && !ch(w[1][at])) at++; };
    const draw = () => $("#ens .slots2").innerHTML = [...w[1]].map((c, i) => ch(c) ? `<span class="${i < at ? "f" : ""}">${i < at ? c : ""}</span>` : `<span class="sp">${c.trim()}</span>`).join("");
    const ask = () => { w = W[z[0]]; at = 0; skip(); $("#esp").innerHTML = `${pic(w[0])}<br>${span(w[2])} ${dire(w[1])}`; draw(); $("#est").innerHTML = rnd([...w[1]].filter(ch)).map(c => `<button type="button" class="tile">${c}</button>`).join(""); };
    const start = () => { z = rnd(W.map((_, i) => i)).slice(0, W.length < 6 ? 3 : 6); n = z.length; say(`Click the letters in order. ${span("أضغط على الحروف بالترتيب")}`); ask(); };
    $("#est").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.new) return start();
      if (b.textContent !== w[1][at]) { b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); return say(`❌ Not “${b.textContent}”. Try again.`); }
      b.disabled = true; at++; skip(); draw(); if (at < w[1].length) return say(`Good! ${span("أواصل")}`);
      speak(w[1]); z.shift(); say(`${z.length ? "✅" : "🏆"} ${esc(w[1])} ${span(w[2])}`); const d = z.length; $("#est").innerHTML = d ? `<button type="button" class="btn small blue" data-go="1">Next word (${n - d} of ${n})</button>` : again; if (d) $("#est [data-go]").onclick = ev => { ev.stopPropagation(); ask(); say(`Click the letters in order. ${span("أضغط على الحروف بالترتيب")}`); }; };
    start();
  };
  const train = box => {
    const S = window.LESSON.long, AR2 = Object.fromEntries(window.LESSON.say.map(s => [s[1], s[2]])), C = ["#3a86ff", "#d6457f", "#1f8f79", "#b35a00", "#7c5cff"], $ = s => box.querySelector(s); let z, s, at, n;
    box.insertAdjacentHTML("beforeend", `<h2>The sentence train [[قطار الجملة]]</h2><div class="stage" id="enr"><p class="feedback" id="erq"></p><div class="trw"><div class="trn" dir="ltr"></div></div><div class="ctrl" id="ert"></div><div class="say" id="erm" aria-live="polite"></div></div>`);
    const say = h => $("#erm").innerHTML = h, T = $("#enr .trn");
    const ask = () => { s = toks(S[z[0]]); at = 0; $("#erq").innerHTML = span(AR2[S[z[0]]]); T.style.transition = "none"; T.classList.remove("go"); void T.offsetWidth; T.style.transition = ""; T.innerHTML = '<span class="loc" aria-hidden="true">🚂</span>'; $("#ert").innerHTML = rnd(s).map(w => `<button type="button" class="tile">${esc(w)}</button>`).join(""); };
    const start = () => { z = rnd(S.map((_, i) => i)); n = z.length; say(`Put the words in order. ${span("أرتّب الكلمات لأكوّن الجملة")}`); ask(); };
    $("#ert").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.new) return start(); if (b.dataset.go) { say("The next train is here!"); return ask(); }
      if (b.textContent !== s[at]) { b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); return say(`❌ Not this word. ${span("ليست هذه الكلمة الآن")}`); }
      b.disabled = true; T.insertAdjacentHTML("beforeend", `<span class="wag" style="--w:${C[at % 5]}">${esc(s[at])}</span>`); if (++at < s.length) return say(`Good! ${span("أواصل")}`);
      const t = S[z.shift()]; speak(t); say(`${z.length ? "✅" : "🏆"} ${esc(t)}`); setTimeout(() => at >= s.length && T.classList.add("go"), 1400); $("#ert").innerHTML = z.length ? `<button type="button" class="btn small blue" data-go="1">Next train (${n - z.length} of ${n})</button>` : again; };
    start();
  };
  // «كتابي صفحة بصفحة» : أسئلة قصيرة على ترتيب أجزاء الكتاب
  const book = box => {
    const D = window.LESSON.drill, $ = s => box.querySelector(s); if (!D) return; let k = 0, i = 0, ok = 0, first = true, done = {};
    box.insertAdjacentHTML("beforeend", `<h2>My book, page by page [[كتابي صفحة بصفحة]]</h2><div class="stage" id="enk5"><div class="ctrl" role="group" aria-label="Parts"></div><div style="text-align:center" id="ekp"></div><p class="feedback" id="ekq"></p><div class="ctrl" id="eko"></div><div class="say" id="ekm" aria-live="polite"></div></div>`);
    const say = h => $("#ekm").innerHTML = h, Q = () => D[k][2], tabs = () => $("#enk5 [role=group]").innerHTML = D.map(([c, p], j) => `<button type="button" class="btn small ${j === k ? "" : "alt"}" data-k="${j}" aria-pressed="${j === k}">${done[j] ? "⭐ " : ""}${esc(c)} · p. ${p}</button>`).join("");
    const ask = () => { first = true; const [e, q, o] = Q()[i]; $("#ekp").innerHTML = e ? pic(e) : ""; $("#ekq").innerHTML = `${i + 1} / ${Q().length} · ${esc(q).replace("___", '<span class="k">……</span>')}`; $("#eko").innerHTML = rnd(o.map((_, j) => j)).map(j => `<button type="button" class="tile" data-j="${j}">${esc(o[j])}</button>`).join(""); };
    const start = j => { k = j; i = ok = 0; tabs(); ask(); say(`Choose the right answer. ${span("أختار الجواب الصحيح")}`); };
    $("#enk5").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.k) return start(+b.dataset.k); if (b.dataset.go) return start((k + 1) % D.length); if (b.dataset.nx) { ask(); return say(`Good! ${span("أواصل")}`); } if (!b.dataset.j) return;
      const [, q, o, a] = Q()[i]; if (+b.dataset.j !== a) { first = false; b.disabled = true; b.classList.add("no"); return say(`❌ Not “${esc(o[b.dataset.j])}”. ${span("أحاول مرّة أخرى")}`); }
      if (first) ok++; const t = q.includes("___") ? q.replace("___", o[a]) : `${q} ${o[a]}`; speak(t); const N = Q().length, last = ++i >= N; if (last) { done[k] = 1; tabs(); }
      say(last ? `🏆 ${esc(t)}<br>${ok} of ${N} right the first time.` : `✅ ${esc(t)}`); $("#eko").innerHTML = last ? `<button type="button" class="btn small blue" data-go="1">${D.length > 1 ? "Next part ▶" : "🔄 Play again"}</button>` : `<button type="button" class="btn small blue" data-nx="1">Next ▶</button>`; };
    start(0);
  };
  const games = () => { const b = document.getElementById("sim"); book(b); talkGame(b); balloons(b); speller(b); train(b); QR.reader(); };
  return {ar, dire, pic, typo, lesson, fiche, games};
})();
