/* 1) خريطة الكنوز: طبقات الموارد والأنابيب. 2) بيتي المقتصد. 3) أين المورد؟ */
{
  const {stage, two, place} = JX;
  const line = p => "M" + p.map(q => TN.xy(...q)).join("L"), X = {
    phos: "الفسفاط: يُستخرج من الحوض المنجمي ثمّ يحمله القطار 🚂 إلى قابس وصفاقس.", iron: "الحديد: منجم الجريصة في الكاف ومنجم تمرة في الشمال.", salt: "الملح: تتبخّر مياه البحر في الأحواض فيبقى الملح.", oil: "النفط: ينقل أنبوب نفط البرمة إلى الصخيرة على الساحل.", gas: "الغاز: حقول في البحر والجنوب، وأنبوب كبير يربط الجزائر بإيطاليا.", elec: "محطّات الكهرباء: قرب البحر لتبريد آلاتها.", clean: "الماء في سيدي سالم، والريح في سيدي داود وبنزرت، والشمس في توزر."};
  const pipe = (p, c) => `<path d="${line(p)}" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="${line(p)}" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="13 9" stroke-linejoin="round"><animate attributeName="stroke-dashoffset" from="44" to="0" dur="1.2s" repeatCount="indefinite"/></path>`;
  const L = {phos: pipe([[8.4, 34.32], [9.3, 34.45], [10.05, 34.0]], "#c98b4a"), oil: pipe([[9.25, 31.7], [9.9, 33.0], [10.05, 34.25]], "#3b3350"), gas: pipe([[8.3, 35.0], [9.6, 35.9], [10.4, 36.5], [11.05, 37.05]], "#ff7a3c")};
  const el = stage("خريطة الكنوز", two(TN.map({w: 330, over: '<g data-l></g><g data-p></g>', alt: "خريطة تظهر عليها الموارد التي أختارها"}), `<div class="pick">${Object.entries(RES).map(([k, r]) => `<button type="button" data-r="${k}" aria-pressed="false">${r[0]} ${r[1]}</button>`).join("")}</div><div class="nums"><div>كنوز اكتشفتُها<b data-n>0 من 7</b></div></div><div class="say" aria-live="polite">أضغط على كلّ مورد لأكتشف مكانه في الخريطة.</div>`));
  const q = s => el.querySelector(s), on = new Set(), seen = new Set();
  el.querySelectorAll("[data-r]").forEach(b => b.onclick = () => {
    const k = b.dataset.r, add = !on.has(k); add ? on.add(k) : on.delete(k); if (add) seen.add(k); b.setAttribute("aria-pressed", add);
    q("[data-l]").innerHTML = [...on].map(x => L[x] || "").join("");
    if (add) q("[data-p]").insertAdjacentHTML("beforeend", `<g data-k="${k}">${RES[k][3].map(p => { const [x, y] = TN.xy(p[0], p[1]); return `<circle cx="${x}" cy="${y}" fill="none" stroke="${RES[k][2]}" stroke-width="4"><animate attributeName="r" values="8;24" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.6s" repeatCount="indefinite"/></circle>` + TN.at(p[0], p[1], RES[k][0], 32, "dropin"); }).join("")}</g>`); else q(`[data-k="${k}"]`)?.remove();
    q("[data-n]").textContent = `${seen.size} من 7`; q(".say").textContent = add ? (seen.size === 7 ? "🎉 اكتشفتُ كلّ الكنوز! " : "") + X[k] : "أخفيتُ هذا المورد.";
  });
  q('[data-r="phos"]').click();
  /* بيتي المقتصد */
  const A = {lamp: ["💡", "مصباح القاعة", 1, 400, 140], ac: ["❄️", "المكيّف", 6, 190, 165], tv: ["📺", "التلفاز", 2, 320, 265], fridge: ["🧊", "الثلّاجة", 2, 640, 275], pc: ["💻", "الحاسوب", 1, 180, 280], heat: ["🚿", "سخّان الماء", 6, 640, 165]};
  const S = [["☀️", "صباح جميل. الشمس تدخل من النافذة وأنا أقرأ قصّة. الطقس معتدل.", ["fridge"], "ضوء النهار مجاني! الثلّاجة وحدها تبقى مشغّلة."], ["🌙", "ليل. العائلة تراجع الدروس من الكرّاس في القاعة.", ["fridge", "lamp"], "مصباح واحد حيث نجلس يكفي، مع الثلّاجة."], ["🥵", "ظهر شديد الحرارة. جدّتي ترتاح في القاعة والنافذة تضيء المكان.", ["fridge", "ac"], "نشغّل المكيّف على 26 درجة ونغلق الأبواب، لأنّ الجدّة تحتاجه."]];
  const H = stage("بيتي المقتصد", `<p data-q style="font-size:21px;font-weight:800;text-align:center"></p><svg viewBox="0 0 800 340" role="img" aria-label="بيت فيه أجهزة كهربائيّة"><rect width="800" height="340" data-sky/><text x="60" y="70" font-size="60" text-anchor="middle" data-i></text><path d="M90 90L400 15L710 90V320H90Z" stroke="#2b2350" stroke-width="7" stroke-linejoin="round" data-w/><path d="M520 90V320" stroke="#2b2350" stroke-width="5"/><g data-a></g></svg><div class="pick">${Object.entries(A).map(([k, a]) => `<button type="button" data-k="${k}">${a[0]} ${a[1]}</button>`).join("")}</div><div style="height:30px;border-radius:15px;background:#e8ecf6;overflow:hidden"><i data-m style="display:block;height:100%;transition:width .6s,background .6s"></i></div><div class="say" aria-live="polite">أطفئ ما لا نحتاجه، ثمّ أتثبّت.</div><div class="ctrl"><button type="button" class="btn mint" data-ok>✔️ أتثبّت</button></div>`);
  const h = s => H.querySelector(s); let n = 0, use = new Set(), wait = 0;
  const draw = () => {
    h("[data-a]").innerHTML = Object.entries(A).map(([k, a]) => `<g transform="translate(${a[3]} ${a[4]})" opacity="${use.has(k) ? 1 : .3}">${use.has(k) ? `<circle r="44" cy="-14" fill="#ffe27a" opacity=".6"><animate attributeName="r" values="38;48;38" dur="1.4s" repeatCount="indefinite"/></circle>` : ""}<text font-size="54" text-anchor="middle">${a[0]}</text></g>`).join("");
    H.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", use.has(b.dataset.k)));
    const w = [...use].reduce((s, k) => s + A[k][2], 0); h("[data-m]").style.width = w / 18 * 100 + "%"; h("[data-m]").style.background = w > 10 ? "#e34f4f" : w > 5 ? "#ffb703" : "#2ec4a6";
  };
  const start = () => { const s = S[n]; use = new Set(Object.keys(A)); h("[data-q]").textContent = `الوضعيّة ${n + 1} من 3: ${s[1]}`; h("[data-i]").textContent = s[0]; h("[data-sky]").setAttribute("fill", n === 1 ? "#28305e" : n ? "#ffd9a8" : "#cfeaff"); h("[data-w]").setAttribute("fill", n === 1 ? "#fff3cf" : "#fff"); draw(); };
  H.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { if (wait) return; const k = b.dataset.k; use.has(k) ? use.delete(k) : use.add(k); draw(); });
  h("[data-ok]").onclick = () => {
    if (wait) return; const need = S[n][2], miss = need.find(k => !use.has(k)), more = [...use].find(k => !need.includes(k));
    if (miss) return void (h(".say").textContent = `❌ نحتاج هذا الجهاز: ${A[miss][1]}. أشغّله من جديد.`);
    if (more) return void (h(".say").textContent = `❌ هل نحتاج هذا الآن: ${A[more][1]}؟ أطفئه.`);
    wait = 1; h(".say").textContent = (n === 2 ? "🏆 بيت مقتصد! " : "✅ ") + S[n][3]; setTimeout(() => { wait = 0; n = (n + 1) % 3; start(); }, 4000);
  };
  start();
  place("أين المورد؟", [
    ["الحوض المنجمي: أهمّ منطقة للفسفاط", ["gafsa"], "المتلوّي والرديف وأمّ العرائس والمظيلة في ولاية قفصة.", "⛏️"],
    ["منجم الحديد بالجريصة", ["kef"], "الجريصة في ولاية الكاف.", "🔩"],
    ["حقل البرمة النفطي في أقصى الجنوب", ["tataouine"], "البرمة في ولاية تطاوين.", "🛢️"],
    ["معامل الأسمدة قرب محطّة غنّوش", ["gabes"], "غنّوش في ولاية قابس.", "🏭"],
    ["محطّة كهرباء رادس، جنوب العاصمة", ["benarous"], "رادس في ولاية بن عروس.", "⚡"],
    ["ألواح شمسيّة قرب واحات دقلة نور والحدود الجزائريّة", ["tozeur"], "محطّة توزر الشمسيّة.", "☀️"]]);
}
