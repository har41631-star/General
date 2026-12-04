// EP1 "The Man Who Memorized Nonsense": Hermann Ebbinghaus (1879-85) and the forgetting curve -> spaced repetition
// -> Anki decks. Facts: he made ~2,300 nonsense syllables and was his own only subject; after 20 minutes he kept
// only ~58 % of a learned list ("nearly half gone"); repetitions spread out over time fade more slowly.
import React from "react";
import TLJ from "../../../episodes/ep1/voice/timeline.json";
import {
  makeTL, shotList, O, Episode, fx, paperCard, bigText, pop, clamp01, ease, q, hh, lidAt, sit, stand, drSyn, burst, puffs,
  flashcard, STUDENTS, Outfit, Stage, CamInfo, SETS2, FPS, bubble, Expr, FrontOpts,
} from "./kit";
import { Pen } from "../grades/toon";
import { deckScreenTex } from "./tex2";
import { makeShort, Card, Title, Pill } from "./Short";
import * as THREE from "three";

const T = makeTL(TLJ);
const { S, E, Wd } = T;
const EB: Outfit = { jacket: "#3a3d47", pants: "#2b2b33", boots: "#1c1420", hat: "hair", hair: "#5a3b2a", style: "neat", glasses: "#1c1420", beard: "#6b4a2e", skin: "#f5c9a0", tie: "#e8e2d0" };
const MAYA: Outfit = { ...STUDENTS[3], jacket: "#5fb3a6", hair: "#2a201a" };
const DESK: [number, number, number] = [-0.6, 0.42, -1.65];
const BOARD = { x: 2.0, y: 1.42, z: -1.5, yaw: -0.35 };
const onBoard = (dx: number, dy: number, dz = 0.045): [number, number, number] =>
  [SETS2.study + BOARD.x + dx * Math.cos(BOARD.yaw) + dz * Math.sin(BOARD.yaw), BOARD.y + dy, BOARD.z - dx * Math.sin(BOARD.yaw) + dz * Math.cos(BOARD.yaw)];

const SYL = (() => { const c = "BDFGHJKLMNPRSTVWYZ", v = "AEIOU", out: string[] = []; for (let i = 0; i < 40; i++) out.push(c[Math.floor(hh(i, 1) * c.length)] + v[Math.floor(hh(i, 2) * v.length)] + c[Math.floor(hh(i, 3) * c.length)]); return out; })();

