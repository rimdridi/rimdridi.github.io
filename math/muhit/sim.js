/* العجلة التي تتدحرج دورة كاملة + محيط أجزاء القرص */
{
  const box = document.getElementById("sim"), $ = s => box.querySelector(s), f = v => String(Math.round(v * 100) / 100).replace(".", ",");
  box.innerHTML = `<h2>أدحرج العجلة دورة كاملة</h2><div class="stage"><svg viewBox="-95 0 960 260" role="img" aria-label="عجلة تتدحرج على مسطرة"><rect x="-95" width="960" height="260" fill="#dff3ff"/><g class="cloudy" fill="#fff"><ellipse cx="0" cy="45" rx="60" ry="17"/><ellipse cx="22" cy="32" rx="30" ry="17"/></g><circle cx="790" cy="45" r="26" fill="#ffd23f"/><path d="M-95 200V150Q80 110 260 150T620 140T865 150V200Z" fill="#b9e6a6"/><rect x="-95" y="200" width="960" height="60" fill="#fff7e3"/>${[60, 300, 520, 740].map((x, i) => `<text class="sway" style="animation-delay:-${i}s" x="${x}" y="198" font-size="46">${i % 2 ? "🌳" : "🌻"}</text>`).join("")}<path d="M20 200H850" stroke="#2b2350" stroke-width="4"/>${Array.from({length: 41}, (_, i) => `<path d="M${20 + i * 20} 200v${i % 5 ? 8 : 16}" stroke="#2b2350" stroke-width="2"/>${i % 5 ? "" : `<text x="${20 + i * 20}" y="240" font-size="17" font-weight="700" text-anchor="middle" fill="#2b2350">${i}</text>`}`).join("")}<path id="tr" stroke="#e34f4f" stroke-width="9"/><g id="wh"><circle id="c" fill="#fff4f4" stroke="#e34f4f" stroke-width="5"/><path id="spk" stroke="#e9a0a0" stroke-width="3"/><path id="r" stroke="#3a86ff" stroke-width="6"/><circle id="pt" r="7" fill="#1f8f79"/></g></svg>
    <div class="ctrl"><label>القطر: <input id="d" type="range" min="2" max="9" step="1" value="6"> <b id="dv"></b></label><button class="btn small" id="go">▶ أدحرج</button></div><div class="say" id="s" aria-live="polite"></div></div>
    <h2>محيط أجزاء القرص</h2><div class="stage"><svg viewBox="0 0 860 260" role="img" aria-label="جزء من قرص"><path id="sh" fill="#fff4f4" stroke="none"/><path id="arc" fill="none" stroke="#e34f4f" stroke-width="8"/><path id="seg" fill="none" stroke="#3a86ff" stroke-width="8" stroke-linecap="round"/></svg>
    <div class="ctrl"><label>الشكل: <select id="k"><option value="1">قرص كامل</option><option value="0.5">نصف قرص</option><option value="0.25">ربع قرص</option><option value="0.75">ثلاثة أرباع قرص</option></select></label><label>الشعاع: <input id="r2" type="range" min="1" max="10" value="4"> <b id="rv"></b></label></div><div class="say" id="s2" aria-live="polite"></div></div>`;
  let a = null; const S = 20;
  const draw = p => {
    const D = +$("#d").value, R = D * S / 2, x = 20 + p * D * 3.14 * S, t = p * 2 * Math.PI;
    $("#dv").textContent = D + " صم"; $("#c").setAttribute("cx", x); $("#c").setAttribute("cy", 197 - R); $("#c").setAttribute("r", R);
    const px = -Math.sin(t) * R, py = Math.cos(t) * R; $("#r").setAttribute("d", `M${x - px} ${197 - R - py}L${x + px} ${197 - R + py}`);
    $("#spk").setAttribute("d", Array.from({length: 6}, (_, i) => { const w = t + i * Math.PI / 6; return `M${x - R * Math.sin(w)} ${197 - R + R * Math.cos(w)}L${x + R * Math.sin(w)} ${197 - R - R * Math.cos(w)}`; }).join("")); $("#pt").setAttribute("cx", x + px); $("#pt").setAttribute("cy", 197 - R + py); $("#tr").setAttribute("d", `M20 200H${x}`);
    $("#s").innerHTML = p < 1 ? `القطر الأزرق ${D} صم. كم سيكون طول الأثر الأحمر بعد دورة كاملة؟` : `🎉 الأثر الأحمر = محيط الدائرة = ${D} × 3,14 = ${f(D * 3.14)} صم. هو أطول من القطر بثلاث مرّات وقليل!`;
  };
  $("#go").onclick = () => { cancelAnimationFrame(a); const t0 = performance.now(); const tick = t => { const p = Math.min(1, Math.max(0, (t - t0) / 3000)); draw(p); if (p < 1) a = requestAnimationFrame(tick); }; a = requestAnimationFrame(tick); };
  $("#d").oninput = () => { cancelAnimationFrame(a); draw(0); };
  const part = () => {
    const k = +$("#k").value, r = +$("#r2").value, R = 35 + r * 7.5, X = 430, Y = k === .5 ? 180 : 130, C = 2 * r * 3.14, e = -2 * Math.PI * k, ex = X + R * Math.cos(e), ey = Y + R * Math.sin(e);
    $("#rv").textContent = r + " صم";
    const arc = k === 1 ? `M${X + R} ${Y}A${R} ${R} 0 1 0 ${X - R} ${Y}A${R} ${R} 0 1 0 ${X + R} ${Y}` : `M${X + R} ${Y}A${R} ${R} 0 ${k > .5 ? 1 : 0} 0 ${ex} ${ey}`;
    $("#arc").setAttribute("d", arc); $("#sh").setAttribute("d", k === 1 ? arc : arc + `L${X} ${Y}Z`); $("#seg").setAttribute("d", k === 1 ? "M0 0" : `M${X + R} ${Y}L${X} ${Y}L${ex} ${ey}`);
    $("#s2").innerHTML = k === 1 ? `المحيط = ${r} × 2 × 3,14 = ${f(C)} صم` : `القوس (أحمر) = ${f(C)} ${{.5: "÷ 2", .25: "÷ 4", .75: "× 3 ÷ 4"}[k]} = ${f(C * k)} صم<br>القطع المستقيمة (أزرق) = ${r} × 2 = ${2 * r} صم<br>المحيط = ${f(C * k)} + ${2 * r} = ${f(C * k + 2 * r)} صم`;
  };
  $("#k").onchange = $("#r2").oninput = part; draw(0); part();
}
