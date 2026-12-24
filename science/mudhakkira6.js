/* مذكّرة الإيقاظ العلمي للسنة السادسة (وغيرها: sana في FICHE للسنة، comp في الحصّة لمكوّن الكفاية) : النموذج الذي اختارته الأستاذة ريم (ترويسة، 5 أعمدة، 6 مراحل، نسبة النجاح والقرار، خارطة ذهنيّة).
   في mudhakkira.js :  rendu: main => MD6(main),  sessions: [{tab, fatra, yawm, aim, content, goal, map, rows: {rev, issue, hypo, verify, use, assess}}]
   كلّ مرحلة قائمة أسطر [نشاط الأستاذ، نشاط المتعلّم، المهارة، الوسائل]. داخل الخانة: سطر جديد = فقرة، «!» في أوّل السطر = استنتاج بالأحمر، ويجوز HTML.
   sana : السنة في العنوان («سادسة» إن غابت)، و comp في الحصّة : مكوّن الكفاية إن لم يكن المجال حيويًّا.
   map : دالّة تأخذ (full) وتعيد رسم الخارطة، فارغة أو معمّرة. الحقول القديمة (rev, explore, practice…) تبقى وتظهر أسفل الصفحة كاقتراحات تُضاف بضغطة. */
window.MD6 = main => {
  const F = window.FICHE, SS = F.sessions, by = UI.who, dots = "............................................";
  const ST = [["rev", "تعهّد المكتسبات السابقة", "#a9ada2"], ["issue", "الإشكاليّة واستجلاء التصوّرات", "#fff"], ["hypo", "بناء الفرضيّات", "#b9cd86"], ["verify", "التحقّق التجريبي وبناء الاستنتاجات", "#fff"], ["use", "توظيف المفهوم العلمي", "#e6b18f"], ["assess", "التقييم", "#9a9090"]];
  const E = 'contenteditable="true" spellcheck="false"';
  const cell = t => (Array.isArray(t) ? t.join("\n") : t || "").split("\n").map(l => l.trim()).filter(Boolean).map(l => l === "@fig" ? fig : /^<(svg|table|div|figure)/.test(l) ? l : l[0] === "!" ? `<p class="r">${l.slice(1).trim()}</p>` : `<p>${l}</p>`).join("");
  // «@fig» في خانة = رسم الدرس من content.js. map قائمة [[عنوان, [أسطر]]] = خارطة بأسهم
  const C = window.LESSON || {}, fig = C.fig || (C.cours || []).join().match(/<svg[^]*?<\/svg>/)?.[0] || "";
  SS.forEach(s => { if (Array.isArray(s.map)) { const m = s.map; s.map = full => MD6.arrows(m, full); } });
  const row = (l, v) => `<p><u>${l}:</u> <span ${E}>${v}</span></p>`;
  const sheet = (s, n) => `<section class="fiche m6" data-n="${n}"><h1>مذكّرة بيداغوجيّة لحصّة إيقاظ علمي سنة ${F.sana || "سادسة"}<small>${by}</small></h1>
    <div class="m6h"><div class="rb sm">${row("الفترة", s.fatra || "......")}${row("اليوم", s.yawm || "......")}</div>
      <div class="wb">${row("كفاية المجال", "حلّ وضعيّات مشكل دالّة.")}${row("كفاية المادّة", "حلّ وضعيّات مشكل دالّة بإنجاز بحوث ومشاريع.")}${row("مكوّن الكفاية", s.comp || "حلّ وضعيّات مشكل دالّة وإنجاز بحوث ومشاريع متّصلة بالوظائف الحيويّة للكائنات الحيّة في علاقتها بالمحيط.")}${row("الهدف المميّز", s.aim)}</div>
      <div class="rb">${row("المحتوى", s.content)}</div><div class="wb">${row("هدف الحصّة", s.goal)}</div></div>
    <h2>التمشّي البيداغوجي</h2>
    <table class="m6t"><thead><tr><th>المراحل</th><th>نشاط الأستاذ</th><th>نشاط المتعلّم</th><th>المهارة المستهدفة</th><th>الوسائل</th></tr></thead>${ST.map(([k, name, c]) => `<tbody data-k="${k}">${s.rows[k].map((r, i) => `<tr><th style="background:${c}"${i ? ' class="e"' : ""}>${i ? "" : name}</th>${["نشاط الأستاذ", "نشاط المتعلّم", "المهارة", "الوسائل"].map((l, j) => `<td data-l="${l}" ${E}>${cell(r[j])}</td>`).join("")}</tr>`).join("")}</tbody>`).join("")}</table>
    <div class="m6e">${row("* نسبة نجاح الدرس من خلال التمرين التقييمي", dots)}${row("* القرار البيداغوجي", dots)}</div>
    ${s.map ? `<div class="m6m"><h3>الخارطة الذهنيّة لتلخيص الدرس</h3><div class="map">${s.map(false)}</div></div>` : ""}</section>`;
  const X = [["rev", "تعهّد المكتسبات", "rev"], ["explore", "وضعيّات للتحقّق", "verify"], ["conclude", "أسئلة للاستنتاج", "verify"], ["practice", "تمارين للتوظيف", "use"], ["integ", "وضعيّات إدماج", "use"], ["assess", "تمارين تقييميّة", "assess"]];
  const used = JSON.stringify(SS.map(s => s.rows)), left = k => F[k].map((q, i) => [q, i]).filter(([q]) => !used.includes(JSON.stringify(q[0]).slice(1, -1)));
  main.innerHTML = `<style>
    .m6{border-color:#b5483c;outline-color:#e08a4a;font-size:16.5px}.m6 h1{background:#4a2b20}.m6 p{margin:2px 0}.m6 h2{color:#c8322d}
    .m6h{display:grid;grid-template-columns:1fr 2.6fr;gap:12px 16px;align-items:center}.m6h u{color:#5b4a9c;font-weight:800;text-underline-offset:4px}
    .m6h .wb{border:2px solid #4b5a86;border-radius:16px;padding:10px 16px;background:#fff}.m6h .rb{background:linear-gradient(135deg,#d9705f,#efb3a4);border-radius:12px;padding:10px 14px;font-weight:700;color:#3a1712}.m6h .rb u{color:#3a1712}
    .m6t{width:100%;border-collapse:collapse;table-layout:fixed}.m6t th,.m6t td{border:2px solid #444;padding:8px 9px;vertical-align:top;overflow-wrap:break-word}.m6t thead th{background:#b9b9b9;vertical-align:middle}
    .m6t th:nth-child(1){width:14%}.m6t th:nth-child(2){width:34%}.m6t th:nth-child(3){width:29%}.m6t th:nth-child(4){width:11%}.m6t tbody th{text-align:center}
    .m6t>tbody>tr>td:nth-last-child(-n+2){font-size:.86em}.m6t>tbody>tr:not(:last-child)>*{border-bottom:0}.m6t>tbody>tr:not(:first-child)>*{border-top:0}
    .m6t .r{color:#a3201b;font-weight:700}.m6t svg{display:block;direction:ltr;width:100%;max-width:330px;height:auto;margin:6px auto}.m6t figure{margin:0}
    .m6 table.in{width:100%;border-collapse:collapse;margin:5px 0;font-size:.92em;table-layout:fixed}.m6 table.in :is(th,td){border:1px solid #555;padding:3px 5px;font-size:1em;width:auto;text-align:start}.m6 table.in th{background:#ececec}
    .m6e{background:#a9c0dc;border:2px solid #2f4668;border-radius:14px;max-width:620px;margin:18px auto 0;padding:10px 18px;font-weight:700}.m6e u{text-decoration:none}
    .m6m{break-inside:avoid;margin-top:18px}.m6m h3{text-align:center;text-decoration:underline;text-underline-offset:5px;margin:0 0 8px}.m6m svg{display:block;width:100%;max-width:640px;height:auto;margin:auto}
    .m6x button.add{border:2px solid var(--mint);background:#fff;color:#176b59;border-radius:12px;font:inherit;font-weight:800;min-height:40px;padding:2px 12px;cursor:pointer}.m6x li{margin:10px 0}.m6x details{margin:8px 0}.m6x summary{cursor:pointer;font-weight:800;padding:8px 0}
    @media (max-width:760px){.m6h{grid-template-columns:1fr}.m6t thead,.m6t th.e{display:none!important}.m6t,.m6t>tbody,.m6t>tbody>tr,.m6t>tbody>tr>:is(th,td){display:block;width:auto!important}.m6t>tbody{border:2px solid #444;margin-bottom:14px}.m6t>tbody>tr>:is(th,td){border:0!important;border-bottom:1px solid #bbb!important}.m6t>tbody>tr>td::before{content:attr(data-l) ": ";font-weight:800;color:var(--violet)}}
    @media print{.m6 h1{margin-bottom:6px;padding:3px}.m6 h2{margin:4px 0 3px}.m6{font-size:11px;line-height:1.32;box-decoration-break:clone;-webkit-box-decoration-break:clone}.m6m h3{font-size:15px;margin:0 0 4px}.m6 p{margin:1px 0}.m6h{gap:6px 10px}.m6h :is(.wb,.rb){padding:5px 10px}.m6t th,.m6t td{border-width:1px;padding:3px 5px}.m6t tbody tr{break-inside:avoid}.m6t svg{max-width:185px;margin:2px auto}.m6e{margin-top:7px;padding:3px 14px;break-inside:avoid}.m6m{margin-top:10px}.m6m svg{max-width:400px}}
  </style>
  <div class="tip no-print">أعدّل أيّ نصّ بالضغط عليه، ثمّ أطبع. التعديلات للطباعة فقط ولا تُحفظ.</div>
  <div class="actions no-print">${SS.length > 1 ? SS.map((s, i) => `<button class="btn alt ses" data-i="${i}">${s.tab}</button>`).join("") : ""}${SS.some(s => s.map) ? `<button class="btn mint" id="mp" aria-pressed="false" hidden>🧠 أعمّر الخارطة الذهنيّة</button>` : ""}<button class="btn blue" onclick="print()">🖨️ أطبع المذكّرة</button></div>
  <div id="m6"></div>
  <section class="card m6x no-print"><h2>اقتراحات أخرى</h2><p>أضغط على ➕ لإضافة الاقتراح إلى مرحلته في المذكّرة.</p>${X.filter(([k]) => left(k).length).map(([k, n]) => `<details><summary>${n} (${left(k).length})</summary><ol>${left(k).map(([[q, a], i]) => `<li><button class="add" data-k="${k}" data-i="${i}" aria-label="أضيف الاقتراح ${i + 1}">➕</button> ${UI.eq(UI.esc(q))}<br><small>${UI.eq(UI.esc(a))}</small></li>`).join("")}</ol></details>`).join("")}</section>`;
  const box = main.querySelector("#m6"), mp = main.querySelector("#mp");
  box.innerHTML = SS.map(sheet).join("");
  const ses = [...main.querySelectorAll(".ses")], S6 = [...box.children]; let cur = 0;
  const show = i => { cur = i; S6.forEach((e, j) => e.hidden = j !== i); ses.forEach((b, j) => { b.setAttribute("aria-pressed", j === i); b.classList.toggle("blue", j === i); b.classList.toggle("alt", j !== i); }); if (mp) { mp.hidden = !SS[i].map; fill(false); } };
  const fill = on => { if (!SS[cur].map) return; S6[cur].querySelector(".map").innerHTML = SS[cur].map(on); mp.setAttribute("aria-pressed", on); mp.textContent = on ? "📝 أفرغ الخارطة الذهنيّة" : "🧠 أعمّر الخارطة الذهنيّة"; };
  ses.forEach((b, i) => b.onclick = () => { show(i); history.replaceState(null, "", "#" + (i + 1)); });
  if (mp) mp.onclick = () => fill(mp.getAttribute("aria-pressed") !== "true");
  main.querySelectorAll(".add").forEach(b => b.onclick = () => {
    const [q, a] = F[b.dataset.k][b.dataset.i], k = X.find(x => x[0] === b.dataset.k)[2], td = S6[cur].querySelector(`tbody[data-k="${k}"]`).lastElementChild.querySelectorAll(":scope > td");
    [q, a].forEach((t, j) => td[j].insertAdjacentHTML("beforeend", `<p>+ ${UI.eq(UI.esc(t))}</p>`)); b.textContent = "✔"; setTimeout(() => b.textContent = "➕", 1200);
  });
  show(Math.min(SS.length, Math.max(1, +location.hash.slice(1) || 1)) - 1);
};
MD6.arrows = (R, full) => { let y = 6; const g = R.map(([t, L]) => { const n = [].concat(t), h = Math.max(L.length * 32, n.length * 28) + 34, m = y + h / 2, o = `<path d="M200 ${y + 8}H548V${y - 2}L592 ${m}L548 ${y + h + 2}V${y + h - 8}H200Z" fill="#c3cbe4"/><rect x="10" y="${y}" width="190" height="${h}" rx="12" fill="#4c3d96"/>` + n.map((l, i) => `<text x="105" y="${m + 8 + (i - (n.length - 1) / 2) * 28}" font-size="22" font-weight="800" fill="#fff" text-anchor="middle" style="direction:rtl">${l}</text>`).join("") + L.map((l, i) => `<text x="540" y="${m + 7 + (i - (L.length - 1) / 2) * 32}" font-size="20" font-weight="700" fill="${full ? "#8a1a16" : "#333"}" style="direction:rtl">• ${full ? l : "................................"}</text>`).join(""); y += h + 16; return o; }).join("");
  return `<svg viewBox="0 0 600 ${y}" role="img" aria-label="خارطة ذهنيّة: ${R.map(r => [].concat(r[0]).join(" ")).join("، ")}">${g}</svg>`; };
