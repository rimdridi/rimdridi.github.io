/* وزير الفلاحة : أربع مزالق تغيّر الإنتاج والاستهلاك، وسفن التوريد تتكاثر حسب العجز. بلد خيالي حاجاته العاديّة 100 */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), S = [["rain", "🌧️ الأمطار", 40], ["irr", "💧 الريّ والسدود", 20], ["tech", "🚜 الآلات والبذور المحسّنة", 30], ["waste", "🥖 تبذير الغذاء", 60]], WORD = ["ضعيفة", "متوسّطة", "مرتفعة"];
  box.innerHTML = `<h2>أنا وزير الفلاحة</h2><div class="stage"><p class="feedback">الهدف: أن تنخفض نسبة التبعيّة إلى أقلّ من 10 %.</p><svg viewBox="0 0 800 360" id="g" role="img" aria-label="حقل وميزان بين الإنتاج والاستهلاك وسفن التوريد"></svg><div class="cols">${S.map(s => `<label><b>${s[1]}: <span id="v-${s[0]}"></span></b><input type="range" min="0" max="100" value="${s[2]}" id="${s[0]}" style="width:100%"></label>`).join("")}</div>
      <div class="ctrl"><button class="btn small" data-p="8,20,30,60">☀️ سنة جفاف</button><button class="btn small blue" data-p="90,20,30,60">🌧️ سنة ممطرة</button><button class="btn small mint" data-p="50,85,90,10">🌱 خطّة ناجحة</button></div><div class="say" id="s" aria-live="polite"></div><p class="tip">بلد خيالي، والأرقام مبسّطة للتعلّم.</p></div>`;
  let won = false, cur = {p: 40, c: 100}, raf = 0;
  const val = k => +$("#" + k).value;
  const paint = (p, c) => {
    const def = Math.max(0, c - p), ships = Math.ceil(def / 16), wh = Math.round(p / 6), H = x => x * 1.75;
    $("#g").innerHTML = `<defs><clipPath id="gc"><rect width="800" height="360" rx="18"/></clipPath></defs><g clip-path="url(#gc)"><rect width="800" height="360" fill="${val("rain") > 60 ? "#b9d9ee" : "#cbeaff"}"/>${val("rain") < 35 ? `<circle cx="60" cy="54" r="34" fill="#ffb703"/>` : Array.from({length: Math.round(val("rain") / 5)}, (_, i) => `<path d="M${560 + (i * 47) % 235} ${20 + (i * 31) % 100}l-4 16" stroke="#3a86ff" stroke-width="3" opacity=".6"/>`).join("")}
      <path d="M520 190Q660 160 800 190V360H520Z" fill="${val("rain") + val("irr") > 60 ? "#a7d27c" : "#dcc682"}"/>${Array.from({length: 20}, (_, i) => `<text x="${548 + (i % 5) * 54}" y="${226 + Math.floor(i / 5) * 40}" font-size="32" text-anchor="middle" opacity="${i < wh ? 1 : .18}">🌾</text>`).join("")}
      <path d="M0 210H280V360H0Z" fill="#5fb0e6"/>${Array.from({length: ships}, (_, i) => `<text x="${50 + (i % 3) * 88}" y="${262 + Math.floor(i / 3) * 60}" font-size="50" text-anchor="middle">🚢</text>`).join("")}<text x="140" y="196" font-size="19" font-weight="800" text-anchor="middle" fill="#2b2350" direction="rtl">سفن التوريد: ${ships}</text>
      <rect x="280" width="240" height="360" fill="#fff"/><path d="M296 300H504" stroke="#2b2350" stroke-width="4"/><rect x="312" y="${300 - H(p)}" width="76" height="${H(p)}" rx="8" fill="#2ec4a6"/><rect x="412" y="${300 - H(c)}" width="76" height="${H(c)}" rx="8" fill="#ff9f1c"/><g font-size="18" font-weight="800" fill="#2b2350" text-anchor="middle"><text x="350" y="${290 - H(p)}">${Math.round(p)}</text><text x="450" y="${290 - H(c)}">${Math.round(c)}</text><text x="350" y="328">الإنتاج</text><text x="450" y="328">الاستهلاك</text></g></g>`;
  };
  const upd = () => {
    S.forEach(s => { const x = val(s[0]); $("#v-" + s[0]).textContent = WORD[x < 34 ? 0 : x < 67 ? 1 : 2]; });
    const p = 12 + val("rain") * .38 + val("irr") * .3 + val("tech") * .28, c = 85 + val("waste") * .3, dep = Math.max(0, Math.round((c - p) / c * 100)), a = {...cur}, t0 = performance.now(); cancelAnimationFrame(raf);
    const go = t => { const k = Math.min(1, Math.max(0, (t - t0) / 500)); cur = {p: a.p + (p - a.p) * k, c: a.c + (c - a.c) * k}; paint(cur.p, cur.c); if (k < 1) raf = requestAnimationFrame(go); }; raf = requestAnimationFrame(go);
    const ok = dep < 10; $("#s").textContent = `نسبة التبعيّة: ${dep} %. ` + (ok ? (won ? "" : "🏆 ") + "✅ اقتربت البلاد من الاكتفاء الذاتي!" : dep > 55 ? "⚠️ عجز كبير، والبلاد تعتمد على الخارج." : "أحسن، لكن ما زال هناك عجز. ماذا أغيّر؟"); won = ok;
  };
  S.forEach(s => $("#" + s[0]).oninput = upd); box.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { b.dataset.p.split(",").forEach((v, i) => $("#" + S[i][0]).value = v); upd(); }); upd();
}
