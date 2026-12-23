/* 1) أركّب وجبتي : 6 مهمّات. 2) سلال الأصناف : فرز 12 غذاءً. القاعدة: كلّ غذاء يُحسب في صنفه الأساسي */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s);
  const G = {b: ["البناء", "#e34f4f", "💪"], e: ["الطاقة", "#d97b00", "⚡"], p: ["الوقاية", "#1f8f79", "🛡️"]};
  const peas = `<path d="M8 32H52C52 48 42 54 30 54S8 48 8 32Z" fill="#7c5cff"/>${[[16, 28], [25, 23], [35, 23], [44, 28], [21, 31], [30, 30], [39, 31]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="6" fill="#e9bf6a" stroke="#b98a34" stroke-width="1.5"/>`).join("")}`;
  const oil = `<rect x="25" y="4" width="10" height="7" rx="2" fill="#7a4e2c"/><path d="M26 11H34V20C42 24 43 28 43 34V52Q43 56 39 56H21Q17 56 17 52V34C17 28 18 24 26 20Z" fill="#d9e8b0" stroke="#7d9336" stroke-width="2"/><path d="M19 34H41V51Q41 54 38 54H22Q19 54 19 51Z" fill="#c9b51c"/>`;
  const F = [["سمك", "b", "🐟"], ["دجاج", "b", "🍗"], ["بيض", "b", "🥚"], ["حليب", "b", "🥛"], ["جبن", "b", "🧀"], ["حمّص", "b", peas], ["خبز", "e", "🍞"], ["عجين", "e", "🍝"], ["أرز", "e", "🍚"], ["بطاطا", "e", "🥔"], ["عسل", "e", "🍯"], ["زيت", "e", oil], ["جزر", "p", "🥕"], ["طماطم", "p", "🍅"], ["خيار", "p", "🥒"], ["برتقال", "p", "🍊"], ["تفّاح", "p", "🍎"], ["عنب", "p", "🍇"]];
  const pic = f => f[2][0] === "<" ? f[2] : `<text x="30" y="46" font-size="42" text-anchor="middle">${f[2]}</text>`;
  const icon = (f, w = 34) => `<svg viewBox="0 0 60 60" style="width:${w}px;height:${w}px;display:inline-block;vertical-align:middle" aria-hidden="true">${pic(f)}</svg>`;
  const at = (f, x, y, k = 1) => `<g transform="translate(${x - 30 * k} ${y - 30 * k}) scale(${k})"><g class="dropin">${pic(f)}</g></g>`;
  const M = [
    ["أكوّن وجبة متوازنة: غذاء من كلّ صنف على الأقلّ، وماء.", {}],
    ["عندي مقابلة كرة قدم: وجبة متوازنة فيها غذاءان للطاقة.", {e: 2}],
    ["أنا أنمو: وجبة متوازنة فيها غذاءان للبناء.", {b: 2}],
    ["جاء الشتاء: وجبة متوازنة فيها غذاءان للوقاية.", {p: 2}],
    ["وجبة متوازنة دون دجاج ولا سمك.", {no: ["دجاج", "سمك"]}],
    ["وجبة ملوّنة: غذاءان مختلفان من كلّ صنف.", {b: 2, e: 2, p: 2}]
  ];
  box.innerHTML = `<h2>أركّب وجبتي</h2><div class="stage"><p class="feedback" id="ms" style="min-height:0"></p>
    <svg viewBox="0 0 800 400" role="img" aria-label="طفل أمام طبق ومؤشّرات البناء والطاقة والوقاية"><rect width="800" height="400" fill="#e9f7ff"/><circle cx="725" cy="60" r="32" fill="#ffd23f"/><g class="cloudy"><path d="M60 70a22 22 0 0 1 42-10a18 18 0 0 1 30 14a14 14 0 0 1-6 26H66a16 16 0 0 1-6-30Z" fill="#fff"/></g>
      <g id="kid"><circle id="shield" cx="165" cy="205" r="140" fill="#2ec4a6" fill-opacity=".16" stroke="#2ec4a6" stroke-width="5" stroke-dasharray="14 9" opacity="0"/>
        <path id="al" d="M125 262L82 300" stroke="#f2b48c" stroke-width="19" stroke-linecap="round"/><path id="ar" d="M205 262L248 300" stroke="#f2b48c" stroke-width="19" stroke-linecap="round"/>
        <path d="M112 330Q112 238 165 236Q218 238 218 330Z" fill="#3a86ff"/><rect x="153" y="215" width="24" height="28" rx="9" fill="#f2b48c"/><ellipse cx="165" cy="170" rx="50" ry="54" fill="#f8c7a1"/><path d="M113 165C108 100 222 96 217 165C200 138 180 132 160 138C140 142 124 148 113 165Z" fill="#4a2c22"/>
        <circle cx="147" cy="172" r="6" fill="#2b2350"/><circle cx="183" cy="172" r="6" fill="#2b2350"/><g id="ck" opacity="0"><circle cx="133" cy="190" r="9" fill="#ff8fab"/><circle cx="197" cy="190" r="9" fill="#ff8fab"/></g><path id="mo" d="M148 200Q165 196 182 200" stroke="#b03a48" stroke-width="5" fill="none" stroke-linecap="round"/></g>
      <rect y="322" width="800" height="78" fill="#c98a55"/><rect y="322" width="800" height="12" fill="#e0a672"/>
      <ellipse cx="420" cy="322" rx="172" ry="56" fill="#cfd8ea"/><ellipse cx="420" cy="315" rx="172" ry="54" fill="#fff" stroke="#dfe6f2" stroke-width="3"/><ellipse cx="420" cy="315" rx="126" ry="36" fill="#f3f6fb"/><g id="pl"></g>
      <g id="wa"><path d="M610 268H658L652 352H616Z" fill="#fff" fill-opacity=".7" stroke="#8fc4e8" stroke-width="4"/><path id="wf" d="M613 290H655L651 349H617Z" fill="#56b4ff" opacity="0"/></g><g id="ga"></g></svg>
    <div class="ctrl" id="fd"></div>
    <div class="ctrl"><button class="btn small blue" id="w">💧 أضيف الماء</button><button class="btn small mint" id="ok">😋 أقدّم الوجبة</button><button class="btn small alt" id="cl">🧽 أفرغ الطبق</button><button class="btn small" id="nx">⏭️ مهمّة أخرى</button></div>
    <div class="say" id="s" aria-live="polite">أختار الأغذية وأراقب الطفل والمؤشّرات الثلاثة.</div></div>
    <p class="tip">🥜 من لديه حساسيّة من غذاء يستبدله بغذاء آخر من نفس الصنف، ويسأل عائلته أو الطبيب. المؤشّرات مبسّطة: لا تمثّل كمّيات حقيقيّة.</p>
    <h2>سلال الأصناف</h2><div class="stage"><svg viewBox="0 0 800 330" role="img" aria-label="حزام متحرّك وثلاث سلال"><rect width="800" height="330" fill="#29264f"/><rect y="118" width="800" height="22" rx="11" fill="#5c677d"/><path class="riv" d="M0 129H800" stroke="#cfd8ea" stroke-width="5"/>${["b", "e", "p"].map((k, i) => `<g transform="translate(${660 - i * 260} 0)" data-b="${k}" style="cursor:pointer"><g><path d="M-86 212H86L64 312H-64Z" fill="${G[k][1]}"/><path d="M-94 200H94V220H-94Z" fill="#fff" fill-opacity=".9"/><text y="275" font-size="30" font-weight="800" fill="#fff" text-anchor="middle">${G[k][0]}</text></g></g>`).join("")}<g id="it" style="transition:transform .6s cubic-bezier(.5,-.2,.7,1)"></g></svg>
      <div class="ctrl">${["b", "e", "p"].map(k => `<button class="btn small" data-b="${k}" style="background:${G[k][1]};box-shadow:0 6px 0 rgba(43,35,80,.3)">${G[k][2]} ${G[k][0]}</button>`).join("")}</div><div class="say" id="z" aria-live="polite"></div><div class="ctrl"><button class="btn small alt" id="re">🔄 ألعب من جديد</button></div></div>`;

  // --- الوجبة
  let m = 0, won = new Set(), P = [], water = false, shown = 0;
  const cnt = () => P.reduce((a, i) => (a[F[i][1]]++, a), {b: 0, e: 0, p: 0});
  const SPOT = [[330, 294], [420, 288], [510, 294], [345, 340], [420, 346], [495, 340]];
  const say = t => $("#s").textContent = t;
  function draw() {
    const c = cnt(), keys = ["b", "e", "p"], all = keys.every(k => c[k]);
    $("#ms").textContent = `المهمّة ${m + 1} من 6: ${M[m][0]}${won.has(m) ? " ⭐" : ""}`;
    // الغذاء الجديد فقط يسقط في الطبق، والبقيّة ثابتة
    $("#pl").innerHTML = P.map((i, n) => { const g = at(F[i], ...SPOT[n], 1.05); return n >= shown ? g : g.replace('class="dropin"', ""); }).join(""); shown = P.length;
    $("#wf").setAttribute("opacity", water ? 1 : 0);
    $("#ga").innerHTML = keys.map((k, i) => `<text x="765" y="${137 + i * 44}" text-anchor="end" font-size="20" font-weight="800" fill="${G[k][1]}">${G[k][0]}</text>${[0, 1].map(n => `<rect x="${620 - n * 44}" y="${118 + i * 44}" width="38" height="26" rx="8" fill="${c[k] > n ? G[k][1] : "#fff"}" stroke="${G[k][1]}" stroke-width="3"/>`).join("")}`).join("");
    $("#shield").setAttribute("opacity", c.p ? 1 : 0); $("#ck").setAttribute("opacity", c.p ? .7 : 0);
    const up = c.e > 0; $("#al").setAttribute("d", up ? "M125 262L74 206" : "M125 262L82 300"); $("#ar").setAttribute("d", up ? "M205 262L256 206" : "M205 262L248 300");
    ["#al", "#ar"].forEach(a => $(a).setAttribute("stroke-width", c.b ? 28 : 19));
    $("#mo").setAttribute("d", all ? "M142 194Q165 222 188 194" : P.length ? "M147 198Q165 208 183 198" : "M148 202Q165 194 182 202");
    $("#kid").setAttribute("class", up ? "sway" : "");
    box.querySelectorAll("#fd button").forEach((b, i) => b.setAttribute("aria-pressed", P.includes(i)));
    $("#w").textContent = water ? "💧 أنزع الماء" : "💧 أضيف الماء";
  }
  $("#fd").className = "pick"; $("#fd").innerHTML = F.map((f, i) => `<button type="button" data-f="${i}" aria-pressed="false">${icon(f)} ${f[0]}</button>`).join("");
  $("#fd").onclick = e => {
    const b = e.target.closest("button"); if (!b) return; const i = +b.dataset.f, n = P.indexOf(i);
    if (n >= 0) { P.splice(n, 1); shown = P.length; say(`نزعت: ${F[i][0]}.`); }
    else if (P.length === 6) return say("الطبق ممتلئ: 6 أغذية تكفي. أنزع واحدًا بالضغط عليه.");
    else { P.push(i); const k = F[i][1]; say(`${F[i][0]}: من أغذية ${G[k][0]}. ${{b: "ذراعا الطفل أقوى!", e: "الطفل يتحرّك بنشاط!", p: "ظهر درع الوقاية!"}[k]}`); }
    draw();
  };
  $("#w").onclick = () => { water = !water; say(water ? "الماء ضروريّ للجسم كلّ يوم." : "نزعت الماء."); draw(); };
  const clear = () => { P = []; water = false; shown = 0; draw(); };
  $("#cl").onclick = () => { clear(); say("الطبق فارغ. أبدأ من جديد."); };
  $("#nx").onclick = () => { m = (m + 1) % 6; clear(); say("مهمّة جديدة! أختار الأغذية."); };
  $("#ok").onclick = () => {
    const c = cnt(), r = M[m][1], miss = ["b", "e", "p"].filter(k => c[k] < (r[k] || 1)), no = P.map(i => F[i][0]).filter(n => r.no?.includes(n));
    if (no.length) return say(`❌ المهمّة دون ${no.join(" و")}. أبحث عن غذاء بناء آخر.`);
    if (miss.length) return say(`❌ ما زالت الوجبة تحتاج إلى أغذية ${miss.map(k => G[k][0]).join(" و")}.`);
    if (!water) return say("❌ الأغذية مناسبة، لكن نسيت الماء!");
    won.add(m); draw(); say(won.size === 6 ? "🏆 أنجزت المهمّات الستّ! أنت خبير في التغذية السليمة." : `🎉 وجبة متوازنة! المهمّات الناجحة: ${won.size} من 6.`);
  };

  // --- السلال
  let Q, q, good, busy = false, run = 0;
  const it = $("#it"), move = (x, y, k, now) => { it.style.transitionDuration = now ? "0s" : ""; it.style.transform = `translate(${x}px,${y}px) scale(${k})`; };
  const next = () => {
    if (q === 12) { it.innerHTML = ""; $("#z").textContent = `${good === 12 ? "🏆 ممتاز!" : good > 7 ? "👏 أحسنت!" : "💪 أراجع الدرس وأعيد اللعبة."} صنّفت من المحاولة الأولى ${good} من 12.`; return; }
    it.innerHTML = pic(Q[q]); it.dataset.miss = ""; move(860, 36, 1.4, true); void it.getBoundingClientRect(); move(358, 36, 1.4);
    $("#z").textContent = `(${q + 1} من 12) ${Q[q][0]}: في أيّ سلّة أضعه؟`;
  };
  const start = () => { run++; busy = false; const mix = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]); Q = mix(["b", "e", "p"].flatMap(k => mix(F.filter(f => f[1] === k)).slice(0, 4))); q = good = 0; next(); };
  const drop = k => {
    if (busy || q === 12) return; const f = Q[q], my = run;
    if (f[1] !== k) { it.dataset.miss = 1; return $("#z").textContent = `❌ ${f[0]} ليس أساسًا من أغذية ${G[k][0]}. أفكّر: ماذا يقدّم للجسم؟`; }
    busy = true; if (!it.dataset.miss) good++; $("#z").textContent = `✅ ${f[0]}: من أغذية ${G[k][0]}.`; move({b: 660, e: 400, p: 140}[k] - 18, 200, .6);
    setTimeout(() => { if (my !== run) return; busy = false; q++; next(); }, 1100);
  };
  box.querySelectorAll("[data-b]").forEach(e => e.onclick = () => drop(e.dataset.b));
  $("#re").onclick = start; draw(); start();
}
