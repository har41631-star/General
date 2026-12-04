// EP3 "2 A.M.": Priya crams anatomy at 2 a.m. (slide 12 of 340, coffee number four, "Fourteen?"), remembers her
// roommate's trick, drops the lecture into Synaptic Recall and picks Story: Dr. Synapse turns the heart into a city
// (four neighbourhoods = four chambers; red blood cells = delivery trucks dropping off oxygen). Flashcards, bed by
// three, and at nine she can see the whole city. Facts: the heart has four chambers; red blood cells carry oxygen.
import React from "react";
import * as THREE from "three";
import TLJ from "../../../episodes/ep3/voice/timeline.json";
import {
  makeTL, shotList, O, Episode, fx, paperCard, bigText, bubble, pop, clamp01, ease, q, hh, lidAt, sit, stand, drSyn, burst,
  flashcard, sweat, bulb, Outfit, Stage, CamInfo, SETS2, FPS, Expr, FrontOpts, talkExpr, person, STUDENTS, texCard,
} from "./kit";
import { Pen } from "../grades/toon";
import { appTex, clockTex } from "../grades/tex";
import { storyScreenTex, lectureSlideTex, examQTex, heartMapTex } from "./tex2";
import { makeShort, Card, Title, Pill } from "./Short";

const T = makeTL(TLJ);
const { S, E, Wd } = T;
const PRIYA: Outfit = { jacket: "#7b5ac9", hood: "#e9dcff", pants: "#2f3550", boots: "#f4f1ea", hat: "hair", hair: "#3a2420", style: "long", skin: "#c99067" };
const PRIYA_TIRED: Outfit = { ...PRIYA, bags: true };
const DESK: [number, number, number] = [3.32, 0.42, -1.6];
const LAP: [number, number, number] = [2.76, 0.92, -1.2];
const STORY = Wd("u1", 9);
const DOC_IN = S("d1") - 0.35;
const CITY = S("c1") - 0.25;

const mug = (p: Pen) => {
  p.poly([[40, 40], [160, 40], [150, 200], [50, 200]], "#f4f1ea", 9); p.arc(170, 110, 34, 44, -90, 90, 12); p.ell(100, 40, 60, 14, "#5a3420", 7);
  p.poly([[64, 100], [136, 100], [132, 150], [68, 150]], "#e5478f", 0);
};
const swim = (t: number) => (p: Pen) => {
  const g = p.g, letters = "ATRIUMVENTRICLEMITRALAORTA";
  g.font = "700 70px Inter"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#1c1420";
  for (let i = 0; i < 18; i++) { const x = 60 + (i % 6) * 100 + 18 * Math.sin(t * 3 + i), y = 70 + Math.floor(i / 6) * 120 + 22 * Math.sin(t * 2.4 + i * 1.7); g.save(); g.translate(x, y); g.rotate(0.4 * Math.sin(t * 2 + i)); g.fillText(letters[i], 0, 0); g.restore(); }
};
const note = paperCard(["TRY", "SYNAPTIC", "RECALL ;)"], "#ffe86b", "#1c1420", 70, 400, 360);
const truck = (p: Pen) => {
  p.poly([[20, 60], [240, 60], [240, 170], [20, 170]], "#d62f3c", 9);
  p.poly([[240, 95], [300, 95], [330, 130], [330, 170], [240, 170]], "#b8202c", 9); p.poly([[255, 105], [295, 105], [315, 130], [255, 130]], "#cfe7ff", 6);
  p.ell(130, 115, 48, 30, "#ff6b78", 7); p.ell(130, 115, 20, 11, "#d62f3c", 0);
  for (const x of [70, 270]) p.ell(x, 175, 28, 28, "#2a2630", 8);
};
const o2 = (p: Pen) => { p.ell(80, 80, 66, 66, "#bfe8ff", 9); bigText("O₂", "#1c1420", 70, 160, 160)(p); };
const heartMini = (p: Pen) => {
  p.ell(240, 170, 225, 150, "#ffffff", 10);
  for (const [x, y, r] of [[420, 380, 18], [450, 340, 26]]) p.ell(x, y, r, r, "#ffffff", 8);
  const im = heartMapTex().image as HTMLCanvasElement; p.g.drawImage(im, 120, 60, 240, 220); p.g.lineWidth = 8; p.g.strokeStyle = "#1c1420"; p.g.strokeRect(120, 60, 240, 220);
};

