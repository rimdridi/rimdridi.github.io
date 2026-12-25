"""python3 tools/anglais9-son.py dits.json MODELE.onnx VOIX.bin : crée les audios manquants de annee-9/english/audio/.
dits.json vient de : node tools/anglais9-check.js --dits dits.json. Voix de synthèse Kokoro (pip install kokoro-onnx soundfile ; licence Apache 2.0), ffmpeg requis."""
import json, os, subprocess, sys, tempfile
import kokoro_onnx, numpy as np, soundfile as sf
dits, modele, voix = sys.argv[1:4]
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../annee-9/english/audio"); os.makedirs(A, exist_ok=True)
k = kokoro_onnx.Kokoro(modele, voix)
for nom, t in json.load(open(dits, encoding="utf-8")).items():
    f = f"{A}/{nom}.mp3"
    if os.path.exists(f): continue
    t = t.replace("fight (fought)", "fight. fought").replace("’", "'").replace("“", '"').replace("”", '"')
    phrase = t[-1] in ".?!\""  # un mot seul est dit à vitesse normale : ralenti, il se déforme
    p = k.tokenizer.phonemize(t if phrase else t + ".", "en-gb").replace("ˈant", "ˈɑːnt")  # aunt à l'anglaise
    s, sr = k.create(p, voice="bf_emma", speed=.88 if phrase else 1, is_phonemes=True, trim=False)
    fort = np.flatnonzero(np.abs(s) > .004); s = s[max(0, fort[0] - sr // 8):fort[-1] + sr // 5]
    with tempfile.NamedTemporaryFile(suffix=".wav") as w:
        sf.write(w.name, s, sr); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", w.name, "-ac", "1", "-b:a", "48k", f], check=True)
print(len(os.listdir(A)), "audios")
