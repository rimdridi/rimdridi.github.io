"""python3 tools/anglais9-son.py dits.json MODELE.onnx VOIX.bin : crée les audios manquants de annee-9/english/audio/.
dits.json vient de : node tools/anglais9-check.js --dits dits.json. Voix de synthèse Kokoro (pip install kokoro-onnx soundfile ; licence Apache 2.0), ffmpeg requis."""
import json, os, re, subprocess, sys, tempfile
import kokoro_onnx, numpy as np, soundfile as sf
dits, modele, voix = sys.argv[1:4]; refaire = "--refaire" in sys.argv  # remplace aussi les audios présents
# prononciation du sud de l'Angleterre (a long) et quelques mots mal lus
JUSTE = [("ˈaftə", "ˈɑːftə"), ("ˈask", "ˈɑːsk"), ("klˈas", "klˈɑːs"), ("tʃˈans", "tʃˈɑːns"), ("(?<!p)lˈast", "lˈɑːst"), ("fˈast", "fˈɑːst"), ("pˈas", "pˈɑːs"), ("plˈant", "plˈɑːnt"),
  ("ˈansə", "ˈɑːnsə"), ("kˈasəl", "kˈɑːsəl"), ("lˈaf", "lˈɑːf"), (r"mˈal\b", "mˈɔːl"), ("ˈɪŋkɹiːsɪz", "ɪŋkɹˈiːsɪz"), ("ˈɛsfˈaks", "sfˈaks"), ("ˈaɪs kɹˈiːm", "ˈaɪs kɹiːm"),
  (r"(?<!\w)ˈeɪʃə", "ˈeɪʒə"), ("fˈɒls", "fˈɔːls"), ("dˈans", "dˈɑːns"), (r"(ɡɹˈ|ɡlˈ)as", r"\1ɑːs"), ("klˈɑːsɪk", "klˈasɪk"), ("tʃˈɛkiə", "ʃˈɛʃiə"), ("ˈeɪn dɹˈahəm", "ˈaɪn dɹɐhˈɑːm")]
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../annee-9/english/audio"); os.makedirs(A, exist_ok=True)
k = kokoro_onnx.Kokoro(modele, voix)
for nom, t in json.load(open(dits, encoding="utf-8")).items():
    f = f"{A}/{nom}.mp3"
    if os.path.exists(f) and not refaire: continue
    t = t.replace("fight (fought)", "fight. fought").replace("’", "'").replace("“", '"').replace("”", '"')
    phrase = t[-1] in ".?!\""  # un mot seul est dit à vitesse normale : ralenti, il se déforme
    p = k.tokenizer.phonemize(t if phrase else t + ".", "en-gb")
    if re.search(r"\baunt", t, re.I): p = p.replace("ˈant", "ˈɑːnt")  # aunt, mais pas ant (la fourmi)
    for a, b in JUSTE: p = re.sub(a, b, p)
    s, sr = k.create(p, voice="bf_emma", speed=.88 if phrase else 1, is_phonemes=True, trim=False)
    fort = np.flatnonzero(np.abs(s) > .004); s = s[max(0, fort[0] - sr // 8):fort[-1] + sr // 5]
    with tempfile.NamedTemporaryFile(suffix=".wav") as w:
        sf.write(w.name, s, sr); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", w.name, "-ac", "1", "-b:a", "48k", f], check=True)
print(len(os.listdir(A)), "audios")
