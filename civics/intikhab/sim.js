/* انتخاب مندوب القسم: ترشّح، تثبّت، خلوة، صندوق، فرز، نتائج */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), N = 25;
  const CAND = [["ياسمين", "👧", "مكتبة صغيرة في القسم ومطالعة كلّ أسبوع", "#e34f4f"], ["آدم", "👦", "فريق لحديقة المدرسة وغراسة الأشجار", "#1f8f79"], ["سارة", "🧕", "مساعدة الزملاء في المراجعة ونادي رياضيات", "#7c5cff"]];
  const STEP = ["البرامج", "التثبّت", "الخلوة", "الصندوق", "الفرز", "النتائج"];
  box.innerHTML = `<h2>أنتخب مندوب القسم</h2><div class="stage"><ol id="st" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;list-style:none;padding:0;margin:0 0 14px"></ol><div id="v"></div></div><p class="tip">الشخصيّات والأصوات هنا خياليّة، واختيارك يبقى سرّيًّا: لا يُحفظ في أيّ مكان.</p>`;
  let votes, mine, timer;
  const step = k => { clearInterval(timer); $("#st").innerHTML = STEP.map((s, i) => `<li style="border-radius:99px;padding:2px 14px;font-weight:800;background:${i === k ? "#2b2350" : i < k ? "#d8f3ec" : "#f1eff8"};color:${i === k ? "#fff" : "#2b2350"}">${i + 1}. ${s}</li>`).join(""); };
  const cards = pick => `<div class="flips">${CAND.map((c, i) => `<${pick ? 'button type="button"' : "div"} class="flip" data-i="${i}" style="--c:${c[3]};${pick ? "" : "cursor:default"}"><span style="font-size:46px;display:block">${c[1]}</span><b style="color:${c[3]}">${c[0]}</b><br>${c[2]}</${pick ? "button" : "div"}>`).join("")}</div>`;
  const btn = (t, f) => { $("#v").insertAdjacentHTML("beforeend", `<div class="ctrl"><button class="btn mint go">${t}</button></div>`); $(".go").onclick = f; };
  const s0 = () => { step(0); $("#v").innerHTML = `<p class="feedback">أقرأ برامج المترشّحين وأفكّر: من يقنعني؟</p>${cards()}`; btn("فكّرت، أذهب إلى التصويت", s1); };
  const s1 = () => { step(1); $("#v").innerHTML = `<div class="say">👩‍🏫 مشرفة المكتب: أهلًا! أريني بطاقة التلميذ لأتثبّت من اسمك في القائمة. لكلّ تلميذ صوت واحد.</div><div style="text-align:center;font-size:80px">🪪</div>`; btn("أقدّم بطاقتي وآخذ ورقة التصويت", s2); };
  const s2 = () => {
    step(2); mine = new Set(); $("#v").innerHTML = `<div class="say">أنا وحدي في الخلوة، لا أحد يراني. أختار مترشّحًا واحدًا، أو أترك الورقة بيضاء.</div>${cards(true)}<p class="feedback" id="w" aria-live="polite"></p>`;
    box.querySelectorAll(".flip").forEach(f => f.onclick = () => { const i = +f.dataset.i; mine.has(i) ? mine.delete(i) : mine.add(i); f.setAttribute("aria-expanded", mine.has(i)); $("#w").innerHTML = mine.size > 1 ? '<span class="ko">انتبه: أكثر من اختيار يجعل الورقة ملغاة!</span>' : ""; });
    btn("أطوي ورقتي", s3);
  };
  const s3 = () => { step(3); $("#v").innerHTML = `<svg viewBox="0 0 800 280" role="img" aria-label="ورقتي تنزل في صندوق الاقتراع"><rect width="800" height="280" fill="#f3efff"/><path d="M0 250H800" stroke="#cfc4f2" stroke-width="6"/>${["🧒", "👧", "👦", "🧒", "👧"].map((x, i) => `<text class="sway" style="animation-delay:-${i * .5}s" x="${730 - i * 68}" y="240" font-size="58" text-anchor="middle">${x}</text>`).join("")}<g><rect x="215" y="-20" width="60" height="78" rx="6" fill="#fff" stroke="#7c5cff" stroke-width="4"/><path d="M225 6H265M225 20H265M225 34H250" stroke="#b9a8ff" stroke-width="5"/><animateTransform attributeName="transform" type="translate" values="0 -60;0 40;0 130" keyTimes="0;.5;1" dur="1.6s" fill="freeze"/></g><rect x="170" y="120" width="150" height="130" rx="10" fill="#dcefff" stroke="#3a86ff" stroke-width="6" fill-opacity=".85"/><rect x="160" y="108" width="170" height="20" rx="8" fill="#2b2350"/><rect x="205" y="112" width="80" height="8" rx="4" fill="#fff"/>${Array.from({length: 7}, (_, i) => `<rect class="dropin" style="animation-delay:${1.6 + i * .3}s" x="${182 + i % 4 * 32}" y="${222 - (i / 4 | 0) * 16}" width="28" height="14" rx="3" fill="#fff" stroke="#9fb8d8"/>`).join("")}</svg><div class="say">أضع ورقتي بنفسي في الصندوق. صوّت بعدي بقيّة التلاميذ: ${N} ورقة في الصندوق.</div>`; btn("نبدأ الفرز أمام الجميع", s4); };
  const s4 = () => {
    step(4); votes = [mine.size === 1 ? [...mine][0] : 3];
    while (votes.length < N) { const r = Math.random(); votes.push(r < .04 ? 3 : Math.floor(Math.random() * 3)); }
    votes.sort(() => Math.random() - .5);
    const rows = [...CAND, ["ملغاة أو بيضاء", "📄", "", "#8a86a0"]], n = [0, 0, 0, 0]; let k = 0;
    $("#v").innerHTML = `<div>${rows.map((c, i) => `<div style="display:grid;grid-template-columns:130px minmax(0,1fr) 44px;gap:10px;align-items:center;margin:10px 0;font-weight:800"><span>${c[1]} ${c[0]}</span><span style="background:#f1eff8;border-radius:9px;height:28px"><i id="b${i}" style="display:block;height:28px;width:0;border-radius:9px;background:${c[3]};transition:width .15s"></i></span><span id="n${i}">0</span></div>`).join("")}</div><p class="feedback" id="p"></p><svg viewBox="0 0 800 110" role="img" aria-label="ورقة تصويت مفتوحة" id="pp"></svg>`;
    timer = setInterval(() => {
      const i = votes[k++]; n[i]++; $("#b" + i).style.width = n[i] / N * 100 + "%"; $("#n" + i).textContent = n[i]; $("#pp").innerHTML = `<g class="pop"><rect x="330" y="8" width="140" height="94" rx="10" fill="#fff" stroke="${rows[i][3]}" stroke-width="6"/><text x="400" y="76" font-size="58" text-anchor="middle">${rows[i][1]}</text></g>`; $("#p").textContent = `الورقة ${k} من ${N}: ${rows[i][0]}`;
      if (k === N) { clearInterval(timer); btn("نعلن النتائج", () => s5(n)); }
    }, 260);
  };
  const s5 = n => {
    step(5); const top = Math.max(...n.slice(0, 3)), w = [0, 1, 2].filter(i => n[i] === top), valid = N - n[3];
    $("#v").innerHTML = w.length > 1 ? `<div class="say">⚖️ تعادل بين ${w.map(i => CAND[i][0]).join(" و")} بـ ${top} ${top < 11 ? "أصوات" : "صوتًا"}. نعيد التصويت بينهم بهدوء.</div>`
      : `<svg viewBox="0 0 800 260" role="img" aria-label="منصّة الفائز"><rect width="800" height="260" fill="#fff7d6"/>${Array.from({length: 12}, (_, i) => `<path d="M400 130L${400 + 520 * Math.cos(i * .5236)} ${130 + 520 * Math.sin(i * .5236)}L${400 + 520 * Math.cos(i * .5236 + .2)} ${130 + 520 * Math.sin(i * .5236 + .2)}Z" fill="#ffe28a"/>`).join("")}<rect x="310" y="190" width="180" height="70" fill="${CAND[w[0]][3]}"/><text x="400" y="240" font-size="40" font-weight="800" fill="#fff" text-anchor="middle">${top}</text><g class="pop"><text x="400" y="180" font-size="110" text-anchor="middle">${CAND[w[0]][1]}</text><text x="400" y="66" font-size="52" text-anchor="middle">👑</text></g><text class="sway" x="180" y="225" font-size="70" text-anchor="middle">👏</text><text class="sway" x="620" y="225" font-size="70" text-anchor="middle">🥳</text></svg><div class="say">🎉 الفائز بأكثر الأصوات: ${CAND[w[0]][0]}، ${top} ${top < 11 ? "أصوات" : "صوتًا"} من ${valid} صوتًا صحيحًا. نهنّئ الفائز ونتعاون معه حتّى إن لم نختره.</div>`;
    $("#v").insertAdjacentHTML("beforeend", `<p class="tip">أتثبّت من الحساب: ${n[0]} + ${n[1]} + ${n[2]} + ${n[3]} = ${N} ورقة.</p>`);
    btn("أعيد الانتخاب", s0);
  };
  s0();
}
