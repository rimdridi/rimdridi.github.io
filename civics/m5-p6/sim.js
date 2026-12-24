(() => {
  const E = [["📚 شراء 5 قصص", -20], ["🎨 بيع أعمال يدويّة", 45], ["🖍️ أدوات مشتركة", -15], ["🎁 هديّة لزميل مريض", -12], ["🌱 بيع نباتات", 18], ["🎂 حفل نهاية السنة", -30]]; let i = 0, sum = 30, t = 0;
  const el = IJ.stage("📒 أنا أمين المال", `<div class="tbl" style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;text-align:center;font-weight:800"><thead><tr style="background:#ddeafd"><th style="padding:8px">البيان</th><th>دخل</th><th>خرج</th><th>الباقي</th></tr></thead><tbody data-t></tbody></table></div><div data-q style="text-align:center;font-weight:800;margin:12px"></div><div class="ctrl"><input type="number" inputmode="numeric" aria-label="الباقي" data-i style="font:inherit;width:110px;padding:8px;border-radius:12px;border:3px solid #7c5cff;text-align:center"><button type="button" class="btn small" data-g>أسجّل</button></div><div class="say" aria-live="polite" data-f>في الصندوق 30 دينارًا من المساهمات.</div>`), $ = k => el.querySelector(`[data-${k}]`);
  const row = (a, v, s) => $("t").insertAdjacentHTML("beforeend", `<tr style="border-top:2px solid #e3def4"><td style="padding:8px">${a}</td><td>${v > 0 ? v + " د" : ""}</td><td>${v < 0 ? -v + " د" : ""}</td><td>${s} د</td></tr>`);
  const ask = () => { t = 0; if (i < E.length) $("q").textContent = `${E[i][0]}: ${Math.abs(E[i][1])} دينارًا. كم الباقي؟`; else { $("q").textContent = `🏆 دفتر صحيح! بقي ${sum} دينارًا للسنة القادمة.`; $("g").disabled = $("i").disabled = true; } };
  const go = () => { if ($("i").value === "") return; const r = sum + E[i][1]; if (+$("i").value === r) { $("f").textContent = `✅ ${sum} ${E[i][1] < 0 ? "−" : "+"} ${Math.abs(E[i][1])} = ${r}`; sum = r; row(...E[i], r); i++; $("i").value = ""; ask(); } else $("f").textContent = ++t > 1 ? `💡 أحسب: ${sum} ${E[i][1] < 0 ? "−" : "+"} ${Math.abs(E[i][1])}` : "❌ هل هو دخل أم خرج؟ أحاول من جديد."; };
  row("💰 مساهمات", 30, 30); $("g").onclick = go; $("i").onkeydown = e => { if (e.key === "Enter") go(); }; ask();
})();
IJ.liba("هيئة التعاونيّة", [
  ["🗳️", "office", "فرز الأصوات: ورقتان ملتصقتان لنفس المترشّح.", ["نحسبهما صوتين دون نقاش", "نتثبّت من عدد المصوّتين", "نخفيهما"], 1, "عدد الأوراق = عدد المصوّتين."],
  ["🙊", "school", "أمينة المال لا تعرض الدفتر.", ["نطلب عرضه في الاجتماع", "نتّهمها بالسرقة", "نصمت"], 0, "الشفافيّة حقّ للجميع."],
  ["🏥", "clinic", "زميلنا في المستشفى.", ["ننتظر عودته", "نقرّر هديّة ورسالة جماعيّة", "نلعب"], 1, "التعاونيّة تضامن."],
  ["😠", "school", "خسر اقتراحي في التصويت.", ["أغادر التعاونيّة", "أمزّق الأوراق", "أحترم القرار وأقترح لاحقًا"], 2, "روح ديمقراطيّة."],
  ["🖍️", "school", "عادت الألوان المشتركة ناقصة.", ["نتّفق على جدول إعارة", "نغلق الصندوق نهائيًّا", "نتشاجر"], 0, "نحسّن التنظيم."],
  ["🔁", "school", "الرئيس يريد البقاء كلّ السنة دون انتخاب.", ["نقبل خوفًا", "نحترم القانون: انتخاب كلّ ثلاثي", "نلغي التعاونيّة"], 1, "التداول على المسؤوليّة."]
], "تعاونيّة ناجحة!");
