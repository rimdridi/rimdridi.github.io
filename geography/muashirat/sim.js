/* 1) مدينة تكبر أو تصغر حسب الولادات والوفيات. 2) 100 تونسي حسب العمر. 3) فرز المؤشّرات. */
{
  const {stage} = JX;
  const a = stage("أتحكّم في الولادات والوفيات", `<div class="pick"><button type="button" data-p="45,15">تونس 1966</button><button type="button" data-p="18,6">تونس 2002</button><button type="button" data-p="11,6">تونس 2024</button></div>
    <div class="ctrl"><label>👶 الولادات <input type="range" min="2" max="50" data-b aria-label="نسبة الولادات"> <b data-bv></b></label><label>🕊️ الوفيات <input type="range" min="2" max="30" data-d aria-label="نسبة الوفيات"> <b data-dv></b></label></div>
    <svg viewBox="0 0 800 330" role="img" aria-label="مدينة فيها 1000 ساكن تتغيّر مع السنوات"><rect width="800" height="330" fill="#dff1ff"/><text class="cloudy" x="0" y="70" font-size="60">☁️</text><circle cx="720" cy="60" r="34" fill="#ffd23f"/><rect y="250" width="800" height="80" fill="#a9dd8c"/><g data-h></g></svg>
    <div class="nums"><div>السنة<b data-y>0</b></div><div>السكّان<b data-n>1 000</b></div><div>النموّ الطبيعي<b data-r></b></div></div><div class="ctrl"><button type="button" class="btn small mint" data-go>▶ أمرّر 30 سنة</button></div><div class="say" aria-live="polite">أختار سنة، ثمّ أمرّر 30 سنة وألاحظ المدينة.</div>`);
  const q = s => a.querySelector(s), B = q("[data-b]"), D = q("[data-d]"); let tm;
  const town = n => { const k = Math.max(1, Math.round(n / 62)); q("[data-h]").innerHTML = Array.from({length: Math.min(k, 48)}, (_, i) => { const r = i % 3, x = 26 + (i * 97 % 750), y = 262 + r * 24; return `<text x="${x}" y="${y}" font-size="${38 + r * 7}" text-anchor="middle"${i === Math.min(k, 48) - 1 ? ' class="pop"' : ""}>${["🏠", "🏡", "🏢", "🏫", "🏥"][i % 11 === 10 ? 4 : i % 7 === 6 ? 3 : i % 5 === 4 ? 2 : i % 2]}</text>`; }).join(""); };
  const pct = () => String((B.value - D.value) / 10).replace(".", ",");
  const reset = () => { clearInterval(tm); q("[data-bv]").textContent = B.value; q("[data-dv]").textContent = D.value; q("[data-r]").innerHTML = `<bdi dir="ltr">${pct()}%</bdi>`; q("[data-y]").textContent = 0; q("[data-n]").textContent = TN.fmt(1000); town(1000); q("[data-go]").disabled = false; a.querySelectorAll("[data-p]").forEach(b => b.setAttribute("aria-pressed", b.dataset.p === B.value + "," + D.value)); };
  a.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { [B.value, D.value] = b.dataset.p.split(","); reset(); q(".say").textContent = {"45,15": "سنة 1966: 45 ولادة و15 وفاة لكلّ 1\u00a0000 ساكن.", "18,6": "سنة 2002: 18 ولادة و6 وفيات لكلّ 1\u00a0000 ساكن.", "11,6": "سنة 2024: حوالي 11 ولادة و6 وفيات لكلّ 1\u00a0000 ساكن."}[b.dataset.p]; });
  B.oninput = D.oninput = reset;
  q("[data-go]").onclick = () => { reset(); q("[data-go]").disabled = true; let y = 0, n = 1000; tm = setInterval(() => { y++; n *= 1 + (B.value - D.value) / 1000; q("[data-y]").textContent = y; q("[data-n]").textContent = TN.fmt(n); town(n); if (y === 30) { clearInterval(tm); q("[data-go]").disabled = false; const v = Math.round(n); q(".say").textContent = v > 2000 ? `بعد 30 سنة: ${TN.fmt(v)} ساكن. تضاعف العدد أكثر من مرّتين، ونحتاج مدارس ومساكن كثيرة!` : v > 1010 ? `بعد 30 سنة: ${TN.fmt(v)} ساكن. زيادة بطيئة أو متوسّطة.` : v < 990 ? `بعد 30 سنة: ${TN.fmt(v)} ساكن. تراجع العدد لأنّ الوفيات أكثر من الولادات.` : "بقي العدد مستقرًّا تقريبًا لأنّ الولادات تساوي الوفيات."; } }, 160); };
  [B.value, D.value] = [18, 6]; reset();

  const Y = {2004: [27, 64, 9], 2024: [23, 60, 17], 2030: [19, 61, 20]}, C = [["أقلّ من 15 سنة", "#2ec4a6", "🧒"], ["من 15 إلى 59 سنة", "#3a86ff", "🧑"], ["60 سنة فأكثر", "#ff9f1c", "👵"]];
  const b = stage("لو كانت تونس 100 ساكن", `<div class="pick">${Object.keys(Y).map(y => `<button type="button" data-y="${y}">${y}${y === "2030" ? " (توقّع)" : ""}</button>`).join("")}</div><div data-g style="display:grid;grid-template-columns:repeat(auto-fit,minmax(26px,1fr));gap:3px;font-size:20px;text-align:center" aria-hidden="true">${Array.from({length: 100}, () => `<span style="border-radius:8px;transition:background .6s,transform .5s;padding:2px 0"></span>`).join("")}</div>${TN.legend(C.map(c => [c[1], c[0]]))}<div data-t></div><div class="say" aria-live="polite"></div>`);
  b.querySelectorAll("[data-y]").forEach(x => x.onclick = () => {
    const v = Y[x.dataset.y]; b.querySelectorAll("[data-y]").forEach(z => z.setAttribute("aria-pressed", z === x));
    [...b.querySelector("[data-g]").children].forEach((s, i) => { const k = i < v[0] ? 0 : i < v[0] + v[1] ? 1 : 2; setTimeout(() => { s.textContent = C[k][2]; s.style.background = C[k][1] + "55"; s.style.transform = "scale(1.15)"; setTimeout(() => s.style.transform = "", 260); }, i * 9); });
    JX.bars(b.querySelector("[data-t]"), C.map((c, i) => [c[0], v[i], c[1], v[i] + " من 100"]), 64);
    b.querySelector(".say").textContent = {2004: "سنة 2004: أطفال كثيرون، وحوالي 9 فقط في سنّ 60 فأكثر.", 2024: "سنة 2024: عدد الأطفال أقلّ، وصار كبار السنّ حوالي 17 من 100.", 2030: "توقّع المعهد الوطني للإحصاء لسنة 2030: كبار السنّ أكثر من الأطفال!"}[x.dataset.y];
  });
  b.querySelector('[data-y="2024"]').click();
}
