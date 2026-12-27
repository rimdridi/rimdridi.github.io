/* Anglais 9e : une leçon en six étapes (أستعدّ، أفهم، أحاول، أنتبه، ألخّص، أستعدّ للمناظرة).
   Une leçon = <id>.js qui appelle N9.page({...}) ; modèle : m1-l1.js. Textes en Markdown de lycee-2/lycee.js.
   [[نص]] = explication arabe (visible, l'élève peut la cacher). Dans les pages « sonores » (m1-l1 et act-m*), chaque phrase anglaise reçoit seule un bouton 🔊 (voix) ; N9.son("phrase") = bouton d'écoute à part (audio/, créé par tools/anglais9-son.py).
   { id, pages, but: [[anglais, arabe]], avant: md, figs: [figures], essai: [choix], mots: [[mot, phonétique, sens, exemple]],
     textes: [[titre, md]], regle: [[titre, md]], machine: [[phrase avec __partie__, mot wh, auxiliaire, question, pourquoi]],
     outil: [titre, consigne arabe, question 1, [choix], question 2, [choix]] pour une autre machine que celle des questions (machine : [phrase, choix 1, choix 2, résultat, pourquoi]),
     rep: [["=", groupe] | [numéro, page, titre, indice, réponse]], trous: [choix], ordre: [[question ou phrase finissant par un point, sens]],
     erreurs: [[faux, juste, pourquoi]], resume: [[titre, md]], quiz: [choix],
     examen: { titre, texte: [paragraphes], q: [["=", partie] | [titre, consigne, indice, réponse]], sujet, etapes, phrases: [[en, ar]], modele } }
   choix = [question, [propositions], n° du bon choix (0…), explication].
   Le livre est protégé : numéro et page seulement, jamais ses textes, ses consignes ni ses images. */
