/* مذكّرة الإيقاظ العلمي للسنة الخامسة : نموذج السنة السادسة (mudhakkira6.js) بكتابة مختصرة.
   في mudhakkira.js :  rendu: main => MD5(main),  hissa: {rev, issue, hypo, verify, use, assess, map}
   كلّ مرحلة قائمة أسطر [نشاط الأستاذ، نشاط المتعلّم، الوسائل، المهارة]، والأخيران اختياريّان. داخل الخانة، حسب أوّل السطر:
     «!» استنتاج بالأحمر   ·   «@fig» رسم الدرس من content.js   ·   «#» جدول: الأسطر بـ « / » والخانات بـ « ; »
   map : [[عنوان, [سطر، سطر…]], …] أسهم، أو {wheel: […أربعة]} دائرة بأربعة أرباع («|» يقسم العنوان سطرين). */
window.MD5 = main => {
  const F = window.FICHE, H = F.hissa, id = document.body.dataset.lesson, plan = SITE.plan.science5Kitab;
  const U = plan.find(u => u.items.some(i => i.lesson === id)), p = U?.items.find(i => i.lesson === id).p, bio = !/ضوء|كهرب/.test(U?.unit || "");
  const D = {rev: ["التذكّر", "شفاهي"], issue: ["//", "شفاهي"], hypo: ["التفاوض", "الحوار"], verify: ["المعرفة", "السبّورة + كرّاسات الإيقاظ العلمي"], use: ["تنظيم المعرفة، هيكلتها، عرضها", "مطبوعات + كرّاسات الإيقاظ العلمي"], assess: ["تقدير الذات + القدرة على الإنجاز الفردي", "مطبوعات على كرّاسات القسم"]};
  const table = l => `<table class="in">${l.slice(1).split(" / ").map((r, i) => `<tr>${r.split(";").map(c => i ? `<td>${c.trim() || "&nbsp;"}</td>` : `<th>${c.trim()}</th>`).join("")}</tr>`).join("")}</table>`;
  const cell = t => t.split("\n").map(l => l.trim()).filter(Boolean).map((l, i) => l === "@fig" ? l : l[0] === "#" ? table(l) : l[0] === "!" ? `! * ${l.slice(1).trim()}` : /^[*+<]/.test(l) ? l : `${i ? "+" : "*"} ${l}`).join("\n");
  const star = s => s === "//" ? s : "* " + s, rows = {};
  for (const k in D) rows[k] = H[k].map(([a, b, means, skill]) => [cell(a), cell(b), star(skill || D[k][0]), star(means || D[k][1])]);
  rows.use.unshift(["-1- يدعوهم إلى تلخيص الدرس في الخارطة الذهنيّة.", "* يعمّر الخارطة الذهنيّة ويعرضها على رفاقه.", star(D.use[0]), star(D.use[1])]);
  rows.use.slice(1).forEach((r, i) => { r[0] = r[0].replace(/^\* /, `-${i + 2}- `); r[2] = "* نقل أثر التعلّم"; });
  if (p) rows.use.push([`-${rows.use.length + 1}- يختار تمرينًا من كتاب التلميذ (الدرس في ص ${p} وما بعدها).`, "* ينجز التمرين ثمّ يصلحه جماعيًّا.", "* نقل أثر التعلّم", "* كتاب التلميذ"]);
  const T = (x, y, t, s, c, a = "middle") => `<text x="${x}" y="${y}" font-size="${s}" font-weight="800" fill="${c}" text-anchor="${a}" style="direction:rtl">${t}</text>`;
  const wheel = (R, full) => { const Q = [["M306 194V44A150 150 0 0 1 456 194Z", 366, 130, 516, 60], ["M294 194V44A150 150 0 0 0 144 194Z", 234, 130, 84, 60], ["M306 206V356A150 150 0 0 0 456 206Z", 366, 270, 516, 340], ["M294 206V356A150 150 0 0 1 144 206Z", 234, 270, 84, 340]];
    return `<svg viewBox="-10 -10 620 420" role="img" aria-label="خارطة ذهنيّة: ${R.map(r => r[0].replace("|", " ")).join("، ")}">` + R.map(([, L], i) => { const [, , , x, y] = Q[i]; return `<rect x="${x - 90}" y="${y - 62}" width="180" height="124" rx="12" fill="#fff" stroke="#4b5a86" stroke-width="2.5"/>`; }).join("") + R.map(([t, L], i) => { const [d, a, b, x, y] = Q[i], n = t.split("|"); return `<path d="${d}" fill="#4c3d96" stroke="#fff" stroke-width="5"/>` + n.map((l, j) => T(a, b + (j - (n.length - 1) / 2) * 27, l, 21, "#fff")).join("") + L.map((l, j) => T(x, y + 6 + (j - (L.length - 1) / 2) * 30, full ? l : "..................", 17, full ? "#8a1a16" : "#2b2350")).join(""); }).join("") + "</svg>"; };
  F.sana = "خامسة";
  F.sessions = [{tab: F.content, fatra: "........", yawm: "........", aim: F.aim + ".", content: F.content, goal: F.goal, rows,
    comp: bio ? "" : "حلّ وضعيّات مشكل دالّة وإنجاز بحوث ومشاريع متّصلة ببعض الظواهر الفيزيائيّة في علاقتها بالمحيط.",
    map: H.map.wheel ? full => wheel(H.map.wheel, full) : H.map.map(([t, L]) => [t.split("|"), L])}];
  MD6(main);
};
