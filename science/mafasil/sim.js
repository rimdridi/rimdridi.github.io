/* العدّاء : أثبّت المفاصل واحدًا واحدًا وأرى ماذا يحدث للجري */
{
  const {T} = LAB, on = {hip: 1, knee: 1, ankle: 1, shoulder: 1, elbow: 1}, N = {hip: "الورك", knee: "الركبة", ankle: "الكعب", shoulder: "الكتف", elbow: "المرفق"};
  let x = 0, best = 0;
  const m = LAB({t: "ملعب المفاصل", h: 380, label: "هيكل يجري، يمكن تثبيت مفاصله", bg: "#d9f0ff", svg: `<g class="bgd"></g><rect y="312" width="800" height="68" fill="#e2725b"/><path d="M0 330H800" stroke="#fff" stroke-width="4"/><g class="run"></g>`,
    ctrl: Object.keys(on).map(k => `<button type="button" class="btn small mint jt" data-j="${k}" aria-pressed="false">🔓 ${N[k]}</button>`).join(" ") + ` <button type="button" class="btn small alt all">🔄 أحرّر الكلّ</button>`, say: "أضغط على مفصل لأثبّته، وأراقب الجري.", note: "هذا اختبار على الشاشة. لا أربط ساقيّ أو ذراعيّ للتجربة: قد أسقط."});
  const upd = () => m.all(".jt").forEach(e => { const f = on[e.dataset.j]; e.textContent = `${f ? "🔓" : "🔒"} ${N[e.dataset.j]}`; e.setAttribute("aria-pressed", !f); e.style.opacity = f ? 1 : .55; });
  const MSG = {hip: "الورك مثبّت: الساق لا تتقدّم، والجري شبه مستحيل.", knee: "الركبة مثبّتة: الساق كالعصا والخطوة قصيرة.", ankle: "الكعب مثبّت: القدم لا تدفع الأرض جيّدًا.", shoulder: "الكتف مثبّت: الذراعان لا توازنان الجسم.", elbow: "المرفق مثبّت: ذراع ممدودة تتأرجح بثقل."};
  m.on(".jt", e => { const j = e.dataset.j; on[j] ^= 1; upd(); m.say(on[j] ? `${N[j]} حرّ من جديد ✅` : "⚠️ " + MSG[j]); });
  m.on(".all", () => { Object.keys(on).forEach(k => on[k] = 1); upd(); m.say("كلّ المفاصل حرّة: حركة سهلة وسريعة 🏃"); });
  const sp = () => (.15 + .85 * on.hip) * (.45 + .55 * on.knee) * (.75 + .25 * on.ankle) * (.88 + .12 * on.shoulder) * (.94 + .06 * on.elbow);
  let ph = 0; const p = (a, l) => [Math.sin(a) * l, Math.cos(a) * l];
  const limb = (o, a, l1, b, l2, c, l3, w, col, locks) => { const [x1, y1] = p(a, l1), [x2, y2] = p(a + b, l2), [x3, y3] = p(a + b + c, l3), P = [o, [o[0] + x1, o[1] + y1], [o[0] + x1 + x2, o[1] + y1 + y2]], E = [P[2][0] + x3, P[2][1] + y3]; return `<path d="M${P.map(q => q.map(v => v.toFixed(1)).join(" ")).join("L")}L${E.map(v => v.toFixed(1)).join(" ")}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + P.slice(0, locks.length).map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="${on[locks[i]] ? "#2ec4a6" : "#d62839"}" stroke="#fff" stroke-width="3"/>`).join(""); };
  m.loop((t, d) => {
    const v = sp(); ph += d * (3 + v * 6); x += d * v * 260; const s = Math.sin(ph), hip = [0, 0], sh = [10, -92];
    const leg = (q, c) => { const a = on.hip ? Math.sin(q) * .75 : Math.sin(q) * .1, k = on.knee ? -(.25 + .95 * Math.max(0, Math.cos(q))) : 0; return limb(hip, a, 62, k, 60, on.ankle ? 1.35 + .3 * Math.sin(q) : 1.5, 22, 15, c, ["hip", "knee", "ankle"]); };
    const ar = (q, c) => limb(sh, on.shoulder ? Math.sin(q) * .8 : 0, 44, on.elbow ? 1.5 : 0, 42, 0, 8, 11, c, ["shoulder", "elbow"]);
    m.$(".run").innerHTML = `<g transform="translate(400 ${186 + (on.knee ? -Math.abs(s) * 9 * v : Math.abs(s) * 6)})">${ar(ph, "#c9a27a")}${leg(ph + Math.PI, "#c9a27a")}<path d="M0 0L10 -96" stroke="#3a86c8" stroke-width="30" stroke-linecap="round"/><circle cx="18" cy="-134" r="25" fill="#ffd9b8"/><path d="M-8 -140q24-32 50-2q-24-12-50 2Z" fill="#5b3a1a"/><circle cx="32" cy="-134" r="3.500" fill="#2b2350"/>${leg(ph, "#ffd9b8")}${ar(ph + Math.PI, "#ffd9b8")}</g>`;
    m.$(".bgd").innerHTML = [0, 1, 2, 3, 4].map(i => { const X = 900 - ((x + i * 220) % 1100); return `<rect x="${X}" y="250" width="12" height="62" fill="#8a5a2b"/><circle cx="${X + 6}" cy="232" r="38" fill="#7bbf6a"/>`; }).join("") + `<circle cx="80" cy="60" r="30" fill="#ffd23f"/>`;
    m.bars([["سرعة الجري", v * 100, 100, v > .8 ? "#2ec4a6" : v > .4 ? "#ff9f1c" : "#d62839", v > .8 ? "ممتازة" : v > .4 ? "بطيئة" : "صعبة جدًّا"], ["المفاصل الحرّة", Object.values(on).reduce((a, c) => a + c), 5, "#3a86c8", Object.values(on).reduce((a, c) => a + c) + " من 5"]]);
  });
}