// chalk graph on a 1024 x 700 card: "forget" = one curve diving off a cliff; "spaced" = reviews bump it back, each fall slower
const chalk = (mode: "forget" | "spaced", k: number, title: boolean) => (p: Pen) => {
  const g = p.g, W = 1024, H = 700, x0 = 110, y0 = 600, x1 = 960, yTop = 150;
  g.strokeStyle = "rgba(240,240,230,0.95)"; g.lineWidth = 9; g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath(); g.moveTo(x0, yTop - 30); g.lineTo(x0, y0); g.lineTo(x1, y0); g.stroke();
  g.font = "600 46px Fredoka"; g.fillStyle = "rgba(240,240,230,0.95)"; g.textAlign = "left"; g.textBaseline = "middle";
  g.save(); g.translate(60, 380); g.rotate(-Math.PI / 2); g.textAlign = "center"; g.fillText("memory", 0, 0); g.restore();
  g.textAlign = "right"; g.fillText("time", x1, y0 + 50);
  if (title) { g.textAlign = "center"; g.font = "700 64px Fredoka"; g.fillStyle = "#ffe46b"; g.fillText(mode === "forget" ? "THE FORGETTING CURVE" : "SPACED REPETITION", W / 2, 70); }
  const pts: [number, number][] = [];
  const N = 220;
  for (let i = 0; i <= N; i++) {
    const u = i / N, x = x0 + 20 + u * (x1 - x0 - 40);
    let m: number;
    if (mode === "forget") m = 0.2 + 0.8 * Math.exp(-u * 9);
    else { const rv = [0, 0.18, 0.4, 0.68]; let s = 0, idx = 0; for (let j = 0; j < rv.length; j++) if (u >= rv[j]) { s = rv[j]; idx = j; } m = 0.35 + 0.65 * Math.exp(-(u - s) * [9, 4.5, 2.2, 1][idx]); if (idx > 0) m = Math.max(m, 0.45 + 0.1 * idx); }
    pts.push([x, y0 - (y0 - yTop) * m]);
  }
  const n = Math.max(2, Math.floor(pts.length * k));
  g.strokeStyle = mode === "forget" ? "#ff8a8a" : "#8affb0"; g.lineWidth = 12; g.beginPath();
  pts.slice(0, n).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
  if (mode === "spaced") for (const u of [0.18, 0.4, 0.68]) if (k > u) { const x = x0 + 20 + u * (x1 - x0 - 40); g.fillStyle = "#ffe46b"; g.font = "700 40px Fredoka"; g.textAlign = "center"; g.fillText("review", x, y0 + 40); }
};
const calendar = (k: number) => (p: Pen) => {
  const g = p.g, days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], on = [0, 1, 3, 6];
  g.fillStyle = "#fffaf0"; g.beginPath(); g.roundRect(8, 8, 1008, 344, 30); g.fill(); g.lineWidth = 12; g.strokeStyle = "#1c1420"; g.stroke();
  g.fillStyle = "#e5478f"; g.beginPath(); g.roundRect(8, 8, 1008, 80, [30, 30, 0, 0]); g.fill();
  g.font = "700 52px Fredoka"; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("REVIEW DAYS", 512, 50);
  days.forEach((d, i) => {
    const x = 85 + i * 142; g.fillStyle = "#1c1420"; g.font = "600 40px Fredoka"; g.fillText(d, x, 140);
    g.strokeStyle = "#1c1420"; g.lineWidth = 6; g.strokeRect(x - 45, 185, 90, 90);
    const idx = on.indexOf(i);
    if (idx >= 0 && k > idx / on.length) { g.strokeStyle = "#2fb36a"; g.lineWidth = 16; g.beginPath(); g.moveTo(x - 28, 232); g.lineTo(x - 6, 256); g.lineTo(x + 32, 202); g.stroke(); }
  });
};
const volunteer = (p: Pen) => {
  const g = p.g; g.fillStyle = "#f4ecd6"; g.fillRect(10, 10, 492, 620); g.lineWidth = 12; g.strokeStyle = "#1c1420"; g.strokeRect(10, 10, 492, 620);
  g.font = "700 60px Fredoka"; g.fillStyle = "#1c1420"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("VOLUNTEERS", 256, 90);
  g.lineWidth = 5; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(60, 190 + i * 70); g.lineTo(452, 190 + i * 70); g.stroke(); }
  g.font = "700 54px Fredoka"; g.fillStyle = "#2e4a8a"; g.textAlign = "left"; g.fillText("1. Hermann", 70, 165);
};

const { SH, add } = shotList();
const ebAtDesk = (t: number, c: CamInfo, out: Stage, expr: Expr, extra: Partial<FrontOpts> = {}) =>
  sit(c, out, 1, EB, "EB", "study", DESK[0], DESK[1], DESK[2], { expr, blink: lidAt(t, 1), ...extra });

// 1 — 1879, a scientist memorizing nonsense
add(0, S("h2") - 0.15, { set: "study", light: "lamp", dof: 6, sun: [-50, 35],
  cam: [{ t: 0, pos: O("study", 0.6, 1.75, 3.4), look: O("study", -0.4, 1.1, -1.3), fov: 46, push: 0.0016 }],
  focus: () => O("study", -0.6, 1.3, -1.6),
  cast: (t, c, out) => { ebAtDesk(t, c, out, "focus", { prop: "pen" }); } });
// 2 — "Dax. Bok. Yat."
add(S("h2") - 0.15, S("h3") - 0.1, { set: "study", light: "lamp", dof: 11, sun: [-50, 35],
  cam: [{ t: 0, pos: O("study", -0.45, 1.35, 0.55), look: O("study", -0.6, 1.25, -1.6), fov: 40, push: 0.003 }],
  focus: () => O("study", -0.6, 1.3, -1.6),
  cast: (t, c, out) => {
    ebAtDesk(t, c, out, "whistle");
    ["DAX", "BOK", "YAT"].forEach((s, i) => { const u = pop(t, Wd("h2", i) - 0.03, 0.25); if (u > 0) fx(out, { key: `syl${s}`, cw: 512, ch: 320, draw: paperCard([s]), x: SETS2.study - 0.6 + (i - 1) * 0.42, y: 1.72 + (i % 2) * 0.12, z: -1.45, w: 0.36 * u, h: 0.225 * u, rot: (i - 1) * 0.18 }); });
  } });
