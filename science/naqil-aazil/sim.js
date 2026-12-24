/* كاشف الموادّ : أتوقّع ثمّ أضع الجسم في فراغ الدارة */
{
  const {T, E} = LAB, O = [["🔑", "مفتاح حديد", 1], ["📏", "مسطرة بلاستيك", 0], ["🪙", "قطعة نقود", 1], ["🥤", "كأس ورق", 0], ["🥄", "ملعقة معدنيّة", 1], ["🧤", "قفّاز مطّاط", 0], ["✏️", "غرافيت قلم الرصاص", 1], ["🧵", "خيط قطن جافّ", 0]];
  let cur = -1, y = 0, gl = 0, u = 0, asked = 0, sc = 0, done = [];
  const m = LAB({t: "كاشف الموادّ", h: 380, label: "دارة فيها فراغ نضع فيه أجسامًا", bg: "#fffbe8", svg: `<g class="g"></g>`,
    ctrl: `<span class="ob" style="display:contents">${O.map((o, i) => `<button type="button" class="btn small alt o" data-i="${i}">${o[0]} ${o[1]}</button>`).join(" ")}</span><br><span class="gs" hidden><button type="button" class="btn small mint" data-g="1">أتوقّع: ناقل</button> <button type="button" class="btn small blue" data-g="0">أتوقّع: عازل</button></span>`, say: "أختار جسمًا لأختبره.", note: "الاختبار بخليّة صغيرة 4,5 فولط فقط، ولا أختبر أيّ شيء في مآخذ المنزل."});
  m.on(".o", e => { if (asked) return; cur = +e.dataset.i; y = 0; asked = 1; m.$(".gs").hidden = false; m.say(`${O[cur][1]}: ما توقّعي؟`); });
  m.on(".gs button", e => { if (asked !== 1) return; asked = 2; m.$(".gs").hidden = true; const good = +e.dataset.g === O[cur][2]; m.say("أضعه في الفراغ…"); setTimeout(() => { if (good && !done.includes(cur)) sc++; if (!done.includes(cur)) done.push(cur); m.all(".o")[cur].style.opacity = .5; m.say(`${good ? "✅ توقّع صحيح" : "❌ لا"}: ${O[cur][1]} ${O[cur][2] ? "ناقل، التيّار يمرّ." : "عازل، التيّار لا يمرّ."}${done.length === 8 ? ` 🏆 ${sc} من 8!` : ""}`); if (done.length === 8) { done = []; sc = 0; m.all(".o").forEach(b => b.style.opacity = 1); } asked = 0; }, 1200); });
  const P = document.createElementNS("http://www.w3.org/2000/svg", "path"); P.setAttribute("d", "M400 300H620V90H180V300Z"); const len = P.getTotalLength();
  m.loop((t, d) => {
    if (asked !== 1 && cur >= 0) y += (1 - y) * Math.min(1, d * 5); const on = y > .93 && O[cur]?.[2]; gl += ((on ? 1 : 0) - gl) * Math.min(1, d * 7); if (on) u += d * 130;
    let s = `<path d="M310 300H180V230M180 160V90H350M450 90H620V300H490" stroke="#e4572e" stroke-width="9" fill="none" stroke-linejoin="round"/>`;
    if (on) for (let i = 0; i < 26; i++) { const q = P.getPointAtLength((u + i * len / 26) % len); s += `<circle cx="${q.x}" cy="${q.y}" r="6" fill="#ffc93c" stroke="#a86c00" stroke-width="1.500"/>`; }
    s += `<circle cx="400" cy="56" r="${40 + gl * 52}" fill="#ffe14d" opacity="${gl * .45}"/><circle cx="400" cy="52" r="33" fill="${LAB.mix("#f4f7fb", "#ffe14d", gl)}" stroke="#8a83a3" stroke-width="3"/><rect x="350" y="80" width="100" height="20" rx="5" fill="#6b5a44"/><rect x="152" y="158" width="56" height="76" rx="8" fill="#d6322d" stroke="#8e1b17" stroke-width="4"/>${T(180, 203, "4,5 ف", 17, "#fff")}<path d="M300 290h16v20h-16ZM484 290h16v20h-16Z" fill="#8a8f9c"/>`;
    s += cur < 0 ? T(400, 308, "فراغ", 22, "#8a83a3") : `${E(400, 322 - (1 - y) * 96, O[cur][0], 78)}<path d="M314 300H366M434 300H488" stroke="#aeb6c4" stroke-width="7" opacity="${y > .9 ? 1 : 0}"/>${T(400, 366, O[cur][1], 21)}`;
    s += `<rect x="640" y="20" width="150" height="44" rx="14" fill="${gl > .5 ? "#2ea36a" : "#8a83a3"}"/>${T(715, 49, gl > .5 ? "التيّار يمرّ" : "لا يمرّ", 20, "#fff")}`; m.$(".g").innerHTML = s;
  });
}
