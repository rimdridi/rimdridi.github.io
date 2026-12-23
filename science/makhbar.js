/* makhbar.js : أداة المحاكيات في الإيقاظ العلمي (تُحمَّل قبل sim.js، tools/lesson.js يضيفها آليًّا).
   const m = LAB({t: "عنوان", h: 340, label: "وصف المشهد", bg: "#eaf6ff", svg, ctrl, say, note});
   m.$(sel) · m.say(نصّ) · m.at(sel, {خاصّية: قيمة}) · m.on(sel, دالّة) · m.pick(sel, دالّة) أزرار اختيار [data-v] · m.loop((زمن، فرق) => …) بالثواني · m.bars([[اسم, قيمة, أقصى, لون, نصّ]]) */
window.LAB = ({t, h = 340, label, bg = "#eaf6ff", svg = "", ctrl = "", say = "", note = ""}) => {
  const box = document.createElement("div"), calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  box.innerHTML = `<h2>${t}</h2><div class="stage"><svg viewBox="0 0 800 ${h}" role="img" aria-label="${label || t}"><rect width="800" height="${h}" fill="${bg}"/>${svg}</svg><div class="ctrl">${ctrl}</div><div class="lb"></div><div class="say" aria-live="polite">${say}</div></div>${note ? `<p class="tip">⚠️ ${note}</p>` : ""}`;
  document.getElementById("sim").append(box);
  const $ = s => box.querySelector(s), all = s => [...box.querySelectorAll(s)];
  const m = {
    $, all, calm,
    say: x => { const e = $(".say"); if (e.textContent !== x) e.textContent = x; },
    at: (s, o) => all(s).forEach(e => Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v))),
    on: (s, f, ev) => all(s).forEach(e => e.addEventListener(ev || (/SELECT|INPUT/.test(e.tagName) ? "input" : "click"), () => f(e))),
    pick: (s, f) => { const b = all(s), go = e => { b.forEach(x => { const on = x === e; x.setAttribute("aria-pressed", on); x.style.outline = on ? "4px solid #ffc93c" : ""; }); f(e.dataset.v); }; b.forEach(e => e.addEventListener("click", () => go(e))); return v => go(b.find(e => e.dataset.v === String(v))); },
    // توقّف الحركة عندما تكون الصفحة مخفيّة، وتبطؤ لمن يفضّل حركة أقلّ
    loop: f => { let a = 0, z = 0; const go = n => { n /= 1000; if (!a) a = z = n; if (n - z >= (calm ? .25 : .03)) { f(n - a, Math.min(.3, n - z)); z = n; } requestAnimationFrame(go); }; requestAnimationFrame(go); },
    bars: l => $(".lb").innerHTML = l.map(([n, v, x, c, w]) => `<div style="display:grid;grid-template-columns:minmax(96px,170px) minmax(0,1fr) 74px;gap:10px;align-items:center;font-weight:800;margin:6px 0"><span>${n}</span><span style="background:#f1eff8;border-radius:9px;height:22px;overflow:hidden"><i style="display:block;height:22px;border-radius:9px;width:${Math.max(1, Math.min(100, v / x * 100))}%;background:${c}"></i></span><span>${w ?? Math.round(v)}</span></div>`).join("")
  };
  return m;
};
LAB.T = (x, y, s, z = 20, c = "#2b2350", o = "") => `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${c}" direction="rtl" ${o}>${s}</text>`;
LAB.E = (x, y, e, z = 44, o = "") => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" ${o}>${e}</text>`;
LAB.b = (v, s, c = "alt") => `<button type="button" class="btn small ${c}" data-v="${v}">${s}</button>`;
// لون بين لونين #rrggbb : k من 0 إلى 1
LAB.mix = (a, b, k) => "#" + [1, 3, 5].map(i => { const u = parseInt(a.slice(i, i + 2), 16), v = parseInt(b.slice(i, i + 2), 16); return Math.round(u + (v - u) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, "0"); }).join("");
