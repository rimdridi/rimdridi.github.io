/* أتنفّس مع الشاشة : شهيق وزفير، ويتغيّر النسق مع النشاط */
{
  const {T, b} = LAB, A = {me: [0, "أتحكّم أنا"], rest: [20, "راحة"], walk: [28, "مشي"], run: [42, "بعد الجري"]};
  let a = "rest", ph = 0, k = 0, goal = 0, dir = 1, n = 0, t0 = 0;
  const m = LAB({t: "جسم شفّاف يتنفّس", h: 420, label: "الهواء يدخل إلى الرئتين ثمّ يخرج", bg: "#eef8ff", svg: `<g class="g" transform="translate(110 0)"></g><g class="tx"></g>`,
    ctrl: `<button type="button" class="btn small in">⬇️ شهيق</button> <button type="button" class="btn small blue out">⬆️ زفير</button><br>${b("rest", "🪑 راحة", "mint")} ${b("walk", "🚶 مشي", "mint")} ${b("run", "🏃 بعد الجري", "mint")}`, say: "أتنفّس على نسق الشاشة: يدخل الهواء… يخرج الهواء…", note: "أتنفّس بهدوء ولا أحبس نفسي. إذا أحسست بدوار أتوقّف."});
  const pick = m.pick("[data-v]", v => { a = v; m.say(v === "run" ? "بعد الجري: تنفّس سريع وعميق لجلب أكسجين أكثر." : v === "walk" ? "أثناء المشي: يسرع التنفّس قليلًا." : "عند الراحة: تنفّس هادئ."); });
  pick("rest");
  const man = (g, s) => { a = "me"; goal = g; dir = g ? 1 : -1; m.all("[data-v]").forEach(e => { e.style.outline = ""; e.setAttribute("aria-pressed", false); }); m.say(s); };
  m.on(".in", () => man(1, "شهيق: ينزل الحجاب الحاجز، يتّسع الصدر، وتمتلئ الرئتان.")); m.on(".out", () => man(0, "زفير: يصعد الحجاب الحاجز، يضيق الصدر، ويخرج الهواء."));
  const line = document.createElementNS("http://www.w3.org/2000/svg", "path"); line.setAttribute("d", "M470 118L368 130Q330 112 306 128Q290 142 290 176V252"); const len = line.getTotalLength(), br = [[-52, 60], [50, 60], [-34, 78], [36, 78], [-58, 40], [54, 40]];
  m.loop((t, d) => {
    if (a !== "me") { ph += d * A[a][0] / 60; const v = (1 - Math.cos(ph * 6.283)) / 2; dir = Math.sin(ph * 6.283) >= 0 ? 1 : -1; k = v * (a === "run" ? 1.25 : a === "walk" ? 1 : .8); } else k += (goal - k) * Math.min(1, d * 1.8);
    const still = a === "me" && Math.abs(goal - k) < .04; let s = "";
    if (!still) for (let i = 0; i < 16; i++) { let u = ((t * .55 + i / 16) % 1); if (dir < 0) u = 1 - u; let x, y; if (u < .75) { const q = line.getPointAtLength(u / .75 * len); x = q.x; y = q.y; } else { const [bx, by] = br[i % 6], z = (u - .75) / .25; x = 290 + bx * z; y = 252 + by * z; } s += `<circle cx="${x}" cy="${y}" r="5" fill="${dir > 0 ? "#1f8fe0" : "#8a8f9c"}" stroke="#fff" stroke-width="1.500"/>`; }
    m.$(".g").innerHTML = LESSON.body(k) + s;
    m.$(".tx").innerHTML = `${T(660, 60, still ? "…" : dir > 0 ? "شهيق" : "زفير", 38, dir > 0 ? "#1f8fe0" : "#6b7080")}${T(660, 92, still ? "" : dir > 0 ? "الهواء يدخل" : "الهواء يخرج", 20)}${T(120, 70, a === "me" ? "أتحكّم أنا" : A[a][1], 24)}${a === "me" ? "" : T(120, 122, A[a][0], 40, "#e4572e") + T(120, 150, "مرّة في الدقيقة تقريبًا", 16)}`;
    m.bars([["امتلاء الرئتين", 25 + k * 60, 100, "#f08a8a", k > .55 ? "ممتلئتان" : "شبه فارغتين"], ["الحجاب الحاجز", 100 - k * 70, 100, "#b0342e", k > .55 ? "نزل ⬇" : "صعد ⬆"]]);
  });
}
