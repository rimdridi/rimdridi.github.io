/* عيادة التغذية: أربط الأعراض بالنقص ثمّ أختار الغذاء */
{
  const {T, E} = LAB, C = [
    ["🧑‍✈️", "بحّار", "🩸 لثتي تنزف. أكلت مصبّرات شهرين.", "الفيتامين «ج»", ["🍊", "برتقال وفلفل"]], ["👧", "تلميذة", "😴 أتعب بسرعة ووجهي شاحب.", "الحديد", ["🍲", "عدس ولحم"]],
    ["👶", "طفل صغير", "🦴 عظام ساقيّ ليّنة وتتقوّس.", "الفيتامين «د» والكلسيوم", ["🥛", "حليب وسمك"]], ["🧒", "تلميذ", "🌙 لا أرى جيّدًا عندما يحلّ الظلام.", "الفيتامين «أ»", ["🥕", "جزر وبيض"]],
    ["🧑", "شابّ", "🦷 أضراسي تؤلمني وآكل الحلوى كلّ ساعة.", "إفراط في السكّر", ["🍎", "غلّة بدل الحلوى"]], ["👨", "رجل", "💓 ضغط دمي مرتفع وأحبّ الأكل المالح.", "إفراط في الملح", ["🥗", "أكل طازج قليل الملح"]]];
  const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
  let Q, i, st, ok, hp, first;
  const m = LAB({t: "عيادة التغذية", h: 330, label: "مريض يصف أعراضه في عيادة", bg: "#e6fbf5", svg: `<rect y="276" width="800" height="54" fill="#bfe3d8"/><rect x="40" y="40" width="150" height="110" rx="10" fill="#fff" stroke="#8a83a3" stroke-width="4"/><path d="M103 62h24v22h22v24h-22v22h-24v-22H81V84h22Z" fill="#e34f4f"/><g class="g"></g>`,
    ctrl: `<div class="o" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center"></div>`, note: "لعبة للتعلّم. التشخيص الحقيقي يقوم به الطبيب وحده، بعد فحص وتحاليل."});
  const btn = a => { m.$(".o").innerHTML = a.map(([v, s]) => `<button type="button" class="btn small ${st ? "mint" : "blue"}" data-o="${v}">${s}</button>`).join(""); m.on("[data-o]", b => pick(b.dataset.o, b)); };
  const bar = () => m.bars([["💚 صحّة المريض", hp, 100, hp > 60 ? "#2ec4a6" : "#ff9f1c", hp + " %"], ["⭐ من أوّل محاولة", ok, 12, "#ffc93c", `${ok} من 12`]]);
  const ask = () => { const c = Q[i], o = mix(Q.filter(x => x !== c)).slice(0, 2); first = 1; btn(mix([c, ...o]).map(x => st ? [x[0] + x[1], `${x[4][0]} ${x[4][1]}`] : [x[0] + x[1], x[3]])); bar(); };
  const pick = (v, b) => { const c = Q[i]; if (v !== c[0] + c[1]) { first = 0; b.disabled = true; return m.say("❌ أعيد قراءة الأعراض. ما الذي ينقص أو يكثر؟"); } ok += first;
    if (!st) { st = 1; hp = 60; m.say(`✅ السبب: ${c[3]}. ما الغذاء الذي ننصح به؟`); ask(); } else { hp = 100; bar(); m.say(i === 5 ? `🏆 أنهيت العيادة: ${ok} من 12 من أوّل محاولة!` : `✅ أحسنت: ${c[4][1]}. شكرًا يا دكتور!`); m.$(".o").innerHTML = `<button type="button" class="btn small nx">${i === 5 ? "🔄 من جديد" : "المريض التالي"}</button>`; m.on(".nx", () => { if (i === 5) start(); else { i++; st = 0; hp = 30; m.say("ما سبب هذه الأعراض؟"); ask(); } }); } };
  const start = () => { Q = mix(C); i = st = ok = 0; hp = 30; m.say("أقرأ ما يقوله المريض. ما السبب؟"); ask(); }; start();
  m.loop(t => { const c = Q[i], y = hp === 100 ? -Math.abs(Math.sin(t * 5)) * 24 : Math.sin(t * 2) * 4; m.$(".g").innerHTML = `${E(640, 250 + y, c[0], 130)}${E(712, 130 + y, hp === 100 ? "😀" : hp === 60 ? "🙂" : "😣", 46)}${T(640, 306, c[1], 22)}<path d="M80 176H520a18 18 0 0 1 18 18v10l24 12l-24 8v16a18 18 0 0 1-18 18H80a18 18 0 0 1-18-18V194a18 18 0 0 1 18-18Z" fill="#fff" stroke="#2b2350" stroke-width="4"/>${T(300, 226, hp === 100 ? "أشعر بتحسّن، شكرًا!" : c[2], c[2].length > 36 ? 21 : 23)}${E(340, 120 + Math.sin(t * 2.4) * 4, "👩‍⚕️", 90)}`; });
}
