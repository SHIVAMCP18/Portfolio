"""Original jewel-story SFX (numpy only). Usage: sfx_jewel.py <out_dir>
-> shimmer.wav (sparkle chime), whoosh.wav, thunder.wav, rain.wav, clink.wav"""
import sys, numpy as np, soundfile as sf
out = sys.argv[1]; SR = 44100; rng = np.random.default_rng(8)
def lp(x, a):
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)): acc += a * (x[i] - acc); y[i] = acc
    return y
# shimmer: cascade of high bell partials
d = 3.0; t = np.arange(int(d * SR)) / SR; s = np.zeros_like(t)
for k, f in enumerate([2093, 2637, 3136, 3951, 4186, 5274, 6272]):
    st = int(k * 0.07 * SR); x = t[: len(t) - st]
    s[st:] += np.sin(2 * np.pi * f * x) * np.exp(-x * 3.2) * (0.6 if k % 2 else 1)
sf.write(f"{out}/shimmer.wav", (s / np.abs(s).max() * 0.5).astype(np.float32), SR)
# whoosh: band-swept noise
d = 1.4; n = int(d * SR); t = np.arange(n) / SR
nz = rng.normal(0, 1, n); a = 0.02 + 0.25 * np.sin(np.pi * t / d) ** 2
y = np.empty(n); acc = 0.0
for i in range(n): acc += a[i] * (nz[i] - acc); y[i] = acc
y *= np.sin(np.pi * t / d) ** 1.5
sf.write(f"{out}/whoosh.wav", (y / np.abs(y).max() * 0.6).astype(np.float32), SR)
# thunder: low rumble with crack
d = 6.0; n = int(d * SR); t = np.arange(n) / SR
r = lp(rng.normal(0, 1, n), 0.01) * np.exp(-t / 2.2); crack = lp(rng.normal(0, 1, n), 0.3) * np.exp(-t / 0.15)
th = r / np.abs(r).max() + 0.5 * crack / np.abs(crack).max()
sf.write(f"{out}/thunder.wav", (th / np.abs(th).max() * 0.8).astype(np.float32), SR)
# rain: 30 s hiss with droplets
d = 30; n = d * SR; rn = lp(rng.normal(0, 1, n), 0.35) * 0.4
for k in rng.integers(0, n - 2000, 1500): rn[k:k + 400] += rng.normal(0, 1, 400) * np.exp(-np.arange(400) / 60) * 0.6
fade = SR * 2; rn[:fade] *= np.linspace(0, 1, fade); rn[-fade:] *= np.linspace(1, 0, fade)
sf.write(f"{out}/rain.wav", (rn / np.abs(rn).max() * 0.5).astype(np.float32), SR)
# clink: coins / jewels
d = 2.0; n = int(d * SR); t = np.arange(n) / SR; c = np.zeros(n)
for k in range(9):
    st = int(rng.uniform(0, 1.2) * SR); x = t[: n - st]; f = rng.uniform(2500, 5200)
    c[st:] += np.sin(2 * np.pi * f * x) * np.exp(-x * 18) + 0.5 * np.sin(2 * np.pi * f * 2.7 * x) * np.exp(-x * 30)
sf.write(f"{out}/clink.wav", (c / np.abs(c).max() * 0.5).astype(np.float32), SR)
print("jewel sfx ok")
