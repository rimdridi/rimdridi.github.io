/* qufl.js : المذكّرات للأستاذة وحدها.
   كلّ mudhakkira.enc مشفّر بمفتاح عموميّ (qufl/keys.json)، ولا يُفتح إلّا بالمفتاح الخاصّ، وهو نفسه مشفّر بكلمة السرّ.
   بعد أوّل فتح يحفظ المتصفّح المفتاح الخاصّ على هذا الجهاز (IndexedDB، غير قابل للاستخراج). لا تُكتب كلمة السرّ في أيّ ملفّ من المستودع.
   صفحة mudhakkira.html : <script src="../../qufl.js"></script> بعد أدواتها، وهو الذي يحمّل lesson.js بعد الفتح.
   تشفير مذكّرة جديدة : node tools/mudhakkira.js <id> (لا يحتاج إلى كلمة السرّ). */
window.QUFL = (() => {
  const root = UI.root, FLAG = "rim-qufl", C = crypto.subtle, un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const db = (mode, f) => new Promise((ok, no) => {
    const o = indexedDB.open(FLAG, 1); o.onupgradeneeded = () => o.result.createObjectStore("k"); o.onerror = () => no(o.error);
    o.onsuccess = () => { const t = o.result.transaction("k", mode), r = f(t.objectStore("k")); t.oncomplete = () => { o.result.close(); ok(r.result); }; t.onerror = t.onabort = () => no(t.error); };
  });
  const digits = s => s.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[^\da-z]/gi, "").toLowerCase();
  const get = async u => { const r = await fetch(u, {cache: "no-cache"}); if (!r.ok) throw Error("net"); return r; };

  async function unlock(word) {
    const K = await (await get(root + "qufl/keys.json")).json();
    const base = await C.importKey("raw", new TextEncoder().encode(digits(word)), "PBKDF2", false, ["deriveKey"]);
    const wrap = await C.deriveKey({name: "PBKDF2", hash: "SHA-256", salt: un(K.salt), iterations: K.iter}, base, {name: "AES-GCM", length: 256}, false, ["decrypt"]);
    let raw; try { raw = await C.decrypt({name: "AES-GCM", iv: un(K.iv)}, wrap, un(K.key)); } catch { throw Error("word"); }
    const key = await C.importKey("pkcs8", raw, {name: "RSA-OAEP", hash: "SHA-256"}, false, ["decrypt"]);
    await db("readwrite", s => s.put(key, "key")); localStorage.setItem(FLAG, "1");
  }
  const lock = async () => { localStorage.removeItem(FLAG); await db("readwrite", s => s.delete("key")); };
  // الملفّ : مفتاح AES مشفّر (384 بايت) + iv (12) + النصّ المشفّر
  async function read(url) {
    const key = await db("readonly", s => s.get("key")); if (!key) throw Error("word");
    const b = new Uint8Array(await (await get(url)).arrayBuffer());
    const k = await C.importKey("raw", await C.decrypt("RSA-OAEP", key, b.slice(0, 384)), "AES-GCM", false, ["decrypt"]);
    return new TextDecoder().decode(await C.decrypt({name: "AES-GCM", iv: b.slice(384, 396)}, k, b.slice(396)));
  }

  // استمارة كلمة السرّ (في صفحات المذكّرات وفي «فضاء الأستاذة»)
  function form(el, done) {
    el.innerHTML = `<form class="box" style="max-width:520px;margin:24px auto;text-align:center"><h2 style="margin-top:0">🔒 مذكّرات الأستاذة</h2><p>هذه الصفحة خاصّة بالأستاذة ريم الدريدي.</p>
      <p><label>كلمة السرّ<br><input type="password" autocomplete="current-password" dir="ltr" required style="font:inherit;font-size:20px;width:100%;box-sizing:border-box;padding:10px 14px;border:3px solid #cfd6ee;border-radius:14px;text-align:center"></label></p>
      <p><label><input type="checkbox" style="width:20px;height:20px;vertical-align:middle"> أظهر ما أكتب</label></p>
      <p><button class="btn mint">🔓 أفتح</button></p><p class="feedback" aria-live="polite"></p></form>`;
    const f = el.firstElementChild, i = f.querySelector("input"), say = f.querySelector(".feedback"), b = f.querySelector("button");
    f.querySelector("[type=checkbox]").onchange = e => i.type = e.target.checked ? "text" : "password";
    f.onsubmit = async e => {
      e.preventDefault(); b.disabled = true; say.textContent = "لحظة…";
      try { await unlock(i.value); done(); } catch (x) { say.textContent = x.message === "word" ? "كلمة السرّ غير صحيحة." : "تعذّر الفتح. أتثبّت من الإنترنت ثمّ أعيد المحاولة."; b.disabled = false; }
    };
  }

  const B = document.body;
  if (B.dataset.part === "mudhakkira") {
    const main = document.querySelector("main"), L = UI.S.lessons.find(l => l.id === B.dataset.lesson);
    const ask = () => { B.insertAdjacentHTML("afterbegin", UI.header(`<a href="${UI.partUrl(L, "cours")}">${UI.esc(L.title)}</a>`)); form(main, () => location.reload()); };
    if (!localStorage.getItem(FLAG)) ask();
    else read("mudhakkira.enc").then(t => {
      (0, eval)(t);
      const s = document.createElement("script"); s.src = root + "lesson.js"; s.onload = () => window.ISM?.(); B.append(s);
    }).catch(e => { if (e.message === "net") main.innerHTML = '<p class="tip">تعذّر تحميل المذكّرة. أتثبّت من الإنترنت ثمّ أعيد فتح الصفحة.</p>'; else lock().finally(ask); });
  }
  return {unlock, lock, read, form, on: () => !!localStorage.getItem(FLAG)};
})();
