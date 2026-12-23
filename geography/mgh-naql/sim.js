/* وكيل الأسفار : ستّ مهمّات، أختار الوسيلة فتتحرّك على الخريطة. المدد تقريبيّة */
{
  const {map, P} = MGH, box = document.getElementById("sim"), $ = s => box.querySelector(s);
  const VH = {car: ["🚗", "سيّارة أو شاحنة"], train: ["🚆", "قطار"], plane: ["✈️", "طائرة"], ship: ["🚢", "سفينة"]};
  // [المهمّة، الانطلاق، الوصول، الوسيلة الأنسب، المسار البرّي، لكلّ وسيلة : ساعات أو سبب المنع، التفسير، المسار البحري]
  const J = [
    ["عائلة تسافر من تونس إلى صفاقس ومعها أمتعة كثيرة", "car", [[10.17, 36.8], [10.6, 35.8], [10.7, 34.75]], {car: 3, train: 4, plane: "المسافة قصيرة، والطائرة غير عمليّة.", ship: "لا يوجد خطّ بحري للمسافرين بين المدينتين."}, "الطريق السيّارة سريعة وتوصل العائلة إلى باب المنزل."],
    ["مسافرة تريد أسرع رحلة من طنجة إلى الدار البيضاء دون تلوّث كبير", "train", [[-5.8, 35.7], [-6.6, 34.2], [-7.6, 33.55]], {car: 4, train: 2, plane: "الوصول إلى المطار والانتظار أطول من الرحلة.", ship: "السفينة بطيئة جدًّا هنا."}, "البراق قطار فائق السرعة: حوالي ساعتين."],
    ["آلاف الأطنان من الحديد من الزويرات إلى نواذيبو", "train", [[-12.5, 22.7], [-13.1, 21.4], [-17, 21]], {car: "نحتاج إلى مئات الشاحنات!", train: 18, plane: "الحديد ثقيل جدًّا على الطائرة.", ship: "الزويرات بعيدة عن البحر."}, "قطار الحديد من أطول القطارات في العالم."],
    ["وفد يسافر من تونس إلى الرباط", "plane", [[10.17, 36.8], [2, 39], [-6.84, 34.02]], {car: "الحدود بين الجزائر والمغرب الأقصى مغلقة.", train: "لا يوجد خطّ مفتوح بين الجزائر والمغرب الأقصى.", plane: 3, ship: "لا توجد رحلة بحريّة مباشرة للمسافرين."}, "الطائرة هي الحلّ العملي اليوم."],
    ["حاويات من طنجة المتوسّط إلى طرابلس", "ship", [[-5.4, 36], [0, 36.6], [5, 37.7], [10.5, 37.9], [12, 35.4], [13.2, 33]], {car: "طريق طويل، والحدود مغلقة في جزء منه.", train: "لا توجد سكّة تصل إلى طرابلس.", plane: "الحاويات ثقيلة، والكلفة مرتفعة جدًّا.", ship: 72}, "السفينة تحمل آلاف الحاويات بكلفة قليلة."],
    ["دواء مستعجل من طرابلس إلى بنغازي", "plane", [[13.19, 32.88], [16.8, 33.4], [20.07, 32.12]], {car: 12, train: "لا توجد سكّة حديديّة مستغلّة في ليبيا.", plane: 1, ship: 30}, "حوالي ألف كيلومتر: الطائرة تربح الوقت."]];
  let j = 0, first = true, ok = 0, raf = 0;
  box.innerHTML = `<h2>وكيل الأسفار</h2><div class="stage"><p class="feedback" id="q" aria-live="polite"></p>${map({cls: "", fill: "#eef3dc", names: false, extra: `<g id="tr"></g>`})}<div class="ctrl" id="v">${Object.entries(VH).map(([k, v]) => `<button class="btn small blue" data-v="${k}">${v[0]} ${v[1]}</button>`).join("")}</div><div class="say" id="s" aria-live="polite"></div><p class="feedback">من المحاولة الأولى: <b id="n">0</b> من 6</p><div class="ctrl"><button class="btn small mint" id="nx" hidden>المهمّة التالية</button></div><p class="tip">المسارات والمدد تقريبيّة.</p></div>`;
  const H = h => h === 1 ? "ساعة واحدة" : h === 2 ? "ساعتين" : h < 11 ? `${h} ساعات` : h >= 48 ? `${h / 24} أيّام` : `${h} ساعة`;
  const draw = (k, v) => {
    const Q = J[j][2].map(p => P(...p)), seg = Q.slice(1).map((q, i) => Math.hypot(q[0] - Q[i][0], q[1] - Q[i][1])), tot = seg.reduce((a, b) => a + b, 0); let d = tot * k, i = 0; while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
    const r = d / seg[i], x = Q[i][0] + (Q[i + 1][0] - Q[i][0]) * r, y = Q[i][1] + (Q[i + 1][1] - Q[i][1]) * r, e = Q[Q.length - 1], rt = e[0] > Q[0][0], plane = v === "plane";
    $("#tr").innerHTML = `<polyline points="${Q.map(q => q.join()).join(" ")}" fill="none" stroke="#7c5cff" stroke-width="5" stroke-dasharray="3 11" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${Q[0][0]}" cy="${Q[0][1]}" r="9" fill="#2ec4a6" stroke="#fff" stroke-width="3"/><circle cx="${e[0]}" cy="${e[1]}" r="9" fill="#ff6b6b" stroke="#fff" stroke-width="3"/><text x="${e[0]}" y="${e[1] - 12}" font-size="30" text-anchor="middle">🏁</text>${v ? `<g transform="translate(${x} ${y - (plane ? Math.sin(k * Math.PI) * 24 : 0)}) ${rt && !plane ? "scale(-1 1)" : ""} ${plane && !rt ? "rotate(-90)" : ""}"><circle r="25" fill="#fff" stroke="#2b2350" stroke-width="3"/><text y="12" font-size="34" text-anchor="middle">${VH[v][0]}</text></g>` : ""}`;
  };
  const ask = () => { cancelAnimationFrame(raf); if (j === 6) { j = 0; ok = 0; $("#n").textContent = 0; } first = true; $("#q").textContent = `📋 المهمّة ${j + 1} من 6: ${J[j][0]}.`; $("#s").textContent = "أختار أنسب وسيلة نقل."; $("#nx").hidden = true; box.querySelectorAll("[data-v]").forEach(b => b.disabled = false); draw(0); };
  box.querySelectorAll("[data-v]").forEach(b => b.onclick = () => {
    const v = b.dataset.v, o = J[j], r = o[3][v]; if (typeof r === "string") { first = false; b.disabled = true; $("#s").textContent = `❌ ${r}`; return; }
    const good = v === o[1]; if (!good) first = false; box.querySelectorAll("[data-v]").forEach(z => z.disabled = true); $("#s").textContent = "الرحلة انطلقت..."; const t0 = performance.now(), T = v === "plane" ? 1300 : v === "ship" ? 2600 : 1900;
    const f = t => { const k = Math.min(1, Math.max(0, (t - t0) / T)); draw(k, v); if (k < 1) { raf = requestAnimationFrame(f); return; } if (good) { if (first) $("#n").textContent = ++ok; j++; $("#nx").hidden = false; $("#nx").textContent = j === 6 ? "أبدأ من جديد" : "المهمّة التالية"; $("#s").textContent = `✅ وصلنا بعد حوالي ${H(r)}. ${o[4]}${j === 6 ? " 🏆 أنهيت كلّ المهمّات!" : ""}`; } else { box.querySelectorAll("[data-v]").forEach(z => z.disabled = typeof o[3][z.dataset.v] === "string" && z.disabled && z === b || z === b); $("#s").textContent = `وصلنا بعد حوالي ${H(r)}، لكن توجد وسيلة أنسب. أجرّب!`; } }; raf = requestAnimationFrame(f);
  });
  $("#nx").onclick = ask; ask();
}
