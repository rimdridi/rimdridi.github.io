/* french/adawat.js : couche française des leçons de lecture (chargée par le générateur dans chaque page de french/).
   La mise en page est celle de reading/ (reading/adawat.js : QR.card, QR.words, QR.qa, QR.text, QR.reader, QR.sheet3).
   Les moteurs communs écrivent leurs boutons en arabe : ici, DICO les traduit au moment de l'affichage, sauf l'en-tête et le pied du site.
   Nouveau libellé arabe dans un moteur → l'ajouter à DICO (tools/check.js signale ce qui reste en arabe).
   Un mot arabe voulu dans une leçon : FR.ar("…"). Bouton d'écoute : FR.dire("texte"), visible seulement si l'appareil a une voix française.
   FR.typo({…}) : à mettre autour de LESSON et de FICHE (espaces insécables avant : ; ! ? »).
   FR.theatre() : jeu des mots sur scène, construit depuis LESSON.words. */
window.FR = (() => {
  const DICO = {
    // site et signature
    "إعداد الأستاذة ريم الدريدي": "Préparé par Rim Dridi", "الأستاذة ريم الدريدي": "Rim Dridi", "ريم الدريدي": "Rim Dridi", "مدرسة بلال الابتدائية – المنزه 6": "École primaire Bilel – El Menzah 6",
    "الفرنسيّة": "Français", "السنة السادسة ابتدائي": "6e année de base", "السنة السادسة": "6e année", "أجزاء الدرس": "Les parties de la leçon", "المعلّمة": "Enseignante",
    "أقرأ، ألاحظ وأفهم": "Je lis, j’observe et je comprends", "أهمّ ما في الدرس في دقائق": "L’essentiel en quelques minutes", "أجيب على الشاشة أو أطبع الورقة": "Je réponds à l’écran ou j’imprime la feuille", "أحاول أوّلًا، ثمّ أقارن إجاباتي": "J’essaie d’abord, puis je compare mes réponses", "ألعب، أجرّب وأكتشف": "Je joue, j’essaie et je découvre", "وضعيّات استكشافيّة، استنتاج وتدريبات للاختيار": "Situations de départ, règle et exercices au choix",
    "الدرس": "Leçon", "التذكير": "Rappel", "التمارين": "Exercices", "التصحيح": "Correction", "المحاكي": "Jeux", "مذكّرة العمل": "Fiche de préparation",
    // rappel, exercices, correction
    "ما يجب أن أحفظه": "Ce que je dois retenir", "بطاقات الذاكرة": "Les cartes mémoire", "أقرأ السؤال، أجيب في ذهني، ثمّ أضغط على البطاقة لأتحقّق.": "Je lis la question, je réponds dans ma tête, puis je clique sur la carte pour vérifier.", "أختبر ذاكرتي": "Je teste ma mémoire", "أتحقّق": "Je vérifie", "صحيح": "Vrai", "خطأ": "Faux",
    "ممتاز يا بطل!": "Bravo, champion !", "أحسنت، راجع ما بقي بالأحمر": "Bien ! Regarde encore ce qui est en rouge", "أعد قراءة الدرس وحاول من جديد": "Relis la leçon et essaie encore",
    "أطبع الورقة": "J’imprime la feuille", "ورقة عمل:": "Feuille d’exercices :", "الاسم واللقب": "Nom et prénom", "القسم": "Classe", "الفراغ": "Trou", "أضغط على التمرين لأرى الإصلاح.": "Je clique sur un exercice pour voir la correction.", "أفتح كلّ الإصلاح": "J’ouvre toute la correction",
    // fiche de préparation
    "مذكّرة عمل:": "Fiche de préparation :", "في كلّ مرحلة 3 أو 6 اقتراحات. أختار ما يناسب قسمي بالأرقام، وأعدّل أيّ نصّ بالضغط عليه، ثمّ أطبع. التعديلات للطباعة فقط ولا تُحفظ.": "Chaque étape propose 3 ou 6 choix. Je garde ceux qui conviennent à ma classe avec les numéros, je modifie un texte en cliquant dessus, puis j’imprime. Les changements servent à l’impression et ne sont pas enregistrés.",
    "أظهر الإجابات": "Montrer les réponses", "أخفي الإجابات": "Cacher les réponses", "اختيار سريع": "Choix rapide", "أطبع المذكّرة": "J’imprime la fiche", "الفترة": "Période", "اليوم": "Jour", "المحتوى": "Contenu", "كفاية المجال": "Compétence du domaine", "كفاية المادّة": "Compétence de la matière", "الهدف المميّز": "Objectif spécifique", "هدف الحصّة": "Objectif de la séance", "التمشّي البيداغوجي": "Déroulement de la séance",
    "المراحل": "Étapes", "نشاط المعلّم": "Activité de l’enseignant", "نشاط المتعلّم": "Activité de l’élève", "المهارة المستهدفة": "Capacité visée", "المهارة": "Capacité", "الوسائل": "Matériel", "اقتراحات": "Propositions :", "تعهّد المكتسبات السابقة": "Rappel des acquis", "استكشاف المفهوم: الوضعيّة الاستكشافيّة": "Découverte", "الاستنتاج": "Conclusion", "التدريب": "Entraînement", "الإدماج": "Intégration", "التقييم": "Évaluation",
    "يطرح أسئلة قصيرة:": "Pose des questions courtes :", "يقدّم وضعيّة ويحثّ على العمل الفرقي:": "Présente une situation et fait travailler en groupes :", "يطرح أسئلة لبناء القاعدة:": "Pose des questions pour construire la règle :", "يقترح تمارين فرديّة:": "Propose des exercices individuels :", "يقترح وضعيّة مركّبة:": "Propose une situation complexe :", "يقترح تمرينًا تقييميًّا:": "Propose un exercice d’évaluation :",
    "نقل أثر التعلّم": "Réutiliser ce qu’on a appris", "حلّ المشكلات": "Résoudre un problème", "التشارك": "Coopérer", "التفاوض / بناء المعرفة": "Échanger et construire le savoir", "تعلّم كيفيّة التعلّم": "Apprendre à apprendre", "القدرة على الإنجاز الفردي": "Travailler seul", "الألواح": "Ardoises", "السبّورة + كرّاسات المحاولات": "Tableau + cahiers d’essai", "الحوار / السبّورة": "Dialogue + tableau", "كرّاسات القسم": "Cahiers de classe", "نسبة نجاح الدرس من خلال التمرين التقييمي": "Taux de réussite à l’évaluation", "القرار البيداغوجي": "Décision pédagogique",
    // lecture (reading/adawat.js)
    "الكلمة": "Le mot", "الجذر": "Nature", "المعنى": "Le sens", "في جملة": "Dans une phrase", "أقرأ مع المؤشّر": "Je lis avec le guide", "سرعة القراءة": "Vitesse de lecture", "بطيئة": "Lent", "متوسّطة": "Moyen", "سريعة": "Rapide", "أبدأ": "Je commence", "أواصل": "Je continue", "توقّف": "Pause", "أقرأ وحدي وأقيس سرعتي": "Je lis seul et je mesure ma vitesse", "أختار السرعة ثمّ أقرأ بصوت مسموع مع الكلمة الملوّنة.": "Je choisis la vitesse, puis je lis à voix haute avec le mot coloré.", "أجرّب الآن وحدي.": "Maintenant, j’essaie seul.", "أتممت النصّ مع المؤشّر:": "J’ai lu tout le texte avec le guide :",
    "توقّفت. أضغط على «أواصل» عندما أكون جاهزًا.": "Pause. Je clique sur « Je continue » quand je suis prêt.", "أقرأ بصوت مسموع، وأحترم علامات الوقف.": "Je lis à voix haute et je respecte la ponctuation.", "أقرأ النصّ كاملًا، ثمّ أضغط على «أتممت القراءة».": "Je lis tout le texte, puis je clique sur « J’ai fini de lire ».", "أتممت القراءة": "J’ai fini de lire", "انتهيت بسرعة كبيرة! هل قرأت النصّ كاملًا؟ أعيد المحاولة.": "C’est très rapide ! Ai-je lu tout le texte ? J’essaie encore.", "كلمة في الدقيقة. الأهمّ أن أفهم وأحترم الوقف.": "mots par minute. Le plus important est de comprendre et de respecter la ponctuation.", "أقرأ النصّ قراءة معبّرة": "Je lis le texte avec expression", "أجيب عن الأسئلة": "Je réponds aux questions",
    // jeux et feuilles (derasat.js)
    "مشهد المحطّة": "Dessin de l’étape", "محطّات الدرس مرتّبة من اليمين إلى اليسار": "Les étapes, de gauche à droite", "السابق": "Avant", "التالي": "Après", "أشاهد": "Je regarde", "من يجيب أسرع؟": "Questions rapides", "من جديد": "Je recommence", "أقرأ البطاقة وأختار صنفها.": "Je lis la carte et je choisis sa famille.", "ليس هنا. أفكّر وأحاول من جديد.": "Pas ici. Je réfléchis et j’essaie encore.", "صنّفت كلّ البطاقات!": "Toutes les cartes sont classées !", "من المحاولة الأولى.": "du premier coup.", "أحسنت:": "Bravo :", "ليس هذا الجواب. أحاول مرّة أخرى.": "Ce n’est pas la bonne réponse. J’essaie encore.", "انتهت الأسئلة:": "C’est fini :", "السؤال التالي": "Question suivante", "أختار الجواب الصحيح.": "Je choisis la bonne réponse.",
    "المراحل ": "Étapes ", "الخلاصة": "L’essentiel", "كلمات أتعلّمها": "Les mots à apprendre", "ألاحظ": "J’observe", "أحفظ وأتذكّر": "Je retiens", "أتدرّب:": "Je m’entraîne :"
  };
  const RX = [[/التمرين (\d+):/g, "Exercice $1 :"], [/قرأت (\d+) كلمة في (\d+) ثانية، أي نحو (\d+)/g, "J’ai lu $1 mots en $2 secondes, soit environ $3"], [/(\d+) كلمة\./g, "$1 mots."], [/(\d+) من (\d+)/g, "$1 sur $2"], [/ ← /g, " → "]];
  const K = Object.keys(DICO).sort((a, b) => b.length - a.length), AR = /[ء-ي]/, SKIP = ".topbar,footer,script,style,[lang=ar]";
  const tr = t => { if (!AR.test(t)) return t; RX.forEach(([r, v]) => t = t.replace(r, v)); for (const k of K) { if (!AR.test(t)) break; t = t.split(k).join(DICO[k]); } return t.replace(/([^\s\d]|sur \d+):(?=\s|$)/g, "$1\u00a0:"); };
  // espaces insécables de la ponctuation française, dans tout le contenu de la leçon
  const typo = x => typeof x === "string" ? x.replace(/ (?=[:;!?»])/g, "\u00a0").replace(/« /g, "«\u00a0") : Array.isArray(x) ? x.map(typo) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, typo(v)])) : x;
  const node = n => { if (n.nodeType === 3) { if (AR.test(n.data) && !n.parentElement?.closest(SKIP)) { const t = tr(n.data); if (t !== n.data) n.data = t; } }
    else if (n.nodeType === 1 && !n.closest(SKIP)) for (const a of ["aria-label", "data-l"]) { const v = n.getAttribute(a); if (v && AR.test(v)) n.setAttribute(a, tr(v)); } };
  const walk = r => { node(r); if (r.nodeType !== 1) return; const w = document.createTreeWalker(r, 5); while (w.nextNode()) node(w.currentNode); };
  new MutationObserver(m => m.forEach(x => x.type === "childList" ? x.addedNodes.forEach(walk) : node(x.target))).observe(document.documentElement, {childList: true, subtree: true, characterData: true});

  document.head.insertAdjacentHTML("beforeend", `<style>
    .remember::before{content:"💡 Je retiens"}.nass p{line-height:1.85}.voc td:nth-child(2){font-size:16px;color:var(--soft)}
    #drt>div{min-width:0;overflow-wrap:anywhere;font-size:15px}.a4 .top{height:auto;min-height:122px}.a4 .top h1{font-size:23px}
    .fr-ar{display:block;color:#7a4d00;font-size:17px;text-align:start}
    .dire{display:none;border:0;background:#efeaff;border-radius:50%;width:44px;height:44px;font-size:20px;cursor:pointer;vertical-align:middle}.dire.l{width:auto;border-radius:99px;padding:0 18px;font-weight:800;color:var(--ink)}.voix .dire{display:inline-block}
    .bank2{display:flex;flex-wrap:wrap;gap:8px;padding:0!important;list-style:none}.bank2 li{background:#fff7d6;border:2px solid var(--sun);border-radius:99px;padding:1px 14px;font-weight:700}
    #frt .rid{transition:transform 1.1s ease-in-out}#frt .shut .rid{animation:frs .5s}#frt .hand{transform-box:fill-box;transform-origin:50% 100%}#frt .clap .hand{animation:frc .28s ease-in-out 5 alternate}#frt .bow .act{animation:frb 1.5s ease-in-out 2;transform-origin:450px 262px}
    @keyframes frs{25%,75%{translate:8px 0}50%{translate:-8px 0}}@keyframes frc{to{transform:translateY(-16px)}}@keyframes frb{50%{transform:rotate(24deg)}}
  </style>`);
  addEventListener("DOMContentLoaded", () => {
    const D = document, s = D.documentElement.style, by = "Préparé par Rim Dridi"; s.setProperty("--teacher", '"Rim Dridi"'); s.setProperty("--by", `"${by}"`);
    D.title = D.title.replace(/ – [^–]*[ء-ي][^–]*$/, ""); const a = D.querySelector("meta[name=author]"); if (a) a.content = "Rim Dridi";
    if (window.UI) D.head.append(Object.assign(D.createElement("style"), {textContent: `@page{@bottom-center{content:"${by} · École primaire Bilel – El Menzah 6"}}`}));
    D.querySelectorAll(".topbar,footer").forEach(e => { e.lang = "ar"; e.dir = "rtl"; });
  });

  // voix française de l'appareil
  const syn = window.speechSynthesis; let voice;
  const find = () => { voice = syn.getVoices().find(v => /^fr/i.test(v.lang)); document.documentElement.classList.toggle("voix", !!voice); };
  if (syn) { find(); syn.addEventListener?.("voiceschanged", find); }
  addEventListener("click", e => { const b = e.target.closest?.(".dire"); if (!b || !voice) return; syn.cancel(); const u = new SpeechSynthesisUtterance(b.dataset.t); u.voice = voice; u.lang = voice.lang; u.rate = .85; syn.speak(u); });
  const q = t => t.replace(/"/g, "&quot;");
  const dire = (t, label) => `<button type="button" class="dire${label ? " l" : ""}" data-t="${q(t)}" aria-label="Écouter : ${q(t.slice(0, 40))}">🔊${label ? " " + label : ""}</button>`;
  const ar = t => `<span class="fr-ar" lang="ar" dir="rtl">${t}</span>`;

  // jeu des mots : chaque bon sens ouvre un peu plus le rideau
  const theatre = () => {
    const box = document.getElementById("sim"), W = window.LESSON.words, N = W.length, $ = s => box.querySelector(s), rnd = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const fold = (x, w) => [0, 1, 2, 3, 4].map(i => `<path d="M${x + i * w / 5} 30h${w / 5}V262q${-w / 10} 12 ${-w / 5} 0Z" fill="${i % 2 ? "#c22f3c" : "#d9414e"}"/>`).join("");
    const head = (x, h, c) => `<g transform="translate(${x} 0)"><g class="hand" style="animation-delay:${x % 7 * .04}s"><path d="M-20 338Q-30 306-16 288M20 338Q30 306 16 288" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="-14" cy="284" r="8" fill="#e8b48c"/><circle cx="14" cy="284" r="8" fill="#e8b48c"/></g><path d="M-32 350q0-38 32-38t32 38Z" fill="${c}"/><circle cy="304" r="19" fill="${h}"/></g>`;
    box.insertAdjacentHTML("beforeend", `<h2>J’ouvre le rideau avec les mots</h2><div class="stage" id="frt"><svg viewBox="0 0 900 340" role="img" aria-label="Une scène de théâtre avec un rideau rouge et le public"><rect width="900" height="340" fill="#3a2a55"/><rect x="90" y="30" width="720" height="226" fill="#ffe9b8"/><path d="M450 20L250 256H650Z" fill="#fff6d8" opacity=".85"/><rect x="60" y="250" width="780" height="26" fill="#b57b48"/>
      <g class="act"><path d="M436 262v-44M464 262v-44" stroke="#4b3f72" stroke-width="10"/><path d="M450 150L412 226H488Z" fill="#7c5cff"/><path d="M430 170L392 196M470 170L508 196" stroke="#e8b48c" stroke-width="9" stroke-linecap="round"/><path d="M426 128q0-34 24-34t24 34q0 20 8 34h-16l-2-20h-28l-2 20h-16q8-14 8-34Z" fill="#5b3a1a"/><path d="M444 142h12v14h-12Z" fill="#e0ab84"/><circle cx="450" cy="126" r="20" fill="#f0c19c"/><path d="M430 122q4-20 20-20t20 20q-20-10-40 0Z" fill="#5b3a1a"/><circle cx="443" cy="127" r="2.500" fill="#2b2350"/><circle cx="457" cy="127" r="2.500" fill="#2b2350"/><path d="M443 135q7 6 14 0" stroke="#b03a48" stroke-width="2.500" fill="none"/></g>
      <g class="rid" id="frl">${fold(90, 360)}</g><g class="rid" id="frr">${fold(450, 360)}</g><path d="M60 14H840V52${"q-30 26-60 0t-60 0".repeat(6)}q-30 26-60 0Z" fill="#a82431"/><rect x="0" y="0" width="90" height="276" fill="#2b2040"/><rect x="810" y="0" width="90" height="276" fill="#2b2040"/>
      ${[[70, "#2b2350", "#3a86ff"], [190, "#7a4a22", "#2ec4a6"], [310, "#2b2350", "#ff9f1c"], [430, "#d9a441", "#ff70a6"], [550, "#2b2350", "#7c5cff"], [680, "#7a4a22", "#ff6b6b"], [810, "#2b2350", "#2ec4a6"]].map(h => head(...h)).join("")}</svg>
      <p class="feedback" id="frq"></p><div class="ctrl" id="fro"></div><div class="say" id="frm">Le rideau est fermé. Chaque bonne réponse l’ouvre un peu plus.</div></div>`);
    let z, ok, first, tm; const st = $("#frt svg"), open = d => { $("#frl").style.transform = `translateX(${-330 * d / N}px)`; $("#frr").style.transform = `translateX(${330 * d / N}px)`; };
    const play = (...c) => { clearTimeout(tm); st.classList.remove("clap", "shut", "bow"); void st.getBoundingClientRect(); st.classList.add(...c); tm = setTimeout(() => st.classList.remove(...c), 3200); };
    const ask = () => { const k = z[0]; first = true; $("#frq").textContent = `Que veut dire « ${W[k][0]} » ?`; $("#fro").innerHTML = rnd([k, ...rnd(W.map((_, j) => j).filter(j => j !== k)).slice(0, 2)]).map(j => `<button type="button" class="btn small alt" data-j="${j}">${W[j][1]}</button>`).join(""); };
    const start = () => { z = rnd(W.map((_, i) => i)); ok = 0; open(0); ask(); };
    $("#fro").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.new) { $("#frm").textContent = "Le rideau se ferme. On recommence !"; return start(); }
      const k = z[0]; if (+b.dataset.j !== k) { first = false; b.disabled = true; play("shut"); $("#frm").textContent = "❌ Le rideau tremble ! Je relis le mot et j’essaie encore."; return; }
      if (first) ok++; z.shift(); open(N - z.length);
      if (z.length) { play("clap"); $("#frm").textContent = `✅ ${W[k][0]} : ${W[k][1]}`; ask(); } else { play("clap", "bow"); $("#frm").textContent = `🏆 Le rideau est ouvert et le public applaudit ! ${ok} sur ${N} du premier coup.`; $("#frq").textContent = "Bravo l’artiste !"; $("#fro").innerHTML = '<button type="button" class="btn small blue" data-new="1">🔄 Je recommence</button>'; } };
    start();
  };
  return {ar, dire, theatre, typo};
})();
