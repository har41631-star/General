// Shared kit for the episodes: timeline access (line / word times from an episode's voice/timeline.json), the shot
// type and camera solver (same grammar as the grades short: cuts between shots, smootherstep glides, creeping
// push-ins, flip-sign kicks), reusable effect cards, and the cast.
import * as THREE from "three";
import { Outfit, Expr, FrontOpts, SideOpts, Pen, DocOpts, fxBurst, fxStars, fxPuff } from "../grades/toon";
import { CamInfo, Stage, person, doc, blob, lidAt, hh, q, FxPlace } from "../grades/cards";
import { flashTex } from "../grades/tex";
import { SETS2, Set2, Handles2 } from "./sets2";
import { Handles } from "../grades/sets";

export const FPS = 30;
export { lidAt, hh, q, blob, person, doc, fxBurst, fxStars, fxPuff };
export type { Expr, FrontOpts, SideOpts, Outfit, DocOpts, CamInfo, Stage, FxPlace };
export { SETS2 };

// ---------------- timeline ----------------
type Word = { w: string; s: number; e: number };
type Line = { id: string; s: number; e: number; words: Word[] };
export type TLJson = { frames: number; lines: Line[] };
export const makeTL = (tl: TLJson) => {
  const L: Record<string, Line> = Object.fromEntries(tl.lines.map((l) => [l.id, l]));
  const S = (id: string) => L[id].s, E = (id: string) => L[id].e;
  const Wd = (id: string, k: number) => L[id].words[Math.min(k, L[id].words.length - 1)].s;
  const talkAt = (id: string, t: number) => {
    const l = L[id];
    if (t < l.s || t > l.e) return 0;
    const w = l.words.find((x) => t >= x.s && t < x.e);
    if (!w) return 0;
    const u = (t - w.s) / Math.max(0.05, w.e - w.s), syl = Math.max(1, Math.round((w.e - w.s) / 0.17));
    return q(Math.abs(Math.sin(Math.PI * u * syl)), 4);
  };
  /** talking amount for any of several lines */
  const talk = (ids: string[], t: number) => Math.max(0, ...ids.map((i) => talkAt(i, t)));
  return { S, E, Wd, talkAt, talk, frames: tl.frames, lines: tl.lines };
};

// ---------------- easing ----------------
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const pop = (t: number, t0: number, dur = 0.28) => {
  const u = (t - t0) / dur;
  if (u <= 0) return 0;
  if (u >= 1.6) return 1;
  return 1 + Math.exp(-4 * u) * Math.sin(u * 6.5 - Math.PI / 2);
};
export const ease = (t: number, a: number, b: number) => smooth((t - a) / Math.max(0.001, b - a));

// ---------------- shots ----------------
export type Light = "day" | "night" | "golden" | "stage" | "brain" | "lamp" | "studio";
export type Key = { t: number; dur?: number; pos: [number, number, number]; look: [number, number, number]; fov?: number; roll?: number; push?: number };
export type Shot = {
  id: number; a: number; b: number; set: Set2; light: Light;
  cam: Key[]; dof: number; focus?: (t: number) => [number, number, number];
  cast: (t: number, c: CamInfo, out: Stage) => void;
  sun?: [number, number]; kicks?: number[];
};
export type Episode = {
  id: string; frames: number; shots: Shot[];
  props?: (H: Handles, H2: Handles2, t: number, sh: Shot) => void;
  flashes?: number[]; endcard: number;
};
export const shotList = () => {
  const SH: Shot[] = [];
  const add = (from: number, to: number, s: Omit<Shot, "id" | "a" | "b">) => SH.push({ ...s, id: SH.length + 1, a: Math.round(from * FPS), b: Math.round(to * FPS) });
  return { SH, add };
};
/** a point in a set's local space -> world */
export const O = (set: Set2, x: number, y: number, z: number): [number, number, number] => [SETS2[set] + x, y, z];

const lerp3 = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
export const camAt = (sh: Shot, fr: number) => {
  const t = fr / FPS, t0 = sh.a / FPS, keys = sh.cam;
  const st = (k: Key) => ({ pos: k.pos as number[], look: k.look as number[], fov: k.fov ?? 40, roll: k.roll ?? 0 });
  const pushed = (k: Key, since: number) => { const s = st(k), d = Math.max(0, since) * FPS * (k.push ?? 0.002); return { ...s, pos: lerp3(s.pos, s.look, Math.min(0.5, d)) }; };
  let cur = pushed(keys[0], t - t0);
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i], kt = t0 + k.t, dur = (k.dur ?? 24) / FPS;
    if (t < kt) break;
    const nxt = pushed(k, t - kt - dur * 0.5), u = glide((t - kt) / dur);
    cur = { pos: lerp3(cur.pos, nxt.pos, u), look: lerp3(cur.look, nxt.look, u), fov: cur.fov + (nxt.fov - cur.fov) * u, roll: cur.roll + (nxt.roll - cur.roll) * u };
  }
  let kx = 0, ky = 0;
  for (const kt of sh.kicks ?? []) { const n = Math.round((t - kt) * FPS); if (n >= 0 && n < 7) { const a = 0.035 * (1 - n / 7) * (n % 2 ? -1 : 1); kx += a; ky += a * 0.6; } }
  return { pos: new THREE.Vector3(cur.pos[0] + kx, cur.pos[1] + ky, cur.pos[2]), look: new THREE.Vector3(cur.look[0] + kx, cur.look[1] + ky, cur.look[2]), fov: cur.fov, roll: cur.roll };
};

