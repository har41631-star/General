// EP2 "The Roof That Invented the Memory Palace": Simonides of Ceos at Scopas's banquet (as Cicero tells it,
// De Oratore II.86): paid half his fee and told to ask the twins Castor and Pollux for the rest; called outside by two
// young men who were not there; the roof fell; he identified the guests by where they had sat -> the method of loci.
// Then: brains love places, pictures and stories -> Synaptic Recall's Story mode.
import React from "react";
import * as THREE from "three";
import TLJ from "../../../episodes/ep2/voice/timeline.json";
import {
  makeTL, shotList, O, Episode, fx, paperCard, bigText, bubble, pop, clamp01, ease, q, hh, lidAt, sit, stand, walkSide, drSyn,
  burst, puffs, stars, qmark, STUDENTS, Outfit, Stage, CamInfo, SETS2, FPS, Expr, FrontOpts, person, smooth,
} from "./kit";
import { Pen } from "../grades/toon";
import { storyScreenTex } from "./tex2";
import { makeShort, Card, Title, Pill } from "./Short";

const T = makeTL(TLJ);
const { S, E, Wd } = T;
const SIM: Outfit = { jacket: "#f4efe3", dress: "#f4efe3", pants: "#c9b28a", boots: "#8a5a34", hat: null, beard: "#ecebf2", laurel: true, drape: "#2e6db4", skin: "#f5c9a0" };
const SCOPAS: Outfit = { jacket: "#7b3fa0", dress: "#7b3fa0", pants: "#5a2a6a", boots: "#8a5a34", hat: "hair", hair: "#1a1a1a", beard: "#2a201a", drape: "#e8c45a", build: "stout", skin: "#e8b48a" };
const SERVANT: Outfit = { jacket: "#c9b28a", dress: "#c9b28a", pants: "#8a6a40", boots: "#8a5a34", hat: "hair", hair: "#5a3b2a", skin: "#c99067" };
const GUESTS: Outfit[] = [
  { jacket: "#e8e2d0", dress: "#e8e2d0", pants: "#8a6a40", boots: "#8a5a34", hat: "hair", hair: "#3a2a20", drape: "#c0353a", skin: "#f5c9a0" },
  { jacket: "#d9e6f2", dress: "#d9e6f2", pants: "#8a6a40", boots: "#8a5a34", hat: "hair", hair: "#8a4a2a", drape: "#3c9a5f", beard: "#8a4a2a", skin: "#ffe2c2" },
  { jacket: "#f2e0c8", dress: "#f2e0c8", pants: "#8a6a40", boots: "#8a5a34", hat: "hair", hair: "#1a1a1a", drape: "#e3a72f", skin: "#c99067" },
  { jacket: "#e8e2d0", dress: "#e8e2d0", pants: "#8a6a40", boots: "#8a5a34", hat: "hair", hair: "#d9a441", style: "bun", drape: "#7b4fa0", skin: "#ecd0b6" },
];
const MIA: Outfit = { ...STUDENTS[1], jacket: "#ff8a3d" };
// couches (local): Scopas on the middle one; guests on the rest; seat y on the cushions
const SEATS: [number, number, number][] = [[0, 0.5, -2.9], [-1.6, 0.5, -1.85], [1.6, 0.5, -1.85], [-1.4, 0.5, 0.2], [1.4, 0.5, 0.2]];
const NAMES = ["Scopas", "Leon", "Dion", "Theo", "Nikos"];
const FALL = Wd("c3", 6) - 0.1; // the roof comes down

