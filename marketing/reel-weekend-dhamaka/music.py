"""
Original upbeat track for the Weekend Dhamaka reel: 96 BPM, 8 bars (20 s), synthesized from scratch,
so there's no licensing question when it runs as a paid ad. Every bar line is a scene change in the
video, and each one gets an impact hit. Writes music.wav (44.1 kHz, 16-bit stereo).

Run: python3 music.py
"""
import math, random, struct, wave

SR = 44100
BPM = 96
BEAT = 60 / BPM
BAR = 4 * BEAT
BARS = 8
LEN = BARS * BAR  # 20.0 s
N = int(LEN * SR)
random.seed(7)

L = [0.0] * N
R = [0.0] * N


def add(start, samples, gain=1.0, pan=0.0):
    i0 = int(start * SR)
    gl, gr = gain * (1 - max(0, pan)), gain * (1 + min(0, pan))
    for k, v in enumerate(samples):
        i = i0 + k
        if 0 <= i < N:
            L[i] += v * gl
            R[i] += v * gr


def kick(punch=1.0):
    out, ph = [], 0.0
    for k in range(int(0.32 * SR)):
        t = k / SR
        f = 45 + 110 * math.exp(-t * 28)
        ph += 2 * math.pi * f / SR
        out.append(math.sin(ph) * math.exp(-t * 9) * punch + (0.6 * math.exp(-t * 400) * random.uniform(-1, 1) if t < 0.004 else 0))
    return out


def noise_burst(dur, decay, hp=0.0):
    out, prev, lp = [], 0.0, 0.0
    for k in range(int(dur * SR)):
        t = k / SR
        n = random.uniform(-1, 1)
        hpv = n - prev  # crude high-pass: brighter
        prev = n
        v = n * (1 - hp) + hpv * hp
        out.append(v * math.exp(-t * decay))
    return out


def clap():
    out = [0.0] * int(0.25 * SR)
    for off in (0, 0.011, 0.022):  # three quick hits make a clap
        b = noise_burst(0.2, 30, 0.7)
        o = int(off * SR)
        for k, v in enumerate(b):
            if o + k < len(out):
                out[o + k] += v * (0.6 if off < 0.02 else 1.0)
    return out


def saw(f, dur, decay, cutoff=0.15, detune=0.0):
    out, p1, p2, lp = [], 0.0, 0.0, 0.0
    for k in range(int(dur * SR)):
        t = k / SR
        p1 = (p1 + f / SR) % 1
        p2 = (p2 + f * (1 + detune) / SR) % 1
        v = (2 * p1 - 1) + (2 * p2 - 1 if detune else 0)
        c = cutoff * (0.35 + 0.65 * math.exp(-t * 6))  # filter opens on the attack, closes as it decays
        lp += c * (v - lp)
        out.append(lp * math.exp(-t * decay))
    return out


def riser(dur):
    out, lp = [], 0.0
    for k in range(int(dur * SR)):
        x = k / (dur * SR)
        n = random.uniform(-1, 1)
        lp += (0.02 + 0.5 * x * x) * (n - lp)
        out.append(lp * x * x * 1.6)
    return out


def impact():
    # A deep "boom" (low-passed noise) plus a hard kick; a short bright splash on top for the cut.
    out, lp = [], 0.0
    k = kick(1.3)
    for i in range(int(0.9 * SR)):
        t = i / SR
        lp += 0.04 * (random.uniform(-1, 1) - lp)
        splash = random.uniform(-1, 1) * 0.25 * math.exp(-t * 26)
        out.append(lp * 2.2 * math.exp(-t * 4.5) + splash + (k[i] if i < len(k) else 0))
    return out


hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# A minor pop progression, one chord per bar: Am F C G | Am F C G
roots = [57, 53, 48, 55, 57, 53, 48, 55]
arp = [0, 7, 12, 15, 12, 7, 15, 19]  # root, fifth, octave, minor third above: the hook motif
major = {53, 48, 55}

KICK, CLAP, HAT = kick(), clap(), noise_burst(0.05, 90, 0.95)
OPEN_HAT = noise_burst(0.18, 22, 0.95)

for bar in range(BARS):
    t0 = bar * BAR
    root = roots[bar]
    third = 4 if root in major else 3
    notes = [0, 7, 12, 12 + third, 12, 7, 12 + third, 19]
    add(t0, impact(), 0.55 if bar in (0, 1, 7) else 0.3)
    for b in range(4):
        tb = t0 + b * BEAT
        add(tb, KICK, 0.95)
        if b in (1, 3):
            add(tb, CLAP, 0.42, pan=0.05)
        add(tb + BEAT / 2, OPEN_HAT if b == 3 else HAT, 0.15, pan=0.3)
        for q in (0.25, 0.75):
            add(tb + q * BEAT, HAT, 0.06, pan=-0.3)
        # Offbeat bass, sidechained feel: it sits between the kicks.
        add(tb + BEAT / 2, saw(hz(root - 24), BEAT / 2, 7, 0.08, 0.004), 0.42)
    # 16th-note pluck arpeggio: the catchy part. Bar 2 (the "DHAMAKA" slam) drops it for a breath.
    if bar != 1:
        for s in range(16):
            n = root + notes[s % 8]
            add(t0 + s * BEAT / 4, saw(hz(n), BEAT / 4 * 1.6, 11, 0.22, 0.006), 0.16, pan=(-0.35 if s % 2 else 0.35))
    # Chord pad under everything.
    for iv in (0, third, 7):
        add(t0, saw(hz(root + iv), BAR, 0.9, 0.03, 0.01), 0.10)

# A riser into the call to action, then a stop on the last beat for punch.
add(6 * BAR + 2 * BEAT, riser(2 * BEAT), 0.25)

# Master: gentle glue, soft clip, fade the last 300 ms.
peak = max(max(abs(x) for x in L), max(abs(x) for x in R)) or 1
frames = bytearray()
for i in range(N):
    fade = min(1.0, (N - i) / (0.3 * SR), i / (0.004 * SR) + 0.0001)
    l = math.tanh(1.6 * L[i] / peak) * 0.89 * fade
    r = math.tanh(1.6 * R[i] / peak) * 0.89 * fade
    frames += struct.pack("<hh", int(l * 32767), int(r * 32767))

with wave.open("music.wav", "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(bytes(frames))
print(f"music.wav: {LEN:.2f}s at {BPM} BPM")
