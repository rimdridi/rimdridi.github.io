/* مصادر المذكّرات المقروءة : خارج المستودع العموميّ، في مجلّد المشروع الخاصّ (أو MUDHAKKIRAT=مسار). */
const fs = require("fs"), path = require("path"), {webcrypto} = require("crypto"), C = webcrypto.subtle, R = path.join(__dirname, "..");
const STORE = process.env.MUDHAKKIRAT || "/mnt/project-files/mudhakkirat/";
const local = dir => path.join(R, dir, "mudhakkira.js"), kept = dir => path.join(STORE, dir, "mudhakkira.js");
const file = dir => fs.existsSync(local(dir)) ? local(dir) : fs.existsSync(kept(dir)) ? kept(dir) : null;
// التشفير بالمفتاح العموميّ : مفتاح AES مشفّر (384 بايت) + iv (12) + النصّ
const pubKey = () => C.importKey("spki", Buffer.from(JSON.parse(fs.readFileSync(R + "/qufl/keys.json", "utf8")).pub, "base64"), {name: "RSA-OAEP", hash: "SHA-256"}, false, ["encrypt"]);
async function sealTo(out, text, pub) {
  const raw = webcrypto.getRandomValues(new Uint8Array(32)), iv = webcrypto.getRandomValues(new Uint8Array(12));
  const ct = await C.encrypt({name: "AES-GCM", iv}, await C.importKey("raw", raw, "AES-GCM", false, ["encrypt"]), Buffer.from(text));
  fs.writeFileSync(out, Buffer.concat([await C.encrypt("RSA-OAEP", pub, raw), iv, ct].map(x => Buffer.from(x))));
}
// صفحات ركن الأستاذة khas/ : المصادر والقائمة في STORE/khas
const KHAS = path.join(STORE, "khas"), LIST = path.join(KHAS, "fihris.json"), khas = () => fs.existsSync(LIST) ? JSON.parse(fs.readFileSync(LIST, "utf8")) : [];
async function sealKhas(pub, names = khas().map(x => x.name)) {
  for (const n of names) await sealTo(`${R}/khas/${n}.enc`, fs.readFileSync(`${KHAS}/${n}.html`), pub);
  await sealTo(R + "/khas/fihris.enc", JSON.stringify(khas()), pub);
}
module.exports = {KHAS, LIST, khas, pubKey, sealTo, sealKhas, R, STORE, WORD: path.join(STORE, "كلمة-السر.txt"), local, kept, file, read: dir => { const f = file(dir); return f ? fs.readFileSync(f, "utf8") : ""; }};
