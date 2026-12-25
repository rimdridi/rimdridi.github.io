/* site.js : outils communs + rendu de l'accueil et des pages de matière (lit data.js) */
window.UI = (() => {
  const S = window.SITE;
  // المذكّرات للأستاذة وحدها : روابطها لا تظهر إلّا على جهاز فُتحت فيه بكلمة السرّ (qufl.js)
  const mine = (() => { try { return !!localStorage.getItem("rim-qufl"); } catch { return false; } })();
  if (!mine && document.body?.dataset.part !== "mudhakkira") delete S.parts.mudhakkira;
  // racine du site, déduite de l'adresse de ce script
  const root = new URL(".", document.currentScript.src).href;
  document.head.append(Object.assign(document.createElement("script"), {src: root + "ism.js"})); // الاسم في خلفيّة الأوراق
  const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const LEVELS = {1: "الأولى", 2: "الثانية", 3: "الثالثة", 4: "الرابعة", 5: "الخامسة", 6: "السادسة"};
  const has = (l, n) => l.level === n || !!l.also?.includes(n);          // الدرس معروض في هذا المستوى؟
  const levels = l => [l.level, ...(l.also || [])].sort().map((n, i) => i ? "و" + LEVELS[n] : level(n)).join(" ");
  const MONTHS = ["جانفي", "فيفري", "مارس", "أفريل", "ماي", "جوان", "جويلية", "أوت", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  const level = n => "السنة " + (LEVELS[n] || n);
  const day = d => { const [y, m, j] = d.split("-").map(Number); return `${j} ${MONTHS[m - 1]} ${y}`; };
  const abs = u => /^https?:/.test(u) ? u : root + u;
  // adresse d'une partie, ou null si elle n'existe pas encore
  const partUrl = (l, p) => l.seul ? (p === "cours" ? root + l.dir : null) : l.links ? (l.links[p] ? abs(l.links[p]) : null) : root + l.dir + S.parts[p].file;

  // parties déjà ouvertes par l'élève, gardées sur son appareil seulement
  const KEY = "rim-progress";
  const seen = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const mark = (id, part) => { try { const s = seen(); s[id] = [...new Set([...(s[id] || []), part])]; localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };

  // العمليّات تُقرأ من اليمين إلى اليسار كما في الكتاب المدرسي : الحدّ الأوّل على اليمين والنتيجة على اليسار
  const N = "\\(?\\d+(?:[ \u00a0]\\d{3})*(?:,\\d+)?(?: ?%|°)?\\)?", Q = "\\{\\w+\\/\\w+\\}";
  const EQ = new RegExp(`(?:${Q}|${N}|\\.{3,}(?=\\s*[+−×÷=]\\s*\\d))(?:\\s*(?:[+−×÷=<>]|&lt;|&gt;)\\s*(?:${Q}|${N}|\\.{3,}|؟))+`, "g");
  const GLUE = /([\d)°%])([+−×÷=])(?=[\d(])/g; // بلا فراغ تبقى «5+3» من اليسار إلى اليمين
  // قوس بلا نظيره : إن كان في الطرف نتركه خارج العزل، وإلّا فالعبارة تبدأ بكلمة عربيّة وتُقرأ من اليمين
  const eq = t => String(t).replace(EQ, m => {
    const wrap = x => `<bdi dir="rtl" class="eq">${x.replace(GLUE, "$1 $2 ")}</bdi>`, o = m.split("(").length - m.split(")").length;
    if (!o) return wrap(m);
    if (o === -1 && m.endsWith(")")) return wrap(m.slice(0, -1)) + ")";
    if (o === 1 && m.startsWith("(")) return "(" + wrap(m.slice(1));
    return m;
  });
  function eqDom(el) {
    const w = document.createTreeWalker(el, 4), a = []; while (w.nextNode()) a.push(w.currentNode);
    a.forEach(n => { const p = n.parentElement; if (!p || !/\d\s*[+−×÷=<>]|\.\s*[+−×÷=]\s*\d/.test(n.data) || p.closest('svg,script,style,select,textarea,pre,code,button,bdi,[dir=ltr],.mono')) return; const h = eq(esc(n.data)); if (h.includes("<bdi")) { const t = document.createElement("template"); t.innerHTML = h; n.replaceWith(t.content); } });
  }

  // نصوص الرسوم : العمليّة من اليمين إلى اليسار أيضًا، دون أن يتغيّر مكانها
  const OP = /\d[^\d+−×÷=<>]{0,14}[+−×÷=<>]\s*[\d(؟.]/;
  function svgDom(el) {
    const up = el.closest?.("svg text"); (up ? [up] : el.querySelectorAll("svg text")).forEach(t => {
      if (!OP.test(t.textContent)) return; const c = getComputedStyle(t);
      if (c.direction === "ltr") { const a = {start: "end", end: "start"}[c.textAnchor]; t.style.direction = "rtl"; t.style.unicodeBidi = "embed"; if (a) t.style.textAnchor = a; }
      const w = document.createTreeWalker(t, 4); while (w.nextNode()) { const n = w.currentNode, x = n.data.replace(GLUE, "$1 $2 ").replace(/(?<![\d,])\d{1,3}(?: \d{3})+(?!\d)/g, v => v.replace(/ /g, "\u00a0")); if (x !== n.data) n.data = x; }
    });
  }

  const nb = n => n === 1 ? "درس واحد" : n === 2 ? "درسان" : n < 11 ? n + " دروس" : n + " درسًا";

  function card(l) {
    const s = S.subjects[l.subject], done = (seen()[l.id] || []).filter(k => S.parts[k]), total = Object.keys(S.parts).length;
    const parts = Object.entries(S.parts).map(([k, p]) => {
      const u = partUrl(l, k);
      return u ? `<a href="${esc(u)}" style="background:${p.c}"${/^https?:/.test(l.links?.[k] || "") ? ' target="_blank" rel="noopener"' : ""}>${p.e} ${p.name}${done.includes(k) ? ' <span aria-label="تمّت">✔</span>' : ""}</a>`
               : `<span class="soon">${p.e} ${p.name} · قريبًا</span>`;
    }).join("");
    return `<article class="lcard" style="--c:${s.c}">
      <div class="pic" aria-hidden="true">${esc(l.icon || s.e)}</div>
      <div>
        <p class="tags"><span style="background:${s.c}">${s.e} ${s.name}</span><span class="lv">${levels(l)}</span>${l.draft ? '<span class="draft">نموذج للمراجعة</span>' : ""}</p>
        <h3><bdi>${esc(l.title)}</bdi></h3><p class="d" dir="auto">${esc(l.desc)}</p>
        <div class="parts">${parts}</div>
        ${done.length ? `<p class="prog"><i style="--w:${done.length / total * 100}%"></i> أنجزتُ ${done.length} من ${total}</p>` : ""}
      </div></article>`;
  }

  const discCard = d => `<a class="dcard" href="${root}decouvertes/${d.id}/" style="--c:${d.c}"><span class="e" aria-hidden="true">${d.icon}</span><span class="k2">${esc(d.kind)}</span><b>${esc(d.title)}</b><span>${esc(d.desc)}</span></a>`;

  const memos = `<a class="memos no-print" href="${root}khas/mudhakkirat.html">📒 مذكّراتي</a>`; // على جهاز الأستاذة فقط
  const header = (crumbs = "") => `<header class="topbar"><div class="wrap">
    <a class="logo" href="${root}"><span class="bubble"><img src="${root}portrait.svg" alt=""></span> قسم الأستاذة ريم</a>
    ${crumbs ? `<nav class="crumbs" aria-label="المسار"><a href="${root}">الرئيسيّة</a> › ${crumbs}</nav>` : ""}${mine ? memos : ""}</div></header>`;
  const footer = () => `<footer><p class="stars">★ ★ ★</p><p><b>قسم الأستاذة ريم الدريدي</b></p>
    <p>مدرسة بلال الابتدائية – المنزه 6 – أريانة – تونس</p><p><a href="${root}suivi.html">فضاء الأستاذة ريم الدريدي</a></p></footer>`;

  // برنامج السنة : les leçons prêtes sont des liens
  const plan = (key, id = "plan") => !S.plan?.[key] ? "" : `<h2 id="${id}">${esc(S.planTitles[key])}</h2>` + S.plan[key].map((u, i) => `<div class="box"><h3>${u.e || `الوحدة ${i + 1}:`} <bdi>${esc(u.unit)}</bdi></h3><ul class="planl">${u.items.map(x => {
    const l = S.lessons.find(l => l.id === x.lesson);
    return `<li>${l ? `✅ <a href="${esc(partUrl(l, "cours") || "")}"><bdi>${esc(x.t)}</bdi></a>` : `⏳ <bdi>${esc(x.t)}</bdi> <small>(قريبًا)</small>`}${x.p ? ` <small>· الكتاب ص ${x.p}</small>` : ""}</li>`; }).join("")}</ul></div>`).join("");

  function subjectPage(key) {
    const s = S.subjects[key], order = (S.plan?.[key] || []).flatMap(u => u.items).filter(x => x.p).map(x => x.lesson), pos = l => (order.indexOf(l.id) + 1) || 99, // ترتيب الكتاب
      ls = S.lessons.filter(l => l.subject === key && has(l, 6)).sort((a, b) => pos(a) - pos(b));
    document.body.innerHTML = header(`<a href="${root}annee-6/">${level(6)}</a> › <span>${s.name}</span>`) + `
      <div class="l-hero"><span class="kicker">${s.e} ${s.name} · ${level(6)}</span><h1>دروس ${s.name}</h1><p>${s.sub}</p>
        <nav class="tabs" aria-label="المواد"><a href="${root}annee-6/">↩️ كلّ المواد</a>${Object.entries(S.subjects).map(([k, x]) => `<a href="${root}${k}/"${k === key ? ' aria-current="page"' : ""}>${x.e} ${x.name}</a>`).join("")}<a href="${root}annee-5/">5️⃣ السنة الخامسة</a></nav></div>
      <main class="page">${S.plan?.[key] ? `<p class="tip">📋 <a href="#plan">${esc(S.planTitles[key])}</a>${S.plan[key + "Kitab"] ? ` · <a href="#kitab">📘 ${esc(S.planTitles[key + "Kitab"])}</a>` : ""}</p>` : ""}<div class="llist">${ls.map(card).join("")}</div><p class="tip">⏳ دروس جديدة في الطريق…</p>${plan(key)}${plan(key + "Kitab", "kitab")}</main>` + footer();
  }

  // صفحة مستوى خاصّ (السنة الخامسة) : بطاقات المواد أوّلًا، ثمّ دروس المادّة المختارة (annee-5/#math)
  // المواد تأتي آليًّا من lessons و sheets5 و plan في data.js، القراءة وقواعد اللغة في المقدّمة. الرابط القديم #arabic يفتح البطاقات
  // pages5 (data.js) : مادّة لها صفحة خاصّة، فتفتح بطاقتها تلك الصفحة
  function levelPage(n) {
    const own = S["pages" + n] || {}, to = k => own[k] ? root + own[k] : "#" + k;
    const pk = k => `${k}${n}Kitab`, order = k => (S.plan?.[pk(k)] || []).flatMap(u => u.items.map(x => x.lesson)), // ترتيب الكتاب
      pos = l => (order(l.subject).indexOf(l.id) + 1) || 99, ls = S.lessons.filter(l => has(l, n)).sort((a, b) => pos(a) - pos(b)), sh = S["sheets" + n] || [];
    const of = k => [ls.filter(l => l.subject === k), sh.filter(x => x.subject === k)], full = k => of(k).flat().length || S.plan?.[pk(k)];
    const first = ["reading", "writing"], G = [...new Set([...first, ...Object.keys(S.subjects)])].filter(k => S.subjects[k] && full(k)).map(k => ({k, ...S.subjects[k]}));
    const sheet = x => { const s = S.subjects[x.subject]; return `<article class="lcard" style="--c:${s.c}"><div class="pic" aria-hidden="true">${x.icon}</div><div><p class="tags"><span style="background:${s.c}">${s.e} ${s.name}</span><span class="lv">${level(n)}</span></p><h3>${esc(x.title)}</h3><p class="d">${esc(x.desc)}</p><div class="parts"><a href="${esc(abs(x.url))}" style="background:#e34f4f">📄 الورقة</a></div></div></article>`; };
    const block = k => { const [a, b] = of(k); return `${S.plan?.[pk(k)] ? `<p class="tip">📋 <a href="#kitab-${k}">${esc(S.planTitles[pk(k)])}</a></p>` : ""}<div class="llist">${a.map(card).join("")}${b.map(sheet).join("")}</div>`; };
    const count = g => of(g.k)[0].length;
    document.body.innerHTML = header(`<a href="#">${level(n)}</a><span id="cr"></span>`) + `
      <div class="l-hero"><span class="kicker" id="kk"></span><h1 id="hh"></h1><p id="pp"></p>
        <nav class="tabs" aria-label="المواد" id="tb"></nav></div>
      <main class="page"><div data-view=""><div class="lvgrid">${G.map(g => `<a class="subj" href="${to(g.k)}" style="background:${g.c}"><span class="e" aria-hidden="true">${g.e}</span><span class="fr">${g.name}</span><span class="ar">${g.sub}</span><span class="nb">${count(g) ? nb(count(g)) : "قريبًا"}</span></a>`).join("")}</div></div>
      ${G.filter(g => !own[g.k]).map(g => `<div data-view="${g.k}" hidden>${block(g.k)}<p class="tip">⏳ دروس جديدة في الطريق…</p>${plan(pk(g.k), "kitab-" + g.k)}<div class="actions no-print"><a class="btn alt" href="#">↩️ كلّ المواد</a></div></div>`).join("")}</main>` + footer();
    const $ = id => document.getElementById(id), base = `${level(n)} – قسم ${S.teacher.title} ${S.teacher.name}`;
    const show = () => {
      const h = decodeURIComponent(location.hash.slice(1)), k = h.replace(/^kitab-/, ""), g = G.find(x => x.k === k && !own[k]);
      if (own[k]) return location.replace(root + own[k]);
      document.querySelectorAll("[data-view]").forEach(v => v.hidden = v.dataset.view !== (g?.k || ""));
      $("cr").textContent = g ? ` › ${g.name}` : ""; $("kk").textContent = `${n}️⃣ ${level(n)} ابتدائي`;
      $("hh").textContent = g ? `${g.e} ${g.name}` : `دروس ${level(n)}`; $("pp").textContent = g ? g.sub : "أختار مادّة لأرى دروسها";
      $("tb").innerHTML = g ? `<a href="#">↩️ كلّ المواد</a>${G.map(x => `<a href="${to(x.k)}"${x === g ? ' aria-current="page"' : ""}>${x.e} ${x.name}</a>`).join("")}` : [6, 5].map(x => `<a href="${root}annee-${x}/"${x === n ? ' aria-current="page"' : ""}>${x}️⃣ ${level(x)}</a>`).join("");
      document.title = g ? `${g.name} – ${base}` : base;
      const t = g && h !== g.k && $(h); t ? t.scrollIntoView({behavior: "instant"}) : scrollTo({top: 0, behavior: "instant"});
    };
    addEventListener("hashchange", show); show();
  }

  // الإمضاء : اسم المعلّمة على الشاشة وفي أعلى كلّ ورقة مطبوعة وأسفلها، حتّى في الصفحات الجديدة
  const T = S.teacher, by = `إعداد ${T.title} ${T.name}`;
  const who = `${by}<br>${T.school} · الدائرة: ${T.daira}`; // ترويسة المذكّرات
  function sign() {
    const D = document, add = (t, a) => D.head.append(Object.assign(D.createElement(t), a));
    D.documentElement.style.setProperty("--teacher", `"${T.name}"`); D.documentElement.style.setProperty("--by", `"${by}"`);
    if (!D.querySelector("meta[name=author]")) add("meta", {name: "author", content: T.name});
    if (!D.title.includes(T.name)) D.title += ` – ${T.title} ${T.name}`;
    add("style", {textContent: `@page{@bottom-center{content:"${by} · ${T.school}";font:700 9px Tajawal,sans-serif;color:#555}}`});
    const h = D.querySelector(".l-hero"); if (h && !h.querySelector(".by")) (h.querySelector("p") || h.lastElementChild).insertAdjacentHTML("afterend", `<span class="by">${by}</span>`);
    const m = D.querySelector("main"); if (m && !D.querySelector(".sheet,.fiche")) m.insertAdjacentHTML("beforebegin", `<p class="psign">${by} · ${T.school}</p>`);
  }
  // 17 564 406 : فراغ غير فاصل بين مجموعات الأرقام، وإلّا انقلب ترتيبها داخل النصّ العربي
  function nbDom(el) {
    const w = document.createTreeWalker(el, 4);
    while (w.nextNode()) { const n = w.currentNode; if (/\d \d{3}/.test(n.data) && !n.parentElement?.closest("svg,script,style,select,textarea,pre,code,.mono")) { const t = n.data.replace(/(?<!\d)\d{1,3}(?: \d{3})+(?!\d)/g, x => x.replace(/ /g, "\u00a0")); if (t !== n.data) n.data = t; } }
  }
  function watch() {
    const m = document.querySelector("main"); if (!m) return; eqDom(m); nbDom(m); svgDom(m);
    new MutationObserver(r => new Set(r.map(x => x.target.nodeType === 1 ? x.target : x.target.parentElement)).forEach(e => e?.isConnected && (eqDom(e), nbDom(e), svgDom(e)))).observe(m, {childList: true, subtree: true, characterData: true});
  }
  const init = () => { if (mine) document.querySelectorAll('a[href="mudhakkira.html"][hidden]').forEach(a => a.hidden = false); if (mine) document.querySelector(".topbar .menu")?.insertAdjacentHTML("afterbegin", memos); sign(); watch(); };
  document.readyState === "loading" ? addEventListener("DOMContentLoaded", init) : init();

  return {S, nb, by, who, eq, root, esc, level, levels, has, day, abs, partUrl, seen, mark, card, discCard, header, footer, subjectPage, levelPage};
})();
if (document.body?.dataset.subject) UI.subjectPage(document.body.dataset.subject);
if (document.body?.dataset.level) UI.levelPage(+document.body.dataset.level);