// ---------------- effect cards ----------------
export const fx = (out: Stage, p: FxPlace) => out.fx.push(p);
const INKC = "#1c1420";
export const bigText = (s: string, fill = "#ffd84a", size = 260, w = 600, h = 340) => (p: Pen) => {
  const g = p.g; g.font = `700 ${size}px Fredoka`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = size * 0.13; g.strokeStyle = INKC; g.strokeText(s, w / 2, h / 2); g.fillStyle = fill; g.fillText(s, w / 2, h / 2);
};
/** a white card with text lines (syllable cards, signs, labels) */
export const paperCard = (lines: string[], bg = "#fffaf0", fg = INKC, size = 120, w = 512, h = 320) => (p: Pen) => {
  const g = p.g; g.fillStyle = bg; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 26); g.fill(); g.lineWidth = 12; g.strokeStyle = INKC; g.stroke();
  g.font = `700 ${size}px Fredoka`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = fg;
  lines.forEach((s, i) => g.fillText(s, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.1));
};
/** speech bubble with text */
export const bubble = (s: string, size = 90, w = 700, h = 360, tailLeft = true) => (p: Pen) => {
  const g = p.g; g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 14; g.lineJoin = "round";
  g.beginPath(); g.roundRect(14, 14, w - 28, h - 90, 60); g.fill(); g.stroke();
  const tx = tailLeft ? w * 0.28 : w * 0.72; g.beginPath(); g.moveTo(tx - 40, h - 82); g.lineTo(tx + (tailLeft ? -50 : 50), h - 10); g.lineTo(tx + 40, h - 82); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillRect(tx - 34, h - 96, 68, 20);
  g.font = `700 ${size}px Fredoka`; g.fillStyle = INKC; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, w / 2, (h - 76) / 2 + 7);
};
export const qmark = bigText("?", "#ffd84a", 300, 300, 340);
export const checkMark = (p: Pen) => { p.ell(128, 128, 110, 110, "#2fb36a", 16); p.stroke([[70, 132], [112, 172], [186, 88]], 26, "#ffffff"); };
export const crossMark = (p: Pen) => { p.ell(128, 128, 110, 110, "#e8453f", 16); p.stroke([[80, 80], [176, 176]], 26, "#ffffff"); p.stroke([[176, 80], [80, 176]], 26, "#ffffff"); };
export const bulb = (p: Pen) => {
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; p.stroke([[200 + 120 * Math.cos(a), 170 + 120 * Math.sin(a)], [200 + 170 * Math.cos(a), 170 + 170 * Math.sin(a)]], 14, "#ffd84a"); }
  p.ell(200, 170, 82, 86, "#fff3a0", 12); p.poly([[160, 245], [240, 245], [232, 300], [168, 300]], "#b8bfc9", 10);
};
export const sweat = (p: Pen) => p.poly([[60, 10], [100, 90], [60, 120], [20, 90]], "#9fd4ff", 8);
export const texCard = (tex: THREE.Texture) => (p: Pen) => { const im = tex.image as HTMLCanvasElement; p.g.drawImage(im, 0, 0, p.g.canvas.width / p.g.getTransform().a, p.g.canvas.height / p.g.getTransform().d); };
export const flashcard = (out: Stage, t: number, t0: number, tFlip: number, x: number, y: number, z: number, w = 0.5, check = true) => {
  const s = pop(t, t0, 0.3);
  if (s <= 0.01) return;
  const sx = t < tFlip - 0.12 ? 1 : t < tFlip ? clamp01((tFlip - t) / 0.12) : clamp01((t - tFlip) / 0.12), back = t >= tFlip;
  fx(out, { key: `flash${back}`, cw: 768, ch: 480, draw: texCard(flashTex(!back)), x, y, z, w: w * s * Math.max(0.04, sx), h: w * 0.625 * s, rot: 0.04 * Math.sin(t * 2) });
  if (back && check) { const u = pop(t, tFlip + 0.1, 0.25); fx(out, { key: "check", cw: 256, ch: 256, draw: checkMark, x: x + w * 0.42, y: y + w * 0.3, z: z + 0.01, w: 0.18 * u, h: 0.18 * u }); }
};
export const confetti = (out: Stage, t: number, t0: number, cx: number, cy: number, cz: number, n = 26, spread = 2.4) => {
  if (t < t0) return;
  const cols = ["#ff5d8f", "#ffd84a", "#4fc3f7", "#7ed957", "#b57bff", "#ff9f43"];
  for (let i = 0; i < n; i++) {
    const age = t - t0 - hh(i, 3) * 0.6;
    if (age < 0) continue;
    const x = cx + (hh(i) - 0.5) * spread + 0.15 * Math.sin(age * 3 + i), y = cy + 1.6 - age * (0.55 + 0.4 * hh(i, 2)), z = cz + (hh(i, 4) - 0.5) * 0.8;
    if (y < 0.05) continue;
    const col = cols[i % 6], sp = q((age * (2 + 3 * hh(i, 5))) % (Math.PI * 2), 8);
    fx(out, { key: `conf${col}${sp}`, cw: 64, ch: 96, draw: (p) => { p.g.save(); p.g.translate(32, 48); p.g.scale(Math.cos(sp), 1); p.g.fillStyle = col; p.g.fillRect(-24, -36, 48, 72); p.g.restore(); }, x, y, z, w: 0.05, h: 0.075, rot: sp });
  }
};
export const burst = (out: Stage, t: number, t0: number, x: number, y: number, z: number, w = 0.8, col = "#fff3b0", dur = 0.35) => {
  if (t < t0 || t > t0 + dur) return;
  const u = q(clamp01((t - t0) / dur), 20);
  fx(out, { key: `burst${col}${u}`, cw: 500, ch: 500, draw: (p) => fxBurst(p, u, col), x, y, z, w, h: w });
};
export const puffs = (out: Stage, t: number, t0: number, pts: [number, number, number][], size = 1.2, dur = 1.2) => {
  if (t < t0 || t > t0 + dur) return;
  pts.forEach(([x, y, z], i) => { const u = q(clamp01((t - t0 - i * 0.04) / dur), 20); if (u > 0) fx(out, { key: `puff${u}`, cw: 300, ch: 300, draw: (p) => fxPuff(p, u), x, y: y + u * 0.4, z, w: size * (0.8 + u), h: size * (0.8 + u), soft: true }); });
};
export const stars = (out: Stage, t: number, x: number, y: number, z: number, w = 0.6) => {
  const u = q((t * 1.4) % 1, 30);
  fx(out, { key: `stars${u}`, cw: 420, ch: 210, draw: (p) => fxStars(p, u), x, y, z, w, h: w / 2 });
};
/** talking face for a front card */
export const talkExpr = (amt: number, open: Expr, shut: Expr): Expr => (amt > 0.45 ? open : shut);