const coins = (half: boolean) => (p: Pen) => {
  p.poly([[60, 120], [240, 120], [270, 290], [30, 290]], "#a8693a", 10);
  p.ell(150, 118, 95, 22, "#8a5530", 8);
  for (let i = 0; i < (half ? 3 : 6); i++) p.ell(95 + (i % 3) * 55, 100 - Math.floor(i / 3) * 30, 26, 12, "#ffd84a", 6);
  if (half) bigText("½", "#ffd84a", 150, 300, 260)(p);
};
const twins = (p: Pen) => {
  for (const x of [110, 290]) {
    p.ell(x, 140, 46, 48, "#ffe9a0", 9); p.poly([[x - 50, 190], [x + 50, 190], [x + 66, 330], [x - 66, 330]], "#ffe9a0", 9);
    const pts: [number, number][] = []; for (let k = 0; k < 10; k++) { const r = k % 2 ? 14 : 34, a = (k * 36 - 90) * Math.PI / 180; pts.push([x + r * Math.cos(a), 60 + r * Math.sin(a)]); } p.poly(pts, "#ffd84a", 7);
  }
};
const nameTag = (n: string) => paperCard([n], "#fff4c2", "#1c1420", 100, 512, 200);
const longList = (k: number) => (p: Pen) => {
  const g = p.g, h = 120 + 760 * k; g.fillStyle = "#fffaf0"; g.fillRect(40, 20, 432, h); g.lineWidth = 10; g.strokeStyle = "#1c1420"; g.strokeRect(40, 20, 432, h);
  g.fillStyle = "#8a8f9c"; for (let i = 0; i * 44 + 60 < h; i++) { g.fillRect(70, 50 + i * 44, 20, 20); g.fillRect(110, 55 + i * 44, 300 - ((i * 37) % 120), 10); }
};

const { SH, add } = shotList();
const feast = (t: number, c: CamInfo, out: Stage, scopasExpr: Expr = "grin", guestExpr?: (i: number) => Expr) => {
  sit(c, out, 3, SCOPAS, "scopas", "greek", SEATS[0][0], SEATS[0][1], SEATS[0][2], { expr: scopasExpr, blink: lidAt(t, 3), prop: scopasExpr === "grin" || scopasExpr === "laugh" ? "cup" : null });
  GUESTS.forEach((o, i) => { const st = SEATS[i + 1]; sit(c, out, 10 + i, o, `g${i}`, "greek", st[0], st[1], st[2], { expr: guestExpr ? guestExpr(i) : (["smile", "laugh", "grin", "smile_closed"] as Expr[])[i], blink: lidAt(t, 10 + i) }); });
};
const simon = (t: number, c: CamInfo, out: Stage, x: number, z: number, fo: Partial<FrontOpts>, set: "greek" | "court" = "greek") =>
  stand(c, out, 1, SIM, "sim", set, x, 0, z, { expr: "smile", blink: lidAt(t, 1), ...fo });

// 1 — the banquet
add(0, S("h2") - 0.15, { set: "greek", light: "day", dof: 4, sun: [45, 45],
  cam: [{ t: 0, pos: O("greek", 0, 2.6, 5.6), look: O("greek", 0, 1.1, -1.6), fov: 50, push: 0.0015 }],
  focus: () => O("greek", 0, 1.3, -0.8),
  cast: (t, c, out) => { feast(t, c, out); simon(t, c, out, 0, -0.7, { prop: "diploma", expr: "smile_closed" }); } });
// 2 — "and it saved his life."
add(S("h2") - 0.15, S("s1") - 0.15, { set: "greek", light: "day", dof: 12, sun: [45, 40],
  cam: [{ t: 0, pos: O("greek", 0.1, 1.5, 1.35), look: O("greek", 0, 1.38, -0.7), fov: 38, push: 0.003 }],
  focus: () => O("greek", 0, 1.45, -0.7),
  cast: (t, c, out) => {
    simon(t, c, out, 0, -0.7, { expr: "smirk", prop: "diploma" });
    const u = pop(t, S("h2") + 0.1, 0.3); if (u > 0) fx(out, { key: "coinsHalf", cw: 300, ch: 320, draw: coins(true), x: SETS2.greek + 0.42, y: 1.75, z: -0.55, w: 0.32 * u, h: 0.34 * u, rot: 0.1 });
  } });
