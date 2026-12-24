/* المذكّرات خاصّة بالأستاذة : في المستودع لا يوجد إلّا mudhakkira.enc المشفّر.
   node tools/mudhakkira.js <id> ...      يشفّر mudhakkira.js المكتوب في مجلّد الدرس، وينقل المصدر المقروء إلى مجلّد المشروع
   node tools/mudhakkira.js --open <id>   يعيد المصدر إلى مجلّد الدرس للتعديل (git يتجاهله)، ثمّ نعيد التشفير
   node tools/mudhakkira.js --init FILE   مفتاح جديد بكلمة السرّ المكتوبة في FILE (خارج المستودع)، وإعادة تشفير كلّ المذكّرات */
const fs = require("fs"), path = require("path"), {webcrypto} = require("crypto"), C = webcrypto.subtle, {R, STORE, local, kept} = require("./masdar.js");
global.window = {}; eval(fs.readFileSync(R + "/data.js", "utf8")); const LS = window.SITE.lessons, KEYS = R + "/qufl/keys.json";
const b64 = b => Buffer.from(b).toString("base64"), rnd = n => webcrypto.getRandomValues(new Uint8Array(n)), OAEP = {name: "RSA-OAEP", hash: "SHA-256"};
const dirs = ids => ids.map(id => { const l = LS.find(l => l.id === id); if (!l) throw Error("غير موجود في data.js: " + id); return l.dir; });
async function seal(dir, pub) {
  const src = fs.existsSync(local(dir)) ? local(dir) : kept(dir), text = fs.readFileSync(src), raw = rnd(32), iv = rnd(12);
  const ct = await C.encrypt({name: "AES-GCM", iv}, await C.importKey("raw", raw, "AES-GCM", false, ["encrypt"]), text), k = await C.encrypt("RSA-OAEP", pub, raw);
  if (src === local(dir)) { fs.mkdirSync(path.dirname(kept(dir)), {recursive: true}); fs.writeFileSync(kept(dir), text); if (!fs.readFileSync(kept(dir)).equals(text)) throw Error("لم تُحفظ النسخة: " + dir); }
  fs.writeFileSync(path.join(R, dir, "mudhakkira.enc"), Buffer.concat([k, iv, ct].map(x => Buffer.from(x))));
  if (src === local(dir)) fs.unlinkSync(src);
}
(async () => {
  const [a, ...b] = process.argv.slice(2);
  if (a === "--open") { for (const d of dirs(b)) { fs.copyFileSync(kept(d), local(d)); console.log("✓", local(d)); } return; }
  let list = a === "--init" ? LS.filter(l => l.dir && (fs.existsSync(local(l.dir)) || fs.existsSync(kept(l.dir)))).map(l => l.dir) : dirs([a, ...b].filter(Boolean));
  if (a === "--init") {
    const word = fs.readFileSync(b[0], "utf8").replace(/[^\da-z]/gi, "").toLowerCase(); if (word.length < 16) throw Error("كلمة السرّ قصيرة: 16 رمزًا على الأقلّ");
    const p = await C.generateKey({...OAEP, modulusLength: 3072, publicExponent: new Uint8Array([1, 0, 1])}, true, ["encrypt", "decrypt"]), salt = rnd(16), iv = rnd(12), iter = 1e6;
    const w = await C.deriveKey({name: "PBKDF2", hash: "SHA-256", salt, iterations: iter}, await C.importKey("raw", Buffer.from(word), "PBKDF2", false, ["deriveKey"]), {name: "AES-GCM", length: 256}, false, ["encrypt"]);
    const key = await C.encrypt({name: "AES-GCM", iv}, w, await C.exportKey("pkcs8", p.privateKey));
    fs.mkdirSync(path.dirname(KEYS), {recursive: true}); fs.writeFileSync(KEYS, JSON.stringify({pub: b64(await C.exportKey("spki", p.publicKey)), iter, salt: b64(salt), iv: b64(iv), key: b64(key)}, null, 1) + "\n");
  }
  const pub = await C.importKey("spki", Buffer.from(JSON.parse(fs.readFileSync(KEYS, "utf8")).pub, "base64"), OAEP, false, ["encrypt"]);
  for (const d of list) await seal(d, pub);
  console.log("✓", list.length, "مذكّرة مشفّرة");
})().catch(e => { console.error("✗", e.message); process.exitCode = 1; });