// 3 — "Over two thousand syllables that meant absolutely nothing." a card avalanche
add(S("h3") - 0.1, S("s1") - 0.2, { set: "study", light: "lamp", dof: 7, sun: [-50, 35],
  cam: [{ t: 0, pos: O("study", -0.5, 1.4, 0.9), look: O("study", -0.6, 1.25, -1.6), fov: 42, push: 0.0005 }, { t: 0.6, dur: 50, pos: O("study", 0.0, 1.8, 2.8), look: O("study", -0.6, 1.2, -1.4), fov: 46, push: 0.0008 }],
  focus: () => O("study", -0.6, 1.3, -1.4),
  cast: (t, c, out) => {
    ebAtDesk(t, c, out, t > Wd("h3", 6) ? "dazed" : "nervous");
    const t0 = S("h3") - 0.1;
    for (let i = 0; i < 34; i++) {
      const st = t0 + hh(i, 4) * 2.2, age = t - st;
      if (age < 0) continue;
      const x = SETS2.study - 0.6 + (hh(i, 5) - 0.5) * 2.6, y = Math.max(0.82 + hh(i, 6) * 0.25, 2.6 - age * 2.2), z = -1.3 + (hh(i, 7) - 0.5) * 1.0;
      fx(out, { key: `syl${SYL[i]}`, cw: 512, ch: 320, draw: paperCard([SYL[i]]), x, y, z, w: 0.26, h: 0.16, rot: (hh(i, 8) - 0.5) * 1.2 + (y > 0.9 ? age * 2 : 0) });
    }
  } });
// 4 — "His name was Hermann Ebbinghaus, and he was his own test subject."
add(S("s1") - 0.2, S("s2") - 0.1, { set: "study", light: "lamp", dof: 12, sun: [-45, 35],
  cam: [{ t: 0, pos: O("study", -0.4, 1.32, 0.45), look: O("study", -0.6, 1.25, -1.6), fov: 38, push: 0.0025 }, { t: Wd("s1", 8) - S("s1") + 0.2, dur: 22, pos: O("study", -0.5, 1.3, 0.05), look: O("study", -0.6, 1.27, -1.6), fov: 38, push: 0.003, roll: 0.05 }],
  focus: () => O("study", -0.6, 1.3, -1.6),
  cast: (t, c, out) => ebAtDesk(t, c, out, t > Wd("s1", 8) ? "smile" : "smile_closed", { wave: t > Wd("s1", 7) && t < Wd("s1", 11) ? q(0.3 + 0.2 * Math.sin(t * 6), 10) : undefined }) });
// 5 — "Nobody else volunteered. Shocking."
add(S("s2") - 0.1, S("s3") - 0.2, { set: "study", light: "lamp", dof: 9, sun: [-45, 35], kicks: [Wd("s2", 3)],
  cam: [{ t: 0, pos: O("study", 0.9, 1.5, 0.9), look: O("study", 0.95, 1.6, -2.6), fov: 40, push: 0.002 }, { t: Wd("s2", 3) - S("s2") + 0.1, pos: O("study", -0.55, 1.3, 0.2), look: O("study", -0.6, 1.27, -1.6), fov: 38, push: 0.006, dur: 1 }],
  focus: (t) => (t < Wd("s2", 3) ? O("study", 0.95, 1.6, -2.6) : O("study", -0.6, 1.3, -1.6)),
  cast: (t, c, out) => {
    ebAtDesk(t, c, out, "neutral");
    fx(out, { key: "volunteer", cw: 512, ch: 640, draw: volunteer, x: SETS2.study + 0.95, y: 1.6, z: -2.66, w: 0.52, h: 0.65, yaw: 0 });
  } });
