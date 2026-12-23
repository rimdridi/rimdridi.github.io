/* 48 ساعة داخل الجرح. نموذج مبسّط: تكاثر الجراثيم ثمّ تدخّل الكريات البيضاء، مع تنظيف أو دونه */
{
  const {T, b} = LAB; let h = 0, run = 0, clean = false, told = 0;
  const m = LAB({t: "48 ساعة داخل الجرح", h: 370, label: "مقطع في جرح يتغيّر مع الساعات", bg: "#eaf6ff", svg: `<g class="g"></g>`,
    ctrl: b("dirty", "🚫 أترك الجرح", "") + b("clean", "💧🩹 أنظّف وأضمّد", "mint") + `<button type="button" class="btn small blue go">▶ أشغّل الساعة</button><label>الساعة: <input type="range" class="h" min="0" max="48" step="0.5" value="0"></label>`, say: "أختار: أترك الجرح أم أنظّفه؟ ثمّ أشغّل الساعة."});
  m.pick("[data-v]", v => { clean = v === "clean"; h = 0; told = 0; run = 0; m.$(".go").textContent = "▶ أشغّل الساعة"; m.say(clean ? "أزال الماء أغلب الجراثيم، والضمادة تعزل الجرح. أشغّل الساعة." : "بقيت الجراثيم والأوساخ في الجرح. أشغّل الساعة."); })("dirty");
  m.on(".go", () => { if (h >= 48) h = 0, told = 0; run = !run; m.$(".go").textContent = run ? "⏸ أوقف" : "▶ أشغّل الساعة"; }); m.on(".h", e => h = +e.value);
  const S = Array.from({length: 40}, (_, i) => [i * .7549 % 1, i * .5698 % 1]);
  m.loop((t, d) => {
    if (run) { h = Math.min(48, h + d * 3.2); m.$(".h").value = h; if (h >= 48) { run = 0; m.$(".go").textContent = "🔄 من جديد"; } }
    const g = clean ? 3 * Math.exp(-h / 8) : 4 + 32 / (1 + Math.exp(-(h - 14) / 4)), w = clean ? 4 : 2 + 16 / (1 + Math.exp(-(h - 20) / 4)), inf = clean ? .08 * Math.exp(-h / 20) : 1 / (1 + Math.exp(-(h - 18) / 5)), pus = clean ? 0 : 1 / (1 + Math.exp(-(h - 32) / 4)), top = 150 - inf * 74, tC = 36 + inf * 2.6;
    const red = `rgb(255,${Math.round(196 - inf * 80)},${Math.round(168 - inf * 78)})`;
    m.$(".g").innerHTML = `<path d="M0 150H190Q400 ${top - (150 - top) * .9} 610 150H800V370H0Z" fill="${red}"/><path d="M0 150H190Q400 ${top - (150 - top) * .9} 610 150H800" fill="none" stroke="#a5522f" stroke-width="12"/><ellipse cx="400" cy="216" rx="${130 * pus}" ry="${50 * pus}" fill="#ffe57a"/><path d="M380 ${top + 4}L400 ${top + 86}L420 ${top + 4}Z" fill="${clean ? "#e98a86" : "#8a1c22"}"/>${clean ? `<rect x="330" y="${top - 16}" width="140" height="24" rx="12" fill="#f3d9b1" stroke="#b98a5e" stroke-width="3"/>` : ""}
      <path d="M0 320Q400 290 800 320" fill="none" stroke="#e34f4f" stroke-width="${22 + inf * 34}"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${(i * 145 + t * (50 + inf * 60)) % 860 - 30}" cy="${312 + Math.sin(i * 2) * 7}" r="9" fill="#a3161f"/>`).join("")}
      ${S.slice(0, Math.round(g)).map(([a, c], i) => `<rect transform="translate(${290 + a * 220 + Math.sin(t * 2 + i) * 5} ${188 + c * 72 + Math.cos(t * 2.2 + i) * 4}) rotate(${i * 47 + t * 20})" x="-9" y="-4.500" width="18" height="9" rx="4.500" fill="#2f8f4f"/>`).join("")}
      ${S.slice(0, Math.round(w)).map(([a, c], i) => { const k = Math.min(1, Math.max(0, (h - 12 - i) / 10)), q = clean ? 0 : k, x = 180 + a * 440, y = 314; return `<g transform="translate(${x + (300 + c * 200 - x) * q + Math.sin(t + i) * 5} ${y + (196 + a * 64 - y) * q + Math.cos(t * 1.3 + i) * 4})"><circle r="15" fill="#fff" stroke="#6b5fb0" stroke-width="3"/><path d="M-6-4q6-6 11 1q-2 8-10 6Z" fill="#6b5fb0"/></g>`; }).join("")}
      ${T(100, 44, `الساعة ${Math.floor(h)}`, 28)}${T(690, 40, `${tC.toFixed(1).replace(".", ",")}° في الموضع`, 22)}`;
    m.bars([["🦠 الجراثيم", g, 40, "#2f8f4f"], ["⚪ الكريات البيضاء", w, 20, "#6b5fb0"], ["🔴 الالتهاب", inf * 100, 100, "#e34f4f", inf > .7 ? "شديد" : inf > .25 ? "متوسّط" : "خفيف"]]);
    const s = h >= 48 ? 3 : h > 32 ? 2 : h > 14 ? 1 : 0; if (s > told) { told = s; m.say(clean ? ["", "الجراثيم قليلة، والكريات البيضاء تكفي.", "بدأ الجرح يلتئم.", "🎉 التأم الجرح دون تعفّن: التنظيف السريع يحمي!"][s] : ["", "تكاثرت الجراثيم واتّسعت الأوعية: احمرار وحرارة وانتفاخ وألم.", "خرجت الكريات البيضاء من الوعاء لتهاجم. بدأ القيح يتكوّن.", "⚠️ تعفّن موضعيّ: قيح وألم. نزور الطبيب. أعيد التجربة مع تنظيف الجرح."][s]); }
  });
}
