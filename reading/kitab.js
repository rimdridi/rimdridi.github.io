/* reading/kitab.js : مرحلة «أقرأ النصّ». يفتح نسخة المستعمل من الكتاب (PDF) من جهازه على صفحة النصّ.
   الكتاب محميّ: الملفّ يُقرأ داخل المتصفّح فقط ويُحفظ فيه (IndexedDB) للدروس التالية. لا يُرسل إلى أيّ موقع ولا يوضع في المستودع.
   Autre livre (français 5e, french/5e/) : data-livre="fr5" sur .qkt choisit un réglage de LIVRES (textes français, clé, pages absentes du PDF).
   يحمّله QR.kitab(من, إلى) في adawat.js. صفحات الملفّ مطابقة للصفحات المطبوعة (نسخة 174 صفحة).
   pdfjs/ : مكتبة PDF.js 4.10.38 (رخصة Apache 2.0). */
(() => {
  const BASE = document.currentScript.src.replace(/[^/]*$/, "");
  // skip : pages imprimées absentes du fichier PDF, pour passer du numéro imprimé au numéro dans le fichier
  const LIVRES = {
    ar: {PAGES: 174, KEY: "masalik-qiraa-5", skip: [], range: (a, b) => b > a ? `الصفحات ${a} – ${b}` : `الصفحة ${a}`, head: pp => `أفتح كتابي على ${pp}`, pick: "أختار ملفّ الكتاب من جهازي", change: "أغيّر الملفّ", prev: "الصفحة السابقة", next: "الصفحة التالية", big: "أكبّر", small: "أصغّر", view: "صفحة الكتاب", page: n => `الصفحة ${n}`, alt: n => `الصفحة ${n} من الكتاب`, forget: "أزيل الكتاب من هذا المتصفّح", note: "يبقى الملفّ على جهازي ولا يُنشر على الموقع.", wait: "أفتح الكتاب...", read: pp => `أقرأ النصّ، ${pp}.`, diff: "عدد صفحات هذا الملفّ مختلف عن كتابنا. إذا لم يظهر النصّ أستعمل زرّي الصفحة السابقة والتالية.", short: "هذا الملفّ أقصر من الكتاب. أختار ملفّ «مسالك القراءة» كاملًا.", bad: "لم يُفتح الملفّ. أتأكّد أنّه كتاب القراءة بصيغة PDF.", nosave: " لم يتمكّن المتصفّح من حفظه، فأختاره من جديد في الدرس القادم.", again: "أختار ملفّ الكتاب من جديد.", once: "أختار الملفّ مرّة واحدة، فيتذكّره هذا المتصفّح في الدروس التالية."},
    fr5: {PAGES: 108, KEY: "francais-lecture-5", skip: [4, 72], range: (a, b) => b > a ? `pages ${a} ${b - a > 1 ? "à" : "et"} ${b}` : `page ${a}`, head: pp => `J’ouvre mon livre, ${pp}`, pick: "Je choisis le fichier du livre sur mon appareil", change: "Changer de fichier", prev: "Page précédente", next: "Page suivante", big: "Agrandir", small: "Réduire", view: "Page du livre", page: n => `Page ${n}`, alt: n => `Page ${n} du livre`, forget: "Retirer le livre de ce navigateur", note: "Le fichier reste sur mon appareil. Il n’est pas publié sur le site.", wait: "J’ouvre le livre…", read: pp => `Je lis le texte, ${pp}.`, diff: "Ce fichier n’a pas le même nombre de pages que notre livre. Si le texte n’apparaît pas, j’utilise les boutons « Page précédente » et « Page suivante ».", short: "Ce fichier est plus court que le livre. Je choisis le livre de lecture complet.", bad: "Le fichier ne s’ouvre pas. Je vérifie que c’est bien le livre de lecture, en PDF.", nosave: " Le navigateur n’a pas pu le garder : je le choisirai encore à la prochaine leçon.", again: "Je choisis encore le fichier du livre.", once: "Je choisis le fichier une seule fois : ce navigateur s’en souvient pour les autres leçons."}
  };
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
    const T = LIVRES[el.dataset.livre || "ar"], {PAGES, KEY} = T, pdf = n => n - T.skip.filter(x => x <= n).length, print = n => T.skip.reduce((m, x) => x <= m ? m + 1 : m, n), from = pdf(+el.dataset.from), pp = T.range(+el.dataset.from, +el.dataset.to);
    let doc = null, page = from, job = 0;
    el.innerHTML = `<p><b>📖 ${T.head(pp)}</b></p><p class="msg" role="status"></p>
      <div class="bar"><button type="button" class="btn pick">📂 ${T.pick}</button><input type="file" accept="application/pdf,.pdf" hidden></div>
      <div class="open" hidden><div class="bar"><button type="button" class="btn prev">${T.prev}</button><b class="num" aria-live="polite"></b><button type="button" class="btn next">${T.next}</button><button type="button" class="btn zoom" aria-pressed="false">🔍 ${T.big}</button></div>
      <div class="view" tabindex="0" aria-label="${T.view}"><canvas role="img"></canvas></div><div class="bar"><button type="button" class="btn next">${T.next}</button></div><div class="bar low"><button type="button" class="btn forget">🗑️ ${T.forget}</button></div></div>
      <p class="note">${T.note}</p>`;
    const $ = s => el.querySelector(s), msg = (t, bad) => { $(".msg").textContent = t; $(".msg").classList.toggle("err", !!bad); };
    const draw = async () => {
      const me = ++job, p = await doc.getPage(page), c = document.createElement("canvas"), v = p.getViewport({scale: 1600 / p.getViewport({scale: 1}).width});
      c.width = v.width; c.height = v.height; c.setAttribute("role", "img"); c.setAttribute("aria-label", T.alt(print(page)));
      await p.render({canvasContext: c.getContext("2d"), viewport: v}).promise;
      if (me !== job) return;
      $("canvas").replaceWith(c); $(".view").scrollTop = 0; $(".num").textContent = T.page(print(page)); $(".prev").disabled = page <= 1; el.querySelectorAll(".next").forEach(b => b.disabled = page >= doc.numPages);
    };
    const open = async file => {
      msg("⏳ " + T.wait);
      const m = await pdfjs(), d = await m.getDocument({data: await file.arrayBuffer(), isEvalSupported: false}).promise;
      if (d.numPages < from) { d.destroy(); throw new Error("short"); }
      if (doc) doc.destroy();
      doc = d; page = from; $(".open").hidden = false; await draw();
      $(".pick").textContent = "📂 " + T.change; $(".low").prepend($(".pick"));
      msg(d.numPages === PAGES ? T.read(pp) : T.diff);
    };
    $(".pick").onclick = () => $("input").click();
    $("input").onchange = async e => {
      const f = e.target.files[0]; e.target.value = ""; if (!f) return;
      try { await open(f); } catch (x) { msg(x.message === "short" ? T.short : T.bad, true); return; }
      try { await db("readwrite", s => s.put(f, KEY)); } catch (x) { $(".msg").append(T.nosave); }
    };
    const go = n => { page = Math.min(doc.numPages, Math.max(1, page + n)); draw().then(() => $(".open").getBoundingClientRect().top < 0 && $(".open").scrollIntoView()); };
    el.onpage = n => { if (doc) { page = pdf(n); draw(); } $(doc ? ".open" : ".pick").scrollIntoView({block: doc ? "start" : "center"}); }; // زرّ خارجيّ يفتح صفحة أخرى
    $(".prev").onclick = () => go(-1); el.querySelectorAll(".next").forEach(b => b.onclick = () => go(1));
    $(".zoom").onclick = e => { const b = el.classList.toggle("big"); e.target.setAttribute("aria-pressed", b); e.target.textContent = "🔍 " + (b ? T.small : T.big); };
    $(".forget").onclick = async () => { await db("readwrite", s => s.delete(KEY)).catch(() => {}); if (doc) doc.destroy(); mount(el); };
    const old = await db("readonly", s => s.get(KEY)).catch(() => null);
    if (old && !doc) open(old).catch(() => msg(T.again, true));
    else if (!doc) msg(T.once);
  }
  const all = () => document.querySelectorAll(".qkt:not([data-on])").forEach(e => { e.dataset.on = 1; mount(e); });
  document.readyState === "loading" ? addEventListener("DOMContentLoaded", all) : all();
})();