// 6 — "He'd learn a list, wait, then check how much was still there."
add(S("s3") - 0.2, S("f1") - 0.15, { set: "study", light: "lamp", dof: 8, sun: [-45, 35],
  cam: [{ t: 0, pos: O("study", 0.25, 1.45, 1.4), look: O("study", -0.2, 1.3, -1.8), fov: 44, push: 0.002 }],
  focus: () => O("study", -0.6, 1.3, -1.6),
  cast: (t, c, out) => {
    const waiting = t > Wd("s3", 4) && t < Wd("s3", 6);
    ebAtDesk(t, c, out, waiting ? "tired" : "focus", { prop: waiting ? null : "pen" });
    if (waiting) fx(out, { key: "zzz", cw: 600, ch: 340, draw: bigText("...", "#ffffff", 200), x: SETS2.study - 0.25, y: 1.75, z: -1.5, w: 0.4, h: 0.23 });
  } });
// 7 — "Twenty minutes later? Nearly half of it... gone."
const GONE = Wd("f2", 4);
add(S("f1") - 0.15, S("f3") - 0.15, { set: "study", light: "lamp", dof: 10, sun: [-45, 35], kicks: [GONE],
  cam: [{ t: 0, pos: O("study", -0.5, 1.45, 0.9), look: O("study", -0.6, 1.25, -1.5), fov: 42, push: 0.0025 }],
  focus: () => O("study", -0.6, 1.4, -1.5),
  cast: (t, c, out) => {
    ebAtDesk(t, c, out, t < GONE ? "focus" : "shock");
    for (let i = 0; i < 8; i++) {
      const lost = i % 2 === 1, x = SETS2.study - 0.6 + ((i % 4) - 1.5) * 0.34, y = 1.68 + Math.floor(i / 4) * 0.22;
      if (lost && t > GONE + 0.25) continue;
      fx(out, { key: `syl${SYL[i + 3]}`, cw: 512, ch: 320, draw: paperCard([SYL[i + 3]]), x, y, z: -1.4, w: 0.28 * pop(t, S("f1") - 0.1 + i * 0.05, 0.25), h: 0.175 * pop(t, S("f1") - 0.1 + i * 0.05, 0.25), rot: (hh(i, 9) - 0.5) * 0.3 });
      if (lost) puffs(out, t, GONE, [[x, y - 0.1, -1.35]], 0.35, 0.6);
    }
  } });
// 8 — the chalkboard: "A day later, even more. He drew it as a line diving off a cliff. Today we call it the forgetting curve."
const CLIFF = Wd("f3", 11);
add(S("f3") - 0.15, S("x1") - 0.2, { set: "study", light: "lamp", dof: 8, sun: [-30, 35], kicks: [CLIFF],
  cam: [{ t: 0, pos: O("study", 1.15, 1.55, 2.3), look: O("study", 1.6, 1.3, -1.3), fov: 48, push: 0.0018 }, { t: S("f4") - S("f3") + 0.1, dur: 26, pos: O("study", 1.45, 1.5, 1.2), look: O("study", 1.8, 1.38, -1.4), fov: 44, push: 0.002 }],
  focus: () => [onBoard(0, 0)[0], 1.42, onBoard(0, 0)[2]],
  cast: (t, c, out) => {
    stand(c, out, 1, EB, "EB", "study", 1.12, 0, -0.95, { expr: t < CLIFF ? "focus" : t < S("f4") ? "shock" : "smile", prop: "pen", look: 1, blink: lidAt(t, 1) });
    const k = q(ease(t, S("f3") + 0.6, CLIFF + 0.2), 40);
    const [x, y, z] = onBoard(0, 0.02);
    fx(out, { key: `chalkF${k}${t > S("f4")}`, cw: 1024, ch: 700, draw: chalk("forget", k, t > Wd("f4", 4)), x, y, z, w: 1.55, h: 1.06, yaw: BOARD.yaw });
  } });
