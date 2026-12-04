// EP4 "The Firehose": the old (unattributed) saying that a hard school is like drinking from a firehose, taken
// literally in a med-school lecture hall. Sam binges every Sunday and it washes back out; Ana drops each lecture
// into Synaptic Recall, gets an Anki deck and does ~15 minutes of cards a day. Turn the firehose into a fountain.
import React from "react";
import * as THREE from "three";
import TLJ from "../../../episodes/ep4/voice/timeline.json";
import {
  makeTL, shotList, O, Episode, fx, paperCard, bigText, bubble, pop, clamp01, q, hh, lidAt, sit, stand, walkSide, drSyn, burst,
  flashcard, sweat, Outfit, Stage, CamInfo, SETS2, FPS, Expr, STUDENTS, texCard, person,
} from "./kit";
import { Pen } from "../grades/toon";
import { appTex, clockTex } from "../grades/tex";
import { deckScreenTex, examQTex } from "./tex2";
import { makeShort, Card, Title, Pill } from "./Short";

const T = makeTL(TLJ);
const { S, E, Wd } = T;
const SAM: Outfit = { jacket: "#3c9a5f", hood: "#d9f2e0", pants: "#3b3f52", boots: "#2b2b33", hat: "hair", hair: "#5a3b2a", style: "messy", skin: "#f5c9a0" };
const SAM_WET: Outfit = { ...SAM, bags: true };
const ANA: Outfit = { jacket: "#d6455a", pants: "#2f3550", boots: "#f4f1ea", hat: "hair", hair: "#2a201a", style: "bun", glasses: "#1c1420", skin: "#a8714a" };
const PROF: Outfit = { jacket: "#8a6a40", pants: "#4a3f52", boots: "#2b2b33", hat: null, glasses: "#1c1420", moustache: "#e9e9ef", tie: "#c0353a", skin: "#ffe2c2", build: "stout" };
const NOZ: [number, number, number] = [1.25, 1.6, 1.4]; // lecture-local nozzle tip
const SAMSEAT: [number, number, number] = [0.8, 0.71, -2.55];
const BLAST = S("h2") + 0.2;

const drop = (p: Pen) => { p.ell(60, 60, 50, 42, "#7fc7ff", 7); p.ell(44, 46, 14, 9, "#e8f6ff", 0); };
const cloud = (t: number) => (p: Pen) => {
  for (const [x, y, r] of [[90, 90, 60], [160, 70, 72], [230, 95, 58]]) p.ell(x, y, r, r * 0.8, "#8a93a6", 8);
  for (let i = 0; i < 7; i++) { const u = ((t * 2 + i * 0.37) % 1); p.stroke([[60 + i * 30, 160 + u * 120], [54 + i * 30, 185 + u * 120]], 8, "#7fc7ff"); }
};
const SUBJ = ["ANATOMY", "BIOCHEM", "PHYSIOLOGY", "PHARMA", "HISTOLOGY"];

const { SH, add } = shotList();
const lectureExtras = (t: number, c: CamInfo, out: Stage, blasted: boolean) => {
  const spots: [number, number, number][] = [[-0.7, 0.36, -1.15], [2.0, 0.36, -1.15], [-0.6, 0.71, -2.55], [2.2, 0.71, -2.55], [0.0, 1.06, -3.95], [1.5, 1.06, -3.95]];
  spots.forEach(([x, y, z], i) => sit(c, out, 10 + i, STUDENTS[i % 6], `st${i % 6}`, "lecture", x, y, z, { expr: blasted ? (["shock", "dazed", "nervous", "shock"] as Expr[])[i % 4] : (["neutral", "focus", "smile", "tired"] as Expr[])[i % 4], blink: blasted ? 0 : lidAt(t, 10 + i) }));
};
/** the water jet from the nozzle to (tx, ty, tz) (lecture-local): drops + flying subject cards */
const jet = (t: number, out: Stage, tx: number, ty: number, tz: number, cards = true) => {
  const N = NOZ;
  for (let i = 0; i < 16; i++) {
    const s = ((t * 1.8 + i / 16) % 1), x = N[0] + (tx - N[0]) * s, y = N[1] + (ty - N[1]) * s + 0.35 * Math.sin(Math.PI * s), z = N[2] + (tz - N[2]) * s;
    fx(out, { key: "drop", cw: 120, ch: 120, draw: drop, x: SETS2.lecture + x + (hh(i) - 0.5) * 0.15 * s, y: y + (hh(i, 2) - 0.5) * 0.15 * s, z, w: 0.16 + 0.12 * s, h: 0.14 + 0.1 * s });
  }
  if (cards) for (let i = 0; i < 5; i++) {
    const s = ((t * 0.9 + i / 5) % 1), x = N[0] + (tx - N[0]) * s, y = N[1] + (ty - N[1]) * s + 0.45 * Math.sin(Math.PI * s), z = N[2] + (tz - N[2]) * s;
    fx(out, { key: `subj${SUBJ[i]}`, cw: 640, ch: 220, draw: paperCard([SUBJ[i]], "#fffaf0", "#1c1420", 90, 640, 220), x: SETS2.lecture + x, y, z, w: 0.42, h: 0.145, rot: (s * 6 + i) % 6.28 });
  }
};

