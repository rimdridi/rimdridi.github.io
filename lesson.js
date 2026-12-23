/* lesson.js : habillage et exercices des leçons.
   <body data-lesson="id" data-part="cours|rappel|exercices|correction|simulation">
   content.js fournit window.LESSON = {recap:{points,cards,quiz}, exercises:[…]} :
   les exercices et leur correction sortent des mêmes données.
   Types d'exercice : fill, tf, mcq, order, match, num, open. Dans les textes, {3/4} s'affiche en fraction. */
(() => {
  const {S, root} = UI, raw = UI.esc,
    esc = t => raw(t).replace(/\{(\w+)\/(\w+)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>'),
    B = document.body, id = B.dataset.lesson, part = B.dataset.part;
  const L = S.lessons.find(l => l.id === id), C = window.LESSON || {};
  if (!L) return;
  UI.mark(id, part);
  if (document.querySelector(".topbar")) return; // anciennes leçons : leur habillage est déjà écrit

  const s = S.subjects[L.subject];
  B.style.setProperty("--c", s.c);
  B.insertAdjacentHTML("afterbegin", UI.header(`<a href="${root}${L.subject}/">${s.name}</a> › <span>${esc(L.title)}</span>`) + `
    <div class="l-hero"><span class="kicker">${s.e} ${s.name} · ${UI.level(L.level)}</span><h1>${esc(L.title)}</h1>
      <p>${{cours: "أقرأ، ألاحظ وأفهم", rappel: "أهمّ ما في الدرس في دقائق", exercices: "أجيب على الشاشة أو أطبع الورقة", correction: "أحاول أوّلًا، ثمّ أقارن إجاباتي", simulation: "ألعب، أجرّب وأكتشف"}[part]}</p>
      <span class="by">إعداد الأستاذة ريم الدريدي</span>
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
    open: x => x.items.map(i => `<p class="q">${esc(i[0])}</p><textarea rows="2" aria-label="${esc(i[0])}"></textarea>`).join("")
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
    main.innerHTML = C.cours.map(([t, h], i) => `<h2><span class="n" style="background:var(--${col[i % 5]})">${i + 1}</span> ${esc(t)}</h2><div class="box c-${col[i % 5]}">${h.replace(/\{(\w+)\/(\w+)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>')}</div>`).join("")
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
      <section class="sheet"><h1>ورقة عمل: ${esc(L.title)}</h1><p class="meta">إعداد الأستاذة ريم الدريدي · ${UI.level(L.level)} ابتدائي</p>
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

  main.insertAdjacentHTML("beforeend", `<div class="actions no-print">${nx ? go(nx) : go("cours")}</div>`);
  B.insertAdjacentHTML("beforeend", UI.footer());
})();
