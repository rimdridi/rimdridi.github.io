/* istimaa.js : زرّ «أستمع» المشترك لكلّ المواد. تحميله لا يفعل شيئًا وحده :
   ISTIMAA([{head: عنصر العنوان, els: [عناصر المقطع]}, ...], {src, marks, before, lang})
   - src و marks : تسجيل جاهز (sawt.mp3 و sawt.json من tools/sawt.py) : marks = [[رقم المقطع, البداية, النهاية], ...]
   - من دون src : صوت الجهاز (speechSynthesis) بلغة lang (ar)، وإن لم يوجد صوت لهذه اللغة لا يظهر أيّ زرّ.
     النصّ المقروء : قيمة data-say إن وُجدت على العنصر، وإلّا نصّه. لا تُقرأ : .katex والأزرار والرسوم وdetails المغلقة و[data-say=""].
   - before : العنصر الذي يوضع قبله الشريط (الافتراضي : عنوان أوّل مقطع).
   دروس site.js : يكفي sawt: true في سطر الدرس في data.js، ووضع الملفّين في مجلّده. */
window.ISTIMAA = (blocks, {src, marks, before, lang = "ar"} = {}) => {
  if (!blocks.length || document.querySelector(".ist-bar")) return;
  if (!document.getElementById("ist-css")) document.head.insertAdjacentHTML("beforeend", `<style id="ist-css">
    .ist-bar{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin:10px 0 18px}.ist-bar .btn{font-size:17px;padding:9px 18px}.ist-bar small{flex-basis:100%;text-align:center;color:#5d557e}
    .ist-b{border:0;cursor:pointer;background:#efeaff;color:#2b2350;border-radius:99px;font:inherit;font-size:17px;font-weight:700;min-width:44px;min-height:44px;padding:4px 14px;margin-inline-start:10px;vertical-align:middle;white-space:nowrap;flex:none}.ist-b[aria-pressed=true]{background:#ffc93c}
    .ist-on{outline:4px solid #ffc93c;outline-offset:6px;border-radius:12px}@media print{.ist-bar,.ist-b{display:none!important}.ist-on{outline:0}}</style>`);
  let cur = -1, one = false, slow = false, bar;
  const btn = [], calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const paint = (i, move) => {
    blocks.forEach((b, k) => { b.els.forEach(e => e.classList.toggle("ist-on", k === i)); btn[k].setAttribute("aria-pressed", k === i); btn[k].textContent = k === i ? "⏹ أتوقّف" : "🔊 أستمع"; });
    bar.querySelector("[data-a=all]").textContent = i < 0 ? "🔊 أستمع إلى الدرس كاملًا" : "⏹ أتوقّف";
    if (move && i >= 0 && i !== cur) blocks[i].head.scrollIntoView({behavior: calm ? "auto" : "smooth", block: "center"});
    cur = i;
  };
  const mount = voice => {
    (before || blocks[0].head).insertAdjacentHTML("beforebegin", `<div class="ist-bar"><button type="button" class="btn" data-a="all"></button><button type="button" class="btn alt" data-a="slow" aria-pressed="false">🐢 أبطأ</button><small>الصوت مولّد بالحاسوب.</small></div>`);
    bar = document.querySelector(".ist-bar");
    blocks.forEach((b, i) => { const x = Object.assign(document.createElement("button"), {type: "button", className: "ist-b"}); x.setAttribute("aria-label", "أستمع: " + b.head.textContent.trim()); b.head.append(x); btn.push(x); x.onclick = () => { if (cur === i) return voice.stop(); one = true; voice.play(i); }; });
    bar.querySelector("[data-a=all]").onclick = () => { if (cur >= 0) return voice.stop(); one = false; voice.play(0); };
    bar.querySelector("[data-a=slow]").onclick = e => { slow = !slow; e.target.setAttribute("aria-pressed", slow); voice.speed?.(); };
    paint(-1);
  };

  if (src) {
    const A = new Audio(); let got, raf, end = 0;
    // الملفّ كاملًا عند أوّل ضغطة : يعمل الانتقال بين المقاطع على أيّ خادم
    const ready = () => got = got || fetch(src).then(r => { if (!r.ok) throw r; return r.blob(); }).then(b => new Promise((ok, no) => { A.onloadedmetadata = ok; A.onerror = no; A.src = URL.createObjectURL(b); })).catch(e => { got = 0; throw e; });
    const at = i => marks.find(m => m[0] === i);
    const loop = () => { if (A.paused) return; const t = A.currentTime; if (t >= end) return V.stop(); const m = marks.find(m => t >= m[1] - .3 && t < m[2] + .2); if (m && m[0] !== cur) paint(m[0], !one); raf = requestAnimationFrame(loop); };
    const V = {
      stop() { A.pause(); cancelAnimationFrame(raf); paint(-1); }, speed() { A.defaultPlaybackRate = A.playbackRate = slow ? .8 : 1; },
      async play(i) { const m = at(i); if (!m) return; A.pause(); cancelAnimationFrame(raf); paint(i, !one); try { await ready(); if (cur !== i) return; end = one ? m[2] + .15 : Infinity; A.currentTime = Math.max(0, m[1] - .1); V.speed(); await A.play(); loop(); } catch (e) { if (e.name === "AbortError") return; paint(-1); bar.querySelector("small").textContent = "لم يُفتح الصوت. أتثبّت من الإنترنت ثمّ أعيد المحاولة."; } }
    };
    A.onended = () => V.stop(); blocks = blocks.filter((b, i) => at(i)); return mount(V);
  }

  const S = window.speechSynthesis; if (!S) return;
  const read = e => {
    if (e.nodeType === 3) return e.data; if (e.nodeType !== 1) return "";
    if (e.dataset?.say !== undefined) return e.dataset.say + ". ";
    if (e.matches("button,svg,script,style,select,input,textarea,.katex,.no-print,[hidden],[aria-hidden=true]")) return "";
    const inner = e.matches("details:not([open])") ? "" : [...e.childNodes].map(read).join("");
    return /^(P|LI|TR|H\d|DIV|SECTION|SUMMARY)$/.test(e.tagName) ? inner + ". " : /^T[DH]$/.test(e.tagName) ? inner + "، " : inner;
  };
  const text = b => [b.head, ...b.els].map(read).join(". ").replace(/\p{Extended_Pictographic}|\uFE0F|\u20E3/gu, "").replace(/\s+/g, " ").replace(/(?:\s*[.،:؛]\s*)*([.؟!])(?:\s*[.،])*/g, "$1 ").match(/[^.؟!]+[.؟!]*/g)?.map(s => s.trim()).filter(s => /[\p{L}\d]/u.test(s)) || [];
  let voice, turn = 0, on = false;
  const V = {
    stop() { turn++; S.cancel(); paint(-1); },
    play(i) {
      const k = ++turn; S.cancel(); paint(i, !one); const L = text(blocks[i]);
      const next = () => { if (k !== turn) return; const t = L.shift(); if (!t) return !one && blocks[i + 1] ? V.play(i + 1) : paint(-1); const u = new SpeechSynthesisUtterance(t); u.voice = voice; u.lang = voice.lang; u.rate = slow ? .7 : .9; u.onend = next; u.onerror = () => { if (k === turn) V.stop(); }; S.speak(u); };
      next();
    }
  };
  const find = () => { voice = S.getVoices().find(v => v.lang.toLowerCase().startsWith(lang)); if (voice && !on) { on = true; mount(V); } };
  find(); S.addEventListener?.("voiceschanged", find); addEventListener("pagehide", () => S.cancel());
};
