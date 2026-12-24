/* دورة الماء : أتحكّم في الشمس وأتابع قطرة */
{
  const {T, E, b} = LAB; let sun = 60, cold = 1, cloud = 20, gw = 40, seen = new Set(), P = [], drops = [], A = 0, B = 0, last = "";
  const m = LAB({t: "أحرّك دورة الماء", h: 390, label: "بحر وجبل وسحاب وشمس", bg: "#d9f0ff", svg: `<g class="g"></g>`,
    ctrl: `<label>☀️ حرارة الشمس <input type="range" class="sn" min="0" max="100" value="60"></label> ${b("cold", "🥶 هواء بارد في الأعلى", "blue")} ${b("warm", "🌤️ هواء دافئ في الأعلى", "alt")}`, say: "أزيد حرارة الشمس وأتابع: أين يذهب ماء البحر؟"});
  m.on(".sn", e => { sun = +e.value; m.say(sun < 15 ? "🌙 حرارة ضعيفة: التبخّر قليل جدًّا والدورة تكاد تتوقّف." : sun > 75 ? "🔥 حرارة قويّة: تبخّر كثير وسحاب أكثر." : "حرارة متوسّطة: يتبخّر الماء شيئًا فشيئًا."); }, "input");
  m.pick("[data-v]", v => { cold = v === "cold"; m.say(cold ? "الهواء البارد يحوّل البخار إلى قطيرات: السحاب يكبر." : "الهواء الدافئ: البخار لا يتكاثف، فلا سحاب ولا مطر."); })("cold");
  m.loop((t, d) => {
    A += d * sun / 9; while (A > 1) { A--; if (P.length < 70) P.push({x: 520 + Math.random() * 250, y: 300, s: Math.random() * 6}); }
    P.forEach(p => { p.y -= d * (34 + sun * .5); p.x += Math.sin(t * 3 + p.s) * .8 - (p.y < 200 ? d * 60 : 0); }); P = P.filter(p => { if (p.y < 92) { if (cold) { cloud = Math.min(100, cloud + 1.5); return false; } return p.y > 10; } return true; });
    const rain = cloud > 45; if (cloud > 80) seen.r = 1; if (cloud < 30) seen.r = 0; if (seen.r) { B += d * 34; while (B > 1) { B--; drops.push({x: 130 + Math.random() * 230, y: 118}); } cloud -= d * 7; if (last !== "r") { last = "r"; m.say("🌧️ ثقل السحاب فنزل المطر على الجبل! جزء يسيل نحو البحر وجزء يتسرّب."); } } else last = "";
    const gy = x => x < 210 ? 270 - (x - 20) * .58 : 160 + (x - 210) * .5; drops.forEach(p => p.y += d * 280); drops = drops.filter(p => { if (p.y > gy(p.x)) { gw = Math.min(100, gw + .35); return false; } return true; }); gw = Math.max(25, gw - d * .7);
    const flow = seen.r || drops.length; let s = `<defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="${LAB.mix("#5b7fb0", "#a9dcff", sun / 100)}"/><stop offset="1" stop-color="#eefaff"/></linearGradient></defs><rect width="800" height="390" fill="url(#sk)"/><g transform="translate(700 66) rotate(${t * 14})">${[...Array(10)].map((_, i) => `<path d="M0-${36}V-${40 + sun * .22}" stroke="#ffb703" stroke-width="6" transform="rotate(${i * 36})"/>`).join("")}</g><circle cx="700" cy="66" r="${22 + sun * .1}" fill="#ffd23f"/>`;
    s += `<path d="M0 290Q120 150 210 148Q300 170 500 316V390H0Z" fill="#7ea56c"/><path d="M158 178Q206 128 262 178Q236 190 214 176Q188 194 158 178Z" fill="#fff"/><path d="M0 334Q240 316 520 344V390H0Z" fill="#a87a4a"/><path d="M0 ${382 - gw * .32}Q240 ${368 - gw * .32} 520 ${386 - gw * .3}V390H0Z" fill="#4f9fd2"/>`;
    s += `<path d="M236 176Q330 214 376 268T540 322" stroke="#4aa3df" stroke-width="${flow ? 13 : 6}" fill="none"/><path d="M236 176Q330 214 376 268T540 322" stroke="#e2f5ff" stroke-width="4" stroke-dasharray="14 22" stroke-dashoffset="${-t * 70}" fill="none"/>`;
    s += `<path d="M490 ${306 + Math.sin(t * 2) * 3}Q560 ${296 + Math.sin(t * 2) * 5} 640 ${306 - Math.sin(t * 2) * 4}T800 304V390H490Q510 340 490 306Z" fill="#2f80bd"/>${T(670, 356, "البحر (مالح)", 22, "#fff")}${T(110, 384, "ماء جوفيّ", 17, "#fff")}`;
    s += P.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.500" fill="#fff" stroke="#8ab" opacity=".85"/>`).join(""); const c = .55 + cloud / 130; s += `<g transform="translate(${250 + Math.sin(t * .4) * 14} 84) scale(${c})" fill="${LAB.mix("#ffffff", "#7c8aa5", cloud / 100)}"><ellipse rx="96" ry="32" cy="16"/><circle cx="-44" r="36"/><circle cx="6" cy="-16" r="46"/><circle cx="54" cy="0" r="33"/></g>`;
    s += drops.map(p => `<path d="M${p.x.toFixed(1)} ${p.y.toFixed(1)}l-3 14" stroke="#2f77c3" stroke-width="3"/>`).join("");
    s += T(590, 232, "تبخّر ⬆️", 20, "#b8461f") + (cold ? T(430, 60, "تكاثف", 20, "#b8461f") : "") + (seen.r ? T(330, 150, "تساقط", 20, "#b8461f") : "") + (flow ? T(440, 256, "سيلان", 20, "#b8461f") : "") + T(150, 326, "تسرّب ⬇️", 18, "#fff"); m.$(".g").innerHTML = s;
    m.bars([["ماء السحاب", cloud, 100, "#7c8aa5", rain ? "ثقيل" : "خفيف"], ["الماء الجوفيّ", gw, 100, "#2f80bd", gw > 60 ? "كثير" : "متوسّط"]]);
  });
}