// 9 — Dr. Synapse arrives: "But he also found the way out. Every time he reviewed, the line fell a little slower."
const DOC_IN = S("x1") - 0.05;
add(S("x1") - 0.2, S("x2") - 0.1, { set: "study", light: "lamp", dof: 8, sun: [-30, 35],
  cam: [{ t: 0, pos: O("study", 1.3, 1.5, 2.7), look: O("study", 1.5, 1.15, -1.1), fov: 50, push: 0.0018 }],
  focus: () => O("study", 1.2, 1.1, -1.0),
  cast: (t, c, out) => {
    stand(c, out, 1, EB, "EB", "study", 1.12, 0, -0.95, { expr: t < DOC_IN + 0.5 ? "shock" : "grin", look: 1, blink: lidAt(t, 1, [DOC_IN + 0.5]) });
    burst(out, t, DOC_IN - 0.05, SETS2.study + 1.85, 0.6, -0.4, 1.0, "#ff9fc8");
    const s = pop(t, DOC_IN, 0.35);
    if (s > 0.01) drSyn(c, out, "study", 1.85, 0, -0.4, { point: t > Wd("x1", 7) ? 0.8 : undefined, wave: t < Wd("x1", 6) ? q(Math.sin(t * 12), 10) : undefined, blink: lidAt(t, 30), mood: "happy" }, 0.5 * s);
    const k = q(ease(t, Wd("x1", 7), E("x1") + 0.3), 40), [x, y, z] = onBoard(0, 0.02);
    fx(out, { key: `chalkS${k}`, cw: 1024, ch: 700, draw: chalk("spaced", k, k > 0.98), x, y, z, w: 1.55, h: 1.06, yaw: BOARD.yaw });
  } });
// 10 — "Small reviews, spread out over days. That's spaced repetition..."
add(S("x2") - 0.1, Wd("x2", 12) - 0.15, { set: "study", light: "lamp", dof: 9, sun: [-30, 35],
  cam: [{ t: 0, pos: O("study", 1.35, 1.55, 0.9), look: O("study", 1.75, 1.4, -1.4), fov: 42, push: 0.002 }],
  focus: () => [onBoard(0, 0)[0], 1.42, onBoard(0, 0)[2]],
  cast: (t, c, out) => {
    const [x, y, z] = onBoard(0, 0.02);
    fx(out, { key: "chalkS1", cw: 1024, ch: 700, draw: chalk("spaced", 1, true), x, y, z, w: 1.55, h: 1.06, yaw: BOARD.yaw });
    const k = q(ease(t, Wd("x2", 1), Wd("x2", 5) + 0.3), 20), u = pop(t, S("x2") + 0.05, 0.3);
    fx(out, { key: `cal${k}`, cw: 1024, ch: 360, draw: calendar(k), x: SETS2.study + 1.45, y: 0.95, z: -0.85, w: 0.95 * u, h: 0.33 * u });
  } });
// 11 — "...the idea behind flashcard apps like Anki." a modern student on the beanbag
add(Wd("x2", 12) - 0.15, S("d1") - 0.15, { set: "dorm", light: "golden", dof: 11, sun: [70, 22],
  cam: [{ t: 0, pos: O("dorm", 1.05, 1.15, 1.35), look: O("dorm", 1.25, 0.95, -0.75), fov: 40, push: 0.0024 }],
  focus: () => O("dorm", 1.25, 0.95, -0.75),
  cast: (t, c, out) => {
    sit(c, out, 5, MAYA, "maya", "dorm", 1.25, 0.05, -0.75, { expr: "smile_closed", prop: "phone", blink: lidAt(t, 5) });
    flashcard(out, t, Wd("x2", 12) - 0.05, Wd("x2", 15), SETS2.dorm + 1.25, 1.36, -0.6, 0.52);
  } });
// 12 — Dr. Synapse on the desk: "Upload your lecture, and I'll turn it into an Anki deck. You just do the little reviews!"
add(S("d1") - 0.15, S("e1") - 0.2, { set: "dorm", light: "golden", dof: 10, sun: [60, 28],
  cam: [{ t: 0, pos: O("dorm", 2.05, 1.25, 0.85), look: O("dorm", 2.75, 1.05, -1.2), fov: 40, push: 0.0018 }, { t: Wd("d1", 11) - S("d1"), dur: 26, pos: O("dorm", 2.45, 1.1, 0.0), look: O("dorm", 2.6, 1.0, -1.15), fov: 38, push: 0.002 }],
  focus: () => O("dorm", 2.4, 1.15, -1.0),
  cast: (t, c, out) => {
    sit(c, out, 5, MAYA, "maya", "dorm", 3.32, 0.42, -1.6, { expr: T.talkAt("d1", t) > 0 && t > Wd("d1", 9) ? "grin" : "smile_closed", look: -1, blink: lidAt(t, 5) });
    drSyn(c, out, "dorm", 2.38, 0.75, -0.98, { talk: T.talkAt("d1", t), point: t > Wd("d1", 5) && t < Wd("d1", 11) ? 1 : undefined, look: t > Wd("d1", 5) && t < Wd("d1", 11) ? 1 : 0, mood: t > E("d1") ? "wink" : "happy", blink: lidAt(t, 30) }, 0.36);
  } });
