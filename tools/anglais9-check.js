/* python3 -m http.server 8123, puis : node tools/anglais9-check.js [--shots DOSSIER] [--dits FICHIER] [--seul m2]
   Joue chaque leçon de annee-9/english/ (téléphone et ordinateur) : erreurs, débordement, jeux, audio, feuille A4 sur une page.
   --dits écrit la liste {nom: phrase} des audios à créer avec tools/anglais9-son.py. */
const {chromium} = require("playwright"), fs = require("fs"), a = process.argv, opt = k => a.includes(k) ? a[a.indexOf(k) + 1] : "", dir = opt("--shots"), dits = opt("--dits"), seul = opt("--seul");
const D = __dirname + "/../annee-9/english/", U = "http://localhost:8123/annee-9/english/"; if (dir) fs.mkdirSync(dir, {recursive: true});
const cle = t => { let h = 5381; for (const c of t) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
(async () => { const b = await chromium.launch({args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"]}), tous = {};
  for (const f of ["../index.html", ...fs.readdirSync(D).filter(f => f.endsWith(".html"))].filter(f => f.startsWith(seul))) { const er = [], id = f.replace(/\W/g, "");
    for (const w of [375, 1200]) { const p = await b.newPage({viewport: {width: w, height: 900}}); p.on("pageerror", e => er.push(e.message)); p.on("response", r => r.status() >= 400 && er.push(r.status() + " " + r.url()));
      await p.route(u => !/localhost|fonts\.g/.test(u.href), r => r.abort()); await p.goto(U + f); await p.waitForTimeout(400);
      if (/^m\d/.test(f)) {
        if (dir) await p.screenshot({path: `${dir}/${id}-${w}-avant.png`, fullPage: true});
        await p.evaluate(() => { document.querySelectorAll("details").forEach(d => d.open = true); document.querySelectorAll(".act:not(#sansar):not(#imp)").forEach(b => b.click()); });
        const r = await p.evaluate(async () => { const o = [];
          for (const z of ["essai", "trous", "quiz"]) document.querySelectorAll(`#${z} .q .ch`).forEach(c => c.querySelector("button").click());
          document.querySelectorAll("#machine .q").forEach((q, k) => { for (let n = 1; n < 3; n++) for (const b of [...q.querySelectorAll(`[data-n="${n}"] button`)]) if (!b.disabled) b.click(); if (!/3\. ✅/.test(q.textContent)) o.push("MACHINE " + (k + 1)); });
          document.querySelectorAll("#ordre .q").forEach((q, k) => { let t = 0; const L = q.querySelector(".ligne"), P = q.querySelector(".pool"); const essai = r => { if (!P.children.length) return q.textContent.includes("✅"); for (const b of [...P.children]) { b.click(); if (essai()) return true; if (b.parentElement === L && !b.disabled) b.click(); if (t++ > 4000) return false; } return false; }; if (!essai()) o.push("ORDRE " + (k + 1)); });
          const W = document.documentElement.clientWidth; if (document.documentElement.scrollWidth > W + 1) o.push("LARGE " + document.documentElement.scrollWidth);
          document.querySelectorAll("p,li,button,h3,figcaption").forEach(e => { if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth) o.push("DEPASSE " + e.textContent.slice(0, 40)); });
          const c = document.body.cloneNode(true); c.querySelectorAll("script,style").forEach(e => e.remove()); for (const m of c.textContent.matchAll(/.{0,30}(\*\*|undefined|NaN|\[\[|\]\]|(?<!_)__(?!_)|~~|\u0001).{0,30}/g)) o.push("TEXTE " + m[0]); if (!c.textContent.includes("Rim Dridi")) o.push("NOM");
          return [o, [...document.querySelectorAll(".son")].map(e => e.dataset.dit)]; });
        er.push(...r[0].map(x => w + " " + x)); r[1].forEach(t => tous[cle(t)] = t);
        if (w > 1000) { await p.evaluate(() => document.body.classList.add("une")); const pdf = await p.pdf({preferCSSPageSize: true, path: dir ? `${dir}/${id}.pdf` : undefined}), n = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length; if (n !== 1) er.push("FEUILLE " + n + " pages"); await p.evaluate(() => document.body.classList.remove("une")); }
      } else if (/^act-/.test(f)) { // corrigé de l'Activity Book
        const r = await p.evaluate(() => { const o = []; document.querySelectorAll("details").forEach(d => d.open = true); document.querySelectorAll(".act[data-v]").forEach(b => b.click());
          if (document.querySelector(".rep[hidden],.indice[hidden]")) o.push("CACHÉ"); if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 1) o.push("LARGE " + document.documentElement.scrollWidth);
          document.querySelectorAll("p,li,button,h3").forEach(e => { if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth) o.push("DEPASSE " + e.textContent.slice(0, 40)); });
          const c = document.body.cloneNode(true); c.querySelectorAll("script,style").forEach(e => e.replaceWith("")); for (const m of c.textContent.matchAll(/.{0,30}(\*\*|undefined|NaN|\[\[|\]\]|~~).{0,30}/g)) o.push("TEXTE " + m[0]); if (!c.textContent.includes("Rim Dridi")) o.push("NOM");
          return [o, [...document.querySelectorAll(".son")].map(e => e.dataset.dit)]; });
        er.push(...r[0].map(x => w + " " + x)); r[1].forEach(t => tous[cle(t)] = t);
      } else if (await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)) er.push(w + " LARGE");
      if (dir) await p.screenshot({path: `${dir}/${id}-${w}.png`, fullPage: true}); await p.close(); }
    console.log(er.length ? "✗" : "•", f, er.join("\n   ")); if (er.length) process.exitCode = 1; }
  const manque = Object.keys(tous).filter(k => !fs.existsSync(`${D}audio/${k}.mp3`)); console.log(Object.keys(tous).length, "audios,", manque.length, "à créer"); if (dits) fs.writeFileSync(dits, JSON.stringify(tous, null, 1)); await b.close(); })();