// 3 — "His name was Simonides."
add(S("s1") - 0.15, Wd("s1", 4) - 0.1, { set: "greek", light: "day", dof: 12, sun: [45, 40],
  cam: [{ t: 0, pos: O("greek", -0.1, 1.45, 1.1), look: O("greek", 0, 1.4, -0.7), fov: 38, push: 0.003, roll: 0.03 }],
  focus: () => O("greek", 0, 1.45, -0.7),
  cast: (t, c, out) => simon(t, c, out, 0, -0.7, { expr: "smile", prop: "diploma", wave: q(Math.sin(t * 8), 10) }) });
// 4 — "A rich man named Scopas hired him to perform at a huge banquet."
add(Wd("s1", 4) - 0.1, S("s2") - 0.15, { set: "greek", light: "day", dof: 10, sun: [40, 40],
  cam: [{ t: 0, pos: O("greek", 0.2, 1.3, 0.2), look: O("greek", 0, 1.05, -2.3), fov: 40, push: 0.0026 }, { t: Wd("s1", 13) - Wd("s1", 4), dur: 40, pos: O("greek", 0.2, 2.0, 2.6), look: O("greek", 0, 1.0, -1.6), fov: 48, push: 0.001 }],
  focus: () => O("greek", 0, 1.1, -2.3),
  cast: (t, c, out) => { feast(t, c, out, "laugh"); } });
// 5 — "But Simonides spent half the poem praising two gods, the twins Castor and Pollux."
add(S("s2") - 0.15, S("s3") - 0.15, { set: "greek", light: "day", dof: 9, sun: [45, 40],
  cam: [{ t: 0, pos: O("greek", 0.6, 1.6, 2.0), look: O("greek", 0.2, 1.3, -1.2), fov: 44, push: 0.002 }],
  focus: () => O("greek", 0, 1.4, -0.7),
  cast: (t, c, out) => {
    feast(t, c, out, t > Wd("s2", 9) ? "stern" : "smile", (i) => (t > Wd("s2", 9) ? (["confused", "neutral", "smirk", "confused"] as Expr[])[i] : "smile"));
    simon(t, c, out, 0, -0.7, { expr: "whistle", prop: "diploma", look: -1 });
    const u = pop(t, Wd("s2", 9) - 0.1, 0.35); if (u > 0) fx(out, { key: "twins", cw: 400, ch: 360, draw: twins, x: SETS2.greek + 0.4, y: 1.78, z: -0.55, w: 0.42 * u, h: 0.38 * u });
    for (let k = 0; k < 3; k++) { const a = ((t * 0.9 + k * 0.33) % 1); fx(out, { key: `note${k % 2}`, cw: 220, ch: 260, draw: bigText(k % 2 ? "♪" : "♫", "#ffd84a", 200, 220, 260), x: SETS2.greek + 0.3 + 0.2 * a, y: 1.7 + 0.5 * a, z: -0.6, w: 0.16, h: 0.19, rot: 0.3 * Math.sin(a * 6) }); }
  } });
// 6 — "So Scopas paid him half. Go ask the twins for the rest."
add(S("s3") - 0.15, S("c1") - 0.15, { set: "greek", light: "day", dof: 10, sun: [40, 40], kicks: [Wd("s3", 4)],
  cam: [{ t: 0, pos: O("greek", 0.25, 1.45, 0.4), look: O("greek", 0.05, 1.2, -2.9), fov: 44, push: 0.002 }],
  focus: () => O("greek", 0, 1.2, -2.9),
  cast: (t, c, out) => {
    feast(t, c, out, t > Wd("s3", 5) ? "smirk" : "stern");
    const u = pop(t, Wd("s3", 3), 0.3); if (u > 0) fx(out, { key: "coinsHalf", cw: 300, ch: 320, draw: coins(true), x: SETS2.greek + 0.4, y: 1.3, z: -2.5, w: 0.3 * u, h: 0.32 * u, rot: -0.1 });
    const b = pop(t, Wd("s3", 5), 0.3); if (b > 0) fx(out, { key: "askTwins", cw: 700, ch: 360, draw: bubble("Ask the twins!", 84), x: SETS2.greek - 0.05, y: 1.95, z: -2.6, w: 0.62 * b, h: 0.32 * b });
  } });
