"""Synthesize royalty-free sound effects into public/sfx/*.wav (no downloads needed)."""
import os
import wave
import numpy as np

SR = 48000
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)


def t(sec):
    return np.linspace(0, sec, int(SR * sec), endpoint=False)


def env(n, attack=0.005, release=0.1, sec=None):
    a = int(SR * attack)
    e = np.ones(n)
    e[:a] = np.linspace(0, 1, a)
    r = int(SR * release)
    e[-r:] *= np.linspace(1, 0, r) ** 2
    return e


def lowpass(x, cutoff):
    """One-pole low-pass with per-sample (array) cutoff in Hz."""
    cutoff = np.broadcast_to(cutoff, x.shape)
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.zeros_like(x)
    prev = 0.0
    for i in range(len(x)):
        prev = (1 - a[i]) * x[i] + a[i] * prev
        y[i] = prev
    return y


def save(name, x, gain=0.8):
    x = x / (np.max(np.abs(x)) + 1e-9) * gain
    data = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    stereo = np.repeat(data[:, None], 2, axis=1)
    with wave.open(os.path.join(OUT, f"{name}.wav"), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(stereo.tobytes())
    print("wrote", name)


# Whoosh: noise through a sweeping low-pass, swelling in and out
tt = t(0.45)
noise = rng.standard_normal(len(tt))
sweep = 300 + 5000 * np.sin(np.pi * tt / tt[-1]) ** 2
w = lowpass(noise, sweep) - lowpass(noise, sweep * 0.25)
save("whoosh", w * np.sin(np.pi * tt / tt[-1]) ** 1.5, 0.7)

# Pop: quick sine with fast pitch drop
tt = t(0.12)
f = 900 * np.exp(-tt * 25) + 250
pop = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 40)
save("pop", pop, 0.8)

# Ding: bell-ish harmonics
tt = t(1.0)
ding = sum(a * np.sin(2 * np.pi * fr * tt) * np.exp(-tt * dk)
           for fr, a, dk in [(1318, 1, 4), (2637, .5, 6), (3951, .25, 9), (1976, .3, 5)])
save("ding", ding * env(len(tt), 0.002, 0.2), 0.6)

# Click / tick (for text type-on)
tt = t(0.03)
save("click", rng.standard_normal(len(tt)) * np.exp(-tt * 300), 0.5)

# Impact / boom: sub drop + noise burst
tt = t(0.8)
f = 120 * np.exp(-tt * 6) + 40
boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 5)
boom += lowpass(rng.standard_normal(len(tt)), 1500) * np.exp(-tt * 25) * 0.6
save("impact", boom, 0.85)

# Riser: rising noise + tone for build-ups before hook / CTA
tt = t(1.2)
rise = lowpass(rng.standard_normal(len(tt)), 200 + 6000 * (tt / tt[-1]) ** 2)
rise += 0.3 * np.sin(2 * np.pi * np.cumsum(200 + 800 * (tt / tt[-1]) ** 2) / SR)
save("riser", rise * (tt / tt[-1]) ** 2 * env(len(tt), 0.01, 0.05), 0.6)

# Cash / sparkle: short arpeggio (good for prices, results)
notes = [1568, 2093, 2637, 3136]
parts = []
for fr in notes:
    tt = t(0.09)
    parts.append(np.sin(2 * np.pi * fr * tt) * np.exp(-tt * 20))
save("sparkle", np.concatenate(parts + [np.zeros(int(SR * 0.2))]), 0.55)

# Boing: cartoon spring (pitch wobble), for comedic beats
tt = t(0.7)
f = 180 + 120 * np.sin(2 * np.pi * 9 * tt) * np.exp(-tt * 3) + 140 * tt
boing = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 4)
save("boing", boing * env(len(tt), 0.003, 0.15), 0.7)