// 1 — the saying: Sam and Ana arrive on day one
add(0, S("h2") - 0.15, { set: "hall", light: "day", dof: 5, sun: [55, 35],
  cam: [{ t: 0, pos: O("hall", -2.6, 1.35, 2.6), look: O("hall", -2.3, 1.15, -1.5), fov: 46, push: 0.0012 }],
  focus: () => O("hall", -2.3, 1.3, -1.45),
  cast: (t, c, out) => {
    const k = clamp01(t / 4.2), x = -3.9 + 1.9 * k;
    if (k < 1) { walkSide(c, out, 3, SAM, "sam", "hall", x, 0, -1.45, t, "grin"); walkSide(c, out, 4, ANA, "ana", "hall", x - 0.75, 0, -1.3, t + 0.3, "smile"); }
    else { stand(c, out, 3, SAM, "sam", "hall", -2.0, 0, -1.45, { expr: t > Wd("h1", 13) ? "shock" : "grin", blink: lidAt(t, 3) }); stand(c, out, 4, ANA, "ana", "hall", -2.75, 0, -1.3, { expr: "smile", blink: lidAt(t, 4) }); }
  } });
// 2 — "Med school took that literally." the professor opens the hose
add(S("h2") - 0.15, S("s1") - 0.15, { set: "lecture", light: "day", dof: 3, sun: [40, 40], kicks: [BLAST, BLAST + 0.25],
  cam: [{ t: 0, pos: O("lecture", 3.4, 2.0, 3.6), look: O("lecture", 0.4, 1.2, -2.0), fov: 50, push: 0.0018 }],
  focus: () => O("lecture", 1.0, 1.4, -1.0),
  cast: (t, c, out) => {
    const on = t > BLAST;
    lectureExtras(t, c, out, on);
    sit(c, out, 3, SAM, "sam", "lecture", ...SAMSEAT, { expr: on ? "shock" : "smile", blink: on ? 0 : lidAt(t, 3) });
    stand(c, out, 9, PROF, "prof", "lecture", 1.7, 0, 1.9, { expr: on ? "grin" : "smirk", blink: lidAt(t, 9) });
    if (on) jet(t, out, SAMSEAT[0], SAMSEAT[1] + 0.85, SAMSEAT[2], t > BLAST + 0.3);
    burst(out, t, BLAST - 0.02, SETS2.lecture + NOZ[0], NOZ[1], NOZ[2], 0.7, "#cfeeff");
  } });
// 3 — "Week one: anatomy, biochem, and physiology, all at once."
add(S("s1") - 0.15, S("s2") - 0.15, { set: "lecture", light: "day", dof: 9, sun: [40, 40],
  cam: [{ t: 0, pos: O("lecture", 1.6, 1.75, 0.2), look: O("lecture", 0.8, 1.5, -2.55), fov: 44, push: 0.0024, roll: 0.04 }],
  focus: () => O("lecture", 0.8, 1.55, -2.55),
  cast: (t, c, out) => {
    lectureExtras(t, c, out, true);
    sit(c, out, 3, SAM, "sam", "lecture", ...SAMSEAT, { expr: (["shock", "dazed"] as Expr[])[Math.floor(t * 3) % 2], blink: 0, headTilt: 6 * Math.sin(t * 9) });
    jet(t, out, SAMSEAT[0], SAMSEAT[1] + 0.85, SAMSEAT[2]);
  } });
