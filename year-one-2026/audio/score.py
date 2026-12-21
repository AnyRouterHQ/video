"""score.py : upbeat 120 BPM score + SFX + VO -> audio/mix.wav. Every event time comes from remotion/src/gen.ts."""
import json, os, re, subprocess, wave, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
D = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(D)
G = json.loads(re.search(r"export const G = (.*) as const;", open(f"{P}/remotion/src/gen.ts").read(), re.S).group(1))
SR = 48000; FPS = G["tl"]["fps"]; T = G["tl"]["total"] / FPS; N = int(SR * T)
SC = {s[0]: (s[1], s[2]) for s in G["tl"]["scenes"]}
rng = np.random.default_rng(11)
mus = np.zeros((N, 2)); sfx = np.zeros((N, 2)); vo = np.zeros((N, 2))
t_ = lambda d: np.arange(int(SR * d)) / SR
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], "band", fs=SR, output="sos"), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, "low", fs=SR, output="sos"), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, "high", fs=SR, output="sos"), x)
def put(buf, t0, x, g=1.0, pan=0.0):
    i = int(t0 * SR); x = np.asarray(x)
    if x.ndim == 1: x = np.stack([x * (1 - max(pan, 0)), x * (1 + min(pan, 0))], 1)
    j = min(N, i + len(x))
    if i >= N or j <= max(i, 0): return
    buf[max(i, 0):j] += g * x[max(0, -i):j - i]
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def line(i): return next(l for l in G["vo"] if l["id"] == i)
def word(i, rx): return next(w["s"] for w in line(i)["words"] if re.match(rx, w["w"], re.I))
gf = lambda scene, local: (SC[scene][0] + local) / FPS
# ---------- instruments ----------
def kick(v=0.9):
    t = t_(0.35); f = 45 + 120 * np.exp(-t * 28); y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
    return v * (y + 0.25 * hp(rng.standard_normal(len(t)), 2000) * np.exp(-t * 300))
def clap(v=0.4):
    t = t_(0.25); n = bp(rng.standard_normal(len(t)), 900, 6000); env = np.exp(-t * 22)
    for d in (0.0, 0.011, 0.023): env += 0.6 * np.exp(-np.maximum(t - d, 0) * 180) * (t >= d)
    return v * n * env / 2
def hat(v=0.12, open_=False):
    t = t_(0.18 if open_ else 0.05); return v * hp(rng.standard_normal(len(t)), 7000) * np.exp(-t * (18 if open_ else 90))
def bass(m, d, v=0.35):
    t = t_(d); f = hz(m); y = np.sign(np.sin(2 * np.pi * f * t)) * 0.4 + np.sin(2 * np.pi * f * t)
    return v * lp(y, 500) * np.minimum(1, t / 0.005) * np.minimum(1, (d - t) / 0.02)
def pluck(m, v=0.16, d=0.35):
    t = t_(d); f = hz(m); y = (2 * ((f * t) % 1) - 1) * np.exp(-t * 9)
    return v * lp(y, 3200) * np.minimum(1, t / 0.002)
def pad(ms, d, v=0.1):
    t = t_(d); y = np.zeros((len(t), 2))
    for m in ms:
        for det, ch in ((-0.07, 0), (0.07, 1)):
            ph = 2 * np.pi * hz(m) * 2 ** (det / 12) * t; y[:, ch] += np.sin(ph) + 0.25 * np.sin(2 * ph)
    env = np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.4); return v * y * env[:, None] / len(ms)
def piano(m, d=3.0, v=0.4):
    f = hz(m); t = t_(d); y = np.zeros_like(t)
    for k, a in enumerate([1, .45, .22, .12], 1): y += a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (1.2 + k))
    return v * y * np.minimum(1, t / 0.004)
def bell(m, d=3.0, v=0.3):
    f = hz(m); t = t_(d); return v * np.sin(2 * np.pi * f * t + 2 * np.exp(-t * 3) * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 1.6)
def pop(v=0.3, f0=900):
    t = t_(0.08); f = f0 * (1 + 1.5 * np.exp(-t * 60)); return v * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 45)
def tick(v=0.06, f=3200):
    t = t_(0.02); return v * np.sin(2 * np.pi * f * t) * np.exp(-t * 400)
def whoosh(d=0.45, v=0.3):
    n = int(SR * d); x = rng.standard_normal(n); y = np.zeros(n); seg = n // 16
    for s in range(16):
        c = 300 * (12 ** (s / 15)); a, b = s * seg, ((s + 1) * seg if s < 15 else n); y[a:b] = bp(x, c * 0.7, min(c * 1.5, 20000))[a:b]
    return v * y * np.sin(np.pi * np.arange(n) / n) ** 1.5
