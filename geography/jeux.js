/* jeux.js : jeux communs aux sim.js de géographie (à charger après tunis-map.js). DR.sim() ajoute ensuite le voyage, le tri et les questions.
   JX.place : retrouver un lieu en touchant la carte des gouvernorats.
   JX.bars  : graphique en barres animé (HTML). JX.stage : ajoute un titre et un cadre au simulateur. */
window.JX = (() => {
  const root = document.getElementById("sim");
  const stage = (title, html) => { root.insertAdjacentHTML("beforeend", `<h2>${title}</h2><div class="stage">${html}</div>`); return root.lastElementChild; };
  const two = (a, b) => `<div style="display:flex;flex-wrap:wrap;gap:18px;align-items:center"><div style="flex:1 1 270px;min-width:0">${a}</div><div style="flex:1.3 1 290px;min-width:0">${b}</div></div>`;
  const done = (g, n) => g === n ? "🏆 ممتاز!" : "🎉 أحسنت!";
  const nPts = (g, n) => `أصبتُ ${g} من ${n} من المحاولة الأولى.`;

  // qs : [[question, [gouvernorats acceptés], explication, icône], …]
  function place(title, qs, fill = () => "#f8e3b4") {
    const el = stage(title, two(TN.map({fill, w: 330, alt: "خريطة تفاعليّة: أضغط على الولاية", extra: k => ` role="button" tabindex="0" aria-label="ولاية ${TN.name(k)}" style="cursor:pointer;transition:fill .4s"`, over: '<g data-pin></g>'}), `<p class="feedback" data-n style="margin:0"></p><p data-q style="font-size:23px;font-weight:800;text-align:center;margin:8px 0"></p><div class="say" aria-live="polite">أضغط على الولاية في الخريطة.</div><div class="ctrl"><button type="button" class="btn small blue" data-h>💡 مساعدة</button></div>`));
    const q = s => el.querySelector(s), say = q(".say"); let k = 0, good = 0, miss = false, wait = false;
    const col = (g, c) => { q(`[data-g="${g}"]`).style.fill = c; };
    const ask = () => { TN.ids.forEach(g => col(g, "")); q("[data-pin]").innerHTML = ""; q("[data-n]").textContent = `السؤال ${k + 1} من ${qs.length}`; q("[data-q]").innerHTML = `<span style="font-size:52px;display:block;line-height:1.2">${qs[k][3]}</span>${qs[k][0]}`; };
    const pick = g => {
      if (wait) return; const [, ok, why, ic] = qs[k];
      if (!ok.includes(g)) { miss = true; col(g, "#ff9a9a"); setTimeout(() => col(g, ""), 900); say.textContent = `❌ هذه ولاية ${TN.name(g)}. أحاول من جديد.`; return; }
      if (!miss) good++; miss = false; wait = true; ok.forEach(x => col(x, "#2ec4a6")); q("[data-pin]").innerHTML = TN.at(TN.G[g][1], TN.G[g][2], ic, 40, "pop");
      const end = k === qs.length - 1; say.textContent = `${end ? done(good, qs.length) : "✅"} ${why}${end ? " " + nPts(good, qs.length) : ""}`;
      setTimeout(() => { wait = false; k++; if (k === qs.length) k = good = 0; ask(); }, end ? 5000 : 3000);
    };
    el.querySelectorAll("[data-g]").forEach(p => { p.onclick = () => pick(p.dataset.g); p.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(p.dataset.g); } }; });
    q("[data-h]").onclick = () => { if (wait) return; miss = true; const a = qs[k][1]; a.forEach(g => col(g, "#fff3a0")); setTimeout(() => a.forEach(g => { if (!wait) col(g, ""); }), 1200); say.textContent = "💡 أنظر إلى المنطقة التي تلمع في الخريطة."; };
    ask();
  }

  // rows : [[étiquette, valeur, couleur, texte affiché], …] ; les barres grandissent à l'affichage
  function bars(el, rows, max = Math.max(...rows.map(r => r[1]))) {
    el.innerHTML = rows.map(([l, v, c, t]) => `<div style="display:grid;grid-template-columns:minmax(84px,30%) minmax(0,1fr);gap:10px;align-items:center;margin:9px 0;font-weight:800"><span>${l}</span><span style="display:flex;align-items:center;gap:8px"><i style="height:28px;width:0;border-radius:9px;background:${c};transition:width .9s cubic-bezier(.3,1.2,.5,1)" data-w="${v / max * 68}"></i><span style="white-space:nowrap">${t ?? TN.fmt(v)}</span></span></div>`).join("");
    requestAnimationFrame(() => requestAnimationFrame(() => el.querySelectorAll("[data-w]").forEach(i => i.style.width = i.dataset.w + "%")));
  }
  return {root, stage, two, place, bars};
})();
