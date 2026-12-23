/* آلة الزمن + لعبة ترتيب الأحداث */
{
  const EV = LESSON.events, box = document.getElementById("sim"), $ = s => box.querySelector(s);
  const X = y => 40 + (y - 1880) / 85 * 820;
  const era = y => y < 1955 ? ["الحماية الفرنسيّة", "#e34f4f"] : y < 1956 ? ["الاستقلال الداخلي", "#d97b00"] : y < 1957 ? ["دولة مستقلّة", "#1f8f79"] : ["الجمهوريّة التونسيّة", "#3a86ff"];
  box.innerHTML = `<h2>آلة الزمن</h2><div class="stage"><svg viewBox="0 0 900 300" id="sc0" role="img" aria-label="مشهد الحدث"></svg>
    <svg viewBox="0 0 900 120" role="img" aria-label="سلّم زمني من 1881 إلى 1963">
      <path d="M${X(1881)} 60H${X(1956)}" stroke="#ffc9c9" stroke-width="16"/><path d="M${X(1956)} 60H${X(1965)}" stroke="#bfe9df" stroke-width="16"/>
      ${[1880, 1900, 1920, 1940, 1960].map(y => `<text x="${X(y)}" y="108" text-anchor="middle" font-size="19" font-weight="700" fill="#5d557e">${y}</text>`).join("")}
      ${EV.map((e, i) => `<circle class="dot" data-i="${i}" cx="${X(e[0])}" cy="60" r="11" fill="#fff" stroke="#2b2350" stroke-width="4" style="cursor:pointer"/>`).join("")}
      <g id="ptr" style="transition:transform .9s cubic-bezier(.5,0,.3,1)"><text y="46" font-size="44" text-anchor="middle">🚂</text></g></svg>
    <div class="ctrl"><button class="btn small blue" id="pv">الحدث السابق</button><button class="btn small" id="pl">▶ أسافر في الزمن</button><button class="btn small blue" id="nx">الحدث التالي</button></div>
    <div class="say" id="say" aria-live="polite"></div></div>
    <h2>أيّ حدث وقع أوّلًا؟</h2><div class="stage"><p class="feedback" id="q"></p><div class="ctrl" id="two"></div><p class="feedback" id="r" aria-live="polite"></p><p class="feedback" id="sc"></p></div>`;
  let i = 0, t = null;
  const show = n => {
    i = Math.max(0, Math.min(EV.length - 1, n)); const e = EV[i], a = era(e[0]);
    const fr = e[0] >= 1956, k = i / (EV.length - 1), flag = `<g transform="translate(700 70)"><path d="M0 0V170" stroke="#6b5a44" stroke-width="7"/><g transform="translate(4 2)"><path fill="#e70013" d="M0 0Q28 -12 56 0T112 0V72Q84 84 56 72T0 72Z"><animate attributeName="d" dur="1.6s" repeatCount="indefinite" values="M0 0Q28 -12 56 0T112 0V72Q84 84 56 72T0 72Z;M0 0Q28 12 56 0T112 0V72Q84 60 56 72T0 72Z;M0 0Q28 -12 56 0T112 0V72Q84 84 56 72T0 72Z"/></path><circle cx="56" cy="36" r="20" fill="#fff"/><path d="M61 24A14 14 0 1 0 61 48A11 11 0 1 1 61 24Z" fill="#e70013"/><path d="M53 36l12 -4l-7 10v-12l7 10Z" fill="#e70013"/></g></g>`;
    $("#sc0").innerHTML = `<defs><linearGradient id="skyh" x2="0" y2="1"><stop stop-color="${fr ? "#7cc9ff" : k > .5 ? "#6f6aa8" : "#3b3763"}"/><stop offset="1" stop-color="${fr ? "#eaf8ff" : k > .5 ? "#ffb98a" : "#b8798a"}"/></linearGradient></defs><rect width="900" height="300" fill="url(#skyh)"/><circle cx="450" cy="${250 - k * 190}" r="38" fill="#ffd23f" style="transition:cy 1s"/><g class="cloudy" fill="#fff" opacity=".75"><ellipse cx="80" cy="60" rx="60" ry="18"/><ellipse cx="105" cy="46" rx="30" ry="18"/></g>
      <path d="M0 235Q220 160 460 225T900 200V300H0Z" fill="${fr ? "#7fcf74" : "#6a7a63"}"/><g fill="#fff" stroke="#c9c2d8" stroke-width="2"><rect x="80" y="190" width="70" height="70"/><rect x="150" y="205" width="60" height="55"/><path d="M95 190a20 20 0 0 1 40 0Z" fill="#2f9e8f"/><rect x="225" y="140" width="34" height="120"/><rect x="219" y="130" width="46" height="14"/><path d="M228 130L242 108L256 130Z" fill="#2f9e8f"/><rect x="262" y="200" width="80" height="60"/></g><g fill="#3a86ff"><rect x="105" y="222" width="20" height="38" rx="10"/><rect x="170" y="228" width="18" height="32" rx="9"/><rect x="292" y="222" width="20" height="38" rx="10"/></g>
      ${fr ? flag : ""}${e[0] === 1956 || e[0] === 1957 || e[0] === 1963 ? [[560, 70, "#ff6b6b"], [380, 55, "#ffc93c"], [640, 120, "#7c5cff"]].map((q, j) => `<g class="pop" style="animation-delay:${j * .25}s" stroke="${q[2]}" stroke-width="5" stroke-linecap="round">${Array.from({length: 10}, (_, z) => { const w = z * .628; return `<path d="M${q[0] + 14 * Math.cos(w)} ${q[1] + 14 * Math.sin(w)}L${q[0] + 38 * Math.cos(w)} ${q[1] + 38 * Math.sin(w)}"/>`; }).join("")}</g>`).join("") : ""}
      <g class="pop"><circle cx="500" cy="195" r="62" fill="#fff" stroke="${a[1]}" stroke-width="7"/><text x="500" y="219" font-size="68" text-anchor="middle">${e[4]}</text></g><g class="pop"><rect x="425" y="262" width="150" height="38" rx="12" fill="#2b2350"/><text x="500" y="290" font-size="27" font-weight="800" fill="#fff" text-anchor="middle">${e[0]}</text></g>`;
    $("#ptr").style.transform = `translate(${X(e[0])}px,0)`;
    box.querySelectorAll(".dot").forEach((d, k) => d.setAttribute("fill", k === i ? "#ffc93c" : k < i ? "#2ec4a6" : "#fff"));
    $("#say").innerHTML = `<div style="font-size:26px">${e[4]} ${e[2]}</div><div>${e[1]} · <span style="color:${a[1]}">${a[0]}</span></div><div style="font-weight:500">${e[3]}</div>`;
    $("#pv").disabled = i === 0; $("#nx").disabled = i === EV.length - 1;
  };
  const stop = () => { clearInterval(t); t = null; $("#pl").textContent = "▶ أسافر في الزمن"; };
  $("#pv").onclick = () => { stop(); show(i - 1); }; $("#nx").onclick = () => { stop(); show(i + 1); };
  $("#pl").onclick = () => { if (t) return stop(); if (i === EV.length - 1) show(0); $("#pl").textContent = "⏸ توقّف"; t = setInterval(() => { show(i + 1); if (i === EV.length - 1) stop(); }, 3500); };
  box.querySelectorAll(".dot").forEach(d => d.onclick = () => { stop(); show(+d.dataset.i); });
  let ok = 0, n = 0;
  const ask = () => {
    const a = Math.floor(Math.random() * EV.length); let b; do b = Math.floor(Math.random() * EV.length); while (b === a);
    $("#q").textContent = "أختار الحدث الأقدم:"; $("#r").textContent = "";
    $("#two").innerHTML = [a, b].map(k => `<button class="btn alt" data-k="${k}">${EV[k][4]} ${EV[k][2]}</button>`).join("");
    $("#two").querySelectorAll("button").forEach(x => x.onclick = () => {
      const g = +x.dataset.k === Math.min(a, b); ok += g; n++;
      $("#two").querySelectorAll("button").forEach(z => z.disabled = true);
      $("#r").innerHTML = `<span class="${g ? "ok" : "ko"}">${g ? "✅ أحسنت!" : "❌ انتبه."}</span> ${EV[a][2]}: ${EV[a][0]} · ${EV[b][2]}: ${EV[b][0]} <button class="btn small mint" id="ag">سؤال آخر</button>`;
      $("#sc").textContent = `نتيجتي: ${ok} من ${n}`; $("#ag").onclick = ask;
    });
  };
  show(0); ask();
}