// 7 — "A moment later, a servant whispers: two young men are waiting outside to see him."
add(S("c1") - 0.15, S("c2") - 0.1, { set: "greek", light: "day", dof: 10, sun: [45, 40],
  cam: [{ t: 0, pos: O("greek", 0.2, 1.5, 2.4), look: O("greek", 0.2, 1.3, -0.8), fov: 44, push: 0.0024 }],
  focus: () => O("greek", 0.1, 1.4, -0.7),
  cast: (t, c, out) => {
    simon(t, c, out, -0.2, -0.75, { expr: t > Wd("c1", 6) ? "confused" : "smile", prop: "diploma", look: 1 });
    stand(c, out, 4, SERVANT, "servant", "greek", 0.55, 0, -0.85, { expr: "smirk", look: -1, blink: lidAt(t, 4) }, true);
    const b = pop(t, Wd("c1", 5) - 0.05, 0.3); if (b > 0) fx(out, { key: "psst", cw: 700, ch: 360, draw: bubble("psst!", 110, 700, 360, false), x: SETS2.greek + 0.6, y: 2.0, z: -0.8, w: 0.5 * b, h: 0.26 * b });
  } });
// 8 — courtyard: "Simonides steps out. Nobody's there."
add(S("c2") - 0.1, S("c3") - 0.15, { set: "court", light: "day", dof: 3, sun: [40, 40],
  cam: [{ t: 0, pos: O("court", 0.6, 1.7, 5.0), look: O("court", 0, 1.6, -2.5), fov: 50, push: 0.0012 }],
  focus: () => O("court", 0, 1.3, -1.2),
  cast: (t, c, out) => {
    const k = clamp01((t - S("c2")) / 1.1), x = -0.0 + 0, z = -3.0 + 1.9 * k;
    if (k < 1) out.places.push(person(c, 1, SIM, "sim", SETS2.court + x, 0, z, { mode: "stroll", phase: q((t * 1.5) % 1, 60), expr: "smile", blink: lidAt(t, 1) }));
    else simon(t, c, out, 0, -1.1, { expr: "confused", look: q(Math.sin(t * 3), 4) }, "court");
    for (let i = 0; i < 2; i++) { const s = pop(t, Wd("c2", 3) + i * 0.3, 0.25); if (s > 0) fx(out, { key: "q", cw: 300, ch: 340, draw: qmark, x: SETS2.court - 0.35 + i * 0.7, y: 2.0 + i * 0.1, z: -1.0, w: 0.24 * s, h: 0.27 * s, rot: (i ? -1 : 1) * 0.2 }); }
  } });
// 9 — "And behind him... the whole roof comes down."
add(S("c3") - 0.15, S("c4") - 0.3, { set: "court", light: "day", dof: 3, sun: [40, 40], kicks: [FALL + 0.55, FALL + 0.75],
  cam: [{ t: 0, pos: O("court", 0, 1.3, 2.2), look: O("court", 0, 1.9, -2.5), fov: 50, push: 0.002 }, { t: FALL - S("c3") - 0.1, dur: 14, pos: O("court", 0, 2.3, 6.5), look: O("court", 0, 2.2, -3), fov: 52, push: 0.0005 }],
  focus: () => O("court", 0, 1.3, -1.0),
  cast: (t, c, out) => {
    simon(t, c, out, 0, -0.9, { expr: t > FALL + 0.5 ? "shock" : "confused", look: 0, blink: t > FALL + 0.5 ? 0 : lidAt(t, 1) }, "court");
    puffs(out, t, FALL + 0.55, [[-3.5, 1.0, -3.0], [-1.5, 1.2, -2.8], [0.5, 1.1, -2.9], [2.5, 1.0, -2.8], [4.0, 1.2, -3.0], [-0.5, 2.2, -3.2], [1.5, 2.4, -3.2]].map(([x, y, z]) => [SETS2.court + x, y, z] as [number, number, number]), 2.2, 1.6);
  } });
