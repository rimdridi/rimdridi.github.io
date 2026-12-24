/* مخبر العضلات : ثلاثة أشكال تتحرّك، والقلب يعمل وحده */
{
  const {T, E, b, mix} = LAB; let v = "arm", k = 0, go = 0, lux = 50, pu = 40;
  const NAME = {arm: ["عضلة العضد", "مغزليّة وإراديّة"], face: ["عضلات الوجه", "مسطّحة وإراديّة"], eye: ["عضلات القزحيّة", "دائريّة ولا إراديّة"], heart: ["عضلة القلب", "لا إراديّة: لا أستطيع إيقافها"]};
  const m = LAB({t: "مخبر العضلات", h: 360, label: "عضلة تنقبض وترتخي", bg: "#fff4f1", svg: `<g class="g"></g>`,
    ctrl: b("arm", "💪 الذراع", "blue") + " " + b("face", "😀 الوجه", "blue") + " " + b("eye", "👁️ العين", "blue") + " " + b("heart", "❤️ القلب", "blue") + `<br><button type="button" class="btn small mint act">▶ أحرّك العضلة</button><label class="lx" hidden> 🌙 <input type="range" min="0" max="100" value="50" aria-label="شدّة الضوء"> ☀️</label>`, say: "أختار عضلة ثمّ أضغط على «أحرّك العضلة»."});
  m.pick("[data-v]", x => { v = x; go = 0; m.$(".lx").hidden = v !== "eye"; m.$(".act").hidden = v === "eye"; m.say(v === "eye" ? "أغيّر شدّة الضوء وأراقب الحدقة." : `${NAME[v][0]}: ${NAME[v][1]}.`); })("arm");
  m.on(".act", () => { if (v === "heart") return m.say("❌ القلب لا يطيع أوامري: عضلة لا إراديّة تنبض وحدها ليلًا ونهارًا."); go = go ? 0 : 1; m.say(v === "arm" ? (go ? "✅ العضلة تنقبض: تقصر وتنتفخ فتنثني الذراع." : "العضلة ترتخي: تطول فتمتدّ الذراع.") : go ? "✅ عضلات الخدّين المسطّحة تنقبض فأبتسم." : "ترتخي العضلات فيعود الوجه هادئًا."); });
  m.on(".lx input", e => { lux = +e.value; m.say(lux > 66 ? "ضوء قويّ: الحدقة ضاقت وحدها لتحمي العين." : lux < 33 ? "ضوء ضعيف: الحدقة اتّسعت لتدخل كمّيّة أكبر من الضوء." : "ضوء متوسّط: حدقة متوسّطة."); });
  m.loop((t, d) => {
    k += (go - k) * Math.min(1, d * 4); pu += (62 - lux * .42 - pu) * Math.min(1, d * 3); let s = "";
    if (v === "arm") {
      const a = -k * 112, w = 20 + k * 22;
      s = `<path d="M560 90L380 210" stroke="#ffd9b8" stroke-width="86" stroke-linecap="round"/><g transform="rotate(${a} 380 210)"><path d="M380 210L190 250" stroke="#ffd9b8" stroke-width="66" stroke-linecap="round"/><circle cx="178" cy="252" r="40" fill="#ffd9b8"/><path d="M372 212L200 248" stroke="#fffbea" stroke-width="14" stroke-linecap="round"/>${E(166, 268, "🍎", 46)}</g><path d="M556 92L382 208" stroke="#fffbea" stroke-width="18" stroke-linecap="round"/><g transform="translate(${470 - k * 6} ${134 - k * 14}) rotate(-34)"><path d="M-104 0H104" stroke="#fff2cf" stroke-width="10"/><ellipse rx="${84 - k * 22}" ry="${w}" fill="${mix("#d6463f", "#b3201b", k)}"/>${[-.5, 0, .5].map(q => `<path d="M${-(74 - k * 20)} 0Q0 ${q * w * 1.7} ${74 - k * 20} 0" stroke="#f29a90" stroke-width="3" fill="none"/>`).join("")}</g>`;
    } else if (v === "face") {
      const o = k * 34; s = `<circle cx="400" cy="185" r="140" fill="#ffd9b8"/><circle cx="350" cy="150" r="13" fill="#2b2350"/><circle cx="450" cy="150" r="13" fill="#2b2350"/><path d="M340 ${232 - o * .5}Q400 ${232 + o * 1.4} 460 ${232 - o * .5}" stroke="#a1281f" stroke-width="10" fill="none" stroke-linecap="round"/>${[1, -1].map(q => `<g transform="translate(${400 + q * 92} ${196 - k * 10}) scale(${q} 1)"><path d="M-26 34L26 -28L40 -8L-10 44Z" fill="#d6463f" opacity="${.45 + k * .5}"/><path d="M-20 36L30-24M-14 40L36-14" stroke="#f29a90" stroke-width="3"/></g>`).join("")}`;
    } else if (v === "eye") {
      s = `<rect width="800" height="360" fill="${mix("#1b2140", "#fff7c9", lux / 100)}"/><path d="M190 180Q400 20 610 180Q400 340 190 180Z" fill="#fff" stroke="#8a5a2b" stroke-width="6"/><circle cx="400" cy="180" r="92" fill="#6b8f3a"/>${[...Array(4)].map((_, i) => `<circle cx="400" cy="180" r="${pu + (92 - pu) * (i + .5) / 4}" fill="none" stroke="#d6463f" stroke-width="3" opacity=".65"/>`).join("")}<circle cx="400" cy="180" r="${pu}" fill="#111"/><circle cx="424" cy="156" r="9" fill="#fff"/>`;
    } else { const p = t * 1.35 % 1, z = 1 + (p < .15 ? p / .15 : p < .4 ? 1 - (p - .15) / .25 : 0) * -.12; s = `<g transform="translate(400 185) scale(${z * 1.5})">${E(0, 46, "🫀", 130)}</g><path d="M40 320H${300}l14-34 18 62 16-28H760" stroke="#d6463f" stroke-width="5" fill="none" opacity=".6"/><circle cx="${40 + p * 720}" cy="320" r="8" fill="#d6463f"/>`; }
    m.$(".g").innerHTML = s + `<rect x="16" y="14" width="250" height="76" rx="14" fill="#fff" opacity=".94"/>${T(141, 44, NAME[v][0], 21)}${T(141, 74, NAME[v][1], NAME[v][1].length > 22 ? 15 : 18, "#b0342e")}`;
  });
}