def riser(d, v=0.25):
    n = int(SR * d); t = np.arange(n) / SR; x = rng.standard_normal(n); y = np.zeros(n); seg = n // 24
    for s in range(24):
        c = 400 * (16 ** (s / 23)); a, b = s * seg, ((s + 1) * seg if s < 23 else n); y[a:b] = bp(x, c * 0.8, min(c * 1.3, 20000))[a:b]
    return v * y * (t / d) ** 2
def crash(v=0.35):
    t = t_(2.2); return v * hp(rng.standard_normal(len(t)), 4000) * np.exp(-t * 2.2)
def slam(v=0.5):
    t = t_(0.3); return v * (np.sin(2 * np.pi * 70 * t) * np.exp(-t * 18) + 0.5 * bp(rng.standard_normal(len(t)), 1500, 7000) * np.exp(-t * 40))
def stamp(v=0.6):
    t = t_(0.4); return v * (np.sin(2 * np.pi * 55 * t) * np.exp(-t * 14) + 0.4 * lp(rng.standard_normal(len(t)), 1200) * np.exp(-t * 30))
def sparkle(d, v=0.1):
    n = int(SR * d); y = np.zeros(n); t = np.arange(int(0.15 * SR)) / SR
    for k in range(60):
        i = int(rng.uniform(0, d - 0.15) * SR); y[i:i + len(t)] += np.sin(2 * np.pi * rng.uniform(2500, 7000) * t) * np.exp(-t * 35)
    return v * y
def reverb(x, sec=1.6, wet=0.2):
    n = int(SR * sec); ir = rng.standard_normal((n, 2)) * np.exp(-np.arange(n) / SR * 3.5)[:, None]
    ir[:, 0] = lp(ir[:, 0], 6000); ir[:, 1] = lp(ir[:, 1], 6000)
    y = np.stack([fftconvolve(x[:, c], ir[:, c])[:len(x)] for c in range(2)], 1)
    return x + wet * y / (np.abs(y).max() + 1e-9) * np.abs(x).max()
# ---------- groove: D Bm G A, one chord per bar ----------
BEAT = 0.5; BAR = 2.0
prog = [(50, [62, 66, 69, 74]), (47, [59, 62, 66, 71]), (43, [59, 62, 67, 71]), (45, [57, 61, 64, 69])]
LOCK = word("h2", r"^twenty")
groove_on, groove_off = SC["horizon"][0] / FPS, SC["close"][0] / FPS + 2.0
tend = np.ceil(groove_off / BAR) * BAR
calm = (SC["curve"][0] / FPS, word("h3", r"^one") + 0.15)   # "It started with one." : groove drops out
for b in range(int(T / BAR) + 1):
    t0 = b * BAR; root, ch = prog[b % 4]
    if t0 >= groove_off + 4: break
    put(mus, t0, pad(ch, BAR + 0.3, 0.07 if t0 < groove_on else 0.09))
    if not (groove_on <= t0 < groove_off) : continue
    for k in range(4):
        tb = t0 + k * BEAT
        if calm[0] <= tb < calm[1]: continue
        put(mus, tb, kick(0.85)); put(mus, tb + 0.25, hat(0.10), pan=0.3)
        if k % 2: put(mus, tb, clap(0.35))
        put(mus, tb + 0.25, bass(root, 0.22, 0.32)); put(mus, tb, bass(root, 0.2, 0.22))
    for s in range(16):
        ts = t0 + s * BEAT / 4
        if calm[0] <= ts < calm[1]: continue
        put(mus, ts, pluck(ch[(s * 3) % 4] + (12 if s % 8 == 7 else 0), 0.12), pan=0.4 * np.sin(s))
# intro: logo pop + riser into the 20K drop
put(mus, 0.0, piano(62, 2.0, 0.25)); put(mus, 0.0, piano(69, 2.0, 0.18))
put(sfx, 0.0, pop(0.5, 600)); put(sfx, word("h1", r"^eight"), slam(0.5))
put(sfx, LOCK - 1.6, riser(1.6, 0.3)); put(sfx, LOCK, crash(0.45)); put(sfx, LOCK, kick(1.0)); put(sfx, LOCK, sparkle(1.6, 0.12))
put(sfx, LOCK, bell(86, 2.5, 0.18)); put(sfx, LOCK, bell(81, 2.5, 0.12), pan=0.3)
for k in range(12): put(sfx, gf("horizon", 0) + k * (LOCK - gf("horizon", 0)) / 12, tick(0.05, 2400 + 100 * k))
# cuts
for s, (a, b) in SC.items():
    if s != "logo": put(sfx, (a - 8) / FPS, whoosh(0.4, 0.22))
