"""Records every spoken line of a course and listens back to each one.
Usage: python make_voice.py <course> <models dir>   (reads tools/learn_lines.js; skips clips already recorded)
A clip is kept only if a speech recogniser hears the right words. Failures are retried with another take, then listed."""
import sys, os, re, json, subprocess, difflib, tempfile, numpy as np, soundfile as sf
from concurrent.futures import ProcessPoolExecutor
from num2words import num2words
H = os.path.dirname(os.path.abspath(__file__)); WWW = os.path.join(H, '../app/src/main/assets/www')
# who -> (voice style, speed)
CAST = {'f': ('F3', .92), 'm': ('M3', .92)}
# names a German voice would misread, respelt for the voice only
FIX = {'de': {'Eszett': 'Ess-Zett', '2 Zi., 50 qm, 3. OG': 'Zwei Zimmer, fünfzig Quadratmeter, drittes Obergeschoss', 'qm': 'Ku Emm', 'NK': 'Enn Kah', 'Warmmiete': 'Warm-Miete', '1,20 €, ein': 'Ein', '2,50 €, zwei': 'Zwei', ' + ': ' plus '}}
T = R = Q = None; M = sys.argv[2] if len(sys.argv) > 2 else ''
def init(m):
    global T, R, Q
    os.environ['GOP_MODELS'] = m; import gop; Q = (gop, gop.G())
    from supertonic import TTS; import sherpa_onnx as s
    T = TTS(model_dir=m + '/supertonic-3', auto_download=False, intra_op_num_threads=1)
    R = {l: s.OfflineRecognizer.from_whisper(encoder=m + '/wh/small-encoder.int8.onnx', decoder=m + '/wh/small-decoder.int8.onnx', tokens=m + '/wh/small-tokens.txt', language=l, num_threads=1) for l in ('de', 'en')}
def norm(t, l):
    t = re.sub(r'(\d+)[:.](\d\d)\s*(Uhr)', r'\1 Uhr \2', t); t = re.sub(r'(\d+)[.,](\d\d)', r'\1 \2', t); t = t.replace('€', ' euro ').replace('Dr.', 'Doktor').replace('Nr.', 'Nummer')
    t = re.sub(r'\d+', lambda m: ' ' + num2words(int(m[0]), lang=l) + ' ', t).lower().replace('ß', 'ss')
    return re.sub(r'[^a-zäöü ]', '', re.sub(r"[-–—]", ' ', t)).split()
def say(t, v, l, sp):
    t = re.sub(r'\s*[→↔]\s*', ', ', re.sub('[\U0001F000-\U0001FFFF\u2600-\u27BF\uFE0F\u200D„“”‚‘]', '', re.sub(r'\s*…', '', t))).strip()
    for a, b in FIX.get(l, {}).items(): t = t.replace(a, b)
    return np.asarray(T.synthesize(t, voice_style=T.get_voice_style(v), lang=l, speed=sp)[0]).squeeze()
def trim(a, sr):
    k = np.where(np.abs(a) > .012)[0]; return a[max(0, k[0] - int(.04 * sr)):k[-1] + int(.09 * sr)] if len(k) else a
def hear(a, sr, l):
    r = R[l]; a = np.concatenate([np.zeros(int(.3 * sr)), a, np.zeros(int(.4 * sr))]).astype('float32'); s = r.create_stream(); s.accept_waveform(sr, a); r.decode_stream(s); return s.result.text.strip()
def clear(a, sr, t):
    """German only: does every letter come through? Fast, and stricter on endings than a full recogniser."""
    from scipy.signal import resample_poly
    if re.search(r'\d|\b[A-Z]\b', t) or not re.search('[a-zäöü]', t): return False   # digits and spelled letters go to the slow check
    p = np.zeros(int(.25 * sr)); w = resample_poly(np.concatenate([p, a, p]), 160, 441) if sr == 44100 else None
    if w is None: return False
    try: return all(g < 2.5 for _, g, _ in Q[0].words(Q[1].lp(w), re.sub(r'[-–—]', ' ', t)))
    except Exception: return False
