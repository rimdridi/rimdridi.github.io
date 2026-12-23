/* 1) سنة في النزل: الشاطئ والصحراء شهرًا بشهر (نموذج مبسّط). 2) وكالة الأسفار: كلّ سائح ومكانه. */
{
  const {stage, place} = JX;
  const M = ["جانفي", "فيفري", "مارس", "أفريل", "ماي", "جوان", "جويلية", "أوت", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  const SEA = [1, 1, 2, 4, 6, 8, 10, 10, 8, 5, 2, 1], DES = [6, 6, 8, 8, 5, 2, 1, 1, 3, 8, 9, 10];
  const el = stage("سنة في النزل", `<div class="pick"><button type="button" data-p="sea" aria-pressed="true">🏖️ شاطئ الحمّامات</button><button type="button" data-p="des" aria-pressed="false">🐪 صحراء دوز</button></div><svg viewBox="0 0 800 380" role="img" aria-label="مشهد سياحي يتغيّر عدد السيّاح فيه حسب الشهر"><g data-s></g></svg><div class="ctrl"><button type="button" class="btn small mint" data-play>▶️ أشغّل السنة</button><label>📅 <b data-m></b> <input type="range" min="0" max="11" value="6" data-r aria-label="الشهر"></label></div><div data-b></div><div class="say" aria-live="polite"></div><p class="tip">عدد الأشخاص مبسّط لنفهم الفكرة، وليس إحصاءً حقيقيًّا.</p>`);
  const q = s => el.querySelector(s); let pl = "sea", tm;
  const draw = () => {
    const m = +q("[data-r]").value, n = (pl === "sea" ? SEA : DES)[m], cold = m < 2 || m > 10, hot = m > 4 && m < 9, sky = cold ? "#c3d0de" : hot ? "#8fdcff" : "#cfeeff";
    const sun = `<g transform="translate(110 80)"><g class="spin" style="animation-duration:20s">${cold ? "" : Array.from({length: 8}, (_, i) => `<path d="M0 -58v-22" stroke="#ffb703" stroke-width="8" stroke-linecap="round" transform="rotate(${i * 45})"/>`).join("")}</g><circle r="42" fill="${cold ? "#ffe9a8" : "#ffd23f"}"/></g>` + (cold ? '<text class="cloudy" y="90" font-size="80">☁️</text>' : "");
    const who = pl === "sea" ? ["🏊", "⛱️", "🏄", "👨‍👩‍👧", "🏐"] : ["🐪", "⛺", "🧕", "📸", "🐪"];
    const ppl = Array.from({length: n * 2}, (_, i) => { const sw = pl === "sea" && i % 5 % 2 === 0 && i % 5 < 3, x = 40 + (i * 173) % 730, y = sw ? 205 + (i * 31) % 40 : 296 + (i * 37) % 66; return `<g transform="translate(${x} ${y})"><g class="dropin" style="animation-delay:${i * .03}s"><text font-size="40" text-anchor="middle">${who[i % 5]}${sw ? `<animateTransform attributeName="transform" type="translate" values="-14 0;14 4;-14 0" dur="${3 + i % 3}s" repeatCount="indefinite"/>` : ""}</text></g></g>`; }).join("");
    q("[data-s]").innerHTML = `<rect width="800" height="380" fill="${sky}"/>${sun}` + (pl === "sea" ? `<g>${[0, 1, 2].map(i => `<rect x="${520 + i * 88}" y="${76 - i % 2 * 24}" width="80" height="${100 + i % 2 * 24}" rx="8" fill="#fff" stroke="#2b2350" stroke-width="4"/>` + Array.from({length: 6}, (_, k) => `<rect x="${530 + i * 88 + k % 2 * 34}" y="${88 - i % 2 * 24 + (k / 2 | 0) * 28}" width="24" height="17" rx="4" fill="${(i * 6 + k) / 1.8 < n ? "#ffd23f" : "#b9c2d6"}"/>`).join("")).join("")}</g><rect y="176" width="800" height="90" fill="#2f9fd8"/><path d="M-60 184q15 -14 30 0t30 0${"t30 0".repeat(30)}" fill="none" stroke="#fff" stroke-width="5"><animateTransform attributeName="transform" type="translate" values="0 0;60 0" dur="2.6s" repeatCount="indefinite"/></path><rect y="262" width="800" height="118" fill="#ffe0a0"/>` : `<path d="M0 230Q200 130 420 220T800 180V380H0Z" fill="#efb765"/><path d="M0 290Q240 210 480 280T800 260V380H0Z" fill="#f7cd87"/><text x="690" y="250" font-size="80" text-anchor="middle" class="sway">🌴</text>`) + ppl;
    q("[data-m]").textContent = M[m]; JX.bars(q("[data-b]"), [["🏨 غرف مشغولة", n, n > 7 ? "#1f8f79" : n > 3 ? "#ffb703" : "#e34f4f", n * 10 + "%"]], 10);
    q(".say").textContent = pl === "sea" ? (n > 7 ? `${M[m]}: الشاطئ مزدحم والنزل ممتلئ. كلّ العمّال يشتغلون.` : n > 3 ? `${M[m]}: عدد متوسّط من السيّاح.` : `${M[m]}: البحر بارد والنزل شبه فارغ. هذه مشكلة السياحة الموسميّة.`) : n > 5 ? `${M[m]}: الجوّ لطيف في الصحراء والسيّاح كثيرون. هذا يعوّض هدوء الشاطئ!` : `${M[m]}: الحرارة شديدة في الصحراء، فيقلّ الزوّار.`;
  };
  const stop = () => { clearInterval(tm); tm = 0; q("[data-play]").textContent = "▶️ أشغّل السنة"; };
  q("[data-r]").oninput = () => { stop(); draw(); };
  el.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { pl = b.dataset.p; el.querySelectorAll("[data-p]").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
  q("[data-play]").onclick = () => { if (tm) return stop(); q("[data-play]").textContent = "⏸️ أوقف"; q("[data-r]").value = 0; draw(); tm = setInterval(() => { const r = q("[data-r]"); if (+r.value === 11) return stop(); r.value = +r.value + 1; draw(); }, 1900); };
  draw();
  place("وكالة الأسفار", [
    ["«أحلم بشاطئ في جزيرة هادئة.»", ["medenine"], "جزيرة جربة في ولاية مدنين.", "👩‍🦰"],
    ["«أريد رؤية أكبر مسرح روماني في إفريقيا.»", ["mahdia"], "مسرح الجمّ في ولاية المهدية.", "👨‍🏫"],
    ["«أحبّ ركوب الجمال قرب دوز.»", ["kebili"], "دوز، باب الصحراء، في ولاية قبلّي.", "🧒"],
    ["«أبحث عن غابة وهواء منعش في عين دراهم.»", ["jendouba"], "عين دراهم وطبرقة في ولاية جندوبة.", "🧗"],
    ["«أريد زيارة جامع عقبة بن نافع.»", ["kairouan"], "الجامع الكبير في مدينة القيروان.", "👵"],
    ["«أعشق ياسمين الحمّامات وبحرها.»", ["nabeul"], "الحمّامات في ولاية نابل.", "👨‍👩‍👧"]], () => "#fbe6bd");
}