// 4 — "Sam tried to drink all of it, every Sunday night."
add(S("s2") - 0.15, S("s3") - 0.15, { set: "dorm", light: "night", dof: 10, sun: [-60, 30],
  cam: [{ t: 0, pos: O("dorm", -2.1, 1.45, 1.0), look: O("dorm", -2.4, 1.2, -1.5), fov: 42, push: 0.0024 }],
  focus: () => O("dorm", -2.4, 1.3, -1.55),
  cast: (t, c, out) => {
    sit(c, out, 3, SAM_WET, "samT", "dorm", -2.4, 0.42, -1.55, { expr: t > Wd("s2", 3) ? "dazed" : "focus", prop: "highlighter", blink: lidAt(t, 3) });
    for (let i = 0; i < 6; i++) { const u = pop(t, S("s2") + i * 0.2, 0.25); if (u > 0) fx(out, { key: `subj${SUBJ[i % 5]}`, cw: 640, ch: 220, draw: paperCard([SUBJ[i % 5]], "#fffaf0", "#1c1420", 90, 640, 220), x: SETS2.dorm - 2.95 + (i % 3) * 0.5, y: 1.55 + Math.floor(i / 3) * 0.25, z: -1.35, w: 0.42 * u, h: 0.145 * u, rot: (hh(i) - 0.5) * 0.4 }); }
  } });
// 5 — "By Monday, it had all washed right back out."
add(S("s3") - 0.15, S("a1") - 0.2, { set: "lecture", light: "day", dof: 11, sun: [40, 40],
  cam: [{ t: 0, pos: O("lecture", 0.95, 1.55, -0.1), look: O("lecture", 0.8, 1.35, -2.55), fov: 40, push: 0.0024 }],
  focus: () => O("lecture", 0.8, 1.55, -2.55),
  cast: (t, c, out) => {
    sit(c, out, 3, SAM_WET, "samT", "lecture", ...SAMSEAT, { expr: "dazed", blink: lidAt(t, 3) });
    for (let k = 0; k < 4; k++) { const u = ((t * 1.3 + k * 0.25) % 1); fx(out, { key: "drop", cw: 120, ch: 120, draw: drop, x: SETS2.lecture + 0.8 + (k % 2 ? 0.3 : -0.3), y: 1.6 - u * 0.6, z: -2.4, w: 0.08, h: 0.07 }); }
    for (let i = 0; i < 3; i++) { const st = Wd("s3", 5) - 0.2 + i * 0.25, age = t - st; if (age > 0) fx(out, { key: `subj${SUBJ[i]}`, cw: 640, ch: 220, draw: paperCard([SUBJ[i]], "#fffaf0", "#1c1420", 90, 640, 220), x: SETS2.lecture + 0.8 + (i - 1) * 0.3, y: Math.max(0.8, 1.75 - age * 0.9), z: -2.3, w: 0.36, h: 0.125, rot: age * 2 * (i % 2 ? 1 : -1), soft: true }); }
  } });
// 6 — "His lab partner Ana had a different plan. One cup at a time."
add(S("a1") - 0.2, S("a2") - 0.15, { set: "hall", light: "day", dof: 10, sun: [50, 35],
  cam: [{ t: 0, pos: O("hall", 4.75, 1.4, 1.2), look: O("hall", 4.75, 1.2, -1.55), fov: 42, push: 0.0024 }],
  focus: () => O("hall", 4.6, 1.3, -1.5),
  cast: (t, c, out) => {
    stand(c, out, 4, ANA, "ana", "hall", 4.45, 0, -1.45, { expr: t > Wd("a1", 8) ? "smirk" : "smile", prop: t > Wd("a1", 8) ? "mug" : null, blink: lidAt(t, 4) });
  } });
// 7 — "After every lecture, she dropped it into Synaptic Recall and got an Anki deck."
add(S("a2") - 0.15, S("a3") - 0.15, { set: "dorm", light: "golden", dof: 9, sun: [60, 25],
  cam: [{ t: 0, pos: O("dorm", 2.05, 1.3, 0.55), look: O("dorm", 3.0, 1.0, -1.3), fov: 40, push: 0.0015 }, { t: Wd("a2", 4) - S("a2") + 0.3, dur: 30, pos: O("dorm", 2.5, 1.06, -0.4), look: O("dorm", 2.76, 0.93, -1.2), fov: 36, push: 0.0025 }],
  focus: (t) => (t < Wd("a2", 5) ? O("dorm", 3.1, 1.2, -1.4) : O("dorm", 2.76, 0.92, -1.2)),
  cast: (t, c, out) => sit(c, out, 4, ANA, "ana", "dorm", 3.32, 0.42, -1.6, { expr: "smile", look: -1, blink: lidAt(t, 4) }) });
