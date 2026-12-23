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
  const s3 = () => { step(3); $("#v").innerHTML = `<div style="text-align:center;font-size:90px">🗳️</div><div class="say">أضع ورقتي بنفسي في الصندوق. صوّت بعدي بقيّة التلاميذ: ${N} ورقة في الصندوق.</div>`; btn("نبدأ الفرز أمام الجميع", s4); };
  const s4 = () => {
    step(4); votes = [mine.size === 1 ? [...mine][0] : 3];
    while (votes.length < N) { const r = Math.random(); votes.push(r < .04 ? 3 : Math.floor(Math.random() * 3)); }
    votes.sort(() => Math.random() - .5);
    const rows = [...CAND, ["ملغاة أو بيضاء", "📄", "", "#8a86a0"]], n = [0, 0, 0, 0]; let k = 0;
    $("#v").innerHTML = `<div>${rows.map((c, i) => `<div style="display:grid;grid-template-columns:130px minmax(0,1fr) 44px;gap:10px;align-items:center;margin:10px 0;font-weight:800"><span>${c[1]} ${c[0]}</span><span style="background:#f1eff8;border-radius:9px;height:28px"><i id="b${i}" style="display:block;height:28px;width:0;border-radius:9px;background:${c[3]};transition:width .15s"></i></span><span id="n${i}">0</span></div>`).join("")}</div><p class="feedback" id="p"></p>`;
    timer = setInterval(() => {
      const i = votes[k++]; n[i]++; $("#b" + i).style.width = n[i] / N * 100 + "%"; $("#n" + i).textContent = n[i]; $("#p").textContent = `الورقة ${k} من ${N}: ${rows[i][0]}`;
      if (k === N) { clearInterval(timer); btn("نعلن النتائج", () => s5(n)); }
    }, 260);
  };
  const s5 = n => {
    step(5); const top = Math.max(...n.slice(0, 3)), w = [0, 1, 2].filter(i => n[i] === top), valid = N - n[3];
    $("#v").innerHTML = w.length > 1 ? `<div class="say">⚖️ تعادل بين ${w.map(i => CAND[i][0]).join(" و")} بـ ${top} ${top < 11 ? "أصوات" : "صوتًا"}. نعيد التصويت بينهم بهدوء.</div>`
      : `<div style="text-align:center;font-size:80px">${CAND[w[0]][1]}🎉</div><div class="say">الفائز بأكثر الأصوات: ${CAND[w[0]][0]}، ${top} ${top < 11 ? "أصوات" : "صوتًا"} من ${valid} صوتًا صحيحًا. نهنّئ الفائز ونتعاون معه حتّى إن لم نختره.</div>`;
    $("#v").insertAdjacentHTML("beforeend", `<p class="tip">أتثبّت من الحساب: ${n[0]} + ${n[1]} + ${n[2]} + ${n[3]} = ${N} ورقة.</p>`);
    btn("أعيد الانتخاب", s0);
  };
  s0();
}
