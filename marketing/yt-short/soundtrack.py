"""Synthesize the Short's soundtrack: a soft pad, a light pulse, the phone ring,
UI ticks on each event and whooshes on scene changes. Timings match short.html.

    python soundtrack.py out.wav
"""
import sys
import wave

import numpy as np

SR = 44100
DUR = 45.0
N = int(SR * DUR)
t = np.arange(N) / SR
out = np.zeros(N)


def note(f):
    return 440.0 * 2 ** ((f - 69) / 12)


def place(sig, at, gain=1.0):
    i = int(at * SR)
    j = min(N, i + len(sig))
    out[i:j] += sig[: j - i] * gain


def env(n, a, r):
    e = np.ones(n)
    ai, ri = int(a * SR), int(r * SR)
    e[:ai] = np.linspace(0, 1, ai)
    e[n - ri:] *= np.linspace(1, 0, ri)
    return e


# Pad: one chord per scene, warm detuned sines with a few soft harmonics
CHORDS = [
    (0.0, 4.6, [45, 52, 57, 60, 64]),     # Am  (hook, tension)
    (4.6, 8.6, [41, 53, 57, 60, 65]),     # F
    (8.6, 16.4, [48, 55, 60, 64, 67]),    # C
    (16.4, 21.2, [43, 55, 59, 62, 67]),   # G
    (21.2, 25.8, [45, 52, 57, 60, 64]),   # Am
    (25.8, 30.4, [41, 53, 57, 60, 65]),   # F
    (30.4, 35.2, [48, 55, 60, 64, 67]),   # C
    (35.2, 40.4, [43, 55, 59, 62, 69]),   # G
    (40.4, 45.0, [41, 53, 57, 60, 64, 72]),  # Fmaj7, resolving warm
]
for s, e, notes in CHORDS:
    n = int((e - s + 0.8) * SR)
    tt = np.arange(n) / SR
    sig = np.zeros(n)
    for m in notes:
        f = note(m)
        for det in (-0.12, 0.12):
            ff = f * 2 ** (det / 12)
            sig += np.sin(2 * np.pi * ff * tt) + 0.18 * np.sin(4 * np.pi * ff * tt)
    sig *= env(n, 0.6, 0.9) / len(notes)
    sig *= 0.85 + 0.15 * np.sin(2 * np.pi * 0.2 * tt)  # slow swell
    place(sig, max(0, s - 0.3), 0.11)

# Pulse: soft low thump on each beat once the story starts (100 BPM)
BEAT = 60 / 100
kick_n = int(0.35 * SR)
kt = np.arange(kick_n) / SR
kick = np.sin(2 * np.pi * (48 + 60 * np.exp(-kt * 30)) * kt) * np.exp(-kt * 11)
b = 4.6
while b < 40.2:
    place(kick, b, 0.22)
    b += BEAT

# Phone ring: North American two-tone ring, then a click when it's answered
ring_n = int(1.0 * SR)
rt = np.arange(ring_n) / SR
ring = (np.sin(2 * np.pi * 440 * rt) + np.sin(2 * np.pi * 480 * rt)) * env(ring_n, 0.02, 0.05) * (0.7 + 0.3 * np.sign(np.sin(2 * np.pi * 20 * rt)))
place(ring, 4.85, 0.09)
place(ring, 6.0, 0.09)


def tick(freq=1320, length=0.18):
    n = int(length * SR)
    tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * freq * tt) + 0.4 * np.sin(2 * np.pi * freq * 1.5 * tt)) * np.exp(-tt * 28)


for at, f in [(7.2, 1046), (16.15, 1318), (19.6, 1174), (20.95, 1318), (25.55, 1318),
              (29.1, 1174), (30.15, 1318), (33.8, 1174), (34.95, 1568),
              (36.2, 880), (36.7, 988), (37.2, 1046), (42.4, 1318)]:
    place(tick(f), at, 0.16)

# Whoosh: band-limited noise swell into each scene change
rng = np.random.default_rng(7)
for at in [4.6, 8.6, 16.4, 21.2, 25.8, 30.4, 35.2, 40.4]:
    n = int(0.7 * SR)
    noise = rng.standard_normal(n)
    k = np.ones(40) / 40  # crude low-pass
    noise = np.convolve(noise, k, mode="same")
    shape = np.sin(np.linspace(0, np.pi, n)) ** 2
    place(noise * shape, at - 0.45, 0.35)

# Master: fade in/out, normalise, gentle saturation
out *= np.clip(t / 0.4, 0, 1) * np.clip((DUR - t) / 1.5, 0, 1)
out = np.tanh(out / np.max(np.abs(out)) * 1.2) * 0.85
stereo = np.stack([out, out], axis=1)
pcm = (stereo * 32767).astype(np.int16)

with wave.open(sys.argv[1] if len(sys.argv) > 1 else "soundtrack.wav", "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