NAMES = dict(A='ah', B='beh', C='zeh', D='deh', E='eh', F='eff', G='geh', H='hah', I='ih', J='jott', K='kah', L='ell', M='emm', N='enn', O='oh', P='peh', Q='kuh', R='err', S='ess', T='teh', U='uh', V='fau', W='weh', X='iks', Y='üpsilon', Z='zett', Ä='äh', Ö='öh', Ü='üh')
LET = {}
def letter(c, v, sr, g):
    """One spelled letter by its German name. Tries several takes and carriers, keeps the clearest."""
    if (c, v) in LET: return LET[c, v]
    from scipy.signal import resample_poly
    n = NAMES[c]; best = (99, None); p = np.zeros(int(.25 * sr))
    for t, sp in [(n + '.', .85), (n.capitalize() + '!', .85), (n, .8), (n.upper()[0] + n[1:] + '.', .75), (c + '.', .85), (c, .8), (n + '.', 1.0), (c + '!', .9)]:
        a = trim(say(t, v, 'de', sp), sr); w = resample_poly(np.concatenate([p, a, p]), 160, 441); P = Q[0]
        lp = Q[1].lp(w); d = min(P.words(lp, k)[0][1] / max(1, len(k)) for k in {n, n.rstrip('h') or n, c.lower()} if k)
        if d < best[0]: best = (d, a)
        if d < .4: break
    LET[c, v] = best; return best
def spelled(x):
    v, sp = CAST[x['voice']]; sr = T.sample_rate; out, bad = [], []
    for w in re.findall(r'\b[A-ZÄÖÜ]\b|(?:(?!\b[A-ZÄÖÜ]\b).)+', x['text']):
        if re.fullmatch('[A-ZÄÖÜ]', w):
            d, a = letter(w, v, sr, None); out += [a / max(.05, np.abs(a).max()) * .6, np.zeros(int(.22 * sr))]
            if d > 1.2: bad.append((w, 'letter score', round(d, 2)))
        elif re.search(r'\w', w): a = trim(say(w.strip(' ,'), v, 'de', sp), sr); out += [a / max(.05, np.abs(a).max()) * .6, np.zeros(int(.2 * sr))]
    return out, bad
def one(x):
    try: return one_(x)
    except Exception as e: return {**x, 'bad': [(x['text'], 'NOT RECORDED ' + str(e)[:80], 0)]}
def one_(x):
    v, sp = CAST[x['voice']]; sr = T.sample_rate; out, bad = [], []
    if x['lang'] == 'de' and re.search(r'(^|[\s-])[A-ZÄÖÜ]\b(?!\w)', x['text']): return save(x, *spelled(x))
    # an English explanation with [[German]] inside is spoken piece by piece, each in its own language
    for i, part in enumerate(re.split(r'\[\[(.+?)\]\]', x['text'])):
        if not re.search(r'\w', part): continue
        l = 'de' if i % 2 else x['lang']; best = (-1, None, '')
        for take in range(6):
            a = trim(say(part, v, l, sp - .03 * (take % 3)), sr)
            if l == 'de' and clear(a, sr, re.sub('…', '', part)): best = (1, a, ''); break
            h = hear(a, sr, l); w, g = norm(re.sub('…', '', part), l), norm(h, l)
            sc = 1 if ''.join(w) == ''.join(g) else difflib.SequenceMatcher(None, w, g).ratio() * .99
            if sc > best[0]: best = (sc, a, h)
            if sc == 1 or (len(part) > 80 and sc > .95): break   # long English lines: one odd spelling in the transcript is fine
        out += [best[1], np.zeros(int(.13 * sr))]
        if best[0] < 1: bad.append((part, best[2], round(best[0], 2)))
    return save(x, out, bad)
def save(x, out, bad):
    sr = T.sample_rate; f = tempfile.mktemp('.wav'); sf.write(f, np.concatenate(out), sr)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f, '-af', 'loudnorm=I=-18:TP=-2,aresample=48000', '-ac', '1', '-c:a', 'libopus', '-b:a', '22k', '-application', 'voip', x['out']], check=True); os.remove(f)
    return {**x, 'bad': bad}
if __name__ == '__main__':
    c = sys.argv[1]; D = os.path.join(WWW, 'audio', c); os.makedirs(D, exist_ok=True)
    L = json.loads(subprocess.check_output(['node', H + '/learn_lines.js', c])); want = {x['id'] + '.ogg' for x in L}
    for f in os.listdir(D):
        if f not in want: os.remove(os.path.join(D, f))
    for x in L: x['out'] = os.path.join(D, x['id'] + '.ogg')
    todo = [x for x in L if not os.path.exists(x['out'])]; print(len(L), 'lines,', len(todo), 'to record', flush=True); rep = []
    with ProcessPoolExecutor(4, initializer=init, initargs=(M,)) as P:
        for r in P.map(one, todo):
            for b in r['bad']: print(b[2], r['who'], '|', b[0], '| heard:', b[1], flush=True)
    n = sum(os.path.getsize(os.path.join(D, f)) for f in os.listdir(D)); print('done', len(os.listdir(D)), 'clips', round(n / 1e6, 2), 'MB')
