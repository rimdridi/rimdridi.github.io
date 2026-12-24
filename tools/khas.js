/* صفحات خاصّة بالأستاذة (التوازيع...) في khas/ ، مشفّرة بكلمة السرّ نفسها.
   node tools/khas.js <name> <source.html> "<العنوان>" "<المجموعة>"   إضافة أو تحديث
   node tools/khas.js --remove <name>      node tools/khas.js --list */
const fs = require("fs"), path = require("path"), {R, KHAS, LIST, khas, pubKey, sealKhas} = require("./masdar.js");
(async () => {
  const [a, src, title, group] = process.argv.slice(2), save = l => fs.writeFileSync(LIST, JSON.stringify(l, null, 1) + "\n");
  if (a === "--list") return console.log(khas().map(x => `${x.name} · ${x.group} · ${x.title}`).join("\n"));
  fs.mkdirSync(KHAS, {recursive: true});
  if (a === "--remove") { if (!khas().some(x => x.name === src)) throw Error("غير موجودة: " + src); save(khas().filter(x => x.name !== src)); fs.rmSync(`${R}/khas/${src}.enc`, {force: true}); await sealKhas(await pubKey(), []); return console.log("✓ حُذفت", src); }
  if (!/^[a-z0-9-]+$/.test(a || "") || a === "fihris" || !src) throw Error('node tools/khas.js <name> <source.html> "<العنوان>" "<المجموعة>"');
  if (path.resolve(src).startsWith(R + path.sep)) throw Error("المصدر المقروء يجب أن يبقى خارج المستودع");
  const l = khas(), old = l.find(x => x.name === a), x = {name: a, title: title || old?.title, group: group || old?.group}; if (!x.title || !x.group) throw Error("العنوان والمجموعة لازمان");
  const kept = `${KHAS}/${a}.html`; if (path.resolve(src) !== kept) fs.copyFileSync(src, kept);
  save(old ? l.map(y => y === old ? x : y) : [...l, x]); await sealKhas(await pubKey(), [a]); console.log("✓", `khas/#${a}`);
})().catch(e => { console.error("✗", e.message); process.exitCode = 1; });