// 10 — "Luckily, the twins had paid him after all."
add(S("c4") - 0.3, S("m1") - 0.15, { set: "court", light: "day", dof: 10, sun: [40, 40],
  cam: [{ t: 0, pos: O("court", 0.1, 1.2, 1.6), look: O("court", 0, 1.1, -0.9), fov: 42, push: 0.0025 }],
  focus: () => O("court", 0, 1.0, -0.9),
  cast: (t, c, out) => {
    out.places.push(person(c, 1, SIM, "sim", SETS2.court, 0, -0.9, { mode: "sit", expr: t > Wd("c4", 4) ? "relief" : "dazed", blink: lidAt(t, 1) }));
    const u = pop(t, Wd("c4", 2) - 0.1, 0.35); if (u > 0) fx(out, { key: "twins", cw: 400, ch: 360, draw: twins, x: SETS2.court + 0.1, y: 1.75, z: -0.8, w: 0.5 * u, h: 0.45 * u, rot: 0.05 * Math.sin(t * 3) });
  } });
// 11 — the hall, roof gone: "The families needed to know who had been inside. Simonides could tell them."
add(S("m1") - 0.15, S("m2") - 0.1, { set: "greek", light: "day", dof: 5, sun: [40, 55],
  cam: [{ t: 0, pos: O("greek", 0, 3.2, 5.8), look: O("greek", 0, 1.0, -1.4), fov: 50, push: 0.0014 }],
  focus: () => O("greek", 0, 1.3, 0.2),
  cast: (t, c, out) => {
    simon(t, c, out, 0, 0.3, { expr: t > Wd("m1", 9) ? "focus" : "neutral" });
    stand(c, out, 20, STUDENTS[2], "fam0", "greek", -1.3, 0, 1.1, { expr: "nervous", blink: lidAt(t, 20) });
    stand(c, out, 21, GUESTS[3], "fam1", "greek", 1.2, 0, 1.2, { expr: "nervous", blink: lidAt(t, 21) });
  } });
// 12 — "He remembered exactly where every guest had been sitting." name tags pop at each seat
add(S("m2") - 0.1, S("m3") - 0.15, { set: "greek", light: "day", dof: 4, sun: [40, 55],
  cam: [{ t: 0, pos: O("greek", 0.5, 2.6, 4.2), look: O("greek", 0, 0.9, -1.4), fov: 52, push: 0.0018 }],
  focus: () => O("greek", 0, 1.0, -1.0),
  cast: (t, c, out) => {
    simon(t, c, out, 0, 0.6, { expr: "focus", blink: 1, wave: q(Math.sin(t * 4), 6) });
    SEATS.forEach(([x, y, z], i) => { const u = pop(t, S("m2") + 0.15 + i * 0.38, 0.3); if (u > 0) fx(out, { key: `tag${NAMES[i]}`, cw: 512, ch: 200, draw: nameTag(NAMES[i]), x: SETS2.greek + x, y: y + 0.75, z, w: 0.72 * u, h: 0.28 * u, rot: (hh(i) - 0.5) * 0.2 }); });
  } });
