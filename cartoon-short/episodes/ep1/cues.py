"""EP1 sound: old-timey music-box waltz for 1879, a dead stop on "Shocking", crickets, clock ticks, chalk squeaks,
a falling slide on the cliff, a sparkle for Dr. Synapse, then a modern groove and a warm waltz reprise."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import numpy as np
import sound as K
from sound import S, E, W, m, s, groove, padsec, arp, blip, boing, tick, marker, chime, card_pop, card_flip, whoosh_cut, I, G, F, tt, phase, fades

K.init(os.path.dirname(os.path.abspath(__file__)))
R = K.R
END = S("end") - 0.3
SHOCK = W("s2", 3)
GONE = W("f2", 4)
CLIFF = W("f3", 11)
DOC = S("x1") - 0.05
MODERN = W("x2", 12) - 0.15

waltz = lambda bar: [(0, 1, 74), (1, 1, 77), (2, 1, 81)] if bar % 4 == 0 else [(0, 2, 79), (2, 1, 77)] if bar % 4 == 1 else [(0, 1, 76), (1, 1, 74), (2, 1, 73)] if bar % 4 == 2 else [(0, 3, 74)]
groove(0.1, SHOCK - 0.1, ["Dm", "A7", "Dm", "Gm"], 138, beats=3, brush=False, mel=waltz, mel_inst="mbox", vel=0.5)
# the syllables: three dry blips, then paper everywhere
for i, f0 in enumerate([520, 400, 640]):
    s(blip(f0, f0 * 1.6, 0.12), W("h2", i), -7, -0.3 + 0.3 * i)
for k in range(18):
    s(G.whoosh(0.3, R, peak=0.08, f_lo=1500, f_hi=4500, tail=0.12), S("h3") + k * 0.12, -20, float(np.sin(k)))
s(blip(700, 1500, 0.12), W("h3", 1) - 0.05, -10)
s(blip(500, 1100, 0.14), W("s1", 3) - 0.05, -10)
# "Shocking." — dead stop, crickets
s(G.crickets(S("s3") - SHOCK + 0.3, R), SHOCK - 0.05, -18)
s(G.wood_crack(R) * 0.25, SHOCK, -16)
# learn, wait, check: the clock
padsec(S("s3") - 0.2, S("f1") - 0.15, ["Dm", "Gm"], 0.35, -12, 700)
for k in range(int((S("f1") - S("s3")) / 0.5)):
    s(tick(0.9, 2500 + 400 * (k % 2)), S("s3") + k * 0.5, -12)
# nearly half gone
padsec(S("f1") - 0.15, S("f3") - 0.15, ["Dm", "A7"], 0.38, -11, 650)
for k in range(4):
    s(G.whoosh(0.4, R, peak=0.05, f_lo=600, f_hi=2500, tail=0.2), GONE + k * 0.05, -14)
arp(GONE, [86, 81, 77, 74, 69], 0.08, "mbox", -6)
# the chalkboard: squeaks while drawing, a falling slide off the cliff
for k in range(int((CLIFF - S("f3") - 0.6) / 0.35)):
    s(marker(0.25), S("f3") + 0.6 + k * 0.35, -15, 0.3)
t = tt(0.9)
s(fades(np.sin(phase(1400 * np.exp(-t * 2.4))) * np.exp(-t * 1.2) * 0.6, 0.005, 0.1), CLIFF - 0.2, -8)
padsec(S("f3"), DOC - 0.1, ["Gm", "Dm"], 0.36, -12, 700)
s(chime([74, 79], 0.1), W("f4", 5), -10)
# Dr. Synapse appears: the music turns major
s(boing(0.45, 300), DOC, -9)
arp(DOC - 0.1, [72, 74, 76, 77, 79, 81, 84, 86, 88], 0.035, "mbox", -5)
up = lambda bar: [(0, 0.5, 77), (0.5, 0.5, 79), (1, 1, 81), (2, 0.5, 79), (2.5, 0.5, 77), (3, 1, 74)] if bar % 2 == 0 else [(0, 1, 72), (1, 1, 74), (2, 2, 77)]
groove(DOC + 0.4, S("e1") - 0.3, ["F", "C", "Dm", "Bb"], 116, mel=up, mel_inst="glock")
for k in range(int((E("x1") - W("x1", 7)) / 0.45)):
    s(marker(0.18), W("x1", 7) + k * 0.45, -16, 0.3)
for k in range(4):
    s(blip(600 + 120 * k, 1300 + 200 * k, 0.1), W("x2", 1) + k * ((W("x2", 5) - W("x2", 1)) / 4), -10, 0.2)
s(blip(700, 1500, 0.12), W("x2", 7) - 0.05, -10)
whoosh_cut(MODERN, -12)
card_pop(W("x2", 12) - 0.05); card_flip(W("x2", 15))
whoosh_cut(S("d1") - 0.15, -14)
s(chime([84, 88, 91, 96], 0.05), W("d1", 9), -9)
# back to 1879: warm waltz reprise in F, final chord
rep = lambda bar: [(0, 1, 72), (1, 1, 77), (2, 1, 81)] if bar % 2 == 0 else [(0, 2, 79), (2, 1, 77)]
groove(S("e1") - 0.25, K.DUR - 2.4, ["F", "C", "Bb", "F"], 132, beats=3, brush=False, mel=rep, mel_inst="mbox", vel=0.5)
whoosh_cut(S("e1") - 0.2, -14)
s(G.whoosh(0.7, R, peak=0.5, f_lo=400, f_hi=3000, tail=0.2), END - 0.4, -10)
s(chime([77, 81, 84, 89], 0.08), END + 0.6, -8)
for n in [65, 69, 72, 77]:
    m(I.vibes(F(n), 0.5, R, dur=2.6), K.DUR - 2.4, -8)
m(I.pluck(F(41), 0.8, R, dur=2.0, bright=0.2), K.DUR - 2.4, -3)
K.mix()