const { SH, add } = shotList();
const priya = (t: number, c: CamInfo, out: Stage, fo: Partial<FrontOpts>, o: Outfit = PRIYA_TIRED) =>
  sit(c, out, 7, o, o.bags ? "priyaT" : "priya", "dorm", DESK[0], DESK[1], DESK[2], { expr: "tired", look: -1, blink: lidAt(t, 7), ...fo });

// 1 — "It's two a.m. Priya's anatomy exam is at nine."
add(0, S("h2") - 0.12, { set: "dorm", light: "night", dof: 8, sun: [-60, 30],
  cam: [{ t: 0, pos: O("dorm", 2.0, 1.75, 2.0), look: O("dorm", 2.9, 1.55, -1.6), fov: 44, push: 0.0018 }],
  focus: () => O("dorm", 3.2, 1.3, -1.6),
  cast: (t, c, out) => priya(t, c, out, { expr: "tired" }) });
// 2 — "She's on slide twelve... of three hundred and forty."
add(S("h2") - 0.12, S("p1") - 0.15, { set: "dorm", light: "night", dof: 9, sun: [-60, 30], kicks: [Wd("h3", 1)],
  cam: [{ t: 0, pos: O("dorm", 2.5, 1.06, -0.4), look: O("dorm", 2.76, 0.93, -1.2), fov: 36, push: 0.002 }, { t: Wd("h3", 1) - S("h2") + 0.12, dur: 1, pos: O("dorm", 2.15, 1.3, 0.2), look: O("dorm", 3.2, 1.25, -1.55), fov: 36, push: 0.004 }],
  focus: (t) => (t < Wd("h3", 1) ? LAP : O("dorm", 3.3, 1.3, -1.6)),
  cast: (t, c, out) => priya(t, c, out, { expr: t > Wd("h3", 1) ? "shock" : "tired", look: t > Wd("h3", 1) ? 0 : -1 }) });
// 3 — "Coffee number four. The words start swimming."
add(S("p1") - 0.15, S("p2") - 0.15, { set: "dorm", light: "night", dof: 10, sun: [-60, 30],
  cam: [{ t: 0, pos: O("dorm", 2.5, 1.35, 0.4), look: O("dorm", 3.0, 1.15, -1.4), fov: 40, push: 0.0022 }],
  focus: () => O("dorm", 3.1, 1.2, -1.4),
  cast: (t, c, out) => {
    const swimT = Wd("p1", 3) - 0.1;
    priya(t, c, out, { expr: t > swimT ? "dazed" : "tired", prop: "mug", look: t > swimT ? 0 : -1 });
    for (let i = 0; i < 4; i++) { const u = pop(t, S("p1") - 0.1 + i * 0.22, 0.25); if (u > 0) fx(out, { key: "mug", cw: 220, ch: 240, draw: mug, x: SETS2.dorm + 2.3 + i * 0.13, y: 0.84, z: -0.95, w: 0.12 * u, h: 0.13 * u }); }
    if (t > swimT) fx(out, { key: `swim${q(t, 15)}`, cw: 640, ch: 380, draw: swim(q(t, 15)), x: SETS2.dorm + 2.85, y: 1.38, z: -1.0, w: 0.55, h: 0.33, soft: true });
  } });
// 4 — "How many chambers does the heart have?" — "Fourteen?"
add(S("p2") - 0.15, S("p4") - 0.15, { set: "dorm", light: "night", dof: 12, sun: [-60, 30],
  cam: [{ t: 0, pos: O("dorm", 3.0, 1.42, 0.45), look: O("dorm", 3.25, 1.38, -1.6), fov: 40, push: 0.003 }],
  focus: () => O("dorm", 3.32, 1.3, -1.6),
  cast: (t, c, out) => {
    const talk = T.talkAt("p3", t);
    priya(t, c, out, { expr: t > S("p3") - 0.05 ? talkExpr(talk, "relief_open", "confused") : "confused", look: 0 });
    const b = pop(t, S("p3") - 0.05, 0.25); if (b > 0) fx(out, { key: "fourteen", cw: 700, ch: 360, draw: bubble("Fourteen?", 100), x: SETS2.dorm + 3.22, y: 1.86, z: -1.4, w: 0.48 * b, h: 0.25 * b });
    if (t > E("p3")) { const u = ((t - E("p3")) * 1.2) % 1; fx(out, { key: "sweat", cw: 120, ch: 130, draw: sweat, x: SETS2.dorm + 3.55, y: 1.62 - u * 0.2, z: -1.5, w: 0.06, h: 0.065 }); }
  } });
