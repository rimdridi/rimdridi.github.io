/* 1) المكبّر : أقارن رقمًا برقم من اليسار. 2) درج الأعداد : أرتّب تصاعديًّا. 3) مسابقة */
{
  const {T, I, R, f, RED, BLUE, GREEN, opts, shuf} = GEO, {lab, btn, box, anim, ease} = K5;
  const pair = () => { const k = R([1, 2, 3, 4, 5]), a = String(R([2, 4, 7]) * 1e6 + Math.floor(Math.random() * 1e6)).split(""), b = [...a]; for (let i = k; i < 7; i++) b[i] = String(Math.floor(Math.random() * 10)); b[k] = String((+a[k] + R([1, 2, 4, 7])) % 10); const p = [+a.join(""), +b.join("")]; if (Math.random() < .2) p[1] = Math.floor(p[1] / 10); return p; };
  {
    const L = lab("المكبّر السحري", 330, [btn("a", "الأوّل أكبر", "alt") + btn("b", "الثاني أكبر", "alt") + btn("nw", "عددان آخران", "blue")]); let p, stop = () => {}, end;
    const rows = () => { const n = Math.max(...p.map(v => String(v).length)); return p.map(v => String(v).padStart(n)); };
    const draw = (x, hi = -1, win = -1) => { const s = rows(), n = s[0].length, X = i => 400 + (i - (n - 1) / 2) * 78 + Math.floor((i + 9 - n) / 3) * 8 - 12; L.svg(`<rect width="800" height="330" fill="#eefaf5"/>${s.map((r, j) => `<rect x="60" y="${34 + j * 140}" width="680" height="110" rx="22" fill="${win === j ? "#c9f0dc" : "#fff"}" stroke="${win === j ? GREEN : I}" stroke-width="${win === j ? 7 : 3}"/>${[...r].map((c, i) => c === " " ? "" : T(X(i), 110 + j * 140, c, i === hi ? RED : i < hi ? "#a7a0be" : I, 60)).join("")}`).join("")}${x === null ? "" : `<g transform="translate(${X(x)} 162)"><ellipse rx="44" ry="140" fill="#ffc93c" opacity=".22" stroke="#d97b00" stroke-width="6"/></g>`}`); };
    const run = c => { if (end) return; end = true; stop(); const s = rows(), n = s[0].length, k = [...s[0]].findIndex((v, i) => v !== s[1][i]), win = p[0] > p[1] ? 0 : 1; stop = anim(500 + 550 * k, q => { const t = q * k; draw(t, Math.round(t)); }, () => { draw(k, k, win); const len = s[win ? 0 : 1].includes(" "); L.say(`${c === win ? "✅ أحسنت!" : "❌ ليس هذا."} ${len ? `${f(p[win])} له أرقام أكثر.` : `أوّل رقمين مختلفين: ${s[0][k]} و${s[1][k]}.`} إذن ${f(p[win])} > ${f(p[1 - win])}`); }); };
    const nw = () => { stop(); end = false; do p = pair(); while (p[0] === p[1]); draw(null); L.say("أيّ العددين أكبر؟ أختار، ثمّ يفحص المكبّر الأرقام من اليسار."); };
    L.$(".a").onclick = () => run(0); L.$(".b").onclick = () => run(1); L.$(".nw").onclick = nw; nw();
  }
  {
    const L = lab("درج الأعداد", 360, [`<span class="cs" style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"></span>`, btn("nw", "🔄 أعداد جديدة", "blue")]); let ns, done;
    const draw = () => { const n = done.length, px = n ? 95 + (n - 1) * 128 : 30, py = n ? 288 - (n - 1) * 46 : 330; L.svg(`<rect width="800" height="360" fill="#e3f4ff"/><circle cx="730" cy="60" r="34" fill="#ffc93c"/>${ns.map((_, i) => `<rect x="${40 + i * 128}" y="${290 - i * 46}" width="124" height="${70 + i * 46}" fill="${i < n ? "#8fe0b8" : "#fff"}" stroke="${I}" stroke-width="3"/>${i < n ? T(102 + i * 128, 322 - i * 46, f(done[i]), I, 18) : T(102 + i * 128, 322 - i * 46, "؟", "#b0a8c8", 24)}`).join("")}<text x="${px + 6}" y="${py}" font-size="58" text-anchor="middle">${n === 6 ? "🥳" : "🐧"}</text>`); };
    const nw = () => { const a = R([2, 3, 5, 6]); ns = [a * 1e5 + 90000, a * 1e6 + 40000, a * 1e6 + 4e5, a * 1e6 + 45e4, a * 1e6 + 9e5, a * 1e7]; done = []; L.$(".cs").innerHTML = shuf(ns).map(v => `<button type="button" class="btn small alt" data-v="${v}" style="direction:ltr">${f(v)}</button>`).join(""); draw(); L.say("أساعد البطريق على الصعود: أضغط على الأصغر، ثمّ الذي يليه."); };
    L.$(".cs").onclick = e => { const b = e.target.closest("button"); if (!b || b.disabled) return; const v = +b.dataset.v; if (v !== ns[done.length]) return L.say(`❌ يوجد عدد أصغر من ${f(v)}. أعدّ الأرقام ثمّ أقارن من اليسار.`); done.push(v); b.disabled = true; draw(); L.say(done.length === 6 ? "🏆 وصل البطريق! الترتيب تصاعدي: من الأصغر إلى الأكبر." : `✅ ${f(v)}. ما العدد الموالي؟`); }; L.$(".nw").onclick = nw; nw();
  }
  GEO.quiz(box(), "مسابقة المقارنة", i => {
    const a = R([3, 5, 8]), o = v => opts(v.map(f));
    if (i === 0) return {q: "ما أكبر عدد؟", ...o([a * 1e6 + 8e5, a * 1e6 + 8e4, a * 1e6 + 799999]), how: `${f(a * 1e6 + 8e5)} له أكبر رقم في مئات الآلاف.`, tip: "أقارن رقم مئات الآلاف."};
    if (i === 1) return {q: "ما أصغر عدد؟", ...o([9e5 + a, 1e6 + a, 9e6 + a]), how: `${f(9e5 + a)} فيه 6 أرقام فقط.`, tip: "أعدّ الأرقام أوّلًا."};
    if (i === 2) return {q: `أيّ كتابة صحيحة؟`, ...opts([`${f(a * 1e6 + 5e4)} < ${f(a * 1e6 + 5e5)}`, `${f(a * 1e6 + 5e4)} > ${f(a * 1e6 + 5e5)}`, `${f(a * 1e6 + 5e4)} = ${f(a * 1e6 + 5e5)}`]), how: "رقم مئات الآلاف: 0 أصغر من 5.", tip: "أكتب العددين واحدًا تحت الآخر."};
    if (i === 3) return {q: `ما المليون الذي يلي مباشرة ${f(a * 1e6 + 346000)}؟`, a: (a + 1) * 1e6, how: `${f(a * 1e6)} < ${f(a * 1e6 + 346000)} < ${f((a + 1) * 1e6)}`, tip: "أضيف 1 إلى عدد الملايين."};
    if (i === 4) return {q: "أيّ عدد يقع بين 4 500 000 و4 600 000؟", ...o([4e6 + 56e4, 4e6 + 65e4, 4e6 + 5e4]), how: "4 500 000 < 4 560 000 < 4 600 000", tip: "رقم مئات الآلاف هو 5."};
    return {q: "أيّ سلسلة مرتّبة ترتيبًا تنازليًّا؟", ...opts(["9 مليون، 7 مليون، 2 مليون", "2 مليون، 7 مليون، 9 مليون", "7 مليون، 9 مليون، 2 مليون"]), how: "التنازلي: من الأكبر إلى الأصغر.", tip: "ننزل من الأكبر."};
  });
}
