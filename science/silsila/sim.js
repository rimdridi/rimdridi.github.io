/* تركيب السلسلة ثمّ حذف حلقة ومتابعة الأعداد (نموذج مبسّط للأعداد، لا أرقام حقيقيّة) */
{
  const {T, E, b} = LAB, C = [["🌾", "القمح", "#4caf50"], ["🐭", "الفئران", "#a07850"], ["🐍", "الثعابين", "#7c5cff"], ["🦅", "العقبان", "#e4572e"]], N0 = [100, 40, 12, 4];
  let got = [], gone = -1, n = [...N0], tm = 0, told = 0;
  const m = LAB({t: "حقل القمح", h: 400, label: "حقل فيه قمح وفئران وثعابين وعقبان", bg: "#dff3ff", svg: `<path d="M0 150Q400 110 800 150V400H0Z" fill="#cfe8a0"/><g class="g"></g>`,
    ctrl: `<span class="bd">${[2, 0, 3, 1].map(i => `<button type="button" class="btn small mint ad" data-i="${i}">${C[i][0]} ${C[i][1]}</button>`).join(" ")}</span><span class="rm" hidden>${[1, 2, 3].map(i => b(i, `✖ دون ${C[i][1]}`, "alt")).join(" ")} ${b(-1, "✔ توازن", "mint")}</span>`, say: "أركّب السلسلة بالترتيب: من يأتي أوّلًا؟"});
  m.on(".ad", e => { const i = +e.dataset.i; if (got.includes(i)) return; if (i === got.length) { got.push(i); e.style.opacity = .35; if (got.length === 4) { m.say("🎉 السلسلة كاملة! والآن: ماذا لو اختفت حلقة؟ أختار."); m.$(".bd").hidden = true; m.$(".rm").hidden = false; } else m.say(`✅ ${C[i][1]}. من يأكل ${C[i][1]}؟`); } else m.say(i > got.length && got.length ? `❌ ${C[i][1]} لا تأكل ${C[got.length - 1][1]} في هذه السلسلة. أبحث عن الحلقة الموالية.` : "❌ تبدأ السلسلة بمنتِج: نبات أخضر."); });
  m.pick("[data-v]", v => { gone = +v; n = [...N0]; tm = 0; told = 0; if (gone < 0) m.say("الأعداد متقاربة من شهر إلى شهر: هذا هو التوازن البيئي."); else m.say(`اختفت ${C[gone][1]}. أراقب الأعداد شهرًا بعد شهر…`); });
  const END = {1: [130, 0, 1, 1], 2: [22, 95, 0, 1], 3: [128, 14, 26, 0]}, WHY = {1: "⚠️ دون فئران: كثر القمح، لكنّ الثعابين ثمّ العقبان جاعت وقلّت.", 2: "⚠️ دون ثعابين: تكاثرت الفئران وأكلت القمح، وجاعت العقبان.", 3: "⚠️ دون عقبان: كثرت الثعابين فقلّت الفئران، وبعدها قد تجوع الثعابين أيضًا."};
  const pos = (i, k) => [40 + ((k * .7549 + i * .31) % 1) * 720, i === 3 ? 56 + ((k * .5698) % 1) * 60 : 190 + ((k * .5698 + i * .23) % 1) * 110];
  m.loop((t, d) => {
    if (gone >= 0 && got.length === 4) { tm += d; const e = END[gone]; n = N0.map((a, i) => i === gone ? Math.max(0, a * (1 - tm * 1.6)) : a + (e[i] - a) * Math.min(1, Math.max(0, (tm - .6 - Math.abs(i - gone) * .7) / 3.4))); if (tm > 5.6 && !told) { told = 1; m.say(WHY[gone]); } }
    else if (got.length === 4) n = N0.map((a, i) => a * (1 + Math.sin(t * .9 - i * .9) * .08));
    const cnt = [Math.round(n[0] / 4), Math.round(n[1] / 3.4), Math.round(n[2] / 2.2), Math.round(n[3])], sz = [38, 32, 38, 50]; let s = "";
    [0, 2, 1, 3].forEach(i => { if (got.includes(i)) for (let k = 0; k < cnt[i]; k++) { let [x, y] = pos(i, k + 1); if (i === 1) x += Math.sin(t * 2 + k * 1.7) * 18; if (i === 2) x += Math.sin(t * .8 + k * 2) * 26; if (i === 3) { x = 400 + Math.cos(t * .45 + k * 1.6) * 330; y += Math.sin(t + k) * 12; } s += E(x, y + (i ? 0 : Math.sin(t * 1.6 + k) * 1.5), C[i][0], sz[i]); } });
    m.$(".g").innerHTML = s + `<rect y="330" width="800" height="70" fill="#fff" opacity=".93"/>` + C.map((c, i) => { const x = 700 - i * 200, on = got.includes(i); return `<circle cx="${x}" cy="365" r="29" fill="${on ? "#fff" : "#eeeaf6"}" stroke="${on ? c[2] : "#b7b0c9"}" stroke-width="4" ${on ? "" : 'stroke-dasharray="7 6"'}/>${on ? E(x, 377, c[0], 34) : T(x, 374, "؟", 26, "#8a83a3")}${i < 3 ? `<path d="M${x - 40} 365H${x - 150}m14-11-16 11 16 11" stroke="${got.length > i + 1 ? "#e4572e" : "#cfc8de"}" stroke-width="6" fill="none"/>` : ""}${gone === i ? `<path d="M${x - 24} 341l48 48m0-48l-48 48" stroke="#d62839" stroke-width="7"/>` : ""}`; }).join("");
    if (got.length === 4) m.bars(C.map((c, i) => [c[1], n[i], [140, 100, 30, 8][i], c[2], n[i] < N0[i] * .15 ? "تكاد تختفي" : n[i] > N0[i] * 1.2 ? "تتكاثر ⬆" : n[i] < N0[i] * .8 ? "تقلّ ⬇" : "متوازنة"]));
  });
}