// 5 — "Then she remembers her roommate's trick." the sticky note on the laptop
add(S("p4") - 0.15, S("u1") - 0.1, { set: "dorm", light: "night", dof: 10, sun: [-60, 30],
  cam: [{ t: 0, pos: O("dorm", 2.4, 1.3, 0.3), look: O("dorm", 3.0, 1.2, -1.4), fov: 40, push: 0.0024 }],
  focus: () => O("dorm", 3.1, 1.25, -1.4),
  cast: (t, c, out) => {
    priya(t, c, out, { expr: t > Wd("p4", 4) ? "grin" : "focus", look: -1 });
    const u = pop(t, Wd("p4", 3), 0.3); if (u > 0) fx(out, { key: "note", cw: 400, ch: 360, draw: note, x: SETS2.dorm + 2.55, y: 1.2, z: -1.05, w: 0.24 * u, h: 0.22 * u, rot: 0.12 });
    const b = pop(t, Wd("p4", 1), 0.3); if (b > 0) fx(out, { key: "bulb", cw: 400, ch: 320, draw: bulb, x: SETS2.dorm + 3.35, y: 1.8, z: -1.5, w: 0.32 * b, h: 0.26 * b });
  } });
// 6 — "She drops the lecture into Synaptic Recall, and picks Story."
add(S("u1") - 0.1, S("d1") - 0.4, { set: "dorm", light: "night", dof: 9, sun: [-60, 30],
  cam: [{ t: 0, pos: O("dorm", 2.5, 1.06, -0.4), look: O("dorm", 2.76, 0.93, -1.2), fov: 36, push: 0.0025 }],
  focus: () => LAP,
  cast: (t, c, out) => {
    priya(t, c, out, { expr: "smile", look: -1 });
    const k = clamp01((t - (Wd("u1", 1) - 0.5)) / 0.6);
    if (k > 0 && k < 1) fx(out, { key: "pdf", cw: 200, ch: 260, draw: paperCard(["PDF"], "#ffffff", "#d9534f", 80, 200, 260), x: SETS2.dorm + 2.76 + (1 - k) * 0.15, y: 1.5 - 0.5 * k * k, z: -1.1, w: 0.12, h: 0.16, rot: (1 - k) * 0.6 });
  } });
// 7 — Dr. Synapse: "Ah, the heart! Let me tell you about a very busy little city."
add(S("d1") - 0.4, CITY, { set: "dorm", light: "night", dof: 10, sun: [-55, 30],
  cam: [{ t: 0, pos: O("dorm", 2.0, 1.25, 0.85), look: O("dorm", 2.7, 1.05, -1.2), fov: 40, push: 0.002 }],
  focus: () => O("dorm", 2.4, 1.15, -1.0),
  cast: (t, c, out) => {
    priya(t, c, out, { expr: t < DOC_IN + 0.5 ? "shock" : "grin", look: -1, blink: t < DOC_IN + 0.5 ? 0 : lidAt(t, 7) });
    burst(out, t, DOC_IN - 0.05, SETS2.dorm + 2.7, 1.0, -1.05, 0.8, "#ff9fc8");
    const s = pop(t, DOC_IN, 0.35);
    if (s > 0.01) drSyn(c, out, "dorm", 2.38, 0.75, -0.98, { talk: T.talkAt("d1", t), wave: t < S("d1") + 0.6 ? q(Math.sin(t * 12), 10) : undefined, mood: "happy", blink: lidAt(t, 30) }, 0.36 * s);
  } });
