"""Builds the original (royalty-free, Content ID-safe) sound for the ad videos.

    python marketing/src/make_audio.py

Writes marketing/audio/builtin/*.wav:
  music-promo.wav  30 s upbeat bed, arranged to the promo's scenes
  music-short.wav  15 s version for the 15 s ads
  whoosh, pop, impact, carpass, ding, shimmer, tick  sound effects

Any file with the same name dropped into marketing/audio/ (mp3/wav/ogg/m4a, e.g. from Pixabay)
is used instead of the built-in one. See marketing/audio/README.md.
"""

from pathlib import Path

import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
OUT = Path(__file__).resolve().parents[1] / "audio" / "builtin"
rng = np.random.default_rng(7)


def t_axis(dur):
    return np.arange(int(dur * SR)) / SR


def write(name, x, peak=0.89):
    x = np.asarray(x, dtype=np.float64)
    if x.ndim == 1:
        x = np.stack([x, x], axis=1)
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    OUT.mkdir(parents=True, exist_ok=True)
    wavfile.write(OUT / f"{name}.wav", SR, (x * 32767).astype(np.int16))


def bandpass(x, lo, hi, order=2):
    sos = signal.butter(order, [lo, hi], btype="band", fs=SR, output="sos")
    return signal.sosfilt(sos, x)


def highpass(x, f, order=2):
    return signal.sosfilt(signal.butter(order, f, btype="high", fs=SR, output="sos"), x)


def lowpass(x, f, order=2):
    return signal.sosfilt(signal.butter(order, f, btype="low", fs=SR, output="sos"), x)


def sweep_filter(noise, f0, f1, q=1.2, block=256):
    """Band-pass noise with a centre frequency that glides from f0 to f1 (log)."""
    out = np.zeros_like(noise)
    n = len(noise)
    zi = None
    for i in range(0, n, block):
        frac = i / n
        fc = f0 * (f1 / f0) ** frac
        bw = fc / q
        lo, hi = max(30, fc - bw / 2), min(SR / 2 - 100, fc + bw / 2)
        sos = signal.butter(2, [lo, hi], btype="band", fs=SR, output="sos")
        if zi is None:
            zi = signal.sosfilt_zi(sos) * 0
        out[i:i + block], zi = signal.sosfilt(sos, noise[i:i + block], zi=zi)
    return out


def stereo_pan(x, start=-0.8, end=0.8):
    p = np.linspace(start, end, len(x))
    l, r = np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)
    return np.stack([x * l, x * r], axis=1)


# ── Sound effects ────────────────────────────────────────────────────────────
def whoosh(dur=0.75):
    t = t_axis(dur)
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 2.2
    x = sweep_filter(rng.standard_normal(len(t)), 300, 4500, q=1.0) * env
    return stereo_pan(x, -0.7, 0.7)


def pop(dur=0.14):
    t = t_axis(dur)
    f = 900 * np.exp(-t * 28) + 380
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 38)
    x += 0.25 * highpass(rng.standard_normal(len(t)), 3000) * np.exp(-t * 160)
    return x


def tick(dur=0.06):
    t = t_axis(dur)
    return np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 120) + 0.3 * highpass(rng.standard_normal(len(t)), 5000) * np.exp(-t * 300)


def impact(dur=1.6):
    t = t_axis(dur)
    f = 120 * np.exp(-t * 6) + 42
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.8)
    crack = bandpass(rng.standard_normal(len(t)), 800, 6000) * np.exp(-t * 18)
    tail = lowpass(rng.standard_normal(len(t)), 1200) * np.exp(-t * 3.5) * 0.25
    return boom * 1.0 + crack * 0.35 + tail


def carpass(dur=1.5):
    """A car driving past: engine hum with a Doppler drop and a tyre/air rush, panned right to left."""
    t = t_axis(dur)
    mid = 0.62
    closeness = 1 / (1 + ((t - mid) / 0.22) ** 2)  # loudest as it passes
    doppler = np.where(t < mid, 1.12, 0.88) + 0.0 * t
    doppler = signal.savgol_filter(doppler, 4001, 2)
    f = 95 * doppler
    phase = 2 * np.pi * np.cumsum(f) / SR
    engine = sum(np.sin(k * phase) / k for k in range(1, 8))
    engine = lowpass(engine, 900)
    rush = sweep_filter(rng.standard_normal(len(t)), 900, 500, q=0.7)
    x = (engine * 0.6 + rush * 0.9) * closeness
    return stereo_pan(x, 0.9, -0.9)


