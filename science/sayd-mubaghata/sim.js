/* أنا الحرباء : أختار مكانًا يخفيني، أنتظر، ثمّ أطلق اللسان */
{
  const {T, E, b} = LAB, P = {leaf: ["أوراق خضراء", "#bfe5a8", "#57a65a", 1], sand: ["رمل أصفر", "#f5e3b0", "#e0b965", .25], wall: ["جدار أبيض", "#f4f4f8", "#d9d9e4", .1]}; const G = "#63b35f";
  let p = "leaf", fly = {x: 760, y: 120, v: 1}, tg = 0, st = 0, n = 0, miss = 0, still = 0;
  const m = LAB({t: "أنا الحرباء", h: 370, label: "حرباء تنتظر ذبابة", bg: "#dff2d2", svg: `<g class="g"></g>`,
    ctrl: `${b("leaf", "🌿 بين الأوراق", "mint")} ${b("sand", "🏖️ على الرمل", "alt")} ${b("wall", "⬜ على جدار", "alt")} <button type="button" class="btn small sh">👅 أطلق لساني!</button>`, say: "", note: "أراقب الحرباء في الطبيعة من بعيد ولا ألمسها ولا أحملها إلى البيت."});
  m.pick("[data-v]", v => { p = v; still = 0; m.say(P[p][3] > .8 ? "✅ لوني يشبه الأوراق: الذبابة لا تراني. أنتظر حتّى تدخل الدائرة." : `⚠️ ${P[p][0]}: لوني واضح! الذبابة تبتعد عنّي.`); })("leaf");
  m.on(".sh", () => { if (st) return; st = 1; tg = 0; still = 0; });
  m.loop((t, d) => {
    const hid = P[p][3]; still += d; fly.x -= d * (90 + 30 * Math.sin(t)) * fly.v; const low = hid > .8 ? 172 : 60; fly.y += (low + Math.sin(t * 2.3) * 34 - fly.y) * d * 1.6; if (fly.x < (hid > .8 ? 250 : 520)) fly.v = -1; if (fly.x > 770) fly.v = 1;
    const mx = 288, my = 194, dx = fly.x - mx, inn = dx > 40 && dx < 260 && Math.abs(fly.y - my) < 34;
    if (st === 1) { tg += d * 1500; if (inn && tg >= dx) { st = 3; n++; m.say(`😋 مباغتة ناجحة! ${n} حشرات. الصبر مفيد!`); } else if (tg > 270) { st = 2; miss++; m.say(hid > .8 ? `❌ أخطأت الهدف (${miss}). أنتظر حتّى تدخل الذبابة الدائرة.` : "❌ الذبابة رأتني وبقيت بعيدة. أختار مكانًا يخفيني."); } }
    if (st === 2 || st === 3) { tg -= d * 700; if (st === 3) { fly.x = mx + Math.max(0, tg); fly.y = my; } if (tg <= 0) { tg = 0; if (st === 3) fly = {x: 790, y: 90, v: 1}; st = 0; } }
    let s = `<rect width="800" height="370" fill="${P[p][1]}"/>`; if (p === "leaf") s += [...Array(30)].map((_, i) => `<ellipse cx="${(i * 137) % 820}" cy="${(i * 83) % 350 + 10}" rx="46" ry="19" fill="${["#7cc36f", "#63b35f", "#4d9c55"][i % 3]}" opacity=".8" transform="rotate(${i * 47 + Math.sin(t + i) * 4} ${(i * 137) % 820} ${(i * 83) % 350 + 10})"/>`).join(""); else if (p === "sand") s += `<path d="M0 250Q200 210 420 252T800 236V370H0Z" fill="#e8c878"/>`; else s += [...Array(5)].map((_, i) => `<path d="M0 ${i * 74 + 30}H800" stroke="#dcdce8" stroke-width="4"/>`).join("");
    s += `<path d="M0 262Q300 236 800 268" stroke="${p === "leaf" ? "#7a5230" : "#a08a6a"}" stroke-width="22" fill="none"/>${st === 0 && hid > .8 ? `<circle cx="${mx + 150}" cy="${my}" r="112" fill="none" stroke="${inn ? "#e4572e" : "#fff"}" stroke-width="5" stroke-dasharray="12 9"/>` : ""}<g transform="translate(200 200)">${LESSON.cham(G, tg, inn ? 5 : Math.sin(t) * 4)}</g>${E(fly.x, fly.y + 12, "🪰", 38)}`;
    m.$(".g").innerHTML = s + `<rect x="16" y="14" width="190" height="42" rx="13" fill="#fff" opacity=".93"/>${T(111, 42, `🪰 ${n} حشرات`, 20)}`;
    m.bars([["التمويه", hid * 100, 100, hid > .8 ? "#2ec4a6" : "#d62839", hid > .8 ? "مختفية" : "ظاهرة"]]);
  });
}