// 13 — the memory palace, today: "According to Cicero, that's how the memory palace was born. Your brain loves places, pictures, and stories."
const SPOTS: [string, number, number, number][] = [["Krebs cycle", -1.35, 1.3, -1.0], ["Enzymes", 0, 2.4, -2.45], ["Hormones", 1.4, 2.05, -2.45], ["DNA", 1.25, 0.95, -1.2]];
add(S("m3") - 0.15, S("m4") - 0.1, { set: "dorm", light: "day", dof: 3, sun: [50, 35],
  cam: [{ t: 0, pos: O("dorm", 0.4, 2.0, 5.0), look: O("dorm", 0.4, 1.2, -1.2), fov: 54, push: 0.0012 }],
  focus: () => O("dorm", 0.3, 1.2, -0.5),
  cast: (t, c, out) => {
    const k = clamp01((t - S("m3")) / 3.6), x = -0.8 + 1.4 * smooth(k);
    if (k < 1) out.places.push(person(c, 6, MIA, "mia", SETS2.dorm + x, 0, -0.3, { mode: "stroll", phase: q((t * 1.5) % 1, 60), expr: "smile", blink: lidAt(t, 6) }));
    else stand(c, out, 6, MIA, "mia", "dorm", 0.6, 0, -0.3, { expr: "grin", blink: lidAt(t, 6) });
    SPOTS.forEach(([l, sx, sy, sz], i) => { const u = pop(t, S("m3") + 0.6 + i * 0.75, 0.3); if (u > 0) fx(out, { key: `spot${l}`, cw: 512, ch: 256, draw: paperCard([l], "#fff8c9", "#1c1420", 84, 512, 256), x: SETS2.dorm + sx, y: sy, z: sz, w: 0.62 * u, h: 0.31 * u, rot: (hh(i, 3) - 0.5) * 0.2 }); });
  } });
// 14 — "Lists? Not so much."
add(S("m4") - 0.1, S("d1") - 0.15, { set: "dorm", light: "day", dof: 10, sun: [50, 35],
  cam: [{ t: 0, pos: O("dorm", 0.4, 1.5, 1.9), look: O("dorm", 0.4, 1.25, -0.3), fov: 44, push: 0.003 }],
  focus: () => O("dorm", 0.5, 1.4, -0.3),
  cast: (t, c, out) => {
    stand(c, out, 6, MIA, "mia", "dorm", 0.6, 0, -0.3, { expr: t > Wd("m4", 1) ? "tired" : "neutral", blink: lidAt(t, 6) });
    const k = q(ease(t, S("m4") - 0.05, S("m4") + 0.6), 20);
    fx(out, { key: `list${k}`, cw: 512, ch: 900, draw: longList(k), x: SETS2.dorm + 0.12, y: 1.55 - 0.3 * k, z: -0.15, w: 0.4, h: 0.7, rot: 0.08 });
  } });
// 15 — Dr. Synapse: "So send me your lecture, and I'll turn it into a story you'll actually remember!"
add(S("d1") - 0.15, S("e1") - 0.2, { set: "dorm", light: "day", dof: 10, sun: [55, 30],
  cam: [{ t: 0, pos: O("dorm", 2.05, 1.25, 0.85), look: O("dorm", 2.75, 1.05, -1.2), fov: 40, push: 0.0018 }, { t: Wd("d1", 9) - S("d1"), dur: 26, pos: O("dorm", 2.5, 1.08, -0.35), look: O("dorm", 2.72, 0.95, -1.2), fov: 36, push: 0.002 }],
  focus: (t) => (t < Wd("d1", 9) ? O("dorm", 2.4, 1.15, -1.0) : O("dorm", 2.76, 0.92, -1.2)),
  cast: (t, c, out) => {
    sit(c, out, 6, MIA, "mia", "dorm", 3.32, 0.42, -1.6, { expr: t > Wd("d1", 11) ? "grin" : "smile_closed", look: -1, blink: lidAt(t, 6) });
    drSyn(c, out, "dorm", 2.38, 0.75, -0.98, { talk: T.talkAt("d1", t), point: t > Wd("d1", 7) ? 1 : undefined, look: t > Wd("d1", 7) ? 1 : 0, mood: t > E("d1") ? "wink" : "happy", blink: lidAt(t, 30) }, 0.36);
  } });
