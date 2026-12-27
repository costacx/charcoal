"""Small synthesised effects: pop, thud, whoosh, scratch, bell, chime, tick, wave, blip, ring, step, rub, cello, bow.
   An event is [second, kind, volume]. cello (short) and bow (long) need a note: [second, 'cello', volume, 45] is a low A."""
import numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 44100
def band(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def tone(f, d, k, h=(1,)): t = np.arange(int(d * SR)) / SR; return sum(a * np.sin(2 * np.pi * f * (i + 1) * t) for i, a in enumerate(h)) * np.exp(-t * k) * np.minimum(1, t * 400)
def make(kind, g, note=60):
    N = lambda d: g.standard_normal(int(d * SR)); T = lambda d: np.arange(int(d * SR)) / SR; arc = lambda d: np.sin(np.pi * T(d) / d)
    if kind in ('cello', 'bow'):
        d = .42 if kind == 'cello' else 3.2; f = 440 * 2 ** ((note - 69) / 12); t = T(d); p = 2 * np.pi * np.cumsum(f * (1 + (.004 if kind == 'bow' else 0) * np.sin(2 * np.pi * 5.2 * t))) / SR
        y = sum(np.sin(p * k) / k * (1.4 if k in (2, 3) else 1) for k in range(1, 14)) + .12 * band(N(d), 900, 3200)[:len(t)]; y = sosfilt(butter(2, 1900, 'low', fs=SR, output='sos'), y); return .3 * y * np.minimum(1, t * (60 if kind == 'cello' else 3)) * (np.exp(-t * 7) if kind == 'cello' else np.minimum(1, (d - t) * 1.2))
    if kind == 'step': return .7 * band(N(.12), 70, 420) * np.exp(-T(.12) * 34) + .12 * band(N(.12), 1500, 5000) * np.exp(-T(.12) * 50)
    if kind == 'rub': return .8 * band(N(.8), 700, 3400) * arc(.8) ** .7 * (.55 + .45 * np.sin(T(.8) * 46))
    if kind == 'thud': t = T(.3); return np.sin(2 * np.pi * np.cumsum(55 + 90 * np.exp(-t * 30)) / SR) * np.exp(-t * 16)
    if kind == 'whoosh': return 1.3 * band(N(.7), 250, 1400) * arc(.7) ** 2
    if kind == 'scratch': return .9 * band(N(.35), 1500, 5000) * arc(.35) * (.5 + .5 * np.sin(T(.35) * 150))
    if kind == 'bell': return .5 * tone(660, 1.4, 3.2, (1, .5, .2, .25))
    if kind == 'chime':
        y = np.zeros(int(1.6 * SR))
        for i, f in enumerate((523, 659, 784, 1047)): s = .3 * tone(f, 1., 4, (1, .3)); j = int(i * .11 * SR); y[j:j + len(s)] += s
        return y
    if kind == 'tick': return .5 * band(N(.05), 1800, 6000) * np.exp(-T(.05) * 90)
    if kind == 'wave': return 1.2 * band(N(2.2), 200, 1100) * arc(2.2) ** 2
    if kind == 'blip': t = T(.14); return .28 * np.sign(np.sin(2 * np.pi * np.where(t < .06, 880, 1320) * t)) * np.exp(-t * 12)
    if kind == 'ring': t = T(.8); return .4 * (np.sin(2 * np.pi * 880 * t) + np.sin(2 * np.pi * 1108 * t)) * (np.sin(2 * np.pi * 22 * t) > 0) * arc(.8)
    t = T(.12); return .6 * np.sin(2 * np.pi * np.cumsum(280 + 450 * t / .12) / SR) * np.exp(-t * 36) * np.minimum(1, t * 600)
def mix(events, dur, out, level=.8):
    g = np.random.default_rng(3); y = np.zeros(int(dur * SR))
    for e in events:
        s = make(e[1], g, *e[3:4]) * (e[2] if len(e) > 2 else 1); i = int(e[0] * SR); s = s[:max(0, len(y) - i)]; y[i:i + len(s)] += s
    y = y / max(1e-6, abs(y).max()) * level; k = int(.15 * SR); y[-k:] *= np.linspace(1, 0, k)
    with wave.open(out, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype('<i2').tobytes())