// 8 — "Then fifteen minutes of cards a day. Sip. Sip. Sip."
add(S("a3") - 0.15, S("d1") - 0.15, { set: "dorm", light: "golden", dof: 11, sun: [70, 22],
  cam: [{ t: 0, pos: O("dorm", 1.05, 1.15, 1.35), look: O("dorm", 1.25, 0.95, -0.75), fov: 40, push: 0.0024 }],
  focus: () => O("dorm", 1.25, 0.95, -0.75),
  cast: (t, c, out) => {
    sit(c, out, 4, ANA, "ana", "dorm", 1.25, 0.05, -0.75, { expr: "smile_closed", prop: "phone", blink: lidAt(t, 4) });
    const sips = [Wd("a3", 7), Wd("a3", 8), Wd("a3", 9)];
    const k = sips.filter((s) => t >= s - 0.05).length;
    if (k === 0) flashcard(out, t, S("a3") + 0.1, Wd("a3", 4), SETS2.dorm + 1.25, 1.3, -0.6, 0.46);
    else flashcard(out, t, sips[k - 1] - 0.05, sips[k - 1] + 0.18, SETS2.dorm + 1.25 + (k - 2) * 0.12, 1.3, -0.6, 0.46);
  } });
// 9 — Dr. Synapse at the water fountain: "Nobody can drink a firehose. But anybody can drink one cup a day!"
add(S("d1") - 0.15, S("r1") - 0.2, { set: "hall", light: "day", dof: 10, sun: [50, 35],
  cam: [{ t: 0, pos: O("hall", 4.85, 1.35, 2.3), look: O("hall", 4.85, 1.05, -1.5), fov: 46, push: 0.002 }],
  focus: () => O("hall", 5.0, 1.15, -1.4),
  cast: (t, c, out) => {
    drSyn(c, out, "hall", 5.35, 0, -1.15, { talk: T.talkAt("d1", t), mood: t > E("d1") ? "wink" : "happy", point: t > Wd("d1", 9) && t < E("d1") ? 0.6 : undefined, wave: t < Wd("d1", 2) ? q(Math.sin(t * 10), 10) : undefined, blink: lidAt(t, 30) }, 0.5);
    stand(c, out, 4, ANA, "ana", "hall", 4.35, 0, -1.45, { expr: "smile_closed", prop: "mug", blink: lidAt(t, 4) });
  } });
// 10 — "By finals, Ana had worked through the whole ocean, one cup at a time."
add(S("r1") - 0.2, S("r2") - 0.12, { set: "exam", light: "day", dof: 10, sun: [35, 40],
  cam: [{ t: 0, pos: O("exam", 1.15, 1.35, 0.75), look: O("exam", 1.05, 1.25, -1.5), fov: 40, push: 0.0028 }],
  focus: () => O("exam", 1, 1.28, -1.5),
  cast: (t, c, out) => {
    sit(c, out, 4, ANA, "ana", "exam", 1, 0.42, -1.5, { expr: t > Wd("r1", 8) ? "smirk" : "focus", prop: "pen", blink: lidAt(t, 4) });
    fx(out, { key: "examq", cw: 768, ch: 1000, draw: texCard(examQTex("Describe the path of blood through the heart.")), x: SETS2.exam + 1.0, y: 0.73, z: -1.0, w: 0.26, h: 0.34, flat: true, rot: -0.1 });
    for (let i = 0; i < 6; i++) { const u = pop(t, S("r1") + 0.3 + i * 0.3, 0.25); if (u > 0) fx(out, { key: "mugfx", cw: 220, ch: 240, draw: mugDraw, x: SETS2.exam + 1.55 + (i % 3) * 0.13, y: 1.4 + Math.floor(i / 3) * 0.16, z: -1.3, w: 0.12 * u, h: 0.13 * u }); }
  } });
// 11 — "Sam was still soaking wet."
add(S("r2") - 0.12, S("r3") - 0.2, { set: "exam", light: "day", dof: 11, sun: [35, 40],
  cam: [{ t: 0, pos: O("exam", -0.85, 1.45, 0.85), look: O("exam", -1.05, 1.35, -1.5), fov: 42, push: 0.0028 }],
  focus: () => O("exam", -1, 1.28, -1.5),
  cast: (t, c, out) => {
    sit(c, out, 3, SAM_WET, "samT", "exam", -1, 0.42, -1.5, { expr: "tired", prop: "pen", blink: lidAt(t, 3) });
    fx(out, { key: `cloud${q(t, 15)}`, cw: 320, ch: 300, draw: cloud(q(t, 15)), x: SETS2.exam - 1, y: 1.86, z: -1.45, w: 0.46, h: 0.43 });
    fx(out, { key: "puddle", cw: 300, ch: 150, draw: (p) => { p.ell(150, 75, 140, 58, "#6f97c6", 0); p.ell(120, 62, 60, 16, "#a9c9ea", 0); }, x: SETS2.exam - 1, y: 0.01, z: -1.2, w: 1.0, h: 0.5, flat: true });
  } });