// 16 — "Simonides lost half a fee, and gained a whole new way to remember. Not a bad deal."
add(S("e1") - 0.2, S("end") - 0.3, { set: "court", light: "day", dof: 8, sun: [40, 40],
  cam: [{ t: 0, pos: O("court", 0.3, 1.5, 2.4), look: O("court", 0, 1.3, -0.9), fov: 44, push: 0.002 }],
  focus: () => O("court", 0, 1.4, -0.9),
  cast: (t, c, out) => {
    simon(t, c, out, 0, -0.9, { expr: t > Wd("e1", 13) ? "smirk" : "smile_closed", prop: "diploma", wave: t > Wd("e1", 13) ? q(Math.sin(t * 9), 10) : undefined }, "court");
    const u = pop(t, Wd("e1", 2) - 0.1, 0.3); if (u > 0) fx(out, { key: "coinsHalf", cw: 300, ch: 320, draw: coins(true), x: SETS2.court - 0.5, y: 1.85, z: -0.8, w: 0.3 * u, h: 0.32 * u });
    void stars; void burst;
  } });

const ENDCARD = Math.round((S("end") - 0.3) * FPS);
export const EP2: Episode = {
  id: "ep2", frames: T.frames, shots: SH, endcard: ENDCARD,
  props: (H, H2, t) => {
    const m = H.laptop.material as THREE.MeshBasicMaterial;
    const tex = storyScreenTex("The Banquet That Fell", ["Long ago in Thessaly, a poet named Simonides sang at a feast...", "When the roof fell, he closed his eyes and walked the room in his mind: Scopas in the middle, Leon by the left column...", "Every guest had a place. Every place held a memory."]);
    if (m.map !== tex) { m.map = tex; m.needsUpdate = true; }
    const fallen = t > FALL + 0.55;
    // inside the hall: roof on before, gone (with rubble) after
    for (const b of H2.roofBeams) b.visible = !fallen;
    H2.roofTiles.visible = !fallen; H2.rubble.visible = fallen;
    // the facade top drops onto the porch
    const u = clamp01((t - FALL) / 0.55);
    H2.facadeTop.position.set(0, 4.4 - 3.6 * u * u, -3.7 + 0.3 * u);
    H2.facadeTop.rotation.set(0.35 * u * u, 0, 0.12 * u);
    H2.facadeTop.visible = u < 1;
    H2.courtRubble.visible = u >= 1;
  },
};
const fr = (s: number) => Math.round(s * FPS);
const Overlays: React.FC<{ f: number }> = ({ f }) => (
  <>
    <Card f={f} a={fr(0.5)} b={fr(S("h2") - 0.2)} y={250}><Pill size={76}>Ancient Greece · ~500 BC</Pill></Card>
    <Card f={f} a={fr(Wd("s1", 3) - 0.05)} b={fr(Wd("s1", 4) - 0.1)} y={240}><Title text="Simonides" size={120} color="#9fd0ff" /></Card>
    <Card f={f} a={fr(Wd("s1", 8) - 0.05)} b={fr(S("s2") - 0.15)} y={240}><Title text="Scopas" size={120} color="#d6b8ff" /></Card>
    <Card f={f} a={fr(Wd("s2", 11) - 0.05)} b={fr(S("s3") - 0.15)} y={1540} rot={2}><Pill size={70}>Castor &amp; Pollux</Pill></Card>
    <Card f={f} a={fr(Wd("m3", 6) - 0.05)} b={fr(Wd("m3", 10) - 0.1)} y={240}><Title text="The Memory Palace" size={104} color="#ffe46b" /></Card>
    <Card f={f} a={fr(Wd("m3", 13) - 0.05)} b={fr(S("m4") - 0.1)} y={240}><Pill size={66}>Places · Pictures · Stories</Pill></Card>
  </>
);
void paperCard; void Pen;
export const EP2Short = makeShort(EP2, Overlays);
export const EP2_FRAMES = T.frames;
