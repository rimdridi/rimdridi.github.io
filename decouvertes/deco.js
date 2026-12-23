/* deco.js : habillage du coin des curieux. Chaque page app.js appelle DECO({html, facts, quiz}) puis anime sa scène. */
{
  const {S, root, esc} = UI, B = document.body, main = document.querySelector("main"), d = S.discover.find(x => x.id === B.dataset.disc);
  B.style.setProperty("--c", d ? d.c : "#5a3fd6");
  B.insertAdjacentHTML("afterbegin", UI.header((d ? `<a href="${root}decouvertes/">ركن الفضوليّين</a> › <span>${esc(d.title)}</span>` : "<span>ركن الفضوليّين</span>")) + `
    <div class="l-hero"><span class="kicker">${d ? d.icon + " " + esc(d.kind) : "🔭 علوم · ثقافة · تاريخ"}</span><h1>${esc(d ? d.title : "ركن الفضوليّين")}</h1><p>${esc(d ? d.desc : "صفحات تفاعليّة لمن يحبّ أن يعرف أكثر")}</p></div>`);
  B.insertAdjacentHTML("beforeend", UI.footer());
  if (!d) main.innerHTML = `<div class="dgrid">${S.discover.map(UI.discCard).join("")}</div>`;

  // quiz : [question, [choix], index juste, explication]
  window.DECO = ({html, facts, quiz}) => {
    main.innerHTML = html + `<h2>هل تعلم؟</h2><div class="facts">${facts.map(f => `<div>${esc(f)}</div>`).join("")}</div>
      <h2>أختبر معلوماتي</h2><div class="box" id="qz">${quiz.map((q, i) => `<div class="qrow" data-i="${i}"><span class="q">${esc(q[0])}</span><span class="ch">${q[1].map(o => `<button type="button">${esc(o)}</button>`).join("")}</span></div>`).join("")}</div>
      <p class="feedback" id="qf" aria-live="polite"></p>
      <h2>أكتشف أيضًا</h2><div class="dgrid">${S.discover.filter(x => x !== d).map(UI.discCard).join("")}</div>`;
    let ok = 0, n = 0;
    document.getElementById("qz").onclick = e => {
      const b = e.target.closest(".ch button"); if (!b || b.disabled) return;
      const row = b.closest(".qrow"), q = quiz[row.dataset.i], k = [...b.parentNode.children], good = k.indexOf(b) === q[2];
      k.forEach(x => x.disabled = true); b.classList.add(good ? "good" : "bad"); k[q[2]].classList.add("good"); [b, k[q[2]]].forEach(x => x.setAttribute("aria-pressed", true));
      row.querySelector(".q").insertAdjacentHTML("beforeend", `<small>${good ? "✅" : "💡"} ${esc(q[3])}</small>`);
      ok += good; if (++n === quiz.length) document.getElementById("qf").innerHTML = `<span class="ok">نتيجتي: ${ok} من ${n} ${ok === n ? "🏆 فضوليّ ممتاز!" : "👏 أعيد الاكتشاف وأحاول من جديد"}</span>`;
    };
  };
  window.CALM = matchMedia("(prefers-reduced-motion:reduce)").matches;
  if (d) addEventListener("load", () => { const f = document.createElement("script"); f.src = root + "fx.js"; B.append(f); });
}
