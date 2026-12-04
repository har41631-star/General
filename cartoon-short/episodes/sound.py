"""Shared sound engine for the Synaptic Recall episodes (same instruments, SFX and mix as grades/audio.py).

A cue script (episodes/epN/cues.py) does:  import sound as K; K.init(<ep dir>); ...place music + SFX...; K.mix()
Times come from <ep dir>/voice/timeline.json via K.S / K.E / K.W (line start / end / word start).
"""
import json, os, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "audio"))
from dsp import SR, ns, tt, rng, dbg, lp, hp, bp, pan, st, place, fades, widen, make_ir, convolve_st, integrated, true_peak, read_wav, write_wav, phase, modal, colored  # noqa: E402,F401
import instruments as I  # noqa: E402
import sfx_gen as G  # noqa: E402

F = I.m2f
EP = TL = LN = None
DUR = N = 0
music = sfx = None
R = rng(7)


def init(ep_dir, seed=7):
    global EP, TL, LN, DUR, N, music, sfx, R
    EP = ep_dir
    TL = json.load(open(os.path.join(ep_dir, "voice", "timeline.json")))
    LN = {l["id"]: l for l in TL["lines"]}
    DUR = TL["frames"] / 30
    N = ns(DUR)
    music = np.zeros((2, N)); sfx = np.zeros((2, N))
    R = rng(seed)


def S(i): return LN[i]["s"]
def E(i): return LN[i]["e"]
def W(i, k): return LN[i]["words"][min(k, len(LN[i]["words"]) - 1)]["s"]


def m(x, t, g=0.0, p=0.0):
    place(music, pan(x, p) if np.ndim(x) == 1 else x, t, dbg(g))


def s(x, t, g=0.0, p=0.0):
    place(sfx, pan(x, p) if np.ndim(x) == 1 else x, t, dbg(g))

# ================================================================ score
CH = {  # chord tones (midi) for comping, root for the bass
    "F": ([65, 69, 72], 41), "Bb": ([65, 70, 74], 46), "C": ([64, 67, 72], 48), "C7": ([64, 70, 72], 48), "Dm": ([65, 69, 74], 50),
    "Gm": ([67, 70, 74], 43), "Am": ([64, 69, 72], 45), "A7": ([61, 64, 67], 45), "E": ([64, 68, 71], 40), "Eb": ([67, 70, 75], 51),
}


def groove(t0, t1, prog, bpm, vel=0.6, swing=0.0, comp=True, bassv=0.8, brush=True, beats=4, mel=None, mel_inst="glock", stop_at=None):
    """pizzicato bass on 1/3, chord stabs on 2/4 (or off-beats), soft brushes; prog = chords per bar, looped"""
    q = 60.0 / bpm
    bar = 0
    t = t0
    while t < t1 - 0.05:
        ch = prog[bar % len(prog)]
        tones, root = CH[ch]
        for b in range(beats):
            tb = t + b * q + (swing * q if b % 2 else 0)
            if tb >= t1 or (stop_at and stop_at[0] <= tb < stop_at[1]):
                continue
            if b % 2 == 0:
                m(I.pluck(F(root + (0 if b == 0 else 7)), 0.85 * bassv, R, dur=0.7, bright=0.3), tb, -2, -0.15)
            elif comp:
                for k, n in enumerate(tones):
                    m(I.pluck(F(n), 0.45 * vel, R, dur=0.45, bright=0.7), tb + 0.008 * k, -6, 0.25 - 0.2 * k)
            if brush:
                m(I.brush(0.55 if b % 2 else 0.35, R, swish=(b % 2 == 1)), tb, -12, 0.3)
        if mel:
            for (beat, length, note) in mel(bar):
                tb = t + beat * q
                if t0 <= tb < t1 and not (stop_at and stop_at[0] <= tb < stop_at[1]):
                    x = {"glock": lambda f: I.glock(f, 0.6, R, dur=1.2), "mbox": lambda f: I.musicbox(f, 0.6, R, dur=1.2),
                         "vibes": lambda f: I.vibes(f, 0.55, R, dur=max(0.6, length * q + 0.4))}[mel_inst](F(note))
                    m(x, tb, -7, -0.2)
        t += beats * q
        bar += 1


def padsec(t0, t1, chords, vel=0.45, g=-8, warm=900):
    seg = (t1 - t0) / len(chords)
    for i, ch in enumerate(chords):
        tones, root = CH[ch]
        m(I.pad([F(n - 12) for n in tones] + [F(root)], seg + 0.2, vel, R, att=0.4, rel=0.8, warm=warm), t0 + i * seg, g)


def arp(t0, notes, step, inst="mbox", g=-6, p=0.0):
    for i, n in enumerate(notes):
        x = I.musicbox(F(n), 0.6, R, dur=1.0) if inst == "mbox" else I.glock(F(n), 0.6, R, dur=1.0) if inst == "glock" else I.vibes(F(n), 0.5, R, dur=1.0)
        m(x, t0 + i * step, g, p)





# ================================================================ SFX
def blip(f0=600, f1=1400, dur=0.12, vel=1.0):
    t = tt(dur)
    f = f0 + (f1 - f0) * np.sqrt(np.clip(t / dur, 0, 1))
    return fades(np.sin(phase(f)) * np.exp(-t / (dur * 0.5)) * vel, 0.001, 0.02)


