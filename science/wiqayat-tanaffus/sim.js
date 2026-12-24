/* مستشار الرئتين : أختار سلوكات اليوم وأرى أثرها */
{
  const {T, E} = LAB, C = [["🌳", "نزهة في الغابة", -2, "هواء نقيّ!"], ["🚬", "الجلوس قرب مدخّن", 3, "تدخين سلبي: أبتعد."], ["🪟", "تهوية الغرفة", -1, "هواء متجدّد وجراثيم أقلّ."], ["🧱", "غبار بلا كمامة", 2, "الغبار يهيّج الرئتين."], ["🏃", "رياضة", -2, "تنفّس أقوى."], ["🚗", "شارع مليء بالدخان", 2, "أختار طريقًا آخر."]];
  let d = .3, goal = .3, on = new Set(), parts = [];
  const m = LAB({t: "مستشار الرئتين", h: 360, label: "رئتان تتغيّران حسب السلوك", bg: "#dff2ff", svg: `<rect class="sky" width="800" height="360" fill="#dff2ff"/><g class="p"></g><g class="g"></g><g class="i"></g>`,
    ctrl: C.map((c, i) => `<button type="button" class="btn small ${c[2] > 0 ? "alt" : "mint"} cc" data-i="${i}" aria-pressed="false">${c[0]} ${c[1]}</button>`).join(" ") + ` <button type="button" class="btn small blue co">🔥 كانون في غرفة مغلقة؟</button>`, say: "أختار ما سأفعله اليوم وأراقب رئتيّ.", note: "الرسم مبسّط: أضرار التدخين الحقيقيّة تتراكم خلال سنوات، وبعضها لا يزول. أفضل حلّ هو ألّا نبدأ أبدًا."});
  m.on(".cc", e => { const i = +e.dataset.i; on.has(i) ? on.delete(i) : on.add(i); const o = on.has(i); e.setAttribute("aria-pressed", o); e.style.outline = o ? "4px solid #ffc93c" : ""; goal = Math.max(0, Math.min(1, .3 + [...on].reduce((a, j) => a + C[j][2], 0) * .13)); m.say(o ? (C[i][2] > 0 ? "⚠️ " : "✅ ") + C[i][3] : `حذفت: ${C[i][1]}.`); if (!goal && on.size > 2) m.say("🏆 يوم مثاليّ لرئتيّ!"); });
  m.on(".co", () => m.say("🚨 لا، أبدًا! يطلق غازًا قاتلًا بلا لون ولا رائحة. صداع أو دوار؟ نخرج فورًا ونتّصل بـ190 أو 198."));
  m.loop((t, dt) => {
    d += (goal - d) * Math.min(1, dt * 1.4); const s = 1 + Math.sin(t * (1.6 + d * 2)) * .05 * (1 - d * .6);
    m.at(".sky", {fill: LAB.mix("#d4f3ff", "#b9b2ab", d)});
    m.$(".g").innerHTML = `<g transform="translate(400 150) scale(${1.45 * s})">${LESSON.lungs(d)}</g>${E(660, 200, d < .25 ? "😃" : d < .6 ? "😐" : "😷", 90)}${T(660, 262, d < .25 ? "أتنفّس براحة" : d < .6 ? "متوسّط" : "أسعل وأتعب", 22)}`;
    m.$(".p").innerHTML = [...Array(Math.round(4 + d * 34))].map((_, i) => { const x = (i * 97 + t * 26 * (1 + i % 3 * .4)) % 840 - 20, y = 24 + (i * 53) % 310 + Math.sin(t + i) * 8; return `<circle cx="${x}" cy="${y}" r="${2.500 + i % 4}" fill="#5b5048" opacity=".5"/>`; }).join("");
    m.$(".i").innerHTML = [...on].map((i, j) => E(70 + (j % 2) * 80, 90 + Math.floor(j / 2) * 90, C[i][0], 52)).join("");
    m.bars([["نقاوة الهواء", (1 - d) * 100, 100, d < .35 ? "#2ec4a6" : d < .65 ? "#ff9f1c" : "#d62839", d < .35 ? "نقيّ" : d < .65 ? "متوسّط" : "ملوّث"]]);
  });
}
