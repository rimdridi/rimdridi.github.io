"""python3 tools/sawt.py <dossier de leçon> ...   crée sawt.mp3 et sawt.json à partir de sawt.txt (texte vocalisé écrit pour l'oreille).
sawt.txt : « # n » = section n du cours (0 = la première), puis une phrase par ligne, tachkil complet, nombres en toutes lettres.
sawt.json : [[section, début, fin], ...] en secondes. Voix : Supertonic 3 (sherpa-onnx, voix 1), la même que reading/. Chaque phrase est réécoutée
par Whisper ; celles qui restent douteuses sont affichées, à écouter ou à reformuler. Modèles dans TTS (défaut /tmp/tts), code voix dans le dossier
du projet sawt-qiraa/source (voice.py, waqf.py). pip install sherpa-onnx soundfile numpy ; ffmpeg requis."""
import difflib, json, os, re, subprocess, sys, tempfile
sys.path.insert(0, os.environ.get("SAWT", "/mnt/project-files/sawt-qiraa/source"))
import numpy as np, soundfile as sf
from voice import asr, hear, say, tts
from waqf import waqf
norm = lambda x: re.sub(r"[^\u0621-\u064a]", "", re.sub("[أإآ]", "ا", re.sub(r"[\u064b-\u0652]", "", x))).replace("ة", "ه").replace("ى", "ي").replace("ؤ", "و").replace("ئ", "ي")
T, R = tts(2), asr(2)
os.dup2(os.open(os.devnull, os.O_WRONLY), 2)  # messages de sherpa-onnx
def phrase(x):
    best = None
    for v in (.95, .92, .98, .9):
        a, sr = say(T, waqf(x), 1, v); n = np.flatnonzero(np.abs(a) > .012); a = a[max(0, n[0] - 900):n[-1] + 3500]
        z = np.zeros(sr // 2, dtype=np.float32); y = hear(R, np.concatenate([z, a, z]), sr); q = difflib.SequenceMatcher(None, norm(x), norm(y), autojunk=False).ratio()
        if best is None or q > best[0]: best = (q, y, a, sr)
        if q >= .985: break
    return best
for d in sys.argv[1:]:
    out, marks, n, sec, new = [], [], 0, 0, True
    for l in open(os.path.join(d, "sawt.txt"), encoding="utf8").read().split("\n"):
        l = l.strip()
        if not l: continue
        if l[0] == "#": sec, new = int(l[1:]), True; continue
        q, y, a, sr = phrase(l)
        if q < .97: print(f"? {q:.2f}  {l}\n        {y}")
        a = a * (.09 / np.sqrt((a[np.abs(a) > .02] ** 2).mean())); f = int(.01 * sr); a[:f] *= np.linspace(0, 1, f); a[-f:] *= np.linspace(1, 0, f)
        g = int(sr * (.5 if new else .4)); out += [np.zeros(g, dtype=np.float32), a]
        if new: marks.append([sec, round((n + g) / sr, 2), 0])
        n += g + len(a); marks[-1][2] = round(n / sr, 2); new = False
    with tempfile.NamedTemporaryFile(suffix=".wav") as w:
        sf.write(w.name, np.clip(np.concatenate(out), -.97, .97), sr)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", w.name, "-ac", "1", "-ar", "32000", "-b:a", "48k", "-map_metadata", "-1", "-metadata", "artist=Rim Dridi", os.path.join(d, "sawt.mp3")], check=True)
    json.dump(marks, open(os.path.join(d, "sawt.json"), "w"), separators=(",", ":")); print("✓", d, round(n / sr), "s", marks)
