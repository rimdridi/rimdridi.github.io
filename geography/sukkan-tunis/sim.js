/* 1) خريطة تفاعليّة: الكثافة والهجرة الداخليّة. 2) لعبة البحث عن الولاية. */
{
  const {stage, two, place} = JX, NET = {ariana: 17785, benarous: 12818, sousse: 11252, sfax: 721, gabes: -165, kasserine: -7910, kairouan: -7920, tunis: -14074};
  const flow = [[8.9, 35.2, 10.5, 35.8], [9.8, 35.6, 10.5, 35.85], [8.8, 36.4, 10.0, 36.85], [9.3, 36.0, 10.15, 36.7], [9.5, 34.95, 10.6, 34.75]].map(([a, b, c, d], i) => { const p = TN.xy(a, b), q = TN.xy(c, d), r = `M${p}Q${(p[0] + q[0]) / 2} ${Math.min(p[1], q[1]) - 34} ${q}`; return `<path d="${r}" fill="none" stroke="#2b2350" stroke-width="4" class="riv" opacity=".75"/><text font-size="24" text-anchor="middle" y="6">🚌<animateMotion dur="${3.4 + i * .5}s" repeatCount="indefinite" path="${r}"/></text>`; }).join("");
  const el = stage("أكتشف سكّان كلّ ولاية", `<div class="pick"><button type="button" data-m="0" aria-pressed="true">👥 الكثافة</button><button type="button" data-m="1" aria-pressed="false">🚌 الهجرة الداخليّة</button></div>` + two(TN.map({w: 340, alt: "أضغط على ولاية لأعرف سكّانها", extra: k => ` role="button" tabindex="0" aria-label="ولاية ${TN.name(k)}" style="cursor:pointer;transition:fill .6s"`, over: `<g data-f pointer-events="none"></g>`}), `<div data-i></div><div data-l></div>`) + `<div class="say" aria-live="polite"></div>`);
  const q = s => el.querySelector(s); let mode = 0, cur = "sousse";
  const people = d => { const n = Math.max(1, Math.min(48, Math.round(d / 15))); return Array.from({length: n}, (_, i) => `<span class="pop" style="display:inline-block;animation-delay:${i * 18}ms">${["🧍", "🧍‍♀️", "🧒"][i % 3]}</span>`).join("") + (d > 720 ? " ➕" : ""); };
  const color = k => mode ? (k in NET ? (NET[k] > 0 ? "#2ec4a6" : "#ff8f8f") : "#e4e0ee") : TN.DC[TN.dcl(k)];
  const show = k => {
    cur = k; const [n, , , p, a] = TN.G[k], d = TN.dens(k);
    el.querySelectorAll("[data-g]").forEach(x => { x.style.fill = color(x.dataset.g); x.setAttribute("stroke-width", x.dataset.g === k ? 5 : 1); x.setAttribute("stroke", x.dataset.g === k ? "#2b2350" : "#8a7355"); });
    q("[data-i]").innerHTML = `<h3 style="text-align:center">ولاية ${n}</h3><div class="nums"><div>السكّان 2024<b>${TN.fmt(p)}</b></div><div>المساحة<b>${TN.fmt(a)} كم²</b></div><div>${mode ? `الحصيلة 2019 إلى 2024<b>${k in NET ? (NET[k] > 0 ? "ربحت " : "خسرت ") + TN.fmt(Math.abs(NET[k])) : "غير مذكورة"}</b>` : `الكثافة<b>${TN.fmt(d)} س/كم²</b>`}</div></div>${mode ? "" : `<div style="background:#eafbe7;border:3px dashed #7bc856;border-radius:16px;min-height:120px;padding:8px;font-size:21px;line-height:1.35;text-align:center" aria-hidden="true">${people(d)}</div><p style="text-align:center;margin:4px 0">مربّع يمثّل 1 كم²، وكلّ رمز يمثّل حوالي 15 ساكنًا</p>`}`;
    q(".say").textContent = mode ? (k in NET ? (NET[k] > 0 ? "حصيلة إيجابيّة: الوافدون أكثر من المغادرين." : k === "tunis" ? "حصيلة سلبيّة: ينتقل سكّان من ولاية تونس إلى الضواحي مثل أريانة وبن عروس." : "حصيلة سلبيّة: المغادرون أكثر من الوافدين.") : "المصدر الذي استعملناه يذكر حصيلة 8 ولايات فقط. أضغط على ولاية ملوّنة.") : ["كثافة ضعيفة جدًّا: الصحراء والواحات متباعدة.", "كثافة ضعيفة: جهة داخليّة أو بعيدة عن المدن الكبرى.", "كثافة مرتفعة: مدن وسهول وأنشطة كثيرة.", "كثافة مرتفعة جدًّا: مدينة كبرى ومساحة صغيرة."][TN.dcl(k)];
  };
  el.querySelectorAll("[data-g]").forEach(p => { p.onclick = () => show(p.dataset.g); p.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(p.dataset.g); } }; });
  el.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { mode = +b.dataset.m; el.querySelectorAll("[data-m]").forEach(x => x.setAttribute("aria-pressed", x === b)); q("[data-f]").innerHTML = mode ? flow : ""; q("[data-l]").innerHTML = TN.legend(mode ? [["#2ec4a6", "حصيلة إيجابيّة"], ["#ff8f8f", "حصيلة سلبيّة"], ["#e4e0ee", "غير مذكورة"]] : TN.DL.map((t, i) => [TN.DC[i], t])); show(mode && !(cur in NET) ? "ariana" : cur); });
  q('[data-m="0"]').click();
  place("أين هذه الولاية؟", [
    ["أصغر الولايات مساحة، وأعلاها كثافة", ["tunis"], "ولاية تونس: أكثر من 3 700 ساكن في الكم².", "🏙️"],
    ["ولاية صحراويّة، أضعف الولايات كثافة", ["tataouine"], "تطاوين: أوسع ولاية، وحوالي 4 سكّان في الكم².", "🐪"],
    ["مدينة كبرى في الوسط الشرقي، مقابل جزر قرقنة", ["sfax"], "صفاقس: أكثر من مليون ساكن في الولاية.", "⛵"],
    ["ولاية الوطن القبلي الممتدّة في البحر", ["nabeul"], "نابل: ولاية ساحليّة ذات كثافة مرتفعة.", "🍊"],
    ["ولاية جبليّة في الشمال الغربي، كثافتها مرتفعة نسبيًّا", ["jendouba"], "جندوبة: حوالي 130 ساكنًا في الكم².", "🌲"],
    ["كسبت أكثر السكّان بالهجرة الداخليّة بين 2019 و2024", ["ariana"], "أريانة: زيادة تقارب 17 800 ساكن.", "🏘️"]
  ]);
}
