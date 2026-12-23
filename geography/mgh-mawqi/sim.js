/* 1) أستكشف البلدان على خريطة حيّة. 2) ميزان المساحات. 3) لعبة: أجد البلد */
{
  const {D, B, P, map, flag, find, num, keys} = MGH, box = document.getElementById("sim"), $ = s => box.querySelector(s);
  const NB = {alg: "تونس وليبيا والنيجر ومالي وموريتانيا والمغرب الأقصى", lib: "تونس والجزائر والنيجر والتشاد والسودان ومصر", mau: "الجزائر ومالي والسنغال", mor: "الجزائر", tun: "الجزائر وليبيا"}, SEA = {alg: "البحر المتوسّط", lib: "البحر المتوسّط", mau: "المحيط الأطلسي", mor: "البحر المتوسّط والمحيط الأطلسي", tun: "البحر المتوسّط"};
  box.innerHTML = `<h2>أستكشف بلدان المغرب العربي</h2><div class="stage">${map({cls: "", neigh: true, extra: `<path id="gl" fill="none" stroke="#e34f4f" stroke-width="5" stroke-linejoin="round" pointer-events="none"><animate attributeName="stroke-opacity" values="1;.35;1" dur="1.6s" repeatCount="indefinite"/></path><g id="pl" pointer-events="none" style="transition:transform 1.4s cubic-bezier(.5,0,.3,1)"><text font-size="36" text-anchor="middle" y="-6">✈️</text></g>`})}
      <div class="ctrl">${keys.map(k => `<button class="btn small blue" data-go="${k}">${D[k].n}</button>`).join("")}</div>
      <div id="cd" style="display:flex;gap:18px;align-items:center;justify-content:center;flex-wrap:wrap"></div><div class="say" id="s" aria-live="polite"></div></div>
    <h2>ميزان المساحات</h2><div class="stage"><svg viewBox="0 0 800 330" id="bal" role="img" aria-label="ميزان يقارن مساحتي بلدين"></svg><div class="ctrl"><label>اليمين <select id="a"></select></label><label>اليسار <select id="b"></select></label></div><div class="say" id="r" aria-live="polite"></div></div>`;
  const seen = new Set();
  const go = k => {
    const d = D[k], [x, y] = P(...d.at); $("#pl").style.transform = `translate(${x}px,${y}px)`; $("#gl").setAttribute("d", B[k]); seen.add(k);
    $("#cd").innerHTML = `<span class="pop">${flag(k, 130)}</span><div class="nums" style="flex:1 1 420px"><div>العاصمة<b>${d.cap}</b></div><div>المساحة<b>${num(d.area)} كم²</b></div><div>الاستقلال<b>${d.ind}</b></div></div>`;
    $("#s").textContent = `${d.n}: تطلّ على ${SEA[k]}. جيرانها: ${NB[k]}.` + (seen.size === 5 ? " 🎉 زرت كلّ بلدان المغرب العربي!" : "");
    if (seen.size === 5) seen.clear();
  };
  box.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
  box.querySelectorAll("[data-c]").forEach(p => { p.style.cursor = "pointer"; p.onclick = () => go(p.dataset.c); });
  // ميزان : المربّع يكبر حسب المساحة الحقيقيّة
  $("#a").innerHTML = $("#b").innerHTML = keys.map(k => `<option value="${k}">${D[k].n}</option>`).join(""); $("#a").value = "alg"; $("#b").value = "tun";
  $("#bal").innerHTML = `<rect width="800" height="330" rx="18" fill="#eaf5ff"/><path d="M400 70V280M310 285H490" stroke="#5b5478" stroke-width="14" stroke-linecap="round"/><g id="arm" style="transition:transform 1s cubic-bezier(.4,1.6,.5,1);transform-origin:400px 70px"><path d="M150 70H650" stroke="#7c5cff" stroke-width="12" stroke-linecap="round"/><circle cx="400" cy="70" r="14" fill="#ffc93c" stroke="#5b5478" stroke-width="4"/></g><g id="L"></g><g id="R"></g>`;
  const pan = (id, k, x, dy, c) => { const w = Math.sqrt(D[k].area / 2381741) * 120, g = $(id); g.setAttribute("style", `transition:transform 1s cubic-bezier(.4,1.6,.5,1);transform:translate(${x}px,${70 + dy}px)`); g.innerHTML = `<path d="M0 0L-70 140H70Z" fill="none" stroke="#5b5478" stroke-width="3"/><path d="M-85 140H85Q60 172 0 172T-85 140Z" fill="#c9b8ff" stroke="#5b5478" stroke-width="3"/><rect class="pop" x="${-w / 2}" y="${140 - w}" width="${w}" height="${w}" rx="8" fill="${c}" stroke="#2b2350" stroke-width="3"/><text y="196" font-size="22" font-weight="800" text-anchor="middle" fill="#2b2350">${D[k].n}</text>`; };
  const weigh = () => {
    const a = $("#a").value, b = $("#b").value, A = D[a].area, Z = D[b].area, t = Math.max(-1, Math.min(1, Math.log(A / Z) / 1.6)) * 7;
    $("#arm").style.transform = `rotate(${t}deg)`; const dy = Math.sin(t * Math.PI / 180) * 250; pan("#R", a, 650, dy, D[a].c); pan("#L", b, 150, -dy, D[b].c);
    const [g, p] = A >= Z ? [a, b] : [b, a];
    $("#r").textContent = a === b ? "أختار بلدين مختلفين لأقارن بينهما." : `${D[g].n} أكبر من ${D[p].n} بحوالي ${String(+(D[g].area / D[p].area).toFixed(1)).replace(".", ",")} مرّة. الفرق: ${num(D[g].area - D[p].area)} كم².`;
  };
  $("#a").onchange = $("#b").onchange = weigh;
  go("tun"); weigh();
  find(box, {title: "أين هذا البلد؟", q: [["أضغط على البلد الذي عاصمته نواكشوط.", "mau", "نواكشوط عاصمة موريتانيا."], ["أضغط على أكبر بلد مغاربي.", "alg", "الجزائر: أكثر من مليوني كم²."], ["أضغط على البلد الذي تحدّه مصر شرقًا.", "lib", "ليبيا تحدّها مصر والسودان شرقًا."], ["أضغط على أصغر بلد مغاربي.", "tun", "تونس: حوالي 164 ألف كم²."], ["أضغط على البلد المطلّ على البحر المتوسّط والمحيط الأطلسي معًا.", "mor", "المغرب الأقصى يطلّ على الاثنين."], ["أضغط على البلد الذي استقلّ سنة 1962.", "alg", "استقلّت الجزائر يوم 5 جويلية 1962."]]});
}
