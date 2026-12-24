/* أشكال درس المضاعفات : خطّ الأعداد، لوحة الأعداد، أشرطة الأعداد المتتالية. إعداد الأستاذة ريم الدريدي */
window.MD = (() => {
  const {fig, T, I} = GEO, isP = n => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
  const lcm = (a, b) => { let m = b; while (m % a) m += b; return m; };
  // المضاعفات المحصورة بين lo وhi : ننطلق من أقرب مضاعف أصغر، والأعداد تكبر من اليمين إلى اليسار
  const line = (lo, hi, s, w = 760) => {
    const v0 = lo - lo % s, end = Math.floor(hi / s) * s + s, a = v0 - s * .4, b = end + s * .4, X = v => 755 - (v - a) / (b - a) * 730, vs = []; for (let v = v0; v <= end; v += s) vs.push(v);
    return fig(780, 176, `<rect x="${X(hi)}" y="34" width="${X(lo) - X(hi)}" height="100" rx="10" fill="#fff0b8"/><path d="M20 112H765" stroke="${I}" stroke-width="4"/>${[lo, hi].map(v => `<path d="M${X(v)} 34V128" stroke="#c8322d" stroke-width="3" stroke-dasharray="6 5"/>${T(X(v), 26, String(v), "#c8322d", 20)}`).join("")}${vs.slice(1).map(v => `<path d="M${X(v - s)} 104Q${X(v - s / 2)} 44 ${X(v)} 104" fill="none" stroke="#1f8f79" stroke-width="4"/>${T(X(v - s / 2), 66, "+" + s, "#14735f", 17)}`).join("")}${vs.map(v => { const k = v > lo && v < hi; return `<circle cx="${X(v)}" cy="112" r="9" fill="${k ? "#2ec4a6" : "#fff"}" stroke="${I}" stroke-width="3"/>${T(X(v), 158, String(v), k ? "#14735f" : "#6b7280", k ? 22 : 18)}`; }).join("")}`, `قفزات بـ ${s} من ${v0}: المضاعفات المحصورة بين ${lo} و${hi}`, w);
  };
  // الأعداد من 1 إلى n، تبدأ من اليمين. hot(v) = لون الخانة
  const grid = (n, c, hot, w = 700) => { const W = 780 / c, H = 42; return fig(780, Math.ceil(n / c) * H + 4, Array.from({length: n}, (_, i) => { const x = 780 - (i % c + 1) * W, y = Math.floor(i / c) * H; return `<rect x="${x + 2}" y="${y + 3}" width="${W - 4}" height="${H - 5}" rx="8" fill="${hot(i + 1)}" stroke="#cfd8ea" stroke-width="2"/>${T(x + W / 2, y + 29, String(i + 1), I, 21)}`; }).join(""), `الأعداد من 1 إلى ${n}`, w); };
  // n أعداد متتالية بفارق s : كلّ شريط = الأوّل + زيادات
  const bands = (n, s, w = 620) => { const N = ["الأوّل", "الثاني", "الثالث", "الرابع"], Y = i => 6 + i * 46; return fig(700, n * 46 + 8, Array.from({length: n}, (_, i) => `${T(650, Y(i) + 27, N[i], I, 20)}<rect x="330" y="${Y(i)}" width="260" height="38" fill="#9fd3ff" stroke="${I}" stroke-width="3"/>${T(460, Y(i) + 26, "العدد الأوّل", I, 18)}${Array.from({length: i}, (_, j) => `<rect x="${330 - (j + 1) * 74}" y="${Y(i)}" width="74" height="38" fill="#ffd166" stroke="${I}" stroke-width="3"/>${T(367 - (j + 1) * 74, Y(i) + 26, String(s), I, 19)}`).join("")}`).join(""), `${n} أعداد متتالية، كلّ عدد يزيد ${s} على الذي قبله`, w); };
  return {isP, lcm, line, grid, bands};
})();
