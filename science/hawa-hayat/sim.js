/* حوض الأسماك: تهوئة ≠ استهلاك. نموذج مبسّط: dO2 = دخول × (100 − O2) − استهلاك × عدد الأسماك */
{
  const {T, E, b} = LAB, IN = {open: .16, pump: .7, lid: 0, oil: 0}, F = ["🐟", "🐠", "🐡", "🐟"];
  const m = LAB({t: "أنقذ الحوض!", h: 360, label: "حوض أسماك يتغيّر فيه الأكسجين", bg: "#dff3ff",
    svg: `<rect y="316" width="800" height="44" fill="#b98a5e"/><rect x="150" y="70" width="500" height="246" fill="#e8f7ff" stroke="#2b2350" stroke-width="6"/><rect class="w" x="153" y="110" width="494" height="203" fill="#5bb8ea"/><path d="M153 300q60-22 120 0t124 0t124 0t126-4v17H153Z" fill="#e6cf95"/><path d="M200 300q-14-34 4-64q14 30 0 64M590 300q18-44-4-84q-18 40 4 84" fill="#3fa35a"/><g class="top"></g><g class="bub"></g><g class="fs"></g>${T(400, 40, "الأكسجين الذائب في الماء", 22)}`,
    ctrl: b("open", "حوض مفتوح", "") + b("pump", "مضخّة هواء", "mint") + b("lid", "غطاء محكم") + b("oil", "طبقة زيت") + `<label>عدد الأسماك: <select class="n"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></label>`,
    say: "أتوقّع أوّلًا: ماذا يحدث إذا غطّيت الحوض؟ ثمّ أجرّب.", note: "هذه محاكاة مبسّطة والزمن فيها سريع. لا أجرّب على سمكة حقيقيّة."});
  let O = 90, mode = "open", low = false;
  const pick = m.pick("[data-v]", v => { mode = v; low = false; m.$(".top").innerHTML = v === "lid" ? `<rect x="140" y="58" width="520" height="16" rx="6" fill="#e34f4f"/>` : v === "oil" ? `<rect x="153" y="98" width="494" height="14" fill="#f2c230"/>` + T(400, 92, "زيت", 18) : v === "pump" ? `<rect x="560" y="44" width="70" height="30" rx="8" fill="#52607a"/><path d="M590 74V296" stroke="#52607a" stroke-width="6"/>` : ""; m.say({open: "الهواء يدخل من سطح الماء. أراقب شريط الأكسجين.", pump: "المضخّة تدفع الهواء في الماء: الفقاقيع كثيرة.", lid: "الغطاء يمنع الهواء من الدخول. أراقب الأسماك.", oil: "الزيت يطفو ويفصل الماء عن الهواء. أراقب الأسماك."}[v]); });
  pick("open");
  m.loop((t, d) => {
    const n = +m.$(".n").value; O = Math.max(8, Math.min(100, O + (IN[mode] * (100 - O) - 2.6 * n) * d));
    m.bars([["الأكسجين", O, 100, O > 55 ? "#2ec4a6" : O > 28 ? "#ff9f1c" : "#e34f4f", Math.round(O) + " %"]]);
    m.$(".fs").innerHTML = F.slice(0, n).map((f, i) => { const deep = 165 + i * 32, y = O < 35 ? 128 + i * 6 + Math.sin(t * 3 + i) * 3 : deep + Math.sin(t * 1.4 + i * 2) * 14, s = O < 35 ? .25 : 1, a = t * .5 * s + i * 1.7, x = 400 + Math.sin(a) * 190; return `<g transform="translate(${x} ${y}) scale(${Math.cos(a) > 0 ? -1 : 1} 1)">${E(0, 14, f, 46)}</g>` + (O < 35 ? E(x + 30, y - 12, "😟", 20) : ""); }).join("");
    m.$(".bub").innerHTML = mode === "pump" ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const k = (t * .6 + i / 8) % 1; return `<circle cx="${590 + Math.sin(i * 9 + k * 8) * 22}" cy="${296 - k * 182}" r="${4 + i % 3 * 2}" fill="#fff" opacity=".85"/>`; }).join("") : mode === "open" ? [0, 1, 2, 3].map(i => { const k = (t * .35 + i / 4) % 1; return `<text x="${230 + i * 110}" y="${78 + k * 60}" font-size="22" fill="#1f5fc4" opacity="${1 - k}">↓</text>`; }).join("") : "";
    if (!low && O < 30) { low = true; m.say("⚠️ الأسماك تصعد إلى السطح: الأكسجين قليل! أتدخّل بسرعة: أفتح الحوض أو أشغّل المضخّة."); }
    if (low && O > 60) { low = false; m.say("🎉 أنقذتَ الأسماك! الهواء ضروري لحياتها حتّى داخل الماء."); }
  });
}
