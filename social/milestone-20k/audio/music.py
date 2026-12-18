"""music.py <pid> <length_s> : one original instrumental bed, synthesized locally (stdlib only, $0)
-> audio/music/<pid>.wav (48 kHz stereo, 24-bit), faded in and out. Settings are saved next to it (<pid>.json).
118 BPM, I-V-vi-IV in C: warm pad, plucked eighth-note arpeggio, soft kick, light hats; ends on a held C chord."""
import json, math, os, random, struct, subprocess, sys, wave

FF = "/usr/lib/jellyfin-ffmpeg/ffmpeg"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR, BPM = 48000, 118
CHORDS = [[48, 55, 60, 64], [43, 50, 59, 62], [45, 52, 57, 60], [41, 48, 57, 60]]  # C G Am F (MIDI)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def synth(length_s):
    n = int(SR * length_s); beat = 60 / BPM; bar = 4 * beat
    L = [0.0] * n; R = [0.0] * n; rnd = random.Random(7)
    def add(i, l, r):
        if 0 <= i < n: L[i] += l; R[i] += r
    last_bar = int(length_s / bar)  # the final (partial) bar holds the home chord
    # pad: chord per bar, slow attack, three soft partials, slight stereo detune
    for b in range(last_bar + 1):
        ch = CHORDS[b % 4] if b < last_bar else CHORDS[0]
        s0 = int(b * bar * SR); s1 = n if b == last_bar else int((b + 1) * bar * SR) + int(0.25 * SR)
        for m in ch:
            f = hz(m)
            for i in range(s0, min(s1, n)):
                t = (i - s0) / SR; env = min(1, t / 0.35) * (1 if s1 == n else min(1, (s1 - i) / (0.25 * SR)))
                ph = 2 * math.pi * f * t
                v = 0.026 * env * (math.sin(ph) + 0.25 * math.sin(2 * ph) + 0.08 * math.sin(3 * ph))
                add(i, v * (1 + 0.15 * math.sin(ph * 0.003)), v * (1 - 0.15 * math.sin(ph * 0.0031)))
    # pluck arpeggio on eighths, an octave up, panned by step
    steps = int((last_bar * bar) / (beat / 2))
    for k in range(steps):
        ch = CHORDS[int(k * beat / 2 / bar) % 4]; m = ch[[1, 2, 3, 2, 3, 2, 1, 2][k % 8]] + 12; f = hz(m)
        s0 = int(k * beat / 2 * SR); pan = 0.5 + 0.3 * math.sin(k * 0.9)
        for i in range(s0, min(s0 + int(0.5 * SR), n)):
            t = (i - s0) / SR; v = 0.07 * math.exp(-t * 9) * (math.sin(2 * math.pi * f * t) + 0.3 * math.sin(4 * math.pi * f * t))
            add(i, v * (1 - pan), v * pan)
    # kick on every beat, hats on offbeats, both stop with the last full bar
    for k in range(int(last_bar * 4)):
        s0 = int(k * beat * SR); ph = 0.0
        for i in range(s0, min(s0 + int(0.3 * SR), n)):
            t = (i - s0) / SR; ph += 2 * math.pi * (45 + 75 * math.exp(-t * 30)) / SR
            v = 0.32 * math.exp(-t * 11) * math.sin(ph); add(i, v, v)
        h0 = int((k + 0.5) * beat * SR)
        for i in range(h0, min(h0 + int(0.04 * SR), n)):
            v = 0.03 * math.exp(-(i - h0) / SR * 120) * (rnd.random() * 2 - 1); add(i, v * 0.8, v)
    peak = max(max(abs(x) for x in L), max(abs(x) for x in R)); g = 0.85 / peak
    return [(l * g, r * g) for l, r in zip(L, R)]

def compose(pid, length_s):
    d = f"{ROOT}/audio/music"; os.makedirs(d, exist_ok=True); raw = f"{d}/{pid}.raw.wav"
    with wave.open(raw, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(b"".join(struct.pack("<hh", int(l * 32767), int(r * 32767)) for l, r in synth(length_s)))
    fade = f"afade=t=in:d=0.4,afade=t=out:st={length_s - 2.0:.2f}:d=2.0"
    subprocess.run([FF, "-hide_banner", "-loglevel", "error", "-y", "-i", raw, "-af", fade, "-ar", "48000", "-c:a", "pcm_s24le", f"{d}/{pid}.wav"], check=True)
    os.remove(raw)
    json.dump({"pid": pid, "length_s": length_s, "bpm": BPM, "chords": "C G Am F", "fade": fade, "source": "local synth, audio/music.py"}, open(f"{d}/{pid}.json", "w"), indent=1)
    print(pid, "ok", f"{d}/{pid}.wav")

if __name__ == "__main__":
    compose(sys.argv[1], float(sys.argv[2]))