// 8 — the heart city: "Suddenly the heart is a city with four neighborhoods."
add(CITY, S("c2") - 0.15, { set: "heart", light: "day", dof: 0, sun: [40, 45],
  cam: [{ t: 0, pos: O("heart", 0, 7.5, 9.0), look: O("heart", 0, 0.3, -1.4), fov: 50, push: 0.0012 }, { t: 1.2, dur: 50, pos: O("heart", 0.3, 3.2, 5.6), look: O("heart", 0, 0.8, -0.8), fov: 50, push: 0.001 }],
  focus: () => O("heart", 0, 0.8, 1.6),
  cast: (t, c, out) => {
    stand(c, out, 7, PRIYA, "priya", "heart", -0.45, 0, 1.6, { expr: "shock", blink: lidAt(t, 7), look: 1 });
    drSyn(c, out, "heart", 0.4, 0, 1.6, { wave: q(Math.sin(t * 10), 10), mood: "happy", talk: 0, blink: lidAt(t, 30) }, 0.5);
    trucks(t, out);
  } });
// 9 — "Red blood cells are delivery trucks, dropping off oxygen at every door."
add(S("c2") - 0.15, S("c3") - 0.2, { set: "heart", light: "day", dof: 6, sun: [40, 40],
  cam: [{ t: 0, pos: O("heart", 0.3, 1.0, 3.0), look: O("heart", 0, 0.35, -2.0), fov: 48, push: 0.0018 }, { t: 2.0, dur: 40, pos: O("heart", 0.9, 1.1, 0.2), look: O("heart", -1.5, 0.35, -1.0), fov: 48, push: 0.0015 }],
  focus: () => O("heart", 0, 0.4, -1.0),
  cast: (t, c, out) => {
    trucks(t, out, true);
    stand(c, out, 7, PRIYA, "priya", "heart", -0.55, 0, 1.4, { expr: t > Wd("c2", 8) ? "grin" : "smile", blink: lidAt(t, 7), look: 1 });
  } });
// 10 — "Twenty minutes later, she isn't memorizing anymore. She gets it."
add(S("c3") - 0.2, S("b1") - 0.15, { set: "dorm", light: "night", dof: 10, sun: [-55, 30],
  cam: [{ t: 0, pos: O("dorm", 2.4, 1.35, 0.6), look: O("dorm", 3.05, 1.2, -1.4), fov: 40, push: 0.0024 }, { t: Wd("c3", 7) - S("c3") + 0.2, dur: 22, pos: O("dorm", 2.9, 1.32, -0.2), look: O("dorm", 3.25, 1.28, -1.6), fov: 38, push: 0.003, roll: 0.05 }],
  focus: () => O("dorm", 3.3, 1.3, -1.6),
  cast: (t, c, out) => {
    priya(t, c, out, { expr: t > Wd("c3", 7) ? "smirk" : "focus", look: t > Wd("c3", 7) ? 0 : -1 }, PRIYA);
    const u = pop(t, Wd("c3", 8), 0.3); if (u > 0) fx(out, { key: "bulb", cw: 400, ch: 320, draw: bulb, x: SETS2.dorm + 3.35, y: 1.88, z: -1.5, w: 0.34 * u, h: 0.27 * u });
  } });
// 11 — "A quick run through the Anki deck..."
add(S("b1") - 0.15, Wd("b1", 7) - 0.1, { set: "dorm", light: "night", dof: 11, sun: [-55, 30],
  cam: [{ t: 0, pos: O("dorm", 3.05, 1.4, 0.1), look: O("dorm", 3.3, 1.35, -1.6), fov: 40, push: 0.0024 }],
  focus: () => O("dorm", 3.32, 1.3, -1.6),
  cast: (t, c, out) => {
    priya(t, c, out, { expr: "smile_closed", prop: "phone", look: 0 }, PRIYA);
    flashcard(out, t, S("b1") + 0.05, Wd("b1", 5), SETS2.dorm + 3.3, 1.66, -1.4, 0.4);
  } });
// 12 — "...and bed by three. Not perfect, but way better than seven."
add(Wd("b1", 7) - 0.1, S("x1") - 0.25, { set: "dorm", light: "night", dof: 6, sun: [-55, 30],
  cam: [{ t: 0, pos: O("dorm", 1.7, 1.45, 2.3), look: O("dorm", 1.75, 1.25, -1.3), fov: 48, push: 0.0015 }],
  focus: () => O("dorm", 1.3, 0.9, -0.75),
  cast: (t, c, out) => {
    sit(c, out, 7, PRIYA, "priya", "dorm", 1.25, 0.05, -0.75, { expr: "smile_closed", blink: 1 });
    for (let i = 0; i < 3; i++) { const a = ((t * 0.7 + i * 0.33) % 1); fx(out, { key: `z${i}`, cw: 160, ch: 160, draw: bigText(i ? "z" : "Z", "#ffffff", 120, 160, 160), x: SETS2.dorm + 1.5 + 0.25 * a, y: 1.25 + 0.5 * a, z: -0.7, w: 0.14 * (1 - 0.3 * i), h: 0.14 * (1 - 0.3 * i), rot: 0.2 }); }
  } });
