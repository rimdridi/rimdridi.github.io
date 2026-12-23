/* 1) أمطار السكّان : كلّ نقطة نصف مليون ساكن، في 1950 و2003 و2025. 2) مربّع الكثافة : كم ساكنًا في 1 كم² ؟ */
{
  const {map, D, B, Z, blob, dec, keys} = MGH, box = document.getElementById("sim"), $ = s => box.querySelector(s), NS = "http://www.w3.org/2000/svg";
  const POP = {1950: {alg: 8.7, mor: 8.9, tun: 3.5, lib: 1, mau: .7}, 2003: {alg: 31.7, mor: 30.4, tun: 9.9, lib: 5.5, mau: 2.9}, 2025: {alg: 47.4, mor: 36.8, tun: 12, lib: 7.5, mau: 4.9}}, YS = [1950, 2003, 2025];
  box.innerHTML = `<h2>مطر من السكّان</h2><div class="stage">${map({cls: "", fill: "#fbeeb5", extra: `<g id="dots" fill="#e34f4f" stroke="#fff" stroke-width=".8" pointer-events="none"></g><g transform="translate(655 330)"><rect x="-62" y="-34" width="150" height="66" rx="16" fill="#2b2350"/><text x="13" y="14" font-size="40" font-weight="800" fill="#ffc93c" text-anchor="middle" id="yr"></text></g>`})}
      <div class="ctrl">${YS.map((y, i) => `<button class="btn small ${["blue", "", "mint"][i]}" data-y="${y}">${y}</button>`).join("")}</div><p class="tip">🔴 كلّ نقطة تمثّل نصف مليون ساكن. أماكن النقاط تقريبيّة.</p><div class="say" id="s" aria-live="polite"></div></div>
    <h2>من يسكن في 1 كم²؟</h2><div class="stage"><svg viewBox="0 0 800 300" id="sq" role="img" aria-label="مربّع يمثّل كيلومترًا مربّعًا واحدًا وفيه السكّان"></svg><div class="ctrl">${keys.map(k => `<button class="btn small blue" data-d="${k}">${D[k].n}</button>`).join("")}</div><div class="say" id="r" aria-live="polite"></div></div>`;
  // أماكن ثابتة : نسبة كبيرة على السواحل، ونسبة أقلّ في الوسط، وقليل في الصحراء
  let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const probe = document.createElementNS(NS, "svg"); probe.setAttribute("viewBox", "0 0 800 500"); probe.style.cssText = "position:absolute;width:800px;height:500px;visibility:hidden;pointer-events:none"; box.append(probe);
  const pth = d => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); probe.append(p); return p; }, pt = probe.createSVGPoint(), inside = (p, x, y) => { pt.x = x; pt.y = y; return p.isPointInFill(pt); };
  const dense = Z.dense.map(a => pth(blob(a))), semi = Z.semi.map(a => pth(blob(a))), W = {alg: [.62, .33], mor: [.4, .56], tun: [.62, .32], lib: [.5, .4], mau: [0, .72]}, SPOT = {};
  keys.forEach(k => { const c = pth(B[k]), b = c.getBBox(), n = Math.round(POP[2025][k] * 2); SPOT[k] = Array.from({length: n}, (_, i) => { const w = (i * .618) % 1, zone = w < W[k][0] ? dense : w < W[k][0] + W[k][1] ? semi : null; let x, y, t = 0; do { x = b.x + rnd() * b.width; y = b.y + rnd() * b.height; } while (t++ < 4000 && !(inside(c, x, y) && (!zone || zone.some(z => inside(z, x, y))))); return [x, y]; }); });
  probe.remove();
  const fall = y => {
    $("#yr").textContent = y; const p = POP[y], sum = keys.reduce((a, k) => a + p[k], 0);
    $("#dots").innerHTML = keys.map(k => SPOT[k].slice(0, Math.round(p[k] * 2)).map(([a, b], i) => `<circle class="dropin" style="animation-delay:${(i % 40) * .025}s" cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="4.2"/>`).join("")).join("");
    $("#s").textContent = `سنة ${y}: حوالي ${Math.round(sum)} مليون ساكن. ` + (y === 1950 ? "عدد السكّان قليل، وأغلبهم قريب من الشمال." : y === 2003 ? "تضاعف العدد أكثر من ثلاث مرّات منذ 1950." : "✅ ازدحمت السواحل، وبقيت الصحراء شبه خالية.");
  };
  box.querySelectorAll("[data-y]").forEach(b => b.onclick = () => fall(+b.dataset.y)); fall(1950);
  const sq = k => {
    const n = Math.round(D[k].pop * 1e6 / D[k].area), P = Array.from({length: n}, (_, i) => { const c = 14, x = 285 + (i % c) * 17.5, y = 62 + Math.floor(i / c) * 36; return `<text class="pop" style="animation-delay:${i * .012}s" x="${n < 14 ? 300 + i * 40 : x}" y="${n < 14 ? 160 : y}" font-size="${n < 14 ? 40 : 21}" text-anchor="middle">${["🧍", "🧍‍♀️", "🧒"][i % 3]}</text>`; }).join("");
    $("#sq").innerHTML = `<rect width="800" height="300" rx="18" fill="#d9efc9"/><rect x="270" y="22" width="258" height="258" rx="8" fill="#fff8e2" stroke="#7a5a2b" stroke-width="5" stroke-dasharray="14 8"/>${P}<text x="650" y="150" font-size="26" font-weight="800" fill="#2b2350" text-anchor="middle" direction="rtl">${D[k].n}</text><text x="140" y="140" font-size="56" font-weight="800" fill="#e34f4f" text-anchor="middle">${n}</text><text x="140" y="178" font-size="20" font-weight="800" fill="#2b2350" text-anchor="middle" direction="rtl">ساكن/كم²</text>`;
    $("#r").textContent = `${D[k].n}: ${dec(D[k].pop)} مليون ساكن على ${MGH.num(D[k].area)} كم²، أي حوالي ${n} في كلّ كم².`;
  };
  box.querySelectorAll("[data-d]").forEach(b => b.onclick = () => sq(b.dataset.d)); sq("tun");
}