# curve: the whip after "one"
T1 = word("h3", r"^one"); put(sfx, T1, bell(74, 1.5, 0.18)); put(sfx, T1 + 0.1, riser(2.4, 0.22))
# traffic: counter ticks + country blips
TV = word("h4", r"^ninety"); TC = word("h4", r"^hundred")
for k in range(18): put(sfx, TV - 0.1 + k * 0.055, tick(0.05, 2800))
for k in range(60): put(sfx, TC - 0.2 + rng.uniform(0, 1.15), pop(0.07, rng.uniform(1200, 2600)), pan=rng.uniform(-.7, .7))
# tokens: data rush
TR = word("h5", r"^seven"); TT = word("h5", r"^hundred")
put(sfx, TR, slam(0.35)); put(sfx, TT, slam(0.4)); put(sfx, TT - 0.1, riser(1.4, 0.18))
for k in range(40): put(sfx, TT + k * 0.033, tick(0.035, rng.uniform(2500, 5000)), pan=rng.uniform(-.6, .6))
# models: logo pops, card slams on the beat
for i in range(30): put(sfx, gf("models", 12 + i * 2.2), pop(0.12, 700 + 25 * i), pan=((i % 10) / 4.5 - 1) * 0.6)
for i in range(len(G["deck"])): put(sfx, gf("models", 90 + i * 7), slam(0.42), pan=(0.25 if i % 2 else -0.25))
# tile-flip transitions: a clatter of card flips around the cut
def clack(v=0.08):
    t = t_(0.03); return v * bp(rng.standard_normal(len(t)), 1800, 6000) * np.exp(-t * 160)
for sc in ("tokens", "features"):
    c0 = SC[sc][0] / FPS
    for k in range(44): put(sfx, c0 - 0.4 + rng.uniform(0, 0.85), clack(rng.uniform(0.05, 0.1)), pan=rng.uniform(-.8, .8))
# features: one vignette per phrase
V1, V2, V3, V4 = word("h6b", r"^A$"), word("h6b", r"^Artifacts"), word("h6b", r"^MCP"), word("h6b", r"^One")
for k in range(10): put(sfx, V1 + k * 0.033, tick(0.05, 2600 + 80 * k))
for i in range(8): put(sfx, V1 + (12 + i * 3) / FPS, pop(0.12, 900 + 60 * i), pan=(i / 3.5 - 1) * 0.5)
for k in range(3): put(sfx, V1 + (14 + (k + 1) * 9) / FPS, tick(0.06, 4200))
put(sfx, V2, whoosh(0.3, 0.2))
for i in range(6): put(sfx, V2 + (12 + i * 1.5) / FPS, pop(0.1, 700 + 90 * i))
put(sfx, V2 + 18 / FPS, bell(88, 1.2, 0.12))
put(sfx, V3, slam(0.3))
for i in range(6): put(sfx, V3 + (8 + i * 2) / FPS, pop(0.11, 1100 + 70 * i), pan=np.sin(i) * 0.6)
for k in range(12): put(sfx, V4 + (12 + k) / FPS, tick(0.045, rng.uniform(2500, 5000)))
put(sfx, V4 + 26 / FPS, bell(86, 1.0, 0.1)); put(sfx, V4 + 30 / FPS, bell(90, 1.0, 0.1))
# built: stamp + counter ticks
put(sfx, word("h7", r"^built") - 2 / FPS, stamp(0.7))
T13 = word("h7", r"^thirteen")
for k in range(14): put(sfx, T13 - 0.27 + k * 0.05, tick(0.05, 2200))
# close: groove stops, chord + sparkle
tc = SC["close"][0] / FPS
put(mus, tc, crash(0.25)); put(sfx, tc, sparkle(2.4, 0.12))
put(mus, tend, crash(0.3)); put(mus, tend, kick(0.9))
for m in [38, 50, 57, 62, 66, 69, 74]: put(mus, tend + 0.02, piano(m, 3.0, 0.16))
put(mus, tend, pad([62, 66, 69, 74], 2.2, 0.12)); put(sfx, tend + 0.5, bell(86, 2, 0.15))
# ---------- voice ----------
for l in G["vo"]:
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f"{D}/vo/{l['id']}.mp3", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).astype(np.float64); put(vo, l["start"], np.stack([x, x], 1))
vo = reverb(vo, 0.6, 0.05); mus = reverb(mus, 1.4, 0.18); sfx = reverb(sfx, 1.0, 0.15)
env = np.zeros(N)
for l in G["vo"]: env[int((l["start"] - .1) * SR):int((l["end"] + .15) * SR)] = 1
env = lp(np.convolve(env, np.ones(2400) / 2400, "same"), 10); duck = 10 ** ((-6 * env) / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2))
vo /= rms(vo); mus /= rms(mus); sfx /= np.abs(sfx).max()
mix = vo * 0.5 + mus * 0.5 * 10 ** (-5 / 20) * duck[:, None] + sfx * 0.32
fade = np.ones(N); fade[-int(1.0 * SR):] = np.linspace(1, 0, int(1.0 * SR)); mix *= fade[:, None]
mix /= np.abs(mix).max() / 0.9
b = (np.clip(mix, -1, 1) * 32767).astype("<i2")
with wave.open(f"{D}/mix.wav", "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(b.tobytes())
print("ok", round(T, 2), "LOCK", LOCK, "T1", T1)
