/* عيادة الأشعّة : أقرأ الصورة، أشخّص، ثمّ أختار التصرّف السليم */
{
  const {T, E} = LAB, D = {full: "كسر تامّ", part: "كسر غير تامّ", bits: "تفتّت", sprain: "التواء", disl: "خلع", tear: "تمزّق عضلي"};
  const WHY = {full: "انفصل العظم إلى جزأين.", part: "شقّ في العظم، دون انفصال.", bits: "العظم قطع كثيرة.", sprain: "العظام في مكانها لكنّ الرباط تمزّق.", disl: "رأس العظم خرج من مكانه.", tear: "ألياف العضلة انقطعت."};
  const ST = {full: "سقطت أمل من الدرّاجة", part: "تعثّر آدم في الساحة", bits: "حادث مرور", sprain: "لوت سارة كعبها", disl: "سقط رامي على كتفه", tear: "توقّف العدّاء فجأة"};
  const ACT = [["أنادي كهلًا ولا أحرّك المصاب", 1], ["أشدّ العضو ليعود إلى مكانه", 0], ["أطلب منه أن يواصل اللعب", 0]];
  let q = [], cur = "", n = 0, ok = 0, first = true, scan = 0;
  const m = LAB({t: "عيادة الأشعّة", h: 350, label: "صورة أشعّة لإصابة", bg: "#dff1ec", svg: `<rect x="250" y="16" width="300" height="318" rx="18" fill="#12294d" stroke="#52607a" stroke-width="8"/><g class="x" transform="translate(400 176) scale(1.45)"></g><rect class="ln" x="254" width="292" height="8" fill="#5ad1ff" opacity=".7"/><g class="c"></g>`, ctrl: `<span class="op"></span>`, say: "", note: "الصور هنا رسوم مبسّطة. في الواقع الطبيب وحده يشخّص الإصابة. والعضلات والأربطة لا تظهر جيّدًا في الأشعّة العاديّة، فيستعمل الطبيب فحوصًا أخرى."});
  const btn = (l, f) => { m.$(".op").innerHTML = l.map((x, i) => `<button type="button" class="btn small ${["blue", "alt", "mint"][i % 3]}" data-k="${i}">${x[0]}</button>`).join(" "); m.all(".op button").forEach(e => e.addEventListener("click", () => f(l[+e.dataset.k], e))); };
  const load = () => {
    if (!q.length) { if (n) { m.say(`🏆 عالجتَ ${n} حالات: ${ok} تشخيصات صحيحة من المحاولة الأولى.`); n = ok = 0; btn([["🔄 مرضى جدد"]], () => { q = []; n = 0; start(); }); return; } }
    cur = q.shift(); n++; first = true; scan = 0; m.$(".x").innerHTML = LESSON.X[cur]; m.$(".c").innerHTML = `${E(670, 130, "🧑‍⚕️", 90)}${T(670, 200, ST[cur], 19)}${E(125, 130, "🤕", 90)}${T(125, 200, `الحالة ${n} من 6`, 20)}`;
    m.say("🩻 ألاحظ الصورة: ما الإصابة؟"); const o = DR.mix([cur, ...DR.mix(Object.keys(D).filter(k => k !== cur), n * 37 + 5).slice(0, 2)], n * 91 + 3);
    btn(o.map(k => [D[k], k]), (c, e) => { if (c[1] !== cur) { first = false; e.disabled = true; return m.say(`❌ ليس ${c[0]}. أدقّق النظر من جديد.`); } if (first) ok++; m.say(`✅ ${D[cur]}: ${WHY[cur]} والآن: ما أوّل شيء كان يجب فعله عند الحادث؟`); btn(DR.mix(ACT, n * 13 + 1), (a, f) => { if (!a[1]) { f.disabled = true; return m.say("❌ هذا قد يزيد الإصابة! أختار تصرّفًا آخر."); } m.say("✅ نعم! الهدوء، ثمّ كهل، ثمّ الإسعاف 190."); btn([["المريض التالي ⬅️"]], load); }); });
  };
  const start = () => { q = DR.mix(Object.keys(D), Date.now() % 9973); load(); }; start();
  m.loop((t, d) => { scan += d; m.at(".ln", {y: 24 + (Math.sin(scan * 2.2 - 1.57) + 1) / 2 * 296}); });
}
