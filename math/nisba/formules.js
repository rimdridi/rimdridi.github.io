/* قواعد النسبة المائوية وجداول التناسب : للدرس وللأوراق */
window.NISBA = (() => {
  const w = t => `<span style="display:inline-block">${t}</span>`;
  // كلّ عنصر في صندوق مستقلّ حتّى لا يختلط ترتيب الأرقام والحروف
  const f = (a, x, y, z) => `<p class="fml" style="text-align:center;font-size:1.15em;font-weight:800;margin:6px 0">${w(a)} ${w("=")} <span class="fr"><i>${w(x)} ${w("×")} ${w(y)}</i><i>${w(z)}</i></span></p>`;
  const table = (r1, r2, c = "tbl") => `<table class="${c}" style="max-width:420px;margin:8px auto"><tr><th>الكلّ</th>${r1.map(x => `<th>${x}</th>`).join("")}</tr><tr><td><b>الجزء</b></td>${r2.map(x => `<td>${x}</td>`).join("")}</tr></table>`;
  return {part: f("الجزء", "الكلّ", "النسبة", "100"), rate: f("النسبة", "الجزء", "100", "الكلّ"), whole: f("الكلّ", "الجزء", "100", "النسبة"), table};
})();