def ding(dur=1.1):
    t = t_axis(dur)
    x = np.zeros_like(t)
    for f, d, a, at in [(1318.5, 3.5, 1.0, 0.0), (1975.5, 4.5, 0.6, 0.0), (1760.0, 4.0, 0.8, 0.11), (2637.0, 6.0, 0.35, 0.11)]:
        tt = np.clip(t - at, 0, None)
        x += a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) * (t >= at)
    return x


def shimmer(dur=1.8):
    t = t_axis(dur)
    x = np.zeros_like(t)
    notes = [1046.5, 1318.5, 1568.0, 2093.0, 2637.0, 3136.0]
    for i, f in enumerate(notes):
        at = i * 0.07
        tt = np.clip(t - at, 0, None)
        x += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 2.6) * (t >= at) * (0.9 - i * 0.08)
    air = highpass(rng.standard_normal(len(t)), 6000) * np.exp(-t * 3) * 0.12
    x = x + air
    l = x + 0.35 * np.roll(x, int(0.013 * SR))
    r = x + 0.35 * np.roll(x, int(0.021 * SR))
    return np.stack([l, r], axis=1)


# ── Music ────────────────────────────────────────────────────────────────────
BPM = 120
BEAT = 60 / BPM
# C – G – Am – F, one chord per bar (2 s at 120 BPM)
CHORDS = [
    (48, [60, 64, 67, 72]),  # C
    (43, [59, 62, 67, 71]),  # G
    (45, [60, 64, 69, 72]),  # Am
    (41, [60, 65, 69, 72]),  # F
]


def midi(n):
    return 440 * 2 ** ((n - 69) / 12)


def place(buf, x, at):
    i = int(at * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(x))
    buf[i:j] += x[: j - i]


def kick():
    t = t_axis(0.35)
    f = 140 * np.exp(-t * 30) + 48
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def clap():
    t = t_axis(0.25)
    n = bandpass(rng.standard_normal(len(t)), 900, 4000)
    env = np.exp(-t * 22) + 0.6 * np.exp(-np.clip(t - 0.012, 0, None) * 30) * (t > 0.012)
    return n * env * 0.8


def hat(open_=False):
    t = t_axis(0.18 if open_ else 0.05)
    return highpass(rng.standard_normal(len(t)), 7000) * np.exp(-t * (14 if open_ else 70)) * 0.35


def pluck(f, dur=0.32):
    t = t_axis(dur)
    x = sum(np.sin(2 * np.pi * f * k * t) / k ** 1.6 for k in range(1, 6))
    return x * np.exp(-t * 11) * 0.22


def bass_note(f, dur):
    t = t_axis(dur)
    x = sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 6))
    x = lowpass(x, 600)
    env = np.minimum(1, t / 0.01) * np.exp(-t * 3)
    return x * env * 0.5


def pad(freqs, dur):
    t = t_axis(dur)
    x = sum(np.sin(2 * np.pi * f * t + i) + 0.5 * np.sin(2 * np.pi * f * 1.003 * t) for i, f in enumerate(freqs))
    env = np.minimum(1, t / 0.4) * np.minimum(1, (dur - t) / 0.4)
    return lowpass(x, 2500) * env * 0.05


