"""EP4 sound: a jaunty first-day march, a big water blast (rush, hiss, splashes, paper flutter), a tired Sunday,
a slosh-and-drip Monday, Ana's calm plan, gentle "sip" plinks, Dr. Synapse at the fountain, a sad trombone-ish
slide and rain for Sam, and a happy fountain finale."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import numpy as np
import sound as K
from sound import S, E, W, m, s, groove, padsec, arp, blip, boing, tick, chime, card_pop, card_flip, whoosh_cut, drip, I, G, F, tt, phase, fades, lp, hp, colored

K.init(os.path.dirname(os.path.abspath(__file__)))
R = K.R
END = S("end") - 0.3
BLAST = S("h2") + 0.2


def water(t0, dur, g=-8, p=0.0):
    t = tt(dur)
    x = hp(colored(len(t), R, 0.3), 300) * (0.7 + 0.3 * np.sin(2 * np.pi * 7 * t)) + lp(colored(len(t), R, 1.2), 400) * 0.8
    s(fades(x * np.minimum(1, t / 0.05), 0.01, 0.2), t0, g, p)


march = lambda bar: [(0, 0.5, 72), (0.5, 0.5, 72), (1, 1, 77), (2, 0.5, 76), (2.5, 0.5, 74), (3, 1, 72)] if bar % 2 == 0 else [(0, 1, 74), (1, 1, 76), (2, 2, 77)]
groove(0.1, BLAST - 0.1, ["F", "C", "F", "C7"], 120, mel=march, mel_inst="glock")
for k in range(int(4.2 / 0.4)):
    s(G.stroll_step(R, 0.5), 0.2 + k * 0.4, -16, -0.2)
s(blip(700, 1500, 0.12), W("h1", 7) - 0.1, -11)
s(G.whoosh(0.5, R, peak=0.3, tail=0.12), S("h2") - 0.45, -12)
s(boing(0.4, 260), BLAST - 0.05, -10)
water(BLAST, S("s2") - BLAST - 0.2, -6)
s(G.splash_big(R) * 0.6, BLAST + 0.1, -10)
for k in range(10):
    s(G.whoosh(0.3, R, peak=0.08, f_lo=1500, f_hi=4500, tail=0.12), BLAST + 0.3 + k * 0.35, -18, float(np.sin(k)))
for k in range(6):
    s(G.oof(R, "oof" if k % 2 else "ow") * 0.6, BLAST + 0.25 + k * 0.4, -22, float(np.sin(k * 1.7)))
s(blip(700, 1500, 0.12), S("s1") - 0.1, -11)
padsec(S("s2") - 0.15, S("s3") - 0.15, ["Dm", "Gm"], 0.34, -12, 650)
for k in range(int((S("s3") - S("s2")) / 0.5)):
    s(tick(0.7, 2500 + 400 * (k % 2)), S("s2") + k * 0.5, -15)
for i in range(6):
    s(blip(450 + 30 * i, 900, 0.1), S("s2") + i * 0.2, -14)
padsec(S("s3") - 0.15, S("a1") - 0.2, ["Dm", "A7"], 0.32, -13, 600)
for k in range(8):
    s(drip(), S("s3") + 0.1 + k * 0.28, -11, float(np.sin(k)))
t = tt(1.0); s(fades(np.sin(phase(330 * np.exp(-t * 0.9))) * (0.6 + 0.4 * np.sin(2 * np.pi * 5 * t)) * 0.5, 0.01, 0.2), W("s3", 5), -12)
whoosh_cut(S("a1") - 0.2, -14)
calm = lambda bar: [(0, 1, 77), (1, 1, 81), (2, 2, 79)] if bar % 2 == 0 else [(0, 1, 77), (1, 1, 74), (2, 2, 72)]
groove(S("a1") - 0.15, S("r2") - 0.12, ["F", "Am", "Bb", "C"], 108, mel=calm, mel_inst="vibes", vel=0.5)
s(blip(480, 1000, 0.14), W("a1", 3) - 0.05, -10)
s(G.whoosh(0.6, R, peak=0.45, f_lo=600, f_hi=2600, tail=0.1), W("a2", 4) - 0.5, -12)
s(chime([84, 88, 91, 96], 0.05), W("a2", 12), -9)
card_pop(S("a3") + 0.1); card_flip(W("a3", 4))
for i in range(3):
    s(blip(900 + 150 * i, 1500 + 150 * i, 0.08), W("a3", 7 + i) - 0.03, -8)
    m(I.glock(F(84 + 3 * i), 0.5, R, dur=0.8), W("a3", 7 + i), -9)
whoosh_cut(S("d1") - 0.15, -14)
t = tt(S("r1") - S("d1")); s(hp(colored(len(t), R, 0.2), 1500) * 0.08, S("d1"), -26)
s(chime([84, 88], 0.08), W("d1", 9), -9)
whoosh_cut(S("r1") - 0.2, -14)
for i in range(6):
    s(blip(800, 1500, 0.08), S("r1") + 0.3 + i * 0.3, -14)
t = tt(1.1); s(fades(np.sin(phase(300 * 2 ** (-t * 1.2))) * (0.6 + 0.4 * np.sin(2 * np.pi * 6 * t)) * 0.5, 0.01, 0.2), W("r2", 3), -10)
rain = hp(colored(len(tt(S("r3") - S("r2"))), R, 0.0), 2000) * 0.15
s(rain, S("r2") - 0.1, -18)
whoosh_cut(S("r3") - 0.2, -12)
happy = lambda bar: [(0, 0.5, 77), (0.5, 0.5, 79), (1, 1, 81), (2, 0.5, 79), (2.5, 0.5, 77), (3, 1, 74)] if bar % 2 == 0 else [(0, 1, 72), (1, 1, 74), (2, 2, 77)]
groove(S("r3") - 0.15, K.DUR - 2.4, ["F", "C", "Dm", "Bb"], 120, mel=happy, mel_inst="glock")
s(G.whoosh(0.7, R, peak=0.5, f_lo=400, f_hi=3000, tail=0.2), END - 0.4, -10)
s(chime([77, 81, 84, 89], 0.08), END + 0.6, -8)
for n in [65, 69, 72, 77]:
    m(I.vibes(F(n), 0.5, R, dur=2.6), K.DUR - 2.4, -8)
m(I.pluck(F(41), 0.8, R, dur=2.0, bright=0.2), K.DUR - 2.4, -3)
K.mix()