// 13 — 9 a.m.: "Name the four chambers of the heart."
add(S("x1") - 0.25, S("x2") - 0.1, { set: "exam", light: "day", dof: 10, sun: [35, 45],
  cam: [{ t: 0, pos: O("exam", 0, 1.9, 1.4), look: O("exam", -0.95, 0.95, -1.4), fov: 44, push: 0.002 }, { t: Wd("x1", 3) - S("x1") + 0.25, dur: 26, pos: O("exam", -0.85, 1.35, 0.4), look: O("exam", -1.0, 1.0, -1.3), fov: 40, push: 0.002 }],
  focus: (t) => (t < Wd("x1", 3) ? O("exam", -1, 1.3, -1.5) : O("exam", -1.0, 0.73, -1.0)),
  cast: (t, c, out) => {
    sit(c, out, 7, PRIYA, "priya", "exam", -1, 0.42, -1.5, { expr: "focus", prop: "pen", blink: lidAt(t, 7) });
    for (let i = 0; i < 5; i++) sit(c, out, 40 + i, STUDENTS[i], `st${i}`, "exam", [1, 3, -3, -1, 1][i], 0.42, [-1.5, -1.5, -3.1, -3.1, -3.1][i] - 0.45 * (i > 1 ? 1 : 0), { expr: "focus", blink: lidAt(t, 40 + i) });
    fx(out, { key: "examq", cw: 768, ch: 1000, draw: texCard(examQTex("Name the four chambers of the heart.")), x: SETS2.exam - 1.0, y: 0.73, z: -1.0, w: 0.26, h: 0.34, flat: true, rot: 0.1 });
  } });
// 14 — "She can see the whole city."
add(S("x2") - 0.1, S("e1") - 0.2, { set: "exam", light: "day", dof: 12, sun: [35, 40],
  cam: [{ t: 0, pos: O("exam", -0.85, 1.35, 0.75), look: O("exam", -1.05, 1.25, -1.5), fov: 40, push: 0.003 }],
  focus: () => O("exam", -1, 1.28, -1.5),
  cast: (t, c, out) => {
    sit(c, out, 7, PRIYA, "priya", "exam", -1, 0.42, -1.5, { expr: t > Wd("x2", 3) ? "smirk" : "smile_closed", prop: "pen", blink: t < Wd("x2", 3) ? 1 : lidAt(t, 7) });
    const u = pop(t, S("x2") - 0.05, 0.3); if (u > 0) fx(out, { key: "heartMini", cw: 520, ch: 420, draw: heartMini, x: SETS2.exam - 1.32, y: 1.7, z: -1.3, w: 0.44 * u, h: 0.36 * u });
  } });
// 15 — "Same lecture. Same night. Just a story, instead of a staring contest."
add(S("e1") - 0.2, S("end") - 0.3, { set: "dorm", light: "golden", dof: 9, sun: [60, 25],
  cam: [{ t: 0, pos: O("dorm", 2.0, 1.3, 1.3), look: O("dorm", 2.7, 1.1, -1.2), fov: 42, push: 0.0018 }],
  focus: () => O("dorm", 2.5, 1.15, -1.0),
  cast: (t, c, out) => {
    sit(c, out, 7, PRIYA, "priya", "dorm", DESK[0], DESK[1], DESK[2], { expr: t > Wd("e1", 9) ? "laugh" : "grin", look: -1, blink: lidAt(t, 7), wave: t > Wd("e1", 9) ? q(Math.sin(t * 10), 10) : undefined });
    drSyn(c, out, "dorm", 2.38, 0.75, -0.98, { mood: t > Wd("e1", 9) ? "wink" : "happy", wave: t > Wd("e1", 9) ? q(Math.sin(t * 11), 10) : undefined, blink: lidAt(t, 30) }, 0.36);
  } });

