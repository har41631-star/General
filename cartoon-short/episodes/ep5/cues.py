"""EP5 sound: game-show fanfare + applause, a bouncy "thinking" loop under the flashback, round stingers with
drumrolls, buzzers and a win ding, a big reveal hit for 61 vs 40, and a closing fanfare with applause."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import numpy as np
import sound as K
from sound import S, E, W, m, s, groove, padsec, arp, blip, boing, tick, chime, card_pop, card_flip, whoosh_cut, scribble, I, G, F, tt, phase, fades

K.init(os.path.dirname(os.path.abspath(__file__)))
R = K.R
END = S("end") - 0.3
R1, WIN1, R2, REVEAL = S("g2") - 0.2, S("n4") - 0.1, S("g3") - 0.2, S("n6") - 0.1


def fanfare(t0, notes, step=0.13, g=-6):
    for i, n in enumerate(notes):
        d = step * (3 if i == len(notes) - 1 else 0.9)
        m(I.brass(F(n), d, 0.85, R, kind="stab" if i < len(notes) - 1 else "horn"), t0 + i * step, g, 0.1)
        m(I.brass(F(n - 12), d, 0.7, R, kind="tuba"), t0 + i * step, g - 4, -0.1)
    m(I.cymbal(0.6, R, dur=2.4), t0 + step * (len(notes) - 1), g - 8)


def roll(t0, t1, v0=0.3, v1=0.8, g=-10):

    k = 0
    while t0 + k * (1 / 26) < t1:
        u = k / max(1, (t1 - t0) * 26)
        m(I.snare(v0 + (v1 - v0) * u, R, dur=0.12, buzz=True), t0 + k / 26, g, 0.15)
        k += 1


def buzzer(t0, good=True, g=-8):
    if good:
        s(chime([84, 88, 91], 0.06), t0, g)
    else:
        t = tt(0.5); x = np.sign(np.sin(phase(np.full(len(t), 110.0)))) * 0.3
        s(fades(K.lp(x, 1800), 0.005, 0.05), t0, g)


def applause(t0, dur, g=-16):
    t = tt(dur); env = np.clip(t / 0.3, 0, 1) * np.clip((dur - t) / 0.8, 0, 1)
    s(G.applause(dur, R, people=34, env=env), t0, g)


fanfare(0.05, [67, 72, 76, 79, 84])
applause(0.2, 2.6, -14)
show = lambda bar: [(0, 0.5, 72), (0.5, 0.5, 76), (1, 0.5, 79), (1.5, 0.5, 76), (2, 1, 81), (3, 1, 79)] if bar % 2 == 0 else [(0, 1, 77), (1, 1, 76), (2, 2, 74)]
groove(1.4, S("n1") - 0.2, ["C", "Am", "F", "C7"], 128, mel=show, mel_inst="glock")
for i in range(3):
    s(blip(600 + 100 * i, 1300 + 100 * i, 0.1), W("g1", [4, 7, 9][i]), -10, [-0.4, 0, 0.4][i])
# flashback: a bouncy "thinking" loop
whoosh_cut(S("n1") - 0.15, -10)
think = lambda bar: [(0, 0.5, 79), (1, 0.5, 76), (2, 0.5, 79), (3, 0.5, 74)]
groove(S("n1") - 0.1, R1 - 0.1, ["F", "Dm", "Bb", "C"], 112, mel=think, mel_inst="mbox", vel=0.45, brush=False)
s(blip(700, 1500, 0.12), S("n1"), -11)
for i in range(4):
    s(G.whoosh(0.3, R, peak=0.12, f_lo=1500, f_hi=4500, tail=0.1), S("n2") + 0.25 + i * 0.45, -16)
    s(blip(500 + 80 * i, 900 + 80 * i, 0.1), S("n2") + 0.25 + i * 0.45, -12)
for i in range(3):
    card_pop(W("n3", 6) + i * 0.38); card_flip(W("n3", 6) + i * 0.38 + 0.2)
# round one
roll(R1 - 0.9, R1, 0.2, 0.9)
fanfare(R1, [72, 79, 84], 0.12, -7)
for k in range(int((WIN1 - R1 - 0.6) / 0.5)):
    s(tick(0.8, 2600 + 400 * (k % 2)), R1 + 0.6 + k * 0.5, -13)
buzzer(WIN1 + 0.05, True)
applause(WIN1 + 0.1, 2.0, -15)
s(boing(0.5, 160), S("n5") + 0.4, -12)
# round two
roll(R2 - 0.9, R2, 0.2, 0.9)
fanfare(R2, [72, 76, 79, 84], 0.12, -7)
s(G.whoosh(0.8, R, peak=0.6, f_lo=300, f_hi=3000, tail=0.2), W("g3", 4) - 0.5, -10)
padsec(R2 + 0.6, REVEAL, ["Am", "E"], 0.35, -13, 700)
roll(REVEAL - 0.1, W("n6", 7), 0.2, 0.7, -13)
fanfare(W("n6", 7), [72, 76, 79, 84, 88], 0.1, -6)
applause(W("n6", 7) + 0.1, 3.0, -13)
buzzer(W("n6", 11), False, -12)
groove(W("n6", 8) + 0.6, S("n7") - 0.2, ["C", "F", "G" if False else "C", "C7"], 128, mel=show, mel_inst="glock", vel=0.5)
whoosh_cut(S("n7") - 0.15, -12)
padsec(S("n7") - 0.15, S("g4") - 0.15, ["F", "C"], 0.4, -11)
s(chime([84, 91], 0.08), W("n7", 4), -9)
# the pitch + closing fanfare
groove(S("g4") - 0.1, K.DUR - 2.4, ["C", "Am", "F", "C7"], 128, mel=show, mel_inst="glock")
s(chime([84, 88, 91, 96], 0.05), W("g4", 10), -9)
fanfare(W("g4", 16), [67, 72, 76, 79, 84], 0.12, -6)
applause(W("g4", 16), K.DUR - W("g4", 16) - 0.5, -14)
s(chime([77, 81, 84, 89], 0.08), END + 0.6, -8)
for n in [64, 67, 72, 76]:
    m(I.vibes(F(n), 0.5, R, dur=2.6), K.DUR - 2.4, -8)
m(I.pluck(F(48), 0.8, R, dur=2.0, bright=0.2), K.DUR - 2.4, -3)
K.mix()