// ---------------- cast ----------------
export const SKINS = ["#ffe2c2", "#f5c9a0", "#ecd0b6", "#c99067", "#a8714a"];
export const STUDENTS: Outfit[] = [
  { jacket: "#5d7a3a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a201a", skin: "#c99067" },
  { jacket: "#c25a7a", pants: "#2f3550", boots: "#2b2b33", hat: "hair", hair: "#8a4a2a", style: "bun", skin: "#ffe2c2" },
  { jacket: "#2f5f6a", pants: "#4a3f52", boots: "#2b2b33", hat: "hair", hair: "#1a1a1a", skin: "#f5c9a0" },
  { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#d9a441", style: "long", skin: "#ecd0b6" },
  { jacket: "#b5653f", pants: "#2f3550", boots: "#2b2b33", hat: "cap", cap: "#3f6fb5", skin: "#a8714a" },
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#2b2b33", hat: "hair", hair: "#5a3b2a", skin: "#f5c9a0" },
];
export const sit = (c: CamInfo, out: Stage, i: number, o: Outfit, okey: string, set: Set2, x: number, y: number, z: number, fo: FrontOpts, mirror = false, scale = 1) =>
  out.places.push(person(c, i, o, okey, SETS2[set] + x, y, z, { mode: "sit", ...fo }, { mirror, scale }));
export const stand = (c: CamInfo, out: Stage, i: number, o: Outfit, okey: string, set: Set2, x: number, y: number, z: number, fo: FrontOpts, mirror = false, shadow = true, scale = 1) => {
  out.places.push(person(c, i, o, okey, SETS2[set] + x, y, z, { mode: "stand", ...fo }, { mirror, scale }));
  if (shadow) blob(out, SETS2[set] + x, y, z, scale);
};
export const walkSide = (c: CamInfo, out: Stage, i: number, o: Outfit, okey: string, set: Set2, x: number, y: number, z: number, t: number, expr: Expr = "smile", mirror = false, speed = 1.6) => {
  out.places.push(person(c, i, o, okey, SETS2[set] + x, y, z, {}, { side: { mode: "march", phase: q((t * speed) % 1, 60), expr, stomp: 0.55, stride: 0.75, blink: lidAt(t, i) }, mirror }));
  blob(out, SETS2[set] + x, y, z);
};
export const drSyn = (c: CamInfo, out: Stage, set: Set2, x: number, y: number, z: number, o: DocOpts, scale = 0.55, shadow = true) => {
  out.places.push(doc(c, SETS2[set] + x, y, z, o, scale));
  if (shadow) blob(out, SETS2[set] + x, y, z, scale * 1.8);
};
export type { Handles, Handles2 };
