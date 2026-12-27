/* lesson.js : habillage et exercices des leçons.
   <body data-lesson="id" data-part="cours|rappel|exercices|correction|simulation">
   content.js fournit window.LESSON = {recap:{points,cards,quiz}, exercises:[…]} :
   les exercices et leur correction sortent des mêmes données.
   Types d'exercice : fill, tf, mcq, order, match, num, open. Dans les textes, {3/4} s'affiche en fraction. */
(() => {
  const {S, root} = UI, raw = UI.esc,
    esc = t => UI.eq(raw(t)).replace(/\{(\w+)\/(\w+)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>'),
    B = document.body, id = B.dataset.lesson, part = B.dataset.part;
  const L = S.lessons.find(l => l.id === id), C = window.LESSON || {};
  if (!L) { const a = S.archive?.find(l => l.id === id); if (a) location.replace(`${root}${a.subject}/`); return; } // درس محذوف من البرنامج
  UI.mark(id, part);
  if (part === "simulation") addEventListener("load", () => { const f = document.createElement("script"); f.src = root + "fx.js"; B.append(f); });
  if (document.querySelector(".topbar")) return; // anciennes leçons : leur habillage est déjà écrit

  const s = S.subjects[L.subject];
  B.style.setProperty("--c", s.c);
  B.insertAdjacentHTML("afterbegin", UI.header(`${L.level === 5 ? `<a href="${root}annee-5/">${UI.level(5)}</a> › <a href="${root}annee-5/#${L.subject}">${s.name}</a>` : `<a href="${root}annee-6/">${UI.level(6)}</a> › <a href="${root}${L.subject}/">${s.name}</a>`} › <span>${esc(L.title)}</span>`) + `
    <div class="l-hero"><span class="kicker">${s.e} ${s.name} · ${UI.levels(L)}</span><h1>${esc(L.title)}</h1>
      <p>${{cours: "أقرأ، ألاحظ وأفهم", rappel: "أهمّ ما في الدرس في دقائق", exercices: "أجيب على الشاشة أو أطبع الورقة", correction: "أحاول أوّلًا، ثمّ أقارن إجاباتي", simulation: "ألعب، أجرّب وأكتشف", mudhakkira: "وضعيّات استكشافيّة، استنتاج وتدريبات للاختيار"}[part]}</p>
      <span class="by">${UI.by}</span>
      <nav class="tabs" aria-label="أجزاء الدرس">${Object.entries(S.parts).map(([k, p]) => `<a href="${UI.partUrl(L, k)}"${k === part ? ' aria-current="page"' : ""}>${p.e} ${p.name}</a>`).join("")}</nav></div>`);

  const main = document.querySelector("main");
  const keys = Object.keys(S.parts), nx = keys[keys.indexOf(part) + 1];
  const go = k => `<a class="btn" style="background:${S.parts[k].c};box-shadow:0 6px 0 rgba(43,35,80,.3)" href="${UI.partUrl(L, k)}">${S.parts[k].e} ${S.parts[k].name}</a>`;

  // mélange stable : même ordre à chaque visite et sur la feuille imprimée
  const mix = (a, seed = 7) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { seed = (seed * 9301 + 49297) % 233280; const j = Math.floor(seed / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sel = (opts, a, label) => `<select data-a="${raw(a)}" aria-label="${raw(label)}"><option value="">........</option>${opts.map(o => `<option>${esc(o)}</option>`).join("")}</select>`;
  const tfRow = ([t, a, why]) => `<div class="qrow" data-why="${raw(why)}"><span class="q">${esc(t)}</span><span class="ch" data-a="${a ? 0 : 1}"><button type="button">صحيح</button><button type="button">خطأ</button></span></div>`;

  const view = {
    fill: x => { const w = mix(x.items.map(i => i[1])); return `<div class="bank">${w.map(t => `<span>${esc(t)}</span>`).join("")}</div><ol>${x.items.map((i, n) => `<li>${esc(i[0])} ${sel(w, i[1], "الفراغ " + (n + 1))} ${esc(i[2])}</li>`).join("")}</ol>`; },
    tf: x => x.items.map(tfRow).join(""),
    mcq: x => x.items.map(i => `<div class="qrow"><span class="q">${esc(i.q)}</span><span class="ch" data-a="${i.a}">${i.opts.map(o => `<button type="button">${esc(o)}</button>`).join("")}</span></div>`).join(""),
    match: x => { const w = x.opts || mix([...new Set(x.items.map(i => i[1]))]); return x.items.map(i => `<div class="qrow"><b class="q">${esc(i[0])}</b>${sel(w, i[1], i[0])}</div>`).join(""); },
    num: x => x.items.map(([q, a, u]) => `<div class="qrow"><span class="q">${esc(q)}</span><span><input type="text" inputmode="decimal" autocomplete="off" data-n="${a}" aria-label="${raw(q)}"> ${esc(u)}</span></div>`).join(""),
    order: x => `<div class="ord" data-n="${x.items.length}"><ol class="slots" aria-live="polite"></ol><div class="pool">${mix(x.items).map(t => `<button type="button" data-i="${x.items.indexOf(t)}">${esc(t)}</button>`).join("")}</div></div>`,
    open: x => x.items.map(i => `<p class="q">${esc(i[0])}</p><textarea rows="2" aria-label="${raw(i[0])}"></textarea>`).join("")
  };
  const solve = {
    fill: x => `<ol>${x.items.map(i => `<li>${esc(i[0])} <span class="answer">${esc(i[1])}</span> ${esc(i[2])}</li>`).join("")}</ol>`,
    tf: x => x.items.map(([t, a, why]) => `<div class="qrow"><span class="q">${esc(t)}<small>💡 ${esc(why)}</small></span><span class="answer${a ? "" : " no"}">${a ? "صحيح" : "خطأ"}</span></div>`).join(""),
    mcq: x => x.items.map(i => `<div class="qrow"><span class="q">${esc(i.q)}${i.why ? `<small>💡 ${esc(i.why)}</small>` : ""}</span><span class="answer">${esc(i.opts[i.a])}</span></div>`).join(""),
    match: x => x.items.map(i => `<div class="qrow"><b class="q">${esc(i[0])}</b><span class="answer">${esc(i[1])}</span></div>`).join(""),
    num: x => x.items.map(([q, a, u, how]) => `<div class="qrow"><span class="q">${esc(q)}${how ? `<small>💡 ${esc(how)}</small>` : ""}</span><span class="answer">${String(a).replace(".", ",")} ${esc(u)}</span></div>`).join(""),
    order: x => `<ol class="steps">${x.items.map((t, n) => `<li>${esc(t)}${x.notes ? ` <span class="answer">${esc(x.notes[n])}</span>` : ""}</li>`).join("")}</ol>`,
    open: x => x.items.map(i => `<p class="q"><b>${esc(i[0])}</b></p><p><span class="answer">${esc(i[1])}</span></p>`).join("")
  };

  // boutons de choix
  const bindChoices = el => el.addEventListener("click", e => {
    const b = e.target.closest(".ch button"); if (!b) return;
    [...b.parentNode.children].forEach(x => { x.setAttribute("aria-pressed", x === b); x.classList.remove("good", "bad"); });
  });
  // corrige un bloc et renvoie [justes, total]
  function grade(box) {
    let ok = 0, n = 0;
    const put = (el, g) => { n++; ok += g; el.classList.toggle("good", g); el.classList.toggle("bad", !g); };
    box.querySelectorAll("select[data-a]").forEach(x => put(x, x.value === x.dataset.a));
    box.querySelectorAll("input[data-n]").forEach(x => { const v = x.value.trim().replace(/\s/g, "").replace("٫", ",").replace(",", "."); put(x, v !== "" && Math.abs(+v - +x.dataset.n) < 1e-9); });
    box.querySelectorAll(".ch").forEach(g => {
      const p = g.querySelector("[aria-pressed=true]"), good = !!p && [...g.children].indexOf(p) === +g.dataset.a;
      n++; ok += good; if (p) { p.classList.toggle("good", good); p.classList.toggle("bad", !good); }
      const row = g.closest(".qrow"); if (row.dataset.why && p && !row.querySelector("small")) row.querySelector(".q").insertAdjacentHTML("beforeend", `<small>💡 ${esc(row.dataset.why)}</small>`);
    });
    box.querySelectorAll(".ord").forEach(o => {
      const got = [...o.querySelectorAll(".slots li")];
      got.forEach((li, i) => { const g = +li.dataset.i === i; li.classList.toggle("good", g); li.classList.toggle("bad", !g); });
      n++; ok += got.length === +o.dataset.n && got.every((li, i) => +li.dataset.i === i);
    });
    return [ok, n];
  }
  const cheer = (ok, n) => `<span class="${ok === n ? "ok" : "ko"}">${ok} / ${n} ${ok === n ? "🏆 ممتاز يا بطل!" : ok / n >= .6 ? "👏 أحسنت، راجع ما بقي بالأحمر" : "💪 أعد قراءة الدرس وحاول من جديد"}</span>`;

  if (part === "cours" && C.cours) {
    const col = ["coral", "blue", "mint", "violet", "orange"];
    const V = C.video; // حكاية الدرس (فيديو اختياري)
    main.innerHTML = (V ? `<h2>🎬 ${esc(V.title)}</h2><div class="stage"><video src="${V.src}" poster="${V.poster}" controls playsinline preload="none" style="display:block;width:100%;aspect-ratio:16/9;border-radius:14px;background:#2b2350"></video></div><p class="tip">${esc(V.note)} <a href="${V.src}" download>⬇️ أنزّل الفيديو</a></p>` : "") + C.cours.map(([t, h], i) => `<h2><span class="n" style="background:var(--${col[i % 5]})">${i + 1}</span> ${esc(t)}</h2><div class="box c-${col[i % 5]}">${UI.eq(h).replace(/\{(\w+)\/(\w+)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>')}</div>`).join("")
      + (K => K.length ? `<p class="tip">🔗 <b>دروس مرتبطة:</b> ${K.map(l => `<a href="${UI.partUrl(l, "cours")}">${l.icon || ""} ${esc(l.title)}</a>`).join(" · ")}</p>` : "")(S.lessons.filter(l => L.with?.includes(l.id) || l.with?.includes(id)).slice(0, 6)) // with : روابط بين درسين، تظهر في الاتّجاهين
      + `<div class="remember"><ul>${C.recap.points.slice(0, 3).map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>`;
  }

  if (part === "rappel") {
    const r = C.recap;
    main.innerHTML = `
      <h2>ما يجب أن أحفظه</h2>
      <div class="remember"><ul>${r.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>
      <h2>بطاقات الذاكرة</h2><p class="tip">أقرأ السؤال، أجيب في ذهني، ثمّ أضغط على البطاقة لأتحقّق.</p>
      <div class="flips">${r.cards.map(([q, a]) => `<button type="button" class="flip" aria-expanded="false"><span class="f">${esc(q)}</span><span class="b" hidden>${esc(a)}</span></button>`).join("")}</div>
      <h2>أختبر ذاكرتي</h2><div class="box" id="rq">${r.quiz.map(tfRow).join("")}</div>
      <div class="actions"><button class="btn mint" id="rc">✔ أتحقّق</button></div><p class="feedback" id="rf" aria-live="polite"></p>`;
    main.querySelectorAll(".flip").forEach(f => f.onclick = () => {
      const open = f.getAttribute("aria-expanded") !== "true";
      f.setAttribute("aria-expanded", open); f.querySelector(".b").hidden = !open; f.querySelector(".f").hidden = open;
    });
    bindChoices(main);
    document.getElementById("rc").onclick = () => document.getElementById("rf").innerHTML = cheer(...grade(document.getElementById("rq")));
  }

  if (part === "exercices") {
    main.innerHTML = `<div class="actions no-print"><button class="btn blue" onclick="print()">🖨️ أطبع الورقة</button>${(C.sheets || []).map(f => `<a class="btn alt" href="${f[1]}">📄 ${esc(f[0])}</a>`).join("")}</div>
      <section class="sheet"><h1>ورقة عمل: ${esc(L.title)}</h1><p class="meta">${UI.by} · ${UI.levels(L)} ابتدائي</p>
      <p class="meta">الاسم واللقب: <input type="text" aria-label="الاسم واللقب"> القسم: <input type="text" style="min-width:70px;width:90px" aria-label="القسم"></p>
      ${C.exercises.map((x, i) => `<div class="exo"><h2><span class="ex">التمرين ${i + 1}:</span> ${esc(x.title)}</h2>${x.fig || ""}${view[x.type](x)}
        ${x.type === "open" ? "" : `<div class="actions no-print"><button class="btn small mint chk">✔ أتحقّق</button></div><p class="feedback no-print" aria-live="polite"></p>`}</div>`).join("")}</section>`;
    bindChoices(main);
    main.querySelectorAll(".ord").forEach(o => o.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      const slots = o.querySelector(".slots"), pool = o.querySelector(".pool");
      if (b.parentNode === pool) { const li = document.createElement("li"); li.dataset.i = b.dataset.i; li.append(b); slots.append(li); }
      else { const li = b.parentNode; pool.append(b); li.remove(); }
      slots.querySelectorAll("li").forEach(li => li.classList.remove("good", "bad"));
    }));
    main.querySelectorAll(".chk").forEach(b => b.onclick = () => { const x = b.closest(".exo"); x.querySelector(".feedback").innerHTML = cheer(...grade(x)); });
  }

  if (part === "correction") {
    main.innerHTML = `<p class="tip">أضغط على التمرين لأرى الإصلاح.</p>
      ${C.exercises.map((x, i) => `<details class="box sol"><summary>التمرين ${i + 1}: ${esc(x.title)}</summary>${x.fig || ""}${solve[x.type](x)}${x.tip ? `<p class="tip">${esc(x.tip)}</p>` : ""}</details>`).join("")}
      <div class="actions"><button class="btn blue" id="all">أفتح كلّ الإصلاح</button></div>`;
    document.getElementById("all").onclick = () => main.querySelectorAll("details").forEach(d => d.open = true);
  }

  if (part === "mudhakkira" && window.FICHE.rendu) window.FICHE.rendu(main); // الفرنسيّة : جذاذتها الخاصّة في french/adawat.js
  else if (part === "mudhakkira") {
    // fiche de préparation : le modèle de tableau des مذكّرات de Rim, avec des propositions à cocher
    const F = window.FICHE, math = L.subject === "math", sheetW = "السبّورة + كرّاسات المحاولات", hand = F.tools || sheetW;
    const T = [
      ...(F.mental ? [["mental", "الحساب الذهني", "#fff3bf", "يقترح عمليّات ويطلب الإجابة بسرعة:", "الحساب", "الألواح"]] : []),
      ...(F.geo ? [["geo", "سؤال هندسة", "#fff3bf", "يطرح أسئلة هندسيّة سريعة:", "الملاحظة والتعليل", "الألواح"]] : []), // دروس الهندسة : عوض الحساب الذهني
      ["rev", "تعهّد المكتسبات السابقة", "#e3f0ff", "يطرح أسئلة قصيرة:", "نقل أثر التعلّم", "الألواح"],
      ["explore", "استكشاف المفهوم: الوضعيّة الاستكشافيّة", "#ffe9d6", "يقدّم وضعيّة ويحثّ على العمل الفرقي:", "حلّ المشكلات + التشارك", hand],
      ["conclude", "الاستنتاج", "#d9f2dc", "يطرح أسئلة لبناء القاعدة:", "التفاوض / بناء المعرفة", "الحوار / السبّورة"],
      ["practice", "التدريب", "#efeaff", "يقترح تمارين فرديّة:", "تعلّم كيفيّة التعلّم", hand],
      ["integ", "الإدماج", "#ffe1d9", "يقترح وضعيّة مركّبة:", "حلّ المشكلات / نقل أثر التعلّم", hand],
      ["assess", "التقييم", "#f6dfee", "يقترح تمرينًا تقييميًّا:", "القدرة على الإنجاز الفردي", F.tools ? "كرّاسات القسم + " + F.tools.split(" + ").filter(t => /مسطرة|كوس|بركار|منقلة|شبكة/.test(t)).join(" + ") : "كرّاسات القسم"]
    ];
    const dots = "............................", ed = (l, v) => `<p><b>${l}:</b> <span contenteditable="true" spellcheck="false">${esc(v || dots)}</span></p>`;
    main.innerHTML = `<div class="tip no-print">في كلّ مرحلة 3 أو 6 اقتراحات. أختار ما يناسب قسمي بالأرقام، وأعدّل أيّ نصّ بالضغط عليه، ثمّ أطبع. التعديلات للطباعة فقط ولا تُحفظ.</div>
      <div class="actions no-print"><button class="btn mint" id="sol" aria-pressed="false">👁️ أظهر الإجابات</button><button class="btn alt" id="one">🎲 اختيار سريع</button><button class="btn blue" onclick="print()">🖨️ أطبع المذكّرة</button></div>
      <section class="fiche" id="fiche"><h1>مذكّرة عمل: ${s.name} · ${UI.levels(L)}<small>${UI.who}</small></h1>
        <div class="fhead"><div class="fbox red">${ed("الفترة")}${ed("اليوم")}${ed("المحتوى", F.content)}</div><div class="fbox">${ed("كفاية المجال", math ? "حلّ وضعيّات مشكل دالّة" : "")}${ed("كفاية المادّة", math ? "حلّ وضعيّات مشكل دالّة إنماءً للتفكير الرياضي" : "")}${F.perf ? ed("الأداء المنتظر", F.perf) : ""}${ed("الهدف المميّز", F.aim)}${ed("هدف الحصّة", F.goal)}</div></div>
        <h2>التمشّي البيداغوجي</h2>
        <table class="ftab"><thead><tr><th>المراحل</th><th>نشاط المعلّم</th><th>نشاط المتعلّم</th><th>المهارة المستهدفة</th><th>الوسائل</th></tr></thead><tbody>${T.map(([k, name, c, lead, skill, tools]) => `<tr data-k="${k}"><th style="background:${c}">${F.names?.[k] || name}<span class="nums2 no-print" role="group" aria-label="اقتراحات ${name}">${F[k].map((_, i) => `<button type="button" aria-pressed="true" data-i="${i}">${i + 1}</button>`).join("")}</span></th>
          <td data-l="نشاط المعلّم"><b>${lead}</b><ol>${F[k].map(([q], i) => `<li data-i="${i}" value="${i + 1}" contenteditable="true" spellcheck="false">${esc(k !== "mental" || /[؟=]/.test(q) ? q : q + (/[ء-ي]/.test(q) ? ": ........" : " = ........"))}</li>`).join("")}</ol></td>
          <td data-l="نشاط المتعلّم"><ol>${F[k].map(([, a], i) => `<li data-i="${i}" value="${i + 1}"><span class="sol2" contenteditable="true" spellcheck="false">${esc(a)}</span><span class="hid" aria-hidden="true">........................</span></li>`).join("")}</ol></td><td data-l="المهارة">${skill}</td><td data-l="الوسائل">${tools}</td></tr>`).join("")}</tbody></table>
        <div class="fbox end">${ed("نسبة نجاح الدرس من خلال التمرين التقييمي")}${ed("القرار البيداغوجي")}</div></section>`;
    const tog = (row, i, on) => { row.querySelector(`button[data-i="${i}"]`).setAttribute("aria-pressed", on); row.querySelectorAll(`li[data-i="${i}"]`).forEach(x => x.hidden = !on); };
    main.querySelectorAll(".nums2 button").forEach(b => b.onclick = () => tog(b.closest("tr"), b.dataset.i, b.getAttribute("aria-pressed") !== "true"));
    const sol = document.getElementById("sol"); sol.onclick = () => { const on = document.getElementById("fiche").classList.toggle("show"); sol.setAttribute("aria-pressed", on); sol.textContent = on ? "🙈 أخفي الإجابات" : "👁️ أظهر الإجابات"; };
    // tirage : la moitié du calcul mental et des exercices, une proposition ailleurs, tout l'استنتاج
    document.getElementById("one").onclick = () => main.querySelectorAll("tr[data-k]").forEach(r => { const n = F[r.dataset.k].length, k = r.dataset.k === "conclude" ? n : n === 6 ? 3 : 1, p = [...Array(n).keys()].sort(() => Math.random() - .5).slice(0, k); for (let i = 0; i < n; i++) tog(r, i, p.includes(i)); });
  }

  // الاستماع إلى الدرس : sawt: true في data.js، والتسجيل في sawt.mp3 و sawt.json (tools/sawt.py)
  if (part === "cours" && L.sawt) {
    const bl = [...main.querySelectorAll(":scope>h2")].filter(h => h.querySelector(".n")).map(h => { const els = []; let e = h; while ((e = e.nextElementSibling) && e.tagName !== "H2" && !e.matches(".remember,.actions")) els.push(e); return {head: h, els}; });
    const f = document.createElement("script"); f.src = root + "istimaa.js"; f.onload = () => fetch("sawt.json").then(r => r.json()).then(marks => ISTIMAA(bl, {src: "sawt.mp3", marks})).catch(() => {}); B.append(f);
  }

  main.insertAdjacentHTML("beforeend", `<div class="actions no-print">${nx ? go(nx) : go("cours")}</div>`);
  B.insertAdjacentHTML("beforeend", UI.footer());
})();