// red-blood-cell trucks on the city's roads (cross + ring), with oxygen dropped at the doors
function trucks(t: number, out: Stage, close = false) {
  const routes: [number, number, number, number][] = [[-4.5, -1.0, 4.5, -1.0], [4.5, -1.0, -4.5, -1.0], [0, -5.5, 0, 3.5], [0, 3.5, 0, -5.5], [-4.84, 3.84, 4.84, 3.84]];
  for (let i = 0; i < 7; i++) {
    const r = routes[i % routes.length], u = ((t * 0.12 + hh(i, 2)) % 1), x = r[0] + (r[2] - r[0]) * u, z = r[1] + (r[3] - r[1]) * u + (i % 2 ? 0.18 : -0.18);
    fx(out, { key: "truck", cw: 340, ch: 210, draw: truck, x: SETS2.heart + x, y: 0.2, z, w: 0.62, h: 0.38 });
    if (close && Math.abs(Math.sin(t * 2 + i)) > 0.7) fx(out, { key: "o2", cw: 160, ch: 160, draw: o2, x: SETS2.heart + x, y: 0.62 + 0.15 * Math.sin(t * 3 + i), z: z + 0.05, w: 0.22, h: 0.22 });
  }
}

const ENDCARD = Math.round((S("end") - 0.3) * FPS);
export const EP3: Episode = {
  id: "ep3", frames: T.frames, shots: SH, endcard: ENDCARD, flashes: [Math.round(CITY * FPS)],
  props: (H, _H2, t) => {
    const m = H.laptop.material as THREE.MeshBasicMaterial;
    const tex = t >= STORY ? storyScreenTex("The Heart: A Very Busy City", ["Picture a city with four neighborhoods. Two small ones on top, the atria, where the deliveries arrive.", "Two big ones below, the ventricles, the strongest pumps in town.", "Red blood cells are the delivery trucks..."])
      : t >= Wd("u1", 1) ? appTex(1, "Lecture_09_The_Heart.pdf") : t >= S("u1") - 0.1 ? appTex(0) : lectureSlideTex(12, 340);
    if (m.map !== tex) { m.map = tex; m.needsUpdate = true; }
    // the clock hangs over Priya's desk and creeps from 2:00 toward 3:00
    const cg = H.dormClock.parent!;
    cg.position.set(2.9, 2.45, -2.58);
    const min = Math.min(59, Math.floor(Math.max(0, t) * (t > Wd("b1", 7) ? 1.2 : 0.4)));
    const ct = t > Wd("b1", 7) ? clockTex(3, 0) : clockTex(2, min);
    const cm = H.dormClock.material as THREE.MeshBasicMaterial; if (cm.map !== ct) { cm.map = ct; cm.needsUpdate = true; }
  },
};
const fr = (s: number) => Math.round(s * FPS);
const Overlays: React.FC<{ f: number }> = ({ f }) => (
  <>
    <Card f={f} a={fr(0.4)} b={fr(S("h2") - 0.15)} y={250}><Pill size={80}>2:00 a.m.</Pill></Card>
    <Card f={f} a={fr(Wd("h2", 3) - 0.05)} b={fr(S("p1") - 0.15)} y={250}><Pill size={84} bg={undefined}>Slide 12 / 340</Pill></Card>
    <Card f={f} a={fr(S("p1"))} b={fr(S("p2") - 0.15)} y={250}><Pill size={76}>Coffee #4</Pill></Card>
    <Card f={f} a={fr(STORY - 0.05)} b={fr(S("d1") - 0.4)} y={1560} rot={2}><Pill size={70} bg="#ffe9c9">Story mode</Pill></Card>
    <Card f={f} a={fr(Wd("b1", 8) - 0.05)} b={fr(S("x1") - 0.25)} y={250}><Pill size={74}>Bed by 3:00</Pill></Card>
    <Card f={f} a={fr(S("x1") - 0.1)} b={fr(Wd("x1", 3) - 0.1)} y={250}><Pill size={80}>9:00 a.m.</Pill></Card>
  </>
);
void Title; void person; void ease;
export const EP3Short = makeShort(EP3, Overlays);
export const EP3_FRAMES = T.frames;
