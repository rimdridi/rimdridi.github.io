/* وادٍ وأربعة مصادر تلوّث: أشغّل أو أعالج، وأتابع الأكسجين والأسماك (نموذج مبسّط) */
{
  const {T, E, mix} = LAB, S = [["مصنع", "🏭", 26, "معالجة مياه المصنع"], ["منازل", "🏘️", 24, "محطّة تطهير"], ["حقل", "🚜", 18, "مبيدات أقلّ"], ["فضلات", "🗑️", 16, "حملة نظافة"]], on = [1, 1, 1, 1]; let p = 60, won = 0, prev = 9;
  const m = LAB({t: "أنقذ الوادي", h: 400, label: "وادٍ تصبّ فيه أربعة مصادر تلوّث", bg: "#dff3ff", svg: `<g class="g"></g>`,
    ctrl: S.map((s, i) => `<button type="button" class="btn small mint tg" data-i="${i}">🔧 ${s[3]}</button>`).join("") + `<button type="button" class="btn small alt al">🔄 تلوّث كامل</button>`, say: "الوادي مريض! أعالج المصادر واحدًا بعد الآخر وأراقب الأسماك."});
  const paint = () => m.all(".tg").forEach((e, i) => e.style.opacity = on[i] ? 1 : .45);
  m.on(".tg", e => { const i = +e.dataset.i; on[i] = 1 - on[i]; won = 0; paint(); m.say(on[i] ? `⚠️ عاد التلوّث من: ${S[i][0]}.` : `✅ ${S[i][3]}: أصبح الماء الخارج من هنا أنظف.` + (on.some(x => x) ? "" : " الوادي يحتاج إلى وقت ليتعافى…")); });
  m.on(".al", () => { on.fill(1); won = 0; paint(); m.say("⚠️ كلّ المصادر تلوّث الوادي. ماذا يحدث للأسماك؟"); });
  m.loop((t, d) => {
    const goal = S.reduce((a, s, i) => a + on[i] * s[2], 0) * 1.15; p += Math.sign(goal - p) * Math.min(Math.abs(goal - p), d * (goal < p ? 9 : 16));
    const q = Math.min(1, p / 95), w = mix("#55bfe8", "#7d7440", q), ox = Math.round(100 - q * 82), fish = Math.round(12 * Math.max(0, 1 - q * 1.05));
    if (p < 2 && !won) { won = 1; m.say("🏆 الوادي نظيف: الأكسجين كافٍ وعادت الأسماك!"); }
    const X = i => 700 - i * 200;
    m.$(".g").innerHTML = `<path d="M0 150Q400 110 800 150V400H0Z" fill="#a9d77f"/><path d="M0 ${230}Q200 ${214 + Math.sin(t) * 3} 400 226T800 226V400H0Z" fill="${w}"/>${[0, 1, 2].map(k => `<path d="M${-60 + (t * 30 + k * 290) % 860} ${254 + k * 16}q26-10 52 0t52 0" stroke="#fff" stroke-width="3" opacity=".45" fill="none"/>`).join("")}`
      + S.map((s, i) => `${E(X(i), 118, s[1], 78)}${T(X(i), 62, on[i] ? "⚠️ " + s[0] : "✅ " + s[0], 20, on[i] ? "#b3261e" : "#237a35")}<path d="M${X(i)} 160V222" stroke="#8a83a3" stroke-width="16"/>${[0, 1, 2, 3].map(k => { const u = (t * .7 + k / 4) % 1; return `<circle cx="${X(i) + Math.sin(k * 3) * 5}" cy="${206 + u * 50}" r="${on[i] ? 8 : 5}" fill="${on[i] ? "#5b4a1f" : "#9be0ff"}" opacity="${1 - u * .7}"/>`; }).join("")}`).join("")
      + (on[3] || p > 40 ? ["🧴", "🥤", "🛍️"].map((e, k) => E((t * 22 + k * 260) % 860 - 30, 240 + Math.sin(t * 2 + k) * 4, e, 32)).join("") : "")
      + Array.from({length: 12}, (_, k) => { const x = ((k * .7549 + .1) % 1) * 720 + 40, y = 278 + ((k * .5698) % 1) * 90; return k < fish ? E(x + Math.sin(t * .8 + k * 2) * 34, y + Math.sin(t * 1.7 + k) * 6, k % 4 ? "🐟" : "🐠", 36) : ""; }).join("") + (fish < 9 ? [0, 1, 2].slice(0, 3 - Math.floor(fish / 3)).map(k => `<g transform="translate(${150 + k * 240} ${236 + Math.sin(t * 1.5 + k) * 3}) rotate(180)" opacity=".75">${E(0, 0, "🐟", 34)}</g>`).join("") : "");
    m.bars([["التلوّث", q * 100, 100, "#8d6a2c", q > .6 ? "شديد" : q > .25 ? "متوسّط" : q > .03 ? "ضعيف" : "لا يوجد"], ["الأكسجين المنحلّ", ox, 100, "#2f8fe0", ox > 75 ? "كافٍ" : ox > 45 ? "قليل" : "خطر"], ["الأسماك", fish, 12, "#2ec4a6", String(fish)]]);
  });
}