// 12 — "So turn the firehose into a water fountain." everyone sips
add(S("r3") - 0.2, S("end") - 0.3, { set: "hall", light: "day", dof: 8, sun: [50, 35],
  cam: [{ t: 0, pos: O("hall", 4.8, 1.45, 2.4), look: O("hall", 4.8, 1.1, -1.5), fov: 46, push: 0.0018 }],
  focus: () => O("hall", 4.9, 1.2, -1.4),
  cast: (t, c, out) => {
    stand(c, out, 3, SAM, "sam", "hall", 4.25, 0, -1.4, { expr: t > Wd("r3", 6) ? "laugh" : "grin", prop: "mug", blink: lidAt(t, 3) });
    stand(c, out, 4, ANA, "ana", "hall", 5.55, 0, -1.4, { expr: "grin", prop: "mug", blink: lidAt(t, 4) }, true);
    drSyn(c, out, "hall", 5.0, 0, -0.95, { mood: t > Wd("r3", 6) ? "wink" : "proud", wave: q(Math.sin(t * 10), 10), blink: lidAt(t, 30) }, 0.42);
    for (let k = 0; k < 6; k++) { const s = ((t * 1.4 + k / 6) % 1); fx(out, { key: "drop", cw: 120, ch: 120, draw: drop, x: SETS2.hall + 5.0 + 0.1 * s, y: 1.12 + 0.18 * Math.sin(Math.PI * s), z: -1.6 + 0.12 * s, w: 0.05, h: 0.045 }); }
  } });

function mugDraw(p: Pen) {
  p.poly([[40, 40], [160, 40], [150, 200], [50, 200]], "#f4f1ea", 9); p.arc(170, 110, 34, 44, -90, 90, 12); p.ell(100, 40, 60, 14, "#7fc7ff", 7);
  p.poly([[64, 100], [136, 100], [132, 150], [68, 150]], "#e5478f", 0);
}

const ENDCARD = Math.round((S("end") - 0.3) * FPS);
export const EP4: Episode = {
  id: "ep4", frames: T.frames, shots: SH, endcard: ENDCARD,
  props: (H, H2, t, sh) => {
    H2.hose.visible = sh.set === "lecture";
    const m = H.laptop.material as THREE.MeshBasicMaterial;
    const tex = t >= Wd("a2", 10) ? deckScreenTex("Anatomy · Week 1", "Which chamber pumps blood to the whole body?", "Left ventricle") : t >= Wd("a2", 4) ? appTex(1, "Anatomy_Week1_Lecture3.pdf") : appTex(0);
    if (m.map !== tex) { m.map = tex; m.needsUpdate = true; }
    const cm = H.dormClock.material as THREE.MeshBasicMaterial, ct = clockTex(11, 50, "sun");
    if (cm.map !== ct) { cm.map = ct; cm.needsUpdate = true; }
  },
};
const fr = (s: number) => Math.round(s * FPS);
const Overlays: React.FC<{ f: number }> = ({ f }) => (
  <>
    <Card f={f} a={fr(Wd("h1", 7) - 0.1)} b={fr(S("h2") - 0.15)} y={240}><Pill size={62}>“Like drinking from a firehose.”</Pill></Card>
    <Card f={f} a={fr(S("s1") - 0.1)} b={fr(S("s2") - 0.15)} y={240}><Pill size={80}>Week one</Pill></Card>
    <Card f={f} a={fr(S("s2") - 0.1)} b={fr(S("s3") - 0.15)} y={240}><Pill size={74}>Sunday, 11:50 p.m.</Pill></Card>
    <Card f={f} a={fr(Wd("a1", 3) - 0.05)} b={fr(S("a2") - 0.15)} y={240}><Title text="Ana" size={130} color="#ff9fb0" /></Card>
    <Card f={f} a={fr(Wd("a3", 1) - 0.05)} b={fr(S("d1") - 0.15)} y={240} rot={2}><Pill size={70} bg="#d9ffe6">15 min a day</Pill></Card>
    <Card f={f} a={fr(S("r1") - 0.1)} b={fr(S("r2") - 0.12)} y={240}><Pill size={80}>Finals</Pill></Card>
  </>
);
void bubble; void sweat; void bigText; void person;
export const EP4Short = makeShort(EP4, Overlays);
export const EP4_FRAMES = T.frames;
