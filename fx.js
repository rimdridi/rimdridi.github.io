/* fx.js : récompenses des simulateurs et du coin des curieux (étoiles, confettis, sons).
   Il réagit aux messages déjà affichés : 🎉 🏆 ✅ = réussite, ❌ 💥 ⚠️ = à revoir. */
(() => {
  const main = document.querySelector("main"), bar = document.querySelector(".topbar .wrap"); if (!main || !bar) return;
  const get = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } }, set = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches; let stars = +get("rim-stars", 0), mute = get("rim-mute", "0") === "1", ac, last = "";
  bar.insertAdjacentHTML("beforeend", `<span class="fxbar"><b id="fx-n" aria-label="نجومي"></b><button type="button" id="fx-m"></button></span>`);
  const n = document.getElementById("fx-n"), m = document.getElementById("fx-m");
  const show = () => { n.textContent = "⭐ " + stars; m.textContent = mute ? "🔇" : "🔊"; m.setAttribute("aria-label", mute ? "تشغيل الصوت" : "إيقاف الصوت"); }; show();
  m.onclick = () => { mute = !mute; set("rim-mute", mute ? 1 : 0); show(); if (!mute) play([660, 880]); };
  function play(notes, type = "triangle", step = .09) {
    if (mute) return;
    try { ac ??= new AudioContext(); notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * step; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .24); }); } catch {}
  }
  function rain(k) {
    if (calm) return; const box = document.createElement("div"); box.className = "fxrain"; box.setAttribute("aria-hidden", "true");
    box.innerHTML = Array.from({length: k}, (_, i) => `<i style="left:${Math.random() * 100}%;background:${["#ff6b6b", "#ffc93c", "#2ec4a6", "#3a86ff", "#7c5cff", "#ff70a6"][i % 6]};animation-delay:${Math.random() * .5}s;animation-duration:${1.4 + Math.random()}s;--x:${Math.random() * 160 - 80}px"></i>`).join("");
    document.body.append(box); setTimeout(() => box.remove(), 3200);
  }
  main.addEventListener("click", e => { if (e.target.closest("button")) play([520], "sine"); });
  new MutationObserver(ms => {
    const el = ms.map(x => (x.target.nodeType === 1 ? x.target : x.target.parentElement)).map(x => x && (x.closest(".say,.feedback,.tip") || x.querySelector?.(":scope > small:last-child"))).find(x => x && /🎉|🏆|✅|❌|💥|⚠️/.test(x.textContent));
    if (!el) return; const t = el.textContent; if (t === last) return; last = t; setTimeout(() => last = last === t ? "" : last, 1500);
    if (/🎉|🏆|✅/.test(t)) { const big = /🎉|🏆/.test(t); stars += big ? 3 : 1; set("rim-stars", stars); show(); n.classList.remove("hop"); void n.offsetWidth; n.classList.add("hop"); if (big) rain(70); play(big ? [523, 659, 784, 1047] : [659, 880]); }
    else { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); play([220, 170], "sine", .12); }
  }).observe(main, {childList: true, subtree: true, characterData: true});
})();
