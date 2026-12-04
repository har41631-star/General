"""EP3 sound: sleepy 2 a.m. lo-fi, clock ticks, a boing on "340", coffee, wobbly swimming words, a deflating slide
on "Fourteen?", the idea chime, upload swoosh, Dr. Synapse sparkle, a bustling heart-city theme (truck horns, oxygen
pops), a music-box lullaby at bedtime, a ticking 9 a.m. exam with a bright recall, and a happy ending."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import numpy as np
import sound as K
from sound import S, E, W, m, s, groove, padsec, arp, blip, boing, tick, chime, card_pop, card_flip, whoosh_cut, I, G, F, tt, phase, fades

K.init(os.path.dirname(os.path.abspath(__file__)))
R = K.R
END = S("end") - 0.3
STORY = W("u1", 9)
DOC = S("d1") - 0.35
CITY = S("c1") - 0.25


def slide(f0, f1, dur, g=-8, t0=0.0):
    t = tt(dur); f = f0 * (f1 / f0) ** (t / dur)
    s(fades(np.sin(phase(f)) * (0.6 + 0.4 * np.sin(2 * np.pi * 6 * t)) * np.exp(-t * 0.8) * 0.6, 0.005, 0.1), t0, g)


def honk(t0, f=440, g=-14, p=0.0):
    t = tt(0.16)
    x = np.sign(np.sin(phase(np.full(len(t), f)))) * 0.3 + np.sign(np.sin(phase(np.full(len(t), f * 1.26)))) * 0.25
    s(fades(K.lp(x, 2500) * np.minimum(1, t / 0.01), 0.002, 0.03), t0, g, p)


lofi = lambda bar: [(0, 1.5, 69), (2, 1, 72), (3, 1, 74)] if bar % 2 == 0 else [(0, 2, 72), (2, 2, 67)]
groove(0.1, S("p2") - 0.15, ["Am", "F", "C", "E"], 84, swing=0.12, mel=lofi, mel_inst="vibes", vel=0.45, bassv=0.6)
for k in range(int(S("p2") / 0.5)):
    s(tick(0.7, 2600 + 300 * (k % 2)), 0.2 + k * 0.5, -17)
s(boing(0.5, 200), W("h3", 1), -9)
s(blip(700, 1500, 0.12), W("h2", 3) - 0.05, -11)
for i in range(4):
    s(blip(380 + 40 * i, 700, 0.1), S("p1") - 0.1 + i * 0.22, -12, 0.2)
s(G.whoosh(0.35, R, peak=0.25, f_lo=400, f_hi=1200, tail=0.1), S("p1") + 0.9, -16)
for k in range(6):
    m(I.vibes(F(76 + (k % 3)), 0.35, R, dur=0.9, trem=9, trem_depth=0.6), W("p1", 3) + k * 0.3, -12)
padsec(S("p2") - 0.15, S("p4") - 0.15, ["Am", "E"], 0.32, -13, 600)
slide(420, 160, 0.9, -9, E("p3") + 0.05)
s(chime([84, 91], 0.07), W("p4", 1), -8)
groove(S("p4") - 0.1, DOC - 0.1, ["F", "C", "Am", "G" if False else "C"], 100, mel=None, vel=0.45, brush=True)
s(G.whoosh(0.6, R, peak=0.45, f_lo=600, f_hi=2600, tail=0.1), W("u1", 1) - 0.6, -12)
s(blip(300, 700, 0.12), W("u1", 1), -9)
s(chime([79, 84, 88], 0.08), STORY, -8)
s(boing(0.45, 300), DOC, -9)
arp(DOC - 0.1, [72, 74, 76, 77, 79, 81, 84, 86, 88], 0.035, "mbox", -5)
padsec(DOC + 0.3, CITY - 0.1, ["F", "Bb"], 0.4, -11)
s(G.whoosh(1.0, R, peak=0.7, f_lo=300, f_hi=4000, tail=0.2), CITY - 0.7, -6)
city = lambda bar: [(0, 0.5, 72), (0.5, 0.5, 74), (1, 0.5, 77), (1.5, 0.5, 79), (2, 1, 81), (3, 1, 77)] if bar % 2 == 0 else [(0, 1, 79), (1, 1, 76), (2, 2, 72)]
groove(CITY, S("c3") - 0.2, ["F", "Bb", "C", "F"], 124, mel=city, mel_inst="glock")
for k in range(9):
    honk(CITY + 0.6 + k * 0.85 + 0.2 * np.sin(k), 400 + 60 * (k % 3), -16, float(np.sin(k * 1.3)))
for k in range(14):
    s(blip(800, 1600, 0.06), S("c2") + 0.3 + k * 0.3, -18, float(np.sin(k)))
whoosh_cut(S("c3") - 0.2, -10)
padsec(S("c3") - 0.2, S("b1") - 0.15, ["F", "Am", "Bb", "C"], 0.4, -11)
s(chime([84, 88, 91], 0.08), W("c3", 8), -8)
card_pop(S("b1") + 0.05); card_flip(W("b1", 5))
lull = [72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84]
for i, n in enumerate(lull):
    m(I.musicbox(F(n), 0.5, R, dur=1.2), W("b1", 7) + i * 0.27, -8)
padsec(W("b1", 7), S("x1") - 0.25, ["F", "C"], 0.32, -13)
whoosh_cut(S("x1") - 0.25, -12)
for k in range(int((S("e1") - S("x1")) / 0.5)):
    s(tick(0.8, 2500 + 400 * (k % 2)), S("x1") - 0.2 + k * 0.5, -13)
padsec(S("x1") - 0.25, S("x2"), ["Am", "E"], 0.32, -13, 600)
arp(S("x2") - 0.05, [72, 76, 79, 84, 88], 0.06, "glock", -5)
whoosh_cut(S("e1") - 0.2, -14)
end_mel = lambda bar: [(0, 1, 72), (1, 0.5, 74), (1.5, 0.5, 76), (2, 1, 77), (3, 1, 81)] if bar % 2 == 0 else [(0, 2, 79), (2, 2, 77)]
groove(S("e1") - 0.15, K.DUR - 2.4, ["F", "Dm", "Bb", "C"], 112, mel=end_mel, mel_inst="glock")
s(G.whoosh(0.7, R, peak=0.5, f_lo=400, f_hi=3000, tail=0.2), END - 0.4, -10)
s(chime([77, 81, 84, 89], 0.08), END + 0.6, -8)
for n in [65, 69, 72, 77]:
    m(I.vibes(F(n), 0.5, R, dur=2.6), K.DUR - 2.4, -8)
m(I.pluck(F(41), 0.8, R, dur=2.0, bright=0.2), K.DUR - 2.4, -3)
K.mix()
