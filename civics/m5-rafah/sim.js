(() => {
  const L = [["💡", "أطفئ الأضواء عند الخروج", 6], ["🚿", "دوش قصير بدل الحمّام المملوء", 5], ["🔌", "أفصل الشواحن", 2], ["🚰", "أصلح الحنفيّة التي تقطر", 4], ["🍞", "لا نرمي الخبز", 7], ["🚶", "نمشي في المسافات القصيرة", 8]], el = IJ.stage("🐷 حصّالة العائلة", `<div data-l style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px"></div><div style="height:34px;border-radius:17px;background:#eee7ff;border:3px solid #2b2350;margin:16px 0;overflow:hidden"><div data-b style="height:100%;width:0;background:#2ec4a6;transition:width .5s"></div></div><div class="say" aria-live="polite" data-f></div>`), $ = k => el.querySelector(`[data-${k}]`);
  $("l").innerHTML = L.map(([e, t, v], i) => `<label style="display:flex;gap:10px;align-items:center;background:#fff;border:3px solid #e3def4;border-radius:16px;padding:10px;font-weight:800;cursor:pointer"><input type="checkbox" data-i="${i}" style="width:26px;height:26px;flex:none"><span>${e} ${t}</span></label>`).join("");
  const run = () => { const s = [...el.querySelectorAll("input:checked")].reduce((t, c) => t + L[c.dataset.i][2], 0), y = s * 12; $("b").style.width = y / 384 * 100 + "%"; $("f").textContent = !s ? "أختار الأفعال التي سنقوم بها، وأرى كم نقتصد (أرقام للمثال)." : `نقتصد ${s} دينارًا في الشهر، أي ${y} دينارًا في السنة. ${y >= 384 ? "🏆 الحصّالة امتلأت: رحلة عائليّة!" : y >= 200 ? "🎉 يمكننا شراء كتب وألعاب." : "بداية جيّدة، أضيف فعلًا آخر."}`; };
  $("l").onchange = run; run();
})();
IJ.liba("أسعد عائلتي", [
  ["🔥", "city", "أخي الصغير يقترب من الفرن الساخن.", ["أبعده بسرعة وأنادي كبيرًا", "أصوّره", "أضحك"], 0, "السلامة أوّلًا."],
  ["🧦", "city", "جواربي في كلّ مكان.", ["أضعها في سلّة الغسيل", "أخفيها تحت السرير", "أنتظر أمّي"], 0, "بيت نظيف بيت مريح."],
  ["📞", "city", "شخص يسأل على الهاتف: هل أنت وحدك؟", ["نعم، تعال", "أغلق الخطّ وأخبر والديّ", "أعطيه العنوان"], 1, "لا نعطي معلومات لغريب."],
  ["🎁", "garden", "عيد ميلاد أمّي ولا مال عندي.", ["أحزن", "لا أفعل شيئًا", "أصنع بطاقة وأساعدها طوال اليوم"], 2, "أجمل الهدايا لا تُشترى."],
  ["🌙", "city", "أبي نائم بعد عمل الليل.", ["أركض في البيت", "ألعب بهدوء", "أشغّل الموسيقى"], 1, "الهدوء من الرفاه."],
  ["📖", "school", "عدد الامتحان ضعيف.", ["أخفيه", "أخبر والديّ ونضع خطّة", "أمزّقه"], 1, "الصدق يساعد على النجاح."]
], "عائلتك محظوظة بك!");