def boing(dur=0.6, f=220):
    t = tt(dur)
    fr = f * (1 + 0.5 * np.exp(-t / 0.08)) * (1 + 0.06 * np.sin(2 * np.pi * 18 * t) * np.exp(-t / 0.3))
    return fades(np.sin(phase(fr)) * np.exp(-t / 0.22), 0.001, 0.05)


def tick(vel=1.0, f=2600):
    t = tt(0.05)
    return modal(0.05, [(f, 1.0, 0.006), (f * 1.7, 0.5, 0.004)], R) * vel + bp(R.standard_normal(len(t)), 2000, 7000) * np.exp(-t / 0.002) * 0.3 * vel


def marker(dur=0.22):
    t = tt(dur)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.8
    return bp(R.standard_normal(len(t)), 1800, 6500) * e * 0.5 + np.sin(phase(1100 + 300 * t)) * e * 0.04


def scribble(dur=0.6):
    t = tt(dur)
    e = (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t + 1.0) ** 2) * np.minimum(1, t / 0.02) * np.minimum(1, (dur - t) / 0.05)
    return bp(R.standard_normal(len(t)), 2500, 8000) * e * 0.35


def drip():
    t = tt(0.18)
    return np.sin(phase(1300 - 3000 * t)) * np.exp(-t / 0.04) * 0.6


def chime(notes, step=0.07, g=0.6):
    out = np.zeros(ns(step * len(notes) + 1.2))
    for i, n in enumerate(notes):
        x = I.glock(F(n), g, R, dur=1.0)
        out[ns(i * step): ns(i * step) + len(x)] += x[: len(out) - ns(i * step)]
    return out


def card_pop(t):
    s(blip(500, 1200, 0.1), t, -10)
    s(G.whoosh(0.25, R, peak=0.08, f_lo=900, f_hi=3500, tail=0.08), t - 0.05, -14)


def card_flip(t, correct=True):
    s(G.whoosh(0.18, R, peak=0.06, f_lo=1500, f_hi=4500, tail=0.05), t - 0.06, -12)
    if correct:
        s(chime([84, 91], 0.08), t + 0.1, -8)


def whoosh_cut(t, g=-12):
    s(G.whoosh(0.5, R, peak=0.3, tail=0.12), t - 0.3, g)



# ================================================================ mix
def _read_voice():
    x, sr = read_wav(os.path.join(EP, "voice", "voice.wav"))
    assert sr == SR, sr
    v = x[0] if x.shape[0] == 1 else x.mean(0)
    out = np.zeros(N)
    out[: min(N, len(v))] = v[:N]
    return st(out)


def duck_env():
    """music dips -3 dB under speech (keyed from the word times, 70 ms attack / 450 ms release)"""
    g = np.zeros(N)
    for l in TL["lines"]:
        a, b = ns(l["s"] - 0.08), ns(l["e"] + 0.12)
        g[max(0, a):min(N, b)] = 1
    k = np.exp(-np.arange(ns(0.45)) / ns(0.12))
    from scipy.signal import fftconvolve
    sm = np.clip(fftconvolve(g, k / k.sum(), mode="same"), 0, 1)
    return dbg(-3.0 * sm)



def mix(music_lu=-10.0, sfx_lu=-12.0):
    global music, sfx
    voice = _read_voice()
    ir = make_ir(0.9, 3)
    music_w = convolve_st(music, ir) * 0.25 + music
    sfx_w = convolve_st(sfx, ir) * 0.15 + sfx
    music_w = music_w[:, :N] * duck_env()[None, :]
    sfx_w = sfx_w[:, :N]
    # levels relative to the voice (LU): music sits ~10 LU under, SFX ~12 under (the -6 dB SFX rule)
    lv = integrated(voice)
    music_w *= dbg((lv + music_lu) - integrated(music_w))
    sfx_w *= dbg((lv + sfx_lu) - integrated(sfx_w))
    mix = voice + music_w + sfx_w
    mix *= dbg(-15.0 - integrated(mix))
    # look-ahead peak limiter to -1.2 dBFS (4x oversampled peak estimate)
    from scipy.signal import resample_poly
    ceil = dbg(-1.4)
    pk = np.abs(resample_poly(mix, 4, 1, axis=1)).max(0).reshape(-1, 4).max(1)[:N]
    need = np.minimum(1.0, ceil / np.maximum(pk, 1e-9))
    from scipy.ndimage import minimum_filter1d, uniform_filter1d
    g = minimum_filter1d(need, ns(0.006))
    g = uniform_filter1d(g, ns(0.004))
    g = np.minimum(g, minimum_filter1d(need, ns(0.002)))
    mix *= g[None, :]
    fade = np.ones(N); fade[-ns(0.8):] = np.linspace(1, 0, ns(0.8)) ** 2
    mix *= fade[None, :]
    od = os.path.join(EP, "audio")
    os.makedirs(od, exist_ok=True)
    write_wav(os.path.join(od, "mix.wav"), mix)
    write_wav(os.path.join(od, "stem_music.wav"), music_w)
    write_wav(os.path.join(od, "stem_sfx.wav"), sfx_w)
    write_wav(os.path.join(od, "mix_novoice.wav"), (music_w + sfx_w) * dbg(-15.0 - integrated(mix * 0 + voice + music_w + sfx_w)) * g[None, :] * fade[None, :])
    print(f"mix {N / SR:.2f} s  I {integrated(mix):.1f} LUFS  TP {true_peak(mix):.1f} dBTP  "
          f"voice {integrated(voice):.1f}  music {integrated(music_w):.1f}  sfx {integrated(sfx_w):.1f}")

