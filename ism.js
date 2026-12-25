/* ism.js : اسم المعلّمة خفيفًا في خلفيّة كلّ الأوراق، على الشاشة وعند الطباعة أو الحفظ PDF.
   Filigrane au nom de l'enseignante. Chargé par site.js, waraqa.js et lycee-2/lycee.js : rien à ajouter dans une page
   qui utilise l'un d'eux. Une page autonome ajoute <script src=".../ism.js"></script>.
   Élément réel (et non image de fond CSS), car les navigateurs suppriment les fonds à l'impression ;
   posé très pâle par-dessus le contenu, car les cadres et les tableaux ont un fond opaque. */
(() => {
  if (window.ISM) return; window.ISM = () => put();
  const D = document, name = D.documentElement.lang === "ar" ? window.SITE?.teacher?.name || "ريم الدريدي" : "Rim Dridi";
  const W = 794, H = 1122, spots = [0, 1, 2, 3, 4].flatMap(r => [0, 1].map(c => [(r % 2 ? 130 : 270) + c * 390, 120 + r * 225]));
  const text = ([x, y]) => `<text transform="translate(${x} ${y}) rotate(-28)" text-anchor="middle">${name}</text>`;
  const svg = (w, h, pts, attrs) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${attrs} aria-hidden="true" font-family="'Baloo Bhaijaan 2','Baloo 2',Tajawal,Tahoma,sans-serif" font-size="46" font-weight="800" fill="#5b3fd6" fill-opacity=".1">${pts.map(text).join("")}</svg>`;
  D.head.insertAdjacentHTML("beforeend", `<style>
    .ism{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;user-select:none;-webkit-user-select:none;z-index:4}
    .ism-p,.wm{display:none}
    .ism-s::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:4;background:url("data:image/svg+xml,${encodeURIComponent(svg(800, 450, [[200, 120], [600, 345]], 'width="800" height="450"')).replace(/'/g, "%27")}") center top}
    .ism-p b{position:absolute;transform:translate(-50%,-50%) rotate(-28deg);white-space:nowrap;font:800 46px/1.2 'Baloo Bhaijaan 2','Baloo 2',Tajawal,Tahoma,sans-serif;color:#5b3fd6;opacity:.1}
    @media (max-width:640px){.ism-s::after{background-position:-12px 0}}
    @media print{.ism-p{display:block;position:fixed;z-index:2147483000}.ism-s::after{display:none}}</style>`);
  const put = () => {
    const a4 = D.querySelectorAll(".a4,.page:has(>.frame)"); // ورقة A4 واحدة (.frame : أوراق الرياضيات الأولى)
    a4.forEach(a => a.querySelector(":scope>.ism") || a.insertAdjacentHTML("beforeend", svg(W, H, spots, 'class="ism"')));
    if (a4.length) return;
    // ورقة من عدّة صفحات : عنصر ثابت يعيده المتصفّح في كلّ صفحة مطبوعة
    // (HTML et non SVG : Chrome perd les transformations d'un SVG fixe répété sur plusieurs pages)
    if (!D.querySelector("body>.ism-p")) D.body.insertAdjacentHTML("beforeend", `<div class="ism ism-p" aria-hidden="true">${spots.map(([x, y]) => `<b style="left:${(x / W * 100).toFixed(1)}%;top:${(y / H * 100).toFixed(1)}%">${name}</b>`).join("")}</div>`);
    // على الشاشة : كامل صفحة الدرس، إلّا القوائم والمحاكيات. وإلّا فالأوراق وحدها
    const B = D.body.dataset, m = D.querySelector("main"), all = m && !B.subject && !B.level && B.part !== "simulation" && B.part !== "khas";
    if (all) D.querySelectorAll("main .ism-s").forEach(e => e.classList.remove("ism-s"));
    (all ? [m] : D.querySelectorAll(".sheet,.fiche")).forEach(e => { if (getComputedStyle(e).position === "static") e.style.position = "relative"; e.classList.add("ism-s"); });
  };
  D.readyState === "complete" ? put() : addEventListener("load", put);
  addEventListener("beforeprint", put);
})();
