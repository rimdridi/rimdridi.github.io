/* 1) آلة الفحص : الآحاد ومجموع الأرقام. 2) قطار الأعداد : 6 قطارات، أختار كلّ القواسم الصحيحة */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), K = [2, 3, 5, 9], C = {2: "#2f9e44", 3: "#7048e8", 5: "#d6336c", 9: "#e8590c"}, sum = n => [...String(n)].reduce((a, c) => a + +c, 0);
  box.innerHTML = `<h2>آلة فحص الأعداد</h2><div class="stage"><svg viewBox="0 0 800 300" role="img" aria-label="آلة تفحص رقم الآحاد ومجموع الأرقام"><rect width="800" height="300" fill="#eef4ff"/><rect x="40" y="40" width="720" height="140" rx="26" fill="#44507a"/><rect x="60" y="58" width="680" height="104" rx="16" fill="#1d2440"/><g id="dg"></g><g id="lm"></g><g id="gear"><g class="spin"><circle cx="745" cy="42" r="20" fill="#ffc93c" stroke="#b98a00" stroke-width="4"/><path d="M745 18V66M721 42H769" stroke="#b98a00" stroke-width="6"/></g></g></svg>
      <div class="ctrl"><label>العدد: <input type="number" id="n" min="1" max="999999" step="1" value="864" inputmode="numeric" style="width:130px"></label><button class="btn small mint" id="go">🔍 أفحص</button><button class="btn small alt" id="rd">🎲 عدد آخر</button></div><div class="say" id="s" aria-live="polite">أتوقّع أوّلًا: أيّ مصابيح ستشتعل؟</div></div>
    <h2>قطار الأعداد</h2><div class="stage"><svg viewBox="0 0 800 230" role="img" aria-label="قطار يحمل عددًا"><rect width="800" height="230" fill="#dff3ff"/><path d="M0 172V130Q130 80 280 128T560 118T800 130V172Z" fill="#b9e6a6"/><rect y="172" width="800" height="58" fill="#e8d7b9"/><path d="M0 184H800M0 196H800" stroke="#5c677d" stroke-width="5"/><g id="tr" style="transition:transform 1.1s cubic-bezier(.5,0,.3,1)"><path d="M250 100H345V60H375V100H400V172H250Z" fill="#e34f4f" stroke="#8d2424" stroke-width="4"/><rect x="262" y="72" width="54" height="48" rx="6" fill="#bfe6ff" stroke="#8d2424" stroke-width="4"/><rect x="415" y="86" width="200" height="86" rx="12" fill="#ffc93c" stroke="#b98a00" stroke-width="5"/><text id="tn" x="515" y="147" font-size="50" font-weight="800" text-anchor="middle" fill="#2b2350"></text>${[280, 330, 380, 450, 515, 580].map(x => `<circle cx="${x}" cy="176" r="15" fill="#2b2350" stroke="#fff" stroke-width="4"/>`).join("")}</g></svg>
      <p class="feedback" id="q"></p><div class="pick">${K.map(k => `<button type="button" data-k="${k}" aria-pressed="false">على ${k}</button>`).join("")}<button type="button" data-k="0" aria-pressed="false">لا شيء منها</button></div><div class="ctrl"><button class="btn small mint" id="ok">🚦 أطلق القطار</button></div><div class="say" id="z" aria-live="polite"></div></div>`;
  const show = (n, st) => {
    const d = [...String(n)], w = Math.min(100, 640 / d.length), x0 = 400 - d.length * w / 2;
    $("#dg").innerHTML = d.map((c, i) => `<rect x="${x0 + i * w + 5}" y="68" width="${w - 10}" height="84" rx="12" fill="${st > 1 ? "#cdbcff" : st && i === d.length - 1 ? "#a7f0ba" : "#fff"}"/><text x="${x0 + (i + .5) * w}" y="130" font-size="${Math.min(60, w * .7)}" font-weight="800" text-anchor="middle" fill="#2b2350">${c}</text>`).join("");
    $("#lm").innerHTML = K.map((k, i) => { const known = st === 3 || st >= 1 && (k === 2 || k === 5), on = known && n % k === 0; return `<g transform="translate(${160 + i * 160} 236)"><circle r="42" fill="${on ? C[k] : "#cfd5e6"}" stroke="#44507a" stroke-width="5"${on ? ' class="pop"' : ""}/><text y="14" font-size="40" font-weight="800" text-anchor="middle" fill="${on ? "#fff" : "#6b7391"}">${k}</text></g>`; }).join("");
  };
  let tm = []; const wipe = () => { tm.forEach(clearTimeout); tm = []; };
  $("#go").onclick = () => {
    const n = Math.floor(+$("#n").value); if (!(n >= 1 && n <= 999999)) return $("#s").textContent = "أكتب عددًا صحيحًا من 1 إلى 999999.";
    wipe(); $("#n").value = n; const u = n % 10, t = sum(n), yn = k => n % k === 0 ? `يقبل القسمة على ${k}` : `لا يقبل القسمة على ${k}`;
    show(n, 1); $("#s").textContent = `رقم الآحاد هو ${u}: العدد ${yn(2)}، و${yn(5)}.`;
    tm.push(setTimeout(() => { show(n, 2); $("#s").textContent = `أجمع الأرقام: ${[...String(n)].join(" + ")} = ${t}`.replace(/: (\d) = \1$/, ": $1"); }, 2200));
    tm.push(setTimeout(() => { show(n, 3); $("#s").textContent = `✅ الآحاد ${u} والمجموع ${t}. العدد ${n}: ${K.filter(k => n % k === 0).length ? "يقبل القسمة على " + K.filter(k => n % k === 0).join(" وعلى ") : "لا يقبل القسمة على 2 ولا 3 ولا 5 ولا 9"}.`; }, 4400));
  };
  const reset = () => { wipe(); const n = Math.floor(+$("#n").value); show(n >= 1 && n <= 999999 ? n : 1, 0); $("#s").textContent = "أتوقّع أوّلًا: أيّ مصابيح ستشتعل؟"; };
  $("#n").oninput = reset; $("#rd").onclick = () => { $("#n").value = 100 + Math.floor(Math.random() * 9900); reset(); };

  let i = 0, good = 0, N, busy = false, miss = false;
  // chaque train a un profil différent, pour ne pas tomber toujours sur « aucun »
  const T = [n => n % 2 === 0 && n % 3, n => n % 5 === 0 && n % 2, n => n % 3 === 0 && n % 9 && n % 5, n => n % 9 === 0, n => K.every(k => n % k), n => n % 10 === 0 && n % 3 === 0];
  const pick = b => { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); const v = +b.dataset.k; if (b.getAttribute("aria-pressed") === "true") box.querySelectorAll("[data-k]").forEach(x => { if (v === 0 ? x !== b : x.dataset.k === "0") x.setAttribute("aria-pressed", false); }); };
  box.querySelectorAll("[data-k]").forEach(b => b.onclick = () => pick(b));
  const next = () => {
    if (i === 6) { i = 0; good = 0; } do N = 100 + Math.floor(Math.random() * 900); while (!T[i](N)); i++; miss = false; busy = false;
    const t = $("#tr"); t.style.transitionDuration = "0s"; t.style.transform = "translateX(620px)"; void t.getBoundingClientRect(); t.style.transitionDuration = ""; t.style.transform = "none"; $("#tn").textContent = N;
    box.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", false)); $("#q").textContent = `القطار ${i} من 6: على ماذا يقبل ${N} القسمة؟ أختار كلّ الإجابات.`; $("#ok").disabled = false; $("#ok").textContent = "🚦 أطلق القطار";
  };
  $("#ok").onclick = () => {
    if (busy) { $("#z").textContent = "أنظر إلى الآحاد، ثمّ أجمع الأرقام."; return next(); }
    const s = [...box.querySelectorAll("[data-k][aria-pressed=true]")].map(b => +b.dataset.k), r = K.filter(k => N % k === 0); if (!s.length) return $("#z").textContent = "أختار إجابة على الأقلّ.";
    if (s.filter(k => k).join() !== r.join()) { miss = true; return $("#z").textContent = `❌ أراجع: رقم الآحاد ${N % 10}، ومجموع الأرقام ${[...String(N)].join(" + ")} = ${sum(N)}`; }
    if (!miss) good++; busy = true; $("#tr").style.transform = "translateX(-680px)"; $("#ok").textContent = i === 6 ? "🔄 ألعب من جديد" : "➡️ القطار التالي";
    $("#z").textContent = `${i === 6 ? "🏆" : "✅"} انطلق القطار! ${N} ${r.length ? "يقبل القسمة على " + r.join(" وعلى ") : "لا يقبل القسمة على أيّ منها"}.${i === 6 ? ` النتيجة: ${good} من 6 من المحاولة الأولى.` : ""}`;
  };
  show(864, 0); $("#z").textContent = "أنظر إلى الآحاد، ثمّ أجمع الأرقام."; next();
}
