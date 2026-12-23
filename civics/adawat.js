/* adawat.js : أدوات مشتركة لدروس التربية المدنيّة (outils communs aux leçons d'éducation civique).
   RASM.tree / RASM.hub : رسوم بسيطة للدرس، ومع true في الآخر رسم مصغّر للأوراق.
   LIBA(الحاوية, {label, items, opts, scene, end}) : لعبة وضعيّات، سؤال ثمّ اختيار ثمّ مشهد متحرّك.
   item = {q, a, ok, no, opts?} ؛ scene(رقم الوضعيّة, الحلول المنجزة, مرحلة) ترسم داخل 900×340. */
window.RASM = (() => {
  const lines = (t, x, y, s, c) => { const p = t.split("|"); return p.map((l, i) => `<text x="${x}" y="${y + (i - (p.length - 1) / 2) * s * 1.25}" font-size="${s}" font-weight="800" fill="${c}" text-anchor="middle" dominant-baseline="central">${l}</text>`).join(""); };
  const node = ([e, t, c], x, y, w, h, z = 18) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="18" fill="#fff" stroke="${c}" stroke-width="4"/><text x="${x}" y="${y - h / 2 + 30}" font-size="30" text-anchor="middle" dominant-baseline="central">${e}</text>${lines(t, x, y + 21, z, "#2b2350")}`;
  const svg = (w, h, label, g) => `<svg class="fig" viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;height:auto;display:block;margin:12px auto 0;direction:ltr" role="img" aria-label="${label}">${g}</svg>`;
  return {
    // رأس وفروع، من اليمين إلى اليسار
    tree(label, top, kids, small) {
      if (small) return svg(480, 290, label, `<path d="M240 110V148M120 180V148H360V180" fill="none" stroke="#b9a8ff" stroke-width="5"/>${node(top, 240, 62, 300, 104, 25)}${kids.map((k, i) => node(k, 360 - i * 240, 230, 226, 114, 22)).join("")}`);
      const W = 720, w = Math.min(210, W / kids.length - 14), X = i => W - (i + .5) * W / kids.length;
      return svg(W, 270, label, `${kids.map((k, i) => `<path d="M360 100V135H${X(i)}V165" fill="none" stroke="#b9a8ff" stroke-width="5"/>`).join("")}${node(top, 360, 54, 270, 96)}${kids.map((k, i) => node(k, X(i), 212, w, 104)).join("")}`);
    },
    // مركز وأربعة أدوار حوله
    hub(label, mid, k, small) {
      if (small) return svg(480, 340, label, `${k.map((n, i) => `<path d="M240 170L${i % 2 ? 120 : 360} ${i < 2 ? 62 : 278}" stroke="${n[2]}" stroke-width="6"/>`).join("")}<circle cx="240" cy="170" r="46" fill="#f1ebff" stroke="#7c5cff" stroke-width="5"/><text x="240" y="172" font-size="48" text-anchor="middle" dominant-baseline="central">${mid[0]}</text>${k.map((n, i) => node(n, i % 2 ? 118 : 362, i < 2 ? 60 : 280, 228, 114, 22)).join("")}`);
      const P = [[590, 62], [130, 62], [590, 258], [130, 258]];
      return svg(720, 320, label, `${k.map((n, i) => `<path d="M360 160L${P[i]}" stroke="${n[2]}" stroke-width="6" stroke-dasharray="4 12" stroke-linecap="round"/>`).join("")}<circle cx="360" cy="160" r="84" fill="#f1ebff" stroke="#7c5cff" stroke-width="6"/><text x="360" y="136" font-size="46" text-anchor="middle" dominant-baseline="central">${mid[0]}</text>${lines(mid[1], 360, 192, 19, "#2b2350")}${k.map((n, i) => node(n, P[i][0], P[i][1], 240, 108)).join("")}`);
    }
  };
})();

window.LIBA = (host, G) => {
  host.innerHTML = `<div class="stage"><p class="feedback pg"></p><div class="sc"></div><div class="say"></div><div class="ctrl op"></div><p class="feedback fb" aria-live="polite"></p><div class="ctrl nx"></div></div>`;
  const $ = s => host.querySelector(s), n = G.items.length;
  let order, k, score, clean, done;
  // المشهد يُعاد كاملًا حتّى تنطلق الحركات من جديد
  const draw = phase => { $(".sc").innerHTML = `<svg viewBox="0 0 900 340" role="img" aria-label="${G.label}">${G.scene(order[k], done, phase)}</svg>`; };
  const next = (t, f) => { $(".nx").innerHTML = `<button class="btn mint">${t}</button>`; $(".nx button").onclick = f; };
  const ask = () => {
    const it = G.items[order[k]], o = it.opts || G.opts; clean = true;
    $(".pg").textContent = `الوضعيّة ${k + 1} من ${n} · النقاط ${score}`; $(".say").innerHTML = it.q; $(".fb").innerHTML = ""; $(".nx").innerHTML = ""; draw("ask");
    $(".op").innerHTML = o.map((t, i) => `<button class="btn alt small" data-i="${i}">${t}</button>`).join("");
    host.querySelectorAll(".op button").forEach(b => b.onclick = () => {
      if (+b.dataset.i !== it.a) { clean = false; b.disabled = true; $(".fb").innerHTML = `<span class="ko">❌ ${it.no || "أفكّر من جديد: من المسؤول عن هذا الأمر؟"}</span>`; return; }
      score += clean; done.add(order[k]); host.querySelectorAll(".op button").forEach(x => { x.disabled = true; }); b.disabled = false; b.style.pointerEvents = "none"; b.setAttribute("aria-pressed", "true");
      $(".fb").innerHTML = `<span class="ok">✅ ${it.ok}</span>`; $(".pg").textContent = `الوضعيّة ${k + 1} من ${n} · النقاط ${score}`; draw("ok");
      next(k + 1 < n ? "الوضعيّة التالية" : "أرى نتيجتي", () => { if (++k < n) ask(); else finish(); });
    });
  };
  const finish = () => { k = n - 1; draw("end"); $(".op").innerHTML = ""; $(".say").innerHTML = G.end; $(".fb").innerHTML = `<span class="ok">🏆 ${score} / ${n} من المحاولة الأولى</span>`; next("ألعب من جديد", start); };
  const start = () => { order = [...Array(n).keys()]; if (!G.fixed) order.sort(() => Math.random() - .5); k = score = 0; done = new Set(); ask(); };
  start();
};
