/* reading/sawt.js : الاستماع إلى النصوص.
   1. QR.sawt(عنصر) : زرّ يقرأ نصّ الدرس (LESSON.nass وهو من تأليفنا) من الملفّ sawt.mp3 في مجلّد الدرس ويلوّن الجملة المسموعة.
      LESSON.nass.sawt = لكلّ قسم [[بداية الجملة بالثواني, عدد كلماتها], ...]
   2. .qsj[data-id] : تسجيل قراءة نصّ الكتاب بصوت المستعمل. الكتاب محميّ: يبقى التسجيل في المتصفّح (IndexedDB) ولا يُرسل ولا يوضع في المستودع. */
(() => {
  document.head.insertAdjacentHTML("beforeend", `<style>
    .qsw{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin:10px 0}.qsw .btn,.qsj .btn{font-size:16px;padding:8px 16px}.qsw small{flex-basis:100%;text-align:center;color:#5d557e}
    .nass .j{border-radius:8px;cursor:pointer;transition:background .2s}.nass .j.on{background:#ffc93c;box-shadow:0 0 0 3px #ffc93c}
    .qsj{border:3px dashed #ff8c42;border-radius:20px;padding:14px 16px;margin:16px 0;background:#fffaf4;text-align:center}.qsj p{margin:8px 0}.qsj audio{width:100%;max-width:520px}
    .qsj .bar{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}.qsj .low .btn{background:#fff;color:#5d557e;border:2px solid #f0d9c4;box-shadow:none}.qsj .note{color:#5d557e;font-size:.9em}.qsj .err{color:#b3261e;font-weight:700}
    .qsj [hidden]{display:none!important}.qsj .rec{background:#c62828;color:#fff}@media print{.qsw,.qsj{display:none}}
  </style>`);

  // نصّ الدرس بصوت مسجّل
  const nass = box => {
    const T = window.LESSON.nass.sawt; if (!T) return;
    const P = [...box.querySelectorAll(".nass p")], S = [];
    T.forEach((part, i) => {
      const b = P[i].querySelector("b"), W = window.LESSON.nass.parts[i][1].split(" "); let k = 0;
      P[i].innerHTML = ""; if (b) P[i].append(b);
      part.forEach(([t, n]) => { const s = document.createElement("span"); s.className = "j"; s.textContent = W.slice(k, k += n).join(" "); P[i].append(s, " "); S.push([t, s]); });
    });
    box.insertAdjacentHTML("afterbegin", `<div class="qsw"><button type="button" class="btn" data-a="play">🔊 أستمع إلى النصّ</button><button type="button" class="btn alt" data-a="slow" aria-pressed="false">🐢 أبطأ</button><button type="button" class="btn alt" data-a="again">⏮️ من البداية</button><small>أضغط على جملة لأسمعها وحدها. الصوت مولّد بالحاسوب.</small></div>`);
    const $ = a => box.querySelector(`[data-a=${a}]`), A = new Audio(); let end = 0, src;
    // يُحمَّل الملفّ كاملًا عند أوّل ضغطة، فيعمل الانتقال إلى الجملة على أيّ خادم
    const ready = () => src = src || fetch("sawt.mp3").then(r => { if (!r.ok) throw r; return r.blob(); }).then(b => { A.src = URL.createObjectURL(b); return new Promise((ok, no) => { A.onloadedmetadata = ok; A.onerror = no; }); }).catch(e => { src = 0; throw e; });
    const paint = () => { const on = !A.paused || A.currentTime > 0 && !A.ended; let c = -1; if (on) S.forEach(([t], i) => { if (A.currentTime >= t - .05) c = i; }); S.forEach(([, s], i) => s.classList.toggle("on", i === c)); };
    const go = async t => { try { await ready(); if (t >= 0) A.currentTime = t; await A.play(); } catch (e) { if (e.name !== "AbortError") $("play").textContent = "لم يُفتح الصوت. أحاول مرّة أخرى"; } };
    let raf; const loop = () => { if (end && A.currentTime >= end) { A.pause(); end = 0; } paint(); if (!A.paused) raf = requestAnimationFrame(loop); };
    A.onplay = () => { $("play").textContent = "⏸ أتوقّف"; cancelAnimationFrame(raf); loop(); };
    A.onpause = () => { $("play").textContent = A.ended ? "🔊 أستمع إلى النصّ" : "▶ أواصل"; };
    A.onended = () => { A.currentTime = 0; $("play").textContent = "🔊 أستمع إلى النصّ"; S.forEach(([, s]) => s.classList.remove("on")); };
    $("play").onclick = () => { end = 0; A.paused ? go() : A.pause(); };
    $("again").onclick = () => { end = 0; go(0); };
    $("slow").onclick = e => { const s = A.defaultPlaybackRate === 1; A.defaultPlaybackRate = A.playbackRate = s ? .8 : 1; e.target.setAttribute("aria-pressed", s); };
    S.forEach(([t, s], i) => s.onclick = () => { end = 0; go(t).then(() => end = S[i + 1] ? S[i + 1][0] - .08 : 0); });
  };

  // تسجيل قراءة نصّ الكتاب، على هذا الجهاز فقط
  const db = (mode, fn) => new Promise((ok, no) => {
    const o = indexedDB.open("sawt", 1);
    o.onupgradeneeded = () => o.result.createObjectStore("qiraa");
    o.onerror = () => no(o.error);
    o.onsuccess = () => { const t = o.result.transaction("qiraa", mode), r = fn(t.objectStore("qiraa")); t.oncomplete = () => { o.result.close(); ok(r.result); }; t.onerror = t.onabort = () => { o.result.close(); no(t.error); }; };
  });
  const mount = async el => {
    const id = el.dataset.id; let rec = null, url = "", clock = 0;
    el.innerHTML = `<p><b>🎙️ نصّ الكتاب بصوتي</b></p><p class="msg" role="status">أسجّل قراءتي لنصّ الكتاب، أو أختار تسجيلًا من جهازي، ثمّ يستمع إليها القسم.</p>
      <div class="bar"><button type="button" class="btn start">🎙️ أسجّل قراءتي</button><button type="button" class="btn alt pause" hidden>⏸ أتوقّف قليلًا</button></div>
      <div class="play" hidden><audio controls></audio></div>
      <div class="bar low"><button type="button" class="btn file">📂 أختار تسجيلًا من جهازي</button><a class="btn copy" hidden>⬇️ أحفظ نسخة على جهازي</a><button type="button" class="btn del" hidden>🗑️ أحذف التسجيل</button><input type="file" accept="audio/*,video/webm,video/mp4,.m4a,.mp3,.ogg,.webm,.wav" hidden></div>
      <p class="note">يبقى التسجيل في هذا المتصفّح ولا يُنشر على الموقع. لأستعمله على جهاز آخر، أحفظ نسخة ثمّ أختارها هناك.</p>`;
    const $ = s => el.querySelector(s), msg = (t, bad) => { $(".msg").textContent = t; $(".msg").classList.toggle("err", !!bad); };
    const show = b => {
      if (url) URL.revokeObjectURL(url); url = b ? URL.createObjectURL(b) : "";
      $(".play").hidden = $(".copy").hidden = $(".del").hidden = !b; $(".del").textContent = "🗑️ أحذف التسجيل"; $(".start").textContent = b ? "🎙️ أسجّل من جديد" : "🎙️ أسجّل قراءتي";
      if (b) { $("audio").src = url; $(".copy").href = url; $(".copy").download = `qiraa-${id}.${/mp4|m4a|aac/.test(b.type) ? "m4a" : /mpeg|mp3/.test(b.type) ? "mp3" : /wav/.test(b.type) ? "wav" : /ogg/.test(b.type) ? "ogg" : "webm"}`; } else $("audio").removeAttribute("src");
    };
    const keep = async b => { show(b); try { await db("readwrite", s => s.put(b, id)); msg("✅ التسجيل محفوظ في هذا المتصفّح. أضغط على زرّ التشغيل لأستمع."); } catch (e) { msg("التسجيل جاهز، لكنّ المتصفّح لم يحفظه. أحفظ نسخة على جهازي قبل إغلاق الصفحة.", true); } };
    const stay = e => e.preventDefault();
    $(".start").onclick = async () => {
      if (rec) return rec.stop();
      if (!navigator.mediaDevices || !window.MediaRecorder) return msg("هذا المتصفّح لا يسجّل الصوت. أسجّل بالهاتف ثمّ أختار الملفّ.", true);
      let st; try { st = await navigator.mediaDevices.getUserMedia({audio: true}); } catch (e) { return msg(e.name === "NotFoundError" ? "لم أجد ميكروفونًا في هذا الجهاز." : "لم يُسمح باستعمال الميكروفون. أسمح به من إعدادات المتصفّح ثمّ أحاول من جديد.", true); }
      const C = []; let s = 0; $("audio").pause();
      rec = new MediaRecorder(st, {audioBitsPerSecond: 64000});
      const tell = () => msg(`${rec.state === "paused" ? "⏸ التسجيل متوقّف" : "🔴 أقرأ الآن"} ${Math.floor(s / 60)}:${String(s % 60).padStart(2, 0)}`);
      rec.ondataavailable = e => e.data.size && C.push(e.data);
      rec.onstop = () => { clearInterval(clock); st.getTracks().forEach(t => t.stop()); const type = (rec.mimeType || "audio/webm").split(";")[0]; rec = null; removeEventListener("beforeunload", stay); $(".start").classList.remove("rec"); $(".pause").hidden = true; $(".low").hidden = false; C.length ? keep(new Blob(C, {type})) : msg("لم يُسجَّل شيء. أحاول من جديد.", true); };
      rec.start(1000); clock = setInterval(() => { if (rec.state === "recording") { s++; tell(); } }, 1000);
      addEventListener("beforeunload", stay); $(".start").textContent = "⏹ أنهيت القراءة"; $(".start").classList.add("rec"); $(".pause").hidden = false; $(".pause").textContent = "⏸ أتوقّف قليلًا"; $(".low").hidden = true; $(".play").hidden = true; tell();
      $(".pause").onclick = () => { const p = rec.state === "paused"; p ? rec.resume() : rec.pause(); $(".pause").textContent = p ? "⏸ أتوقّف قليلًا" : "▶ أواصل القراءة"; tell(); };
    };
    $(".file").onclick = () => $("input").click();
    $("input").onchange = e => { const f = e.target.files[0]; e.target.value = ""; if (!f) return; const a = new Audio(), u = URL.createObjectURL(f); a.onloadedmetadata = () => { URL.revokeObjectURL(u); keep(f); }; a.onerror = () => { URL.revokeObjectURL(u); msg("لم يُفتح هذا الملفّ. أختار ملفًّا صوتيًّا.", true); }; a.src = u; };
    $(".del").onclick = async e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = "🗑️ أضغط مرّة ثانية للحذف"; setTimeout(() => { delete e.target.dataset.sure; e.target.textContent = "🗑️ أحذف التسجيل"; }, 4000); return; } delete e.target.dataset.sure; await db("readwrite", s => s.delete(id)).catch(() => {}); show(null); msg("حُذف التسجيل."); };
    const old = await db("readonly", s => s.get(id)).catch(() => null);
    if (old && !rec) { show(old); msg("تسجيلي محفوظ هنا. أضغط على زرّ التشغيل لأستمع."); }
  };
  const all = () => { document.querySelectorAll(".qsj:not([data-on])").forEach(e => { e.dataset.on = 1; mount(e); }); document.querySelectorAll("[data-sawt]:not(script)").forEach(e => { delete e.dataset.sawt; nass(e); }); };
  addEventListener("sawt", all); document.readyState === "loading" ? addEventListener("DOMContentLoaded", all) : all();
})();
