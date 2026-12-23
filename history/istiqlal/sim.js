/* آلة الزمن + لعبة ترتيب الأحداث */
{
  const EV = LESSON.events, box = document.getElementById("sim"), $ = s => box.querySelector(s);
  const X = y => 40 + (y - 1880) / 85 * 820;
  const era = y => y < 1955 ? ["الحماية الفرنسيّة", "#e34f4f"] : y < 1956 ? ["الاستقلال الداخلي", "#d97b00"] : y < 1957 ? ["دولة مستقلّة", "#1f8f79"] : ["الجمهوريّة التونسيّة", "#3a86ff"];
  box.innerHTML = `<h2>آلة الزمن</h2><div class="stage">
    <svg viewBox="0 0 900 120" role="img" aria-label="سلّم زمني من 1881 إلى 1963">
      <path d="M${X(1881)} 60H${X(1956)}" stroke="#ffc9c9" stroke-width="16"/><path d="M${X(1956)} 60H${X(1965)}" stroke="#bfe9df" stroke-width="16"/>
      ${[1880, 1900, 1920, 1940, 1960].map(y => `<text x="${X(y)}" y="108" text-anchor="middle" font-size="19" font-weight="700" fill="#5d557e">${y}</text>`).join("")}
      ${EV.map((e, i) => `<circle class="dot" data-i="${i}" cx="${X(e[0])}" cy="60" r="11" fill="#fff" stroke="#2b2350" stroke-width="4" style="cursor:pointer"/>`).join("")}
      <path id="ptr" d="M0 40L-13 14H13Z" fill="#e34f4f" style="transition:transform .6s"/></svg>
    <div class="ctrl"><button class="btn small blue" id="pv">الحدث السابق</button><button class="btn small" id="pl">▶ أسافر في الزمن</button><button class="btn small blue" id="nx">الحدث التالي</button></div>
    <div class="say" id="say" aria-live="polite"></div></div>
    <h2>أيّ حدث وقع أوّلًا؟</h2><div class="stage"><p class="feedback" id="q"></p><div class="ctrl" id="two"></div><p class="feedback" id="r" aria-live="polite"></p><p class="feedback" id="sc"></p></div>`;
  let i = 0, t = null;
  const show = n => {
    i = Math.max(0, Math.min(EV.length - 1, n)); const e = EV[i], a = era(e[0]);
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
