(() => {
  const D = [["🏫", "التربية"], ["🏥", "الصحّة"], ["🛣️", "الطرقات"], ["👮", "الأمن"], ["🌳", "البيئة"], ["🎭", "الثقافة والرياضة"]], v = D.map(() => 0);
  const el = IJ.stage("💰 أنا وزير الماليّة", `<p style="font-weight:800;text-align:center">عندي 20 قطعة من مال الضرائب. أوزّعها على الخدمات.</p><div data-c style="font-size:24px;text-align:center;min-height:70px"></div><div data-l style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px"></div><div class="ctrl"><button type="button" class="btn small" data-g>أعرض الميزانيّة على النوّاب</button></div><div class="say" aria-live="polite" data-f>لكلّ خدمة قطعتان على الأقلّ لتعمل.</div>`), $ = k => el.querySelector(`[data-${k}]`), left = () => 20 - v.reduce((a, b) => a + b, 0);
  const draw = () => { $("c").textContent = "🪙".repeat(left()) || "وُزّع كلّ المال ✔"; el.querySelectorAll("[data-n]").forEach((e, i) => e.textContent = v[i]); };
  $("l").innerHTML = D.map(([e, n], i) => `<div style="background:#fff;border:3px solid #e3def4;border-radius:16px;padding:10px;text-align:center;font-weight:800"><div style="font-size:38px">${e}</div>${n}<div style="display:flex;justify-content:center;align-items:center;gap:12px;margin-top:6px"><button type="button" class="btn small alt" data-i="${i}" data-d="-1" aria-label="أنقص ${n}">−</button><span data-n style="font-size:24px;min-width:28px">0</span><button type="button" class="btn small alt" data-i="${i}" data-d="1" aria-label="أزيد ${n}">+</button></div></div>`).join("");
  $("l").querySelectorAll("button").forEach(b => b.onclick = () => { const i = +b.dataset.i, d = +b.dataset.d; if (d > 0 && !left()) { $("f").textContent = "لا يوجد مال آخر! أنقص من خدمة لأزيد في أخرى: هذا صعب، أليس كذلك؟"; return; } v[i] = Math.max(0, v[i] + d); draw(); });
  $("g").onclick = () => { const z = D.filter((_, i) => v[i] < 2).map(x => x[1]); $("f").textContent = left() ? `بقيت ${left()} قطع لم توزّع.` : z.length ? `❌ رفض النوّاب الميزانيّة. مال قليل لـ: ${z.join("، ")}.` : `✅ صودق على الميزانيّة! أكبر نصيب: ${D[v.indexOf(Math.max(...v))][1]}. لا يوجد توزيع واحد صحيح: أبرّر اختياري لزملائي.`; };
  draw();
})();
IJ.liba("مواطن مسؤول", [
  ["🧾", "city", "اشتريت حذاء. ماذا أطلب؟", ["وصل الشراء", "لا شيء", "كيسين"], 0, "الوصل يحمي حقّي وحقّ الدولة."],
  ["🏭", "factory", "مصنع يخفي أرباحه.", ["شطارة", "تهرّب ضريبي يعاقب عليه القانون", "أمر عادي"], 1, "يحرم الجميع من خدمات."],
  ["🏥", "clinic", "المستشفى يحتاج جهازًا جديدًا. من أين المال؟", ["من السماء", "من المرضى فقط", "من ميزانيّة الدولة"], 2, "مال الضرائب."],
  ["🚛", "city", "شاحنة الفضلات تحتاج إلى وقود.", ["المعاليم البلديّة", "مال السائق", "لا تحتاج مالًا"], 0, "معاليم يدفعها السكّان."],
  ["📊", "office", "مواطن يسأل: كيف صُرف المال؟", ["ليس شأنه", "من حقّه أن يعرف", "نطرده"], 1, "الشفافيّة حقّ."],
  ["🚧", "city", "كسروا لافتة طريق جديدة.", ["ليست لي", "هي بمال عائلتي أيضًا، أعلم الكبار", "آخذها للبيت"], 1, "نحمي ما دفعنا ثمنه."]
], "مواطن مسؤول!");
