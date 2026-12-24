/* مصادر المذكّرات المقروءة : خارج المستودع العموميّ، في مجلّد المشروع الخاصّ (أو MUDHAKKIRAT=مسار). */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..");
const STORE = process.env.MUDHAKKIRAT || "/mnt/project-files/mudhakkirat/";
const local = dir => path.join(R, dir, "mudhakkira.js"), kept = dir => path.join(STORE, dir, "mudhakkira.js");
const file = dir => fs.existsSync(local(dir)) ? local(dir) : fs.existsSync(kept(dir)) ? kept(dir) : null;
module.exports = {R, STORE, WORD: path.join(STORE, "كلمة-السر.txt"), local, kept, file, read: dir => { const f = file(dir); return f ? fs.readFileSync(f, "utf8") : ""; }};