// 13 — back in 1879: "Ebbinghaus memorized two thousand words of nonsense... so you'd never have to forget the ones that matter."
add(S("e1") - 0.2, S("end") - 0.3, { set: "study", light: "lamp", dof: 7, sun: [-45, 35],
  cam: [{ t: 0, pos: O("study", -0.3, 1.4, 0.9), look: O("study", -0.4, 1.2, -1.5), fov: 42, push: 0.0008 }, { t: 1.0, dur: 60, pos: O("study", 0.4, 1.8, 3.4), look: O("study", -0.2, 1.2, -1.4), fov: 46, push: 0.0008 }],
  focus: () => O("study", -0.4, 1.25, -1.4),
  cast: (t, c, out) => {
    ebAtDesk(t, c, out, t > Wd("e2", 5) ? "smirk" : "smile_closed", { wave: t > Wd("e2", 6) ? q(Math.sin(t * 10), 10) : undefined });
    drSyn(c, out, "study", 0.45, 0.82, -1.05, { mood: t > Wd("e2", 6) ? "wink" : "happy", wave: t > Wd("e2", 6) ? q(Math.sin(t * 11), 10) : undefined, blink: lidAt(t, 30) }, 0.3, false);
    for (let i = 0; i < 6; i++) fx(out, { key: `syl${SYL[i + 12]}`, cw: 512, ch: 320, draw: paperCard([SYL[i + 12]]), x: SETS2.study - 1.35 + i * 0.13, y: 0.79, z: -0.85 - (i % 2) * 0.12, w: 0.2, h: 0.125, flat: true, rot: (hh(i, 3) - 0.5) * 1.5 });
  } });

const ENDCARD = Math.round((S("end") - 0.3) * FPS);
export const EP1: Episode = {
  id: "ep1", frames: T.frames, shots: SH, endcard: ENDCARD,
  props: (H, _H2, t) => {
    const m = H.laptop.material as THREE.MeshBasicMaterial, tex = deckScreenTex("Lecture 5: Glycolysis", "What is the rate-limiting enzyme of glycolysis?", "PFK-1");
    if (m.map !== tex) { m.map = tex; m.needsUpdate = true; }
    void t;
  },
};
const fr = (s: number) => Math.round(s * FPS);
const Overlays: React.FC<{ f: number }> = ({ f }) => (
  <>
    <Card f={f} a={fr(0.5)} b={fr(S("h2") - 0.2)} y={250}><Pill size={84}>1879 · Germany</Pill></Card>
    <Card f={f} a={fr(Wd("h3", 1) - 0.05)} b={fr(S("s1") - 0.2)} y={250}><Pill size={70}>2,300 nonsense syllables</Pill></Card>
    <Card f={f} a={fr(Wd("s1", 3) - 0.05)} b={fr(S("s2") - 0.1)} y={240}><Title text="Hermann Ebbinghaus" size={96} color="#ffe46b" /></Card>
    <Card f={f} a={fr(S("f1") - 0.05)} b={fr(S("f3") - 0.15)} y={250}><Pill size={76}>20 minutes later…</Pill></Card>
    <Card f={f} a={fr(Wd("x2", 7) - 0.05)} b={fr(Wd("x2", 12) - 0.15)} y={1560} rot={2}><Pill size={70} bg="#d9ffe6">Spaced repetition</Pill></Card>
  </>
);
void bubble; void clamp01;
export const EP1Short = makeShort(EP1, Overlays);
export const EP1_FRAMES = T.frames;