def music(dur, sections):
    """sections: list of (start, end, kind), kind in intro | full | break | outro."""
    n = int(dur * SR)
    drums, bass, keys, pads = (np.zeros(n) for _ in range(4))
    pump = np.ones(n)  # side-chain style ducking on every kick
    kind_at = lambda s: next((k for a, b, k in sections if a <= s < b), "outro")

    bars = int(np.ceil(dur / (4 * BEAT)))
    for bar in range(bars):
        root, notes = CHORDS[bar % 4]
        bar_t = bar * 4 * BEAT
        pads_freqs = [midi(m) for m in notes[:3]]
        place(pads, pad(pads_freqs, 4 * BEAT + 0.4), bar_t)
        for step in range(16):  # 16th notes
            s = bar_t + step * BEAT / 4
            if s >= dur:
                break
            kind = kind_at(s)
            beat_pos = step % 4 == 0
            if kind == "full" and beat_pos:
                place(drums, kick(), s)
                i = int(s * SR)
                k = np.linspace(0.35, 1, int(0.22 * SR))
                pump[i:i + len(k)] = np.minimum(pump[i:i + len(k)], k[: len(pump[i:i + len(k)])])
            if kind == "full" and step in (4, 12):
                place(drums, clap(), s)
            if kind in ("full",) and step % 4 == 2:
                place(drums, hat(open_=True), s)
            if kind in ("full", "intro") and step % 2 == 1:
                place(drums, hat(), s)
            if kind == "break" and step in (8,):
                place(drums, kick() * 0.6, s)
            # arpeggio
            if kind in ("intro", "full", "break"):
                order = [0, 1, 2, 3, 2, 1, 2, 3]
                note = notes[order[step % 8]] + (12 if step % 8 >= 4 and kind == "full" else 0)
                place(keys, pluck(midi(note)) * (0.6 if kind == "break" else 1), s)
            # bass: driving 8ths in full, held root in break
            if kind == "full" and step % 2 == 0:
                place(bass, bass_note(midi(root), BEAT / 2), s)
            if kind == "break" and step == 0:
                place(bass, bass_note(midi(root), 4 * BEAT) * 0.8, s)

    # riser into every "full" section that follows a break or intro
    riser = np.zeros(n)
    for (a, b, k), (a2, _, k2) in zip(sections, sections[1:]):
        if k2 == "full" and k in ("break", "intro"):
            rd = min(1.5, b - a)
            t = t_axis(rd)
            x = sweep_filter(rng.standard_normal(len(t)), 400, 7000, q=1.5) * (t / rd) ** 2 * 0.5
            place(riser, x, a2 - rd)

    # final chord + reverb-ish tail at the outro
    out_start = next((a for a, b, k in sections if k == "outro"), dur)
    if out_start < dur:
        root, notes = CHORDS[0]
        ring = sum(pluck(midi(m), dur - out_start) * 1.6 for m in notes)
        place(keys, ring, out_start)
        place(bass, bass_note(midi(root), dur - out_start) * 1.2, out_start)

    keys_wet = keys + 0.35 * np.roll(keys, int(0.375 * SR)) + 0.18 * np.roll(keys, int(0.75 * SR))
    mix = drums * 1.0 + (bass * 0.9 + keys_wet * 0.8 + pads * 1.0) * pump + riser
    # stereo: keys/hat slightly wide
    l = mix + 0.08 * np.roll(keys_wet, 300)
    r = mix + 0.08 * np.roll(keys_wet, -300)
    st = np.stack([l, r], axis=1)
    # gentle fades
    fade = np.ones(n)
    fi, fo = int(0.05 * SR), int(1.2 * SR)
    fade[:fi] = np.linspace(0, 1, fi)
    fade[-fo:] = np.linspace(1, 0, fo)
    return st * fade[:, None]


if __name__ == "__main__":
    # Promo 30 s: hills/sightseeing build, break on "can't pick you up", drop on "We can.", outro on Thakur Ventures.
    write("music-promo", music(30, [(0, 4, "intro"), (4, 8, "full"), (8, 11.5, "break"), (11.5, 27.8, "full"), (27.8, 30, "outro")]))
    # 15 s ads: hook, break on the problem, drop on "Book a local Nandu cab", outro on the end card.
    write("music-short", music(15, [(0, 3.2, "intro"), (3.2, 6.5, "break"), (6.5, 13.5, "full"), (13.5, 15, "outro")]))
    for name, fn in [("whoosh", whoosh), ("pop", pop), ("tick", tick), ("impact", impact), ("carpass", carpass), ("ding", ding), ("shimmer", shimmer)]:
        write(name, fn())
    print("built-in audio written to", OUT)
