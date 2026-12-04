"""EP2 sound: lyre-like plucked banquet music, a hush when the servant whispers, a dead stop on "Nobody's there",
the roof crash (timber, stone, debris, rumble, dust), a deadpan harp glissando on "Luckily", a warm memory-palace
theme, a modern groove for the student and Dr. Synapse, and the end chord."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import numpy as np
import sound as K
from sound import S, E, W, m, s, groove, padsec, arp, blip, boing, chime, whoosh_cut, I, G, F, tt, lp, bp, colored, fades, ns

K.init(os.path.dirname(os.path.abspath(__file__)))
R = K.R
END = S("end") - 0.3
FALL = W("c3", 6) - 0.1
HIT = FALL + 0.55


def lyre_arp(t0, t1, chords, step=0.16, g=-8):
    t, i = t0, 0
    while t < t1:
        tones, root = K.CH[chords[int((t - t0) / (step * 8)) % len(chords)]]
        seq = [root + 12] + tones + [tones[0] + 12, tones[1] + 12] + tones[::-1]
        m(I.pluck(F(seq[i % len(seq)]), 0.55, R, dur=1.1, bright=0.65, pos=0.12), t, g, 0.2 * np.sin(i))
        t += step; i += 1


# the banquet: festive plucked dance in D minor -> F
feast_mel = lambda bar: [(0, 0.5, 74), (0.5, 0.5, 76), (1, 1, 77), (2, 0.5, 76), (2.5, 0.5, 74), (3, 1, 72)] if bar % 2 == 0 else [(0, 1, 74), (1, 1, 69), (2, 2, 74)]
groove(0.1, S("c1") - 0.2, ["Dm", "C", "Dm", "A7"], 118, mel=feast_mel, mel_inst="mbox", brush=True)
lyre_arp(0.1, S("c1") - 0.2, ["Dm", "C", "Dm", "A7"], 0.16, -12)
for k in range(5):
    s(G.babble(S("c1") - 0.3, R, R.uniform(110, 230), R.uniform(0.95, 1.15), R.uniform(3.6, 4.8), R.uniform(0.6, 0.8), fmax=3400), 0.1, -32, R.uniform(-0.8, 0.8))
s(blip(500, 1100, 0.14), W("s1", 3) - 0.05, -10)
s(blip(420, 900, 0.14), W("s1", 8) - 0.05, -10)
# coins: half the fee
for k in range(3):
    s(G.clink(R), W("s3", 3) + 0.05 + k * 0.07, -10, 0.2)
s(boing(0.35, 160), W("s3", 4), -12)
s(blip(600, 1300, 0.12), W("s3", 5), -10)
# the servant whispers: hush, a single harp note
padsec(S("c1") - 0.2, S("c2") - 0.1, ["Dm", "Gm"], 0.35, -12, 700)
s(G.whoosh(0.5, R, peak=0.2, f_lo=2500, f_hi=7000, tail=0.15), W("c1", 5) - 0.1, -16)
# outside: footsteps, birds, "Nobody's there" — a dead stop
whoosh_cut(S("c2") - 0.1, -14)
for k in range(4):
    s(G.stroll_step(R, 0.5), S("c2") + 0.05 + k * 0.32, -15)
s(G.bird_chirps(FALL - S("c2"), R, density=0.4), S("c2"), -26)
s(blip(500, 1250, 0.12), W("c2", 3), -10, -0.2); s(blip(560, 1300, 0.12), W("c2", 3) + 0.3, -10, 0.2)
# "And behind him..." creaks, then the roof
padsec(S("c3") - 0.15, FALL, ["Dm"], 0.3, -13, 500)
s(G.creak(0.9, R), FALL - 0.9, -10)
s(G.timber_tear(R, 0.8), FALL, -6)
for k in range(6):
    s(G.wood_crack(R) * 0.8, HIT + k * 0.07, -8 - k, float(np.sin(k)))
t = tt(2.4)
rumble = lp(colored(len(t), R, 1.5), 160) * np.exp(-t / 0.7) * 2.2
s(fades(rumble, 0.002, 0.3), HIT, -4)

for k in range(14):
    s(G.clink(R, f0=R.uniform(900, 2200)) * 0.6, HIT + 0.15 + k * 0.08, -14, R.uniform(-0.8, 0.8))
s(G.whoosh(1.4, R, peak=0.2, f_lo=300, f_hi=1500, tail=0.9, air=0.3), HIT + 0.05, -10)
# "Luckily, the twins had paid him after all." deadpan harp gliss
arp(W("c4", 0) - 0.05, [62, 65, 69, 72, 74, 77, 81, 84], 0.05, "mbox", -8)
s(chime([84, 88], 0.12), W("c4", 4), -10)
# the families, the seats: tender, then the name-tag pops
padsec(S("m1") - 0.15, S("m3") - 0.15, ["Dm", "Bb", "F", "C"], 0.38, -11)
for i in range(5):
    s(blip(520 + 60 * i, 1100 + 90 * i, 0.12), S("m2") + 0.15 + i * 0.38, -11, -0.4 + 0.2 * i)
# the memory palace: warm, then the modern groove
whoosh_cut(S("m3") - 0.15, -12)
palace = lambda bar: [(0, 1, 72), (1, 1, 77), (2, 1, 81), (3, 1, 79)] if bar % 2 == 0 else [(0, 2, 77), (2, 2, 76)]
groove(S("m3") - 0.1, S("m4") - 0.1, ["F", "Am", "Bb", "C"], 112, mel=palace, mel_inst="glock")
for i in range(4):
    s(blip(650, 1400, 0.1), S("m3") + 0.6 + i * 0.75, -10, -0.3 + 0.2 * i)
# "Lists? Not so much." the list unrolls, the music sags
s(G.whoosh(0.6, R, peak=0.4, f_lo=800, f_hi=3000, tail=0.1), S("m4") - 0.05, -12)
t2 = tt(0.7)
s(fades(np.sin(2 * np.pi * np.cumsum(420 * np.exp(-t2 * 1.3)) / K.SR) * np.exp(-t2 * 2) * 0.4, 0.005, 0.1), W("m4", 1), -10)
up = lambda bar: [(0, 0.5, 77), (0.5, 0.5, 79), (1, 1, 81), (2, 0.5, 79), (2.5, 0.5, 77), (3, 1, 74)] if bar % 2 == 0 else [(0, 1, 72), (1, 1, 74), (2, 2, 77)]
groove(S("d1") - 0.1, S("e1") - 0.25, ["F", "C", "Dm", "Bb"], 116, mel=up, mel_inst="glock")
whoosh_cut(S("d1") - 0.15, -14)
s(chime([84, 88, 91, 96], 0.05), W("d1", 11), -9)
# back to Greece: the banquet tune, happy, final chord
whoosh_cut(S("e1") - 0.2, -14)
groove(S("e1") - 0.15, K.DUR - 2.4, ["F", "C", "Dm", "F"], 118, mel=feast_mel, mel_inst="mbox")
lyre_arp(S("e1") - 0.15, K.DUR - 2.4, ["F", "C", "Dm", "F"], 0.16, -13)
for k in range(3):
    s(G.clink(R), W("e1", 2) + k * 0.07, -12)
s(G.whoosh(0.7, R, peak=0.5, f_lo=400, f_hi=3000, tail=0.2), END - 0.4, -10)
s(chime([77, 81, 84, 89], 0.08), END + 0.6, -8)
for n in [65, 69, 72, 77]:
    m(I.vibes(F(n), 0.5, R, dur=2.6), K.DUR - 2.4, -8)
m(I.pluck(F(41), 0.8, R, dur=2.0, bright=0.2), K.DUR - 2.4, -3)
K.mix()
