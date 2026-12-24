/* reading/kitab.js : مرحلة «أقرأ النصّ». يفتح نسخة المستعمل من الكتاب (PDF) من جهازه على صفحة النصّ.
   الكتاب محميّ: الملفّ يُقرأ داخل المتصفّح فقط ويُحفظ فيه (IndexedDB) للدروس التالية. لا يُرسل إلى أيّ موقع ولا يوضع في المستودع.
   يحمّله QR.kitab(من, إلى) في adawat.js. صفحات الملفّ مطابقة للصفحات المطبوعة (نسخة 174 صفحة).
   pdfjs/ : مكتبة PDF.js 4.10.38 (رخصة Apache 2.0). */
(() => {
  const BASE = document.currentScript.src.replace(/[^/]*$/, ""), PAGES = 174, KEY = "masalik-qiraa-5";
  const db = (mode, fn) => new Promise((ok, no) => {
    const o = indexedDB.open("kutub", 1);
    o.onupgradeneeded = () => o.result.createObjectStore("pdf");
    o.onerror = () => no(o.error);
    o.onsuccess = () => { const t = o.result.transaction("pdf", mode), r = fn(t.objectStore("pdf")); t.oncomplete = () => { o.result.close(); ok(r.result); }; t.onerror = t.onabort = () => { o.result.close(); no(t.error); }; };
  });
  let lib;
  const pdfjs = () => lib = lib || import(BASE + "pdfjs/pdf.min.mjs").then(m => { m.GlobalWorkerOptions.workerSrc = BASE + "pdfjs/pdf.worker.min.mjs"; return m; });

  document.head.insertAdjacentHTML("beforeend", `<style>
    .qkt{border:3px dashed #7c5cff;border-radius:20px;padding:16px;margin:16px 0;background:#faf8ff;text-align:center}.qkt p{margin:8px 0}
    .qkt .open{scroll-margin-top:110px}.qkt .bar{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin:8px 0}.qkt .bar b{min-width:110px}
    .qkt .view{overflow:auto;border-radius:12px;background:#fff;border:1px solid #d9d0f5}.qkt canvas{display:block;margin:0 auto;width:100%;height:auto}.qkt.big canvas{width:180%;max-width:none}
    .qkt .btn{font-size:16px;padding:8px 16px}.qkt .low .btn{background:#fff;color:#5d557e;border:2px solid #d9d0f5;box-shadow:none}
    .qkt button:disabled{opacity:.4;cursor:default}.qkt .note{color:#5d557e;font-size:.9em}.qkt .err{color:#b3261e;font-weight:700}@media print{.qkt{display:none}}
  </style>`);

  async function mount(el) {
    const from = +el.dataset.from, to = +el.dataset.to, pp = to > from ? `الصفحات ${from} – ${to}` : `الصفحة ${from}`;
    let doc = null, page = from, job = 0;
    el.innerHTML = `<p><b>📖 أفتح كتابي على ${pp}</b></p><p class="msg" role="status"></p>
      <div class="bar"><button type="button" class="btn pick">📂 أختار ملفّ الكتاب من جهازي</button><input type="file" accept="application/pdf,.pdf" hidden></div>
      <div class="open" hidden><div class="bar"><button type="button" class="btn prev">الصفحة السابقة</button><b class="num" aria-live="polite"></b><button type="button" class="btn next">الصفحة التالية</button><button type="button" class="btn zoom" aria-pressed="false">🔍 أكبّر</button></div>
      <div class="view" tabindex="0" aria-label="صفحة الكتاب"><canvas role="img"></canvas></div><div class="bar"><button type="button" class="btn next">الصفحة التالية</button></div><div class="bar low"><button type="button" class="btn forget">🗑️ أزيل الكتاب من هذا المتصفّح</button></div></div>
      <p class="note">يبقى الملفّ على جهازي ولا يُنشر على الموقع.</p>`;
    const $ = s => el.querySelector(s), msg = (t, bad) => { $(".msg").textContent = t; $(".msg").classList.toggle("err", !!bad); };
    const draw = async () => {
      const me = ++job, p = await doc.getPage(page), c = document.createElement("canvas"), v = p.getViewport({scale: 1600 / p.getViewport({scale: 1}).width});
      c.width = v.width; c.height = v.height; c.setAttribute("role", "img"); c.setAttribute("aria-label", `الصفحة ${page} من الكتاب`);
      await p.render({canvasContext: c.getContext("2d"), viewport: v}).promise;
      if (me !== job) return;
      $("canvas").replaceWith(c); $(".view").scrollTop = 0; $(".num").textContent = `الصفحة ${page}`; $(".prev").disabled = page <= 1; el.querySelectorAll(".next").forEach(b => b.disabled = page >= doc.numPages);
    };
    const open = async file => {
      msg("⏳ أفتح الكتاب...");
      const m = await pdfjs(), d = await m.getDocument({data: await file.arrayBuffer(), isEvalSupported: false}).promise;
      if (d.numPages < from) { d.destroy(); throw new Error("short"); }
      if (doc) doc.destroy();
      doc = d; page = from; $(".open").hidden = false; await draw();
      $(".pick").textContent = "📂 أغيّر الملفّ"; $(".low").prepend($(".pick"));
      msg(d.numPages === PAGES ? `أقرأ النصّ، ${pp}.` : "عدد صفحات هذا الملفّ مختلف عن كتابنا. إذا لم يظهر النصّ أستعمل زرّي الصفحة السابقة والتالية.");
    };
    $(".pick").onclick = () => $("input").click();
    $("input").onchange = async e => {
      const f = e.target.files[0]; e.target.value = ""; if (!f) return;
      try { await open(f); } catch (x) { msg(x.message === "short" ? "هذا الملفّ أقصر من الكتاب. أختار ملفّ «مسالك القراءة» كاملًا." : "لم يُفتح الملفّ. أتأكّد أنّه كتاب القراءة بصيغة PDF.", true); return; }
      try { await db("readwrite", s => s.put(f, KEY)); } catch (x) { $(".msg").append(" لم يتمكّن المتصفّح من حفظه، فأختاره من جديد في الدرس القادم."); }
    };
    const go = n => { page = Math.min(doc.numPages, Math.max(1, page + n)); draw().then(() => $(".open").getBoundingClientRect().top < 0 && $(".open").scrollIntoView()); };
    $(".prev").onclick = () => go(-1); el.querySelectorAll(".next").forEach(b => b.onclick = () => go(1));
    $(".zoom").onclick = e => { const b = el.classList.toggle("big"); e.target.setAttribute("aria-pressed", b); e.target.textContent = b ? "🔍 أصغّر" : "🔍 أكبّر"; };
    $(".forget").onclick = async () => { await db("readwrite", s => s.delete(KEY)).catch(() => {}); if (doc) doc.destroy(); mount(el); };
    const old = await db("readonly", s => s.get(KEY)).catch(() => null);
    if (old && !doc) open(old).catch(() => msg("أختار ملفّ الكتاب من جديد.", true));
    else if (!doc) msg("أختار الملفّ مرّة واحدة، فيتذكّره هذا المتصفّح في الدروس التالية.");
  }
  const all = () => document.querySelectorAll(".qkt:not([data-on])").forEach(e => { e.dataset.on = 1; mount(e); });
  document.readyState === "loading" ? addEventListener("DOMContentLoaded", all) : all();
})();
