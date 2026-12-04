// EP5 "Study Showdown": a game show hosted by Dr. Synapse, built on Roediger & Karpicke (2006, Psychological Science,
// "Test-enhanced learning"): students who read a passage once and took three recall tests remembered 61 % a week
// later, vs 40 % for students who read it four times; after five minutes the re-readers had done better.
import React from "react";
import * as THREE from "three";
import TLJ from "../../../episodes/ep5/voice/timeline.json";
import {
  makeTL, shotList, O, Episode, fx, paperCard, bigText, pop, clamp01, q, hh, lidAt, sit, stand, drSyn, burst, confetti,
  flashcard, sweat, Outfit, Stage, CamInfo, SETS2, FPS, Expr, person, ease, DocOpts,
} from "./kit";
import { Pen } from "../grades/toon";
import { FONT } from "../grades/tex";
import { showScreenTex, deckScreenTex } from "./tex2";
import { makeShort, Card, Pill } from "./Short";

const T = makeTL(TLJ);
const { S, E, Wd } = T;
const TWIN = { pants: "#2f3550", boots: "#2b2b33", hat: "hair" as const, hair: "#6b3f22", style: "neat" as const, skin: "#ecd0b6" };
const JAMIE: Outfit = { ...TWIN, jacket: "#e8553f" };
const JORDAN: Outfit = { ...TWIN, jacket: "#2e8ad8" };
const PSY1: Outfit = { jacket: "#5d7a3a", pants: "#3b3f52", boots: "#2b2b33", hat: "hair", hair: "#d9d9de", glasses: "#1c1420", coat: true, skin: "#ffe2c2" };
const PSY2: Outfit = { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#2b2b33", hat: "hair", hair: "#2a201a", coat: true, skin: "#f5c9a0" };
// twins share one head shape: person() picks the head from i % 7, so 3 and 10 match
const IJ = 3, IO = 10;
const PODY = 0.35, PODZ = -2.05;
const R1 = S("g2") - 0.2, WIN1 = S("n4") - 0.1, R2 = S("g3") - 0.2, REVEAL = S("n6") - 0.1;

const book = (p: Pen) => { p.poly([[20, 30], [250, 50], [250, 300], [20, 280]], "#2e6db4", 9); p.poly([[250, 50], [480, 30], [480, 280], [250, 300]], "#2e6db4", 9); p.poly([[40, 50], [240, 66], [240, 284], [40, 266]], "#fbf6e6", 6); p.poly([[260, 66], [460, 50], [460, 266], [260, 284]], "#fbf6e6", 6); };
const counter = (n: number, col: string) => bigText(`×${n}`, col, 220, 400, 300);

const { SH, add } = shotList();
const contestants = (t: number, c: CamInfo, out: Stage, ej: Expr, eo: Expr, extra: { wj?: number; wo?: number } = {}) => {
  out.places.push(person(c, IJ, JAMIE, "jamie", SETS2.studio - 2.2, PODY, PODZ, { mode: "stand", expr: ej, blink: lidAt(t, IJ), wave: extra.wj }));
  out.places.push(person(c, IO, JORDAN, "jordan", SETS2.studio + 2.2, PODY, PODZ, { mode: "stand", expr: eo, blink: lidAt(t, IO + 3), wave: extra.wo }));
};
const host = (t: number, c: CamInfo, out: Stage, o: DocOpts = {}) =>
  drSyn(c, out, "studio", 0, 1.41, -2.4, { blink: lidAt(t, 30), mood: "happy", ...o }, 0.5, false);

// 1 — "Welcome to Study Showdown!" wide on the studio
add(0, Wd("g1", 4) - 0.1, { set: "studio", light: "studio", dof: 0, sun: [30, 45],
  cam: [{ t: 0, pos: O("studio", 0, 2.4, 6.4), look: O("studio", 0, 2.4, -3.0), fov: 54, push: 0.0018 }],
  focus: () => O("studio", 0, 1.8, -2.4),
  cast: (t, c, out) => { host(t, c, out, { talk: T.talkAt("g1", t), wave: q(Math.sin(t * 10), 10) }); contestants(t, c, out, "grin", "grin"); } });
// 2 — "Two identical twins. One passage. Two ways to study!"
add(Wd("g1", 4) - 0.1, S("n1") - 0.15, { set: "studio", light: "studio", dof: 4, sun: [30, 45],
  cam: [{ t: 0, pos: O("studio", -2.2, 1.9, 1.6), look: O("studio", -2.2, 1.65, -2.0), fov: 42, push: 0.002 }, { t: Wd("g1", 6) - Wd("g1", 4) + 0.3, dur: 34, pos: O("studio", 2.2, 1.9, 1.6), look: O("studio", 2.2, 1.65, -2.0), fov: 42, push: 0.002 }, { t: Wd("g1", 9) - Wd("g1", 4), dur: 26, pos: O("studio", 0, 2.1, 4.6), look: O("studio", 0, 1.7, -2.0), fov: 50, push: 0.0015 }],
  focus: () => O("studio", 0, 1.7, -2.0),
  cast: (t, c, out) => { contestants(t, c, out, "grin", "grin", { wj: t < Wd("g1", 6) ? q(Math.sin(t * 9), 10) : undefined, wo: t > Wd("g1", 6) && t < Wd("g1", 8) ? q(Math.sin(t * 9), 10) : undefined }); host(t, c, out, { talk: T.talkAt("g1", t) }); } });
// 3 — "In 2006, two psychologists ran an experiment a lot like this."
add(S("n1") - 0.15, S("n2") - 0.15, { set: "library", light: "lamp", dof: 8, sun: [-45, 35],
  cam: [{ t: 0, pos: O("library", 0.2, 1.55, 2.4), look: O("library", 0, 1.25, -1.0), fov: 46, push: 0.002 }],
  focus: () => O("library", 0, 1.3, -0.6),
  cast: (t, c, out) => {
    stand(c, out, 50, PSY1, "psy1", "library", -0.55, 0, -0.3, { expr: "focus", prop: "pen", blink: lidAt(t, 50) });
    stand(c, out, 51, PSY2, "psy2", "library", 0.55, 0, -0.3, { expr: "smile", prop: "diploma", blink: lidAt(t, 51) });
  } });
// 4 — "Team Jamie read the passage four times."
add(S("n2") - 0.15, S("n3") - 0.15, { set: "library", light: "lamp", dof: 10, sun: [-45, 35],
  cam: [{ t: 0, pos: O("library", 0.1, 1.4, 1.0), look: O("library", 0, 1.15, -1.5), fov: 42, push: 0.0024 }],
  focus: () => O("library", 0, 1.25, -1.6),
  cast: (t, c, out) => {
    sit(c, out, IJ, JAMIE, "jamie", "library", 0, 0.42, -1.6, { expr: t > Wd("n2", 5) ? "tired" : "focus", blink: lidAt(t, IJ) });
    fx(out, { key: "book", cw: 500, ch: 330, draw: book, x: SETS2.library, y: 1.0, z: -1.2, w: 0.42, h: 0.28 });
    for (let i = 1; i <= 4; i++) { const u = pop(t, S("n2") + 0.25 + (i - 1) * 0.45, 0.25); if (u > 0 && (i === 4 || t < S("n2") + 0.25 + i * 0.45)) fx(out, { key: `xj${i}`, cw: 400, ch: 300, draw: counter(i, "#ff8a6a"), x: SETS2.library + 0.3, y: 1.62, z: -1.3, w: 0.3 * u, h: 0.22 * u, rot: -0.1 }); }
  } });
// 5 — "Team Jordan read it once, then quizzed themselves three times."
add(S("n3") - 0.15, R1, { set: "library", light: "lamp", dof: 10, sun: [-45, 35],
  cam: [{ t: 0, pos: O("library", -0.1, 1.45, 1.0), look: O("library", 0, 1.2, -1.5), fov: 42, push: 0.0024 }],
  focus: () => O("library", 0, 1.25, -1.6),
  cast: (t, c, out) => {
    const quiz = t > Wd("n3", 5);
    sit(c, out, IO, JORDAN, "jordan", "library", 0, 0.42, -1.6, { expr: quiz ? "smirk" : "focus", prop: quiz ? "pen" : null, blink: lidAt(t, IO + 3) });
    if (!quiz) fx(out, { key: "book", cw: 500, ch: 330, draw: book, x: SETS2.library, y: 1.0, z: -1.2, w: 0.42, h: 0.28 });
    else for (let i = 0; i < 3; i++) { const t0 = Wd("n3", 6) + i * 0.38; if (t > t0) flashcard(out, t, t0, t0 + 0.2, SETS2.library - 0.32 + i * 0.32, 1.62 + (i % 2) * 0.06, -1.3, 0.28); }
  } });
// 6 — "Round one! A pop quiz, five minutes later!"
add(R1, WIN1, { set: "studio", light: "studio", dof: 3, sun: [30, 45],
  cam: [{ t: 0, pos: O("studio", 0, 2.3, 3.6), look: O("studio", 0, 2.4, -3.0), fov: 50, push: 0.002 }],
  focus: () => O("studio", 0, 1.9, -2.4),
  cast: (t, c, out) => { host(t, c, out, { talk: T.talkAt("g2", t), mood: "wow", point: 0.8 }); contestants(t, c, out, "focus", "nervous"); } });
// 7 — "The re-readers won. For about five minutes."
add(WIN1, R2, { set: "studio", light: "studio", dof: 6, sun: [30, 45],
  cam: [{ t: 0, pos: O("studio", -1.6, 1.95, 1.9), look: O("studio", -1.9, 1.7, -2.0), fov: 44, push: 0.0024 }, { t: S("n5") - WIN1 - 0.1, dur: 22, pos: O("studio", 1.9, 1.9, 1.6), look: O("studio", 2.1, 1.7, -2.0), fov: 42, push: 0.0024 }],
  focus: (t) => (t < S("n5") ? O("studio", -2.2, 1.75, -2.05) : O("studio", 2.2, 1.75, -2.05)),
  cast: (t, c, out) => {
    contestants(t, c, out, "laugh", t > S("n5") ? "smirk" : "nervous", { wj: q(Math.sin(t * 10), 10) });
    confetti(out, t, S("n4"), SETS2.studio - 2.2, 1.0, -1.8, 24, 1.4);
  } });
// 8 — "Round two! Same quiz... one week later!"
add(R2, REVEAL, { set: "studio", light: "studio", dof: 3, sun: [30, 45], kicks: [Wd("g3", 5)],
  cam: [{ t: 0, pos: O("studio", 0, 2.3, 3.6), look: O("studio", 0, 2.4, -3.0), fov: 50, push: 0.0024 }],
  focus: () => O("studio", 0, 1.9, -2.4),
  cast: (t, c, out) => { host(t, c, out, { talk: T.talkAt("g3", t), mood: t > Wd("g3", 4) ? "wow" : "happy", wave: q(Math.sin(t * 12), 10) }); contestants(t, c, out, "nervous", "focus"); } });
// 9 — the scoreboard: "A week later, the quiz group remembered sixty-one percent. The re-readers? Forty."
add(REVEAL, S("n7") - 0.15, { set: "studio", light: "studio", dof: 2, sun: [30, 45],
  cam: [{ t: 0, pos: O("studio", 0, 2.6, 4.6), look: O("studio", 0, 2.6, -3.0), fov: 52, push: 0.0015 }],
  focus: () => O("studio", 0, 2.0, -2.4),
  cast: (t, c, out) => {
    contestants(t, c, out, t > Wd("n6", 11) ? "shock" : "nervous", t > Wd("n6", 7) ? "laugh" : "focus", { wo: t > Wd("n6", 7) ? q(Math.sin(t * 10), 10) : undefined });
    host(t, c, out, { mood: "proud" });
    confetti(out, t, Wd("n6", 7), SETS2.studio + 2.2, 1.0, -1.8, 30, 1.6);
  } });
// 10 — "Re-reading feels like learning. Quizzing yourself actually is."
add(S("n7") - 0.15, S("g4") - 0.15, { set: "studio", light: "studio", dof: 8, sun: [30, 45],
  cam: [{ t: 0, pos: O("studio", 0, 1.95, 0.2), look: O("studio", 0, 1.85, -2.4), fov: 40, push: 0.0026 }],
  focus: () => O("studio", 0, 1.95, -2.4),
  cast: (t, c, out) => host(t, c, out, { mood: t > Wd("n7", 4) ? "proud" : "happy", point: t > Wd("n7", 4) ? 0.6 : undefined }) });
// 11 — Dr. Synapse's pitch: "So upload your lecture, and I'll turn it into an Anki deck to quiz yourself with. Every week is showdown week!"
add(S("g4") - 0.15, S("end") - 0.3, { set: "studio", light: "studio", dof: 3, sun: [30, 45],
  cam: [{ t: 0, pos: O("studio", 0, 2.1, 1.4), look: O("studio", 0, 2.3, -2.6), fov: 46, push: 0.0018 }, { t: Wd("g4", 16) - S("g4"), dur: 30, pos: O("studio", 0, 2.4, 5.6), look: O("studio", 0, 2.2, -2.6), fov: 54, push: 0.0012 }],
  focus: () => O("studio", 0, 1.95, -2.4),
  cast: (t, c, out) => {
    host(t, c, out, { talk: T.talkAt("g4", t), point: t > Wd("g4", 8) && t < Wd("g4", 15) ? 0.9 : undefined, mood: t > E("g4") ? "wink" : "happy", wave: t > Wd("g4", 16) ? q(Math.sin(t * 11), 10) : undefined });
    contestants(t, c, out, t > Wd("g4", 16) ? "laugh" : "smile", t > Wd("g4", 16) ? "laugh" : "smile", { wj: t > Wd("g4", 16) ? q(Math.sin(t * 9), 10) : undefined, wo: t > Wd("g4", 16) ? q(Math.sin(t * 10), 10) : undefined });
    confetti(out, t, Wd("g4", 16), SETS2.studio, 2.0, -2.0, 50, 4.0);
  } });

const ENDCARD = Math.round((S("end") - 0.3) * FPS);
export const EP5: Episode = {
  id: "ep5", frames: T.frames, shots: SH, endcard: ENDCARD, flashes: [Math.round(R1 * FPS), Math.round(R2 * FPS)],
  props: (_H, H2, t) => {
    let tex: THREE.Texture;
    if (t < Wd("g1", 7) - 0.05) tex = showScreenTex("title", ["STUDY", "SHOWDOWN"]);
    else if (t < Wd("g1", 9) - 0.05) tex = showScreenTex("passage", ["ONE PASSAGE"], "#3d7bff");
    else if (t < R1) tex = showScreenTex("ways", ["RE-READ", "vs QUIZ"], "#ff3d7f");
    else if (t < WIN1) tex = showScreenTex("r1", ["ROUND 1", "5 MINUTES LATER"], "#ff9f1a");
    else if (t < R2) tex = showScreenTex("jw", ["JAMIE", "WINS!"], "#e8553f");
    else if (t < REVEAL) tex = showScreenTex("r2", ["ROUND 2", "1 WEEK LATER"], "#8a3dff");
    else if (t < S("n7") - 0.15) tex = showScreenTex("score", ["JORDAN 61%", "JAMIE 40%"], "#1f9d6a");
    else if (t < Wd("g4", 9)) tex = showScreenTex("feels", ["QUIZ", "YOURSELF"], "#ff3d7f");
    else tex = deckScreenTex("Your lecture → Anki deck", "What did the quiz group remember a week later?", "61%");
    const m = H2.screen.material as THREE.MeshBasicMaterial;
    if (m.map !== tex) { m.map = tex; m.needsUpdate = true; }
    H2.studioLights.forEach((l, i) => { l.visible = Math.floor(t * 4 + i) % 3 !== 0; });
    H2.buzzers.forEach((b, i) => { b.visible = !(i === 0 && t > WIN1 && t < R2 && Math.floor(t * 6) % 2 === 0) && !(i === 1 && t > Wd("n6", 7) && t < S("n7") && Math.floor(t * 6) % 2 === 0); });
  },
};
const fr = (s: number) => Math.round(s * FPS);
/** the reveal: two bars growing to 61 % and 40 % */
const Bars: React.FC<{ f: number }> = ({ f }) => {
  const a = fr(REVEAL + 0.2), b = fr(S("n7") - 0.15);
  if (f < a || f >= b) return null;
  const t = f / FPS, g1 = ease(t, Wd("n6", 6), Wd("n6", 8) + 0.2), g2 = ease(t, Wd("n6", 10), Wd("n6", 11) + 0.3), sc = pop(t, a / FPS, 0.3);
  const bar = (label: string, pct: number, k: number, col: string) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 300 }}>
      <div style={{ fontFamily: FONT.title, fontWeight: 700, fontSize: 92, color: "#fff", WebkitTextStroke: "16px #1c1420", paintOrder: "stroke fill", opacity: k > 0.05 ? 1 : 0 }}>{Math.round(pct * k)}%</div>
      <div style={{ width: 200, height: 640 * (pct / 100) * k, background: col, border: "10px solid #1c1420", borderRadius: "24px 24px 0 0" }} />
      <div style={{ marginTop: 14, fontFamily: FONT.title, fontWeight: 700, fontSize: 60, color: "#fff", WebkitTextStroke: "12px #1c1420", paintOrder: "stroke fill" }}>{label}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 330, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 60, transform: `scale(${sc})`, transformOrigin: "50% 100%" }}>
      {bar("Quizzed", 61, g1, "#2e8ad8")}{bar("Re-read", 40, g2, "#e8553f")}
    </div>
  );
};
const Overlays: React.FC<{ f: number }> = ({ f }) => (
  <>
    <Card f={f} a={fr(S("n1") - 0.05)} b={fr(S("n2") - 0.15)} y={240}><Pill size={58}>2006 · Roediger &amp; Karpicke</Pill></Card>
    <Card f={f} a={fr(Wd("n2", 1) - 0.05)} b={fr(S("n3") - 0.15)} y={240}><Pill size={66} bg="#ffd9d0">Team Jamie: re-read ×4</Pill></Card>
    <Card f={f} a={fr(Wd("n3", 1) - 0.05)} b={fr(R1)} y={240}><Pill size={60} bg="#d6ebff">Team Jordan: read ×1, quiz ×3</Pill></Card>
    <Card f={f} a={fr(S("n5") - 0.05)} b={fr(R2)} y={240}><Pill size={66}>…for about 5 minutes</Pill></Card>
    <Bars f={f} />
    <Card f={f} a={fr(S("n7") - 0.05)} b={fr(Wd("n7", 4) - 0.05)} y={1500}><Pill size={66} bg="#ffd9d0">Re-reading: feels like learning</Pill></Card>
    <Card f={f} a={fr(Wd("n7", 4) - 0.05)} b={fr(S("g4") - 0.15)} y={1500} rot={2}><Pill size={66} bg="#d9ffe6">Quizzing: actually is</Pill></Card>
  </>
);
void paperCard; void sweat; void hh; void burst; void clamp01;
export const EP5Short = makeShort(EP5, Overlays);
export const EP5_FRAMES = T.frames;