(() => {
  const prof = "Rim Dridi", D = document, $ = id => D.getElementById(id), $$ = (s, e = D) => [...e.querySelectorAll(s)];
  const esc = t => t.replace(/<[^>]+>/g, "").replace(/\*\*/g, "").replace(/"/g, "&quot;");
  const noms = {"À retenir": "Remember أتذكّر", "Attention": "Be careful أنتبه", "Méthode": "How to do it كيف أفعل؟"};
  // les mots anglais dans une phrase arabe gardent leur sens de lecture
  const bidi = h => h.split(/(<[^>]+>)/).map(x => x[0] === "<" ? x : x.replace(/\/[^\/\s]{1,4}\/|-?[A-Za-z][A-Za-z0-9'’ ,+/-]*[A-Za-z0-9](?:\s?[?!…])?|\b[A-Za-z]\b/g, m => `<bdi dir="ltr"${m[0] === "/" ? ' style="white-space:nowrap"' : ""}>${m}</bdi>`)).join("");
  const ar = h => h.replace(/\[\[([\s\S]+?)\]\]/g, (_, t) => `<span class="ar x" lang="ar">${bidi(t)}</span>`);
  const mots = h => h.split(/(\[\[[\s\S]+?\]\]|<[^>]+>)/).map(x => /^(<|\[\[)/.test(x) ? x : x.replace(/[\u0621-\u0652]+(?:[ ،]+[\u0621-\u0652]+)*/g, m => tar(m))).join(""); // mots arabes isolés dans une phrase anglaise
  const sonore = /\/(m1-l1|act-m\d)(\.html)?$/.test(location.pathname); // seules pages avec lecture à voix haute (demande de l'enseignante : ne pas en ajouter)
  const md = t => ar(mots(LY.md(sonore ? t : t.replace(/ +(?=,)/g, "")))).replace(/<b class="et">([^<]+)<\/b>/g, (_, n) => `<b class="et">${noms[n] || n}</b>`);
  const li = t => md(t).replace(/^<p>([\s\S]*)<\/p>$/, "$1");
  const cle = t => { let h = 5381; for (const c of t) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); }; // nom du fichier audio
  const son = t => !sonore ? "" : `<button type="button" class="son" data-dit="${esc(t)}" aria-label="Listen: ${esc(t).slice(0, 60)}">🔊</button>`;
  /* lecture à voix haute partout : ajoute 🔊 à chaque phrase anglaise des blocs choisis (l'arabe, les phrases fausses et les blancs ne sont pas lus) */
  function voix(zone) {
    if (!sonore) return;
    $$("p,li", zone).forEach(e => {
      if (e.querySelector(".son,p,li,button") || e.closest(".ar,.exp,.q,.barre,.score,header")) return;
      const c = e.cloneNode(true); $$(".ar,.t-ar,s,.et", c).forEach(x => x.replaceWith(""));
      const t = c.textContent.replace(/\s+/g, " ").trim().replace(/ ?\(\s*\)/g, "").replace(/^(\d+\. |[a-hA-D]\. |[a-h], picture \d\. |\(\d\) )/, "").replace(/([.?!])? → /g, (_, x) => (x || ".") + " ");
      if (t.split(" ").length < 3 || /\.\.|\(\d|___|\/|=|\+|…|\(paragraph|[ء-ي]/.test(t)) return;
      const b = " " + son(t), a = e.querySelector(".ar"); a ? a.insertAdjacentHTML("beforebegin", b) : e.insertAdjacentHTML("beforeend", b); });
  }
  /* l'élève lit le texte et s'enregistre : tout reste sur son appareil, rien n'est envoyé */
  function micro(z) {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { z.hidden = true; return; }
    const [b, a, m] = ["button", "audio", ".msg"].map(x => z.querySelector(x)), nom = v => b.innerHTML = v ? `⏹ Stop ${tar("أوقف التسجيل")}` : `🎙 Record my voice ${tar("أسجّل صوتي")}`; let R; nom(0);
    b.onclick = async () => { if (R?.state === "recording") return R.stop();
      A?.pause(); a.pause(); m.textContent = "";
      try { const f = await navigator.mediaDevices.getUserMedia({audio: true}), L = []; R = new MediaRecorder(f); R.ondataavailable = e => L.push(e.data);
        R.onstop = () => { f.getTracks().forEach(t => t.stop()); a.src = URL.createObjectURL(new Blob(L, {type: R.mimeType})); a.hidden = false; nom(0); m.textContent = "أسمع قراءتي وأقارنها بالتسجيل، ثمّ أعيد إن أردت."; }; R.start(); nom(1); }
      catch { m.textContent = "لم أتمكّن من استعمال الميكروفون. أسمح به في المتصفّح ثمّ أعيد."; } };
  }
  const tar = t => `<span class="t-ar" lang="ar" dir="rtl">${t}</span>`;
  const haut = (r, nav) => `<header class="top"><div class="w"><a class="marque" href="${r}"><span>9</span><b>${tar("السنة التاسعة")}</b></a><nav>${nav}</nav></div></header>`;
  const bas = `<footer><b>${prof}</b> ${tar("الأستاذة ريم الدريدي")}<br>English, 9th year basic education<br><small>Explanations, examples and answers written for this page. The texts and exercises are in the official textbook, Proceed with English.</small></footer>`;
  const heros = (k, t, s) => `<div class="hero"><div class="w"><p class="kic">${k}</p><h1>${t}</h1><p>${s}</p><p class="prof">With <b>${prof}</b></p></div></div>`;
  const tous = () => PLAN9.flatMap((m, i) => m[3].map((l, j) => ({id: l[0], titre: l[1], p: l[2], nom: `${m[0]}, lesson ${j + 1}`, mod: m[1]})));

  function accueil(prets, actes = []) {
    D.title = `English, 9th year – ${prof}`;
    D.body.innerHTML = haut("../", `<a href="../">${tar("كلّ المواد")}</a>`) + heros("9th year basic education", "English", `<span class="ar" lang="ar">دروس كتاب <bdi dir="ltr">Proceed with English</bdi>: أستعدّ، أفهم، أحاول، أنتبه، ألخّص، ثمّ أستعدّ للمناظرة.</span>`) +
      `<main class="w">${PLAN9.map(m => `<section><h2><i>${m[0]}</i> ${m[1]} ${tar(m[2])}</h2><div class="grille">${m[3].map((l, j) => { const b = prets.includes(l[0]) ? "a" : "div"; return `<${b} class="carte${b === "a" ? "" : " non"}"${b === "a" ? ` href="${l[0]}.html"` : ""}><i>${j + 1}</i><span><b>${l[1]}</b><small>${b === "a" ? "Book, page " + l[2] : tar("قريبًا")}</small></span></${b}>`; }).join("")}</div></section>`).join("")}${actes.length ? `<section id="activity"><h2><i>Activity Book</i> ${tar("إصلاح كتاب الأنشطة")}</h2><div class="grille">${actes.map(n => { const m = PLAN9[n - 1]; return `<a class="carte" href="act-m${n}.html"><i>${n}</i><span><b>${m[1]}</b><small>${tar(m[2])}</small></span></a>`; }).join("")}</div></section>` : ""}</main>` + bas;
  }

  const dit = q => { const r = q[1][q[2]], t = q[0].includes("___") ? q[0].replace("___", r) : / /.test(r) ? r : ""; return t ? `<p class="lu">${son(t)} ${t.replace(/\*\*/g, "")}</p>` : ""; }; // la phrase complète, à écouter

  /* une série de questions à choix, avec score */
  function serie(zone, Q, fin) {
    const z = $(zone); let faits = 0, bons = 0;
    z.innerHTML = Q.map((q, k) => `<div class="q"><p>${k + 1}. ${li(q[0])}</p><div class="ch">${q[1].map(x => `<button type="button">${x}</button>`).join("")}</div><div class="exp" role="status" hidden></div></div>`).join("") + `<p class="score" role="status"></p>`;
    $$(".q", z).forEach((d, k) => { const q = Q[k], B = $$("button", d), e = d.querySelector(".exp");
      B.forEach((b, j) => b.onclick = () => { const ok = j === q[2]; faits++; bons += ok; B.forEach(x => x.disabled = true); B[q[2]].classList.add("bon"); if (!ok) b.classList.add("faux");
        e.innerHTML = `<b>${ok ? "✅ Correct!" : "❌ Not this one."}</b> ${li(q[3])}${dit(q)}`; e.hidden = false;
        if (faits === Q.length) { const s = z.querySelector(".score"); s.innerHTML = `Score: ${bons} / ${faits} ${tar(bons === faits ? "ممتاز!" : bons >= faits * 2 / 3 ? "أحسنت، راجع أخطاءك." : "أراجع الدرس ثمّ أعيد.")} <button type="button" class="act">Try again ${tar("أعيد")}</button>`; s.querySelector("button").onclick = () => { serie(zone, Q); z.scrollIntoView({block: "start"}); }; } }); });
  }

  /* remettre les mots d'une question dans l'ordre */
  function ordre(zone, L) {
    const z = $(zone), mel = a => { const b = [...a]; for (let i = b.length - 1; i; i--) { const j = Math.random() * (i + 1) | 0; [b[i], b[j]] = [b[j], b[i]]; } return b.join() === a.join() ? b.reverse() : b; };
    z.innerHTML = L.map((x, k) => `<div class="q"><p>${k + 1}. ${tar(x[1])}</p><div class="ligne ch" aria-label="My question"></div><div class="ch pool"></div><div class="exp" role="status"></div></div>`).join("");
    $$(".q", z).forEach((d, k) => { const bon = L[k][0].split(" / "), [lig, pool] = [d.querySelector(".ligne"), d.querySelector(".pool")], e = d.querySelector(".exp"), phrase = /[.!]$/.test(bon[bon.length - 1]), juste = bon.join(" ") + (phrase ? "" : "?");
      mel(bon).forEach(t => { const b = D.createElement("button"); b.type = "button"; b.textContent = t; pool.append(b);
        b.onclick = () => { (b.parentElement === pool ? lig : pool).append(b); lig.classList.remove("ko"); e.textContent = "";
          if (!pool.children.length) { const ok = $$("button", lig).map(y => y.textContent).join("|") === bon.join("|"); if (ok) { $$("button", lig).forEach(y => { y.disabled = true; y.classList.add("bon"); }); e.innerHTML = `✅ <b>${juste}</b> ${son(juste)}`; } else e.innerHTML = `❌ ${tar("ليس بعد. أضغط على كلمة لأرجعها وأعيد ترتيبها: " + (phrase ? "الفاعل، ثمّ الفعل، ثمّ بقيّة الجملة." : "كلمة السؤال، ثمّ الفعل المساعد، ثمّ الفاعل."))}`; } }; }); });
  }

  /* la machine en trois étapes : premier choix, second choix, phrase obtenue (par défaut : mot wh, auxiliaire, question) */
  function machine(zone, L, [q1, WH, q2, AUX]) {
    $(zone).innerHTML = L.map((x, k) => `<div class="q"><p>${k + 1}. ${x[0].replace(/__(.+?)__/g, "<u>$1</u>")}</p><div class="pas3"><p>1. ${li(q1)}</p><div class="ch" data-n="1">${WH.map(w => `<button type="button">${w}</button>`).join("")}</div></div></div>`).join("");
    $$(".q", $(zone)).forEach((d, k) => { const x = L[k];
      const etape = (n, bon, suite) => { const c = d.querySelector(`[data-n="${n}"]`); $$("button", c).forEach(b => b.onclick = () => { if (b.textContent !== bon) { b.classList.add("faux"); b.disabled = true; return; } b.classList.add("bon"); $$("button", c).forEach(y => y.disabled = true); suite(); }); };
      etape(1, x[1], () => { d.insertAdjacentHTML("beforeend", `<div class="pas3"><p>2. ${li(q2)}</p><div class="ch" data-n="2">${AUX.map(w => `<button type="button">${w}</button>`).join("")}</div></div>`);
        etape(2, x[2], () => d.insertAdjacentHTML("beforeend", `<div class="pas3" role="status"><p>3. ✅ <b>${x[3]}</b> ${son(x[3])}</p>${md(`[[${x[4]}]]`)}</div>`)); }); });
  }

  let A; // lecture : fichier audio, sinon la voix de l'appareil
  function dire(b, suite) {
    const t = b.textContent && b.dataset.dit, fini = () => { b.classList.remove("on"); suite?.(); }, etait = b.classList.contains("on");
    A?.pause(); window.speechSynthesis?.cancel(); $$(".son.on").forEach(x => x.classList.remove("on")); if (etait) return;
    b.classList.add("on"); A = new Audio(`audio/${cle(t)}.mp3`); A.onended = fini;
    const secours = () => { const V = window.speechSynthesis; if (!V) return fini(); const u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; u.rate = .85; u.onend = u.onerror = fini; V.speak(u); };
    A.play().catch(e => e.name === "AbortError" || secours());
  }

  const QUESTIONS = ["The question machine آلة الأسئلة", "أصنع سؤالا عن الجزء المسطّر، خطوة بخطوة.", "Which question word? أيّ كلمة سؤال؟", ["Who", "What", "When", "Where", "How", "Why"], "Which helping verb? أيّ فعل مساعد؟", ["is", "are", "do", "does", "did", "no helper"]];
  function page(o) {
    const T = tous().filter(l => N9.prets.includes(l.id)), i = T.findIndex(l => l.id === o.id), c = T[i], lien = (d, t) => d ? `<a href="${d.id}.html">${t(d)}</a>` : "<span></span>", X = o.examen, U = o.outil || QUESTIONS;
    const etapes = [["Get ready", "أستعدّ"], ["Understand", "أفهم"], ["Try", "أحاول"], ["Be careful", "أنتبه"], ["Sum up", "ألخّص"], ["Exam practice", "أستعدّ للمناظرة"]];
    const sec = (n, h) => `<section id="s${n}"><h2><i>${n}</i> ${etapes[n - 1][0]} ${tar(etapes[n - 1][1])}</h2>${h}</section>`;
    const art = L => L.map(a => `<article><h3>${li(a[0])}</h3>${md(a[1])}</article>`).join("");
    const cache = (q, ind, r) => `${q}<div class="barre"><button type="button" class="act" data-v="i">💡 Hint ${tar("تلميح")}</button><button type="button" class="act" data-v="r">✔ Answer ${tar("الإصلاح")}</button></div><div class="indice" hidden>${md(ind)}</div><div class="rep" hidden>${md(r)}</div>`;
    const rep = o.rep.map(r => r[0] === "=" ? `<h3 class="gp">${r[1]}</h3>` : `<details class="ex"><summary><b>${r[0]}</b> <em>p. ${r[1]}</em> <span>${r[2]}</span></summary><div class="sol">${cache("", r[3], r[4])}</div></details>`).join("");
    const exam = X.q.map(r => r[0] === "=" ? `<h3 class="gp">${r[1]}</h3>` : `<article><h3>${r[0]}</h3>${cache(md(r[1]), r[2], r[3])}</article>`).join("");
    D.title = `${c.titre} (${c.nom}) – ${prof}`;
    D.body.innerHTML = haut("../", `<a href="index.html">All lessons</a><a href="#s3">Exercises</a><a href="#s5">Summary</a>`) + heros(`English · ${c.nom} · ${c.mod}`, c.titre, `Book: Proceed with English, ${o.pages}`) + `
      <main class="w"><section><p><b>After this lesson, I can:</b> ${tar("بعد هذا الدرس أستطيع أن:")}</p><ul>${o.but.map(b => `<li>${b[0]}<span class="ar x" lang="ar">${b[1]}</span></li>`).join("")}</ul>
        <ol class="pas">${etapes.map((t, k) => `<li><a href="#s${k + 1}">${k + 1}. ${t[0]} ${tar(t[1])}</a></li>`).join("")}</ol>
        <div class="barre"><button type="button" class="act" id="sansar" aria-pressed="false"></button></div></section>
      ${sec(1, md(o.avant) + (o.figs ? `<div class="figs">${o.figs.join("")}</div>` : "") + `<h3 class="gp">Do I remember? ${tar("هل أتذكّر؟")}</h3><div id="essai"></div>`)}
      ${sec(2, `<h3 class="gp">The words ${tar("الكلمات")}</h3><p class="ar" lang="ar">${sonore ? "أسمع الكلمة، أعيدها ثلاث مرّات، ثمّ أقرأ المثال." : "أقرأ الكلمة ومعناها، ثمّ أقرأ المثال وأكتب جملة مثله."}</p><div class="mots">${o.mots.map(w => `<div class="mot"><div><b>${w[0]}</b><span class="ph">/${w[1]}/</span>${son(w[0])}<span class="sens" lang="ar" dir="rtl">${w[2]}</span></div><p>${w[3]} ${son(w[3])}</p></div>`).join("")}</div>
        <h3 class="gp">The texts in the book ${tar("نصوص الكتاب")}</h3>${art(o.textes)}<h3 class="gp">The grammar ${tar("القواعد")}</h3>${art(o.regle)}`)}
      ${sec(3, `${o.machine ? `<h3 class="gp">${li(U[0])}</h3><p class="ar" lang="ar">${U[1]}</p><div id="machine"></div>` : ""}<h3 class="gp">Exercises of the book ${tar("تمارين الكتاب")}</h3><p class="ar" lang="ar">أفتح كتابي وأحاول على كرّاسي أوّلا. بعد ذلك أقرأ التلميح، ثمّ الإصلاح.</p>${rep}
        <h3 class="gp">Choose the right word ${tar("أختار الكلمة المناسبة")}</h3><div id="trous"></div><h3 class="gp">Put the words in order ${tar("أرتّب الكلمات")}</h3><div id="ordre"></div>`)}
      ${sec(4, `<p class="ar" lang="ar">في كلّ جملة خطأ شائع. أبحث عنه، ثمّ أضغط لأتثبّت.</p><div class="err">${o.erreurs.map((e, k) => `<div><p>${k + 1}. <span class="f">${e[0]}</span></p><button type="button" class="act">Show the correction ${tar("أتثبّت")}</button><div hidden><p class="just">✔ ${li(e[1])} ${son(e[1])}</p>${md(`[[${e[2]}]]`)}</div></div>`).join("")}</div>`)}
      ${sec(5, `<div class="barre"><button type="button" class="act plein" id="imp">🖨 Print this page ${`<span lang="ar">أطبع الملخّص</span>`}</button></div><div class="feuille sheet"><header><h3>${c.titre}</h3><span>${c.nom} · <b>${prof}</b></span></header>${o.resume.map(r => `<h4>${r[0]}</h4>${md(r[1])}`).join("")}</div><h3 class="gp" id="q9">${o.quiz.length} quick questions ${tar("أسئلة سريعة")}</h3><div id="quiz"></div>`)}
      ${sec(6, `<p class="ar" lang="ar">تمرين تدريبي على شكل امتحان: فهم نصّ، ثمّ اللغة، ثمّ الإنتاج الكتابي. النصّ والأسئلة من تأليف هذا الموقع.</p>
        <div class="passage"><h3>${X.titre}</h3>${X.texte.map(p => `<div>${son(p)}<p>${p}</p></div>`).join("")}${!sonore ? "</div>" : `<div class="barre"><button type="button" class="act" id="lire">▶ Listen to the whole text ${tar("أسمع النصّ كاملا")}</button></div></div>
        <article id="micro"><h3>I read aloud ${tar("أقرأ بصوت عال")}</h3><p class="ar" lang="ar">أسمع فقرة، أعيد قراءتها بصوت عال، ثمّ أسجّل صوتي وأقارن. التسجيل يبقى في جهازي ولا يُرسل إلى أحد.</p><div class="barre"><button type="button" class="act plein"></button></div><audio controls hidden></audio><p class="ar msg" role="status" lang="ar"></p></article>`}${exam}
        <h3 class="gp">Writing ${tar("الإنتاج الكتابي")}</h3><article><h3>My topic</h3>${md(X.sujet)}<h3>My plan ${tar("خطّتي")}</h3><ol>${X.etapes.map(x => `<li>${li(x)}</li>`).join("")}</ol></article>
        <article><h3>Useful sentences ${tar("جمل تساعدني")}</h3><ul class="lignes">${X.phrases.map(p => `<li>${p[0]} ${son(p[0])}<span class="ar x" lang="ar">${p[1]}</span></li>`).join("")}</ul></article>
        <article><h3>A model ${tar("مثال")}</h3><p class="ar" lang="ar">أكتب فقرتي أوّلا، ثمّ أقارن.</p><button type="button" class="act" data-v="m">Show the model ${tar("أرى المثال")}</button><div class="modele" hidden>${md(X.modele)}</div></article>`)}
      <nav class="pn">${lien(T[i - 1], d => "← " + d.titre)}${lien(T[i + 1], d => d.titre + " →")}</nav></main>` + bas;

    const S = $("sansar"), maj = v => { D.body.classList.toggle("sansar", v); S.setAttribute("aria-pressed", v); S.innerHTML = v ? `Show the Arabic help ${tar("أظهر الشرح العربي")}` : `Hide the Arabic help ${tar("أخفي الشرح العربي")}`; };
    maj(false); S.onclick = () => maj(!D.body.classList.contains("sansar"));
    D.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.classList.contains("son")) return dire(b);
      if (b.dataset.v === "i") b.parentElement.nextElementSibling.hidden = false; else if (b.dataset.v === "r") b.parentElement.parentElement.querySelector(".rep").hidden = false; else if (b.dataset.v === "m") b.nextElementSibling.hidden = false;
      else if (b.closest(".err")) { b.nextElementSibling.hidden = false; const f = b.parentElement.querySelector(".f"); f.innerHTML = `<s>${f.innerHTML}</s>`; } else return;
      b.remove(); });
    serie("essai", o.essai); if (o.machine) machine("machine", o.machine, U.slice(2)); serie("trous", o.trous); ordre("ordre", o.ordre); serie("quiz", o.quiz);
    $$("#s2 article,#s3 .ex,#s5 .feuille,#s6 article").forEach(voix); if (sonore) micro($("micro"));
    if (sonore) $("lire").onclick = () => { const L = $$(".passage .son"), va = k => L[k] && (L[k].scrollIntoView({block: "center", behavior: "smooth"}), dire(L[k], () => va(k + 1))); va(0); };
    $("imp").onclick = () => { D.body.classList.add("une"); window.print(); }; addEventListener("afterprint", () => D.body.classList.remove("une"));
    if (location.hash.length > 1) $(location.hash.slice(1))?.scrollIntoView();
  }

  /* une famille dessinée : N9.famille("p m e g b", légende) ; p père, m mère, f fille, e garçon, b bébé, G grand-père, M grand-mère, o oncle, t tante */
  const G = {p: [92, "#2f6fd6", "#4a2c17", 0], m: [86, "#a8326e", "#4a2c17", 1], e: [60, "#1f8f79", "#4a2c17", 0], f: [64, "#e08a1e", "#6b3d1d", 1], b: [34, "#f2c14e", "#8a5a2b", 0], G: [86, "#6b6f86", "#d5d5dc", 0], M: [80, "#7c5cff", "#efe7da", 2], o: [92, "#3f7f3a", "#2b1a10", 0], t: [84, "#c2503f", "#2b1a10", 1]};
  function famille(s, l) {
    const L = s.split(" "), pas = 46, W = Math.max(230, L.length * pas + 20), x0 = (W - (L.length - 1) * pas) / 2;
    const q = (k, i) => { const [h, c, ch, sx] = G[k], x = x0 + i * pas, y = 118 - h, r = 6 + h * .085, tete = y + r, cou = y + 2 * r, bas = 118, mi = cou + (bas - cou) * (sx ? .72 : .52);
      return `${sx ? `<path d="M${x - r} ${tete}a${r * 1.25} ${r * 1.3} 0 0 1 ${2 * r} 0l${r * .35} ${r * (sx === 2 ? 1.5 : 1.7)}h${-2.7 * r}z" fill="${ch}" stroke="${sx === 2 ? "#cbbfae" : ch}"/>` : ""}<path d="M${x - 5} ${mi - 2}V${bas}M${x + 5} ${mi - 2}V${bas}" stroke="${sx ? "#d9a47c" : "#39415f"}" stroke-width="6" stroke-linecap="round"/><path d="${sx ? `M${x - 8} ${cou}h16l7 ${mi - cou}h-30z` : `M${x - 10} ${cou + 3}q0 -3 3 -3h14q3 0 3 3V${mi}h-20z`}" fill="${c}"/><circle cx="${x}" cy="${tete}" r="${r}" fill="#e8b48f"/>${sx !== 2 ? `<path d="M${x - r} ${tete - 1}a${r} ${r} 0 0 1 ${2 * r} 0q${-r} ${-r * .7} ${-2 * r} 0z" fill="${ch}"/>` : `<path d="M${x - r} ${tete}a${r} ${r} 0 0 1 ${2 * r} 0q${-r} ${-r * .9} ${-2 * r} 0z" fill="${ch}"/>`}<circle cx="${x - r * .35}" cy="${tete + 1}" r="1.1"/><circle cx="${x + r * .35}" cy="${tete + 1}" r="1.1"/><path d="M${x - r * .35} ${tete + r * .4}q${r * .35} ${r * .35} ${r * .7} 0" fill="none" stroke="#8a3b2b" stroke-width="1.3"/>`; };
    return `<figure><svg viewBox="0 0 ${W} 126" style="max-width:${W}px;max-height:150px" role="img" aria-label="${l.replace(/<[^>]+>|\[\[[\s\S]*?\]\]|\*/g, "")}"><path d="M4 119H${W - 4}" stroke="#d9c6cf" stroke-width="3" stroke-linecap="round"/>${L.map(q).join("")}</svg><figcaption>${li(l)}</figcaption></figure>`;
  }
  window.N9 = {page, accueil, famille, son, R: String.raw, prets: [], actes: [], o: {prof, md, li, tar, haut, bas, heros, voix, dire, $, $$}}; // o : outils pour act.js
})();
