// Extra painted textures and screens for the five Synaptic Recall episodes.
import * as THREE from "three";
import { ctex, FONT, brainIcon } from "../grades/tex";

const INKC = "#1c1420";
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const text = (g: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, col: string, weight = 700, font = FONT.title, align: CanvasTextAlign = "center") => {
  g.font = `${weight} ${size}px ${font}`; g.fillStyle = col; g.textAlign = align; g.textBaseline = "middle"; g.fillText(s, x, y);
};
const wrap = (g: CanvasRenderingContext2D, s: string, x: number, y: number, w: number, lh: number) => {
  const words = s.split(" "); let line = "", yy = y;
  for (const wd of words) { const t = line ? line + " " + wd : wd; if (g.measureText(t).width > w && line) { g.fillText(line, x, yy); line = wd; yy += lh; } else line = t; }
  if (line) g.fillText(line, x, yy);
  return yy + lh;
};

/** Victorian striped wallpaper */
export const wallpaperTex = () => ctex("wallpaper", 512, 512, (g, r) => {
  g.fillStyle = "#4f6b52"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 64) { g.fillStyle = "#5c7a5d"; g.fillRect(x, 0, 30, 512); }
  g.fillStyle = "rgba(230,210,150,0.35)";
  for (let y = 32; y < 512; y += 64) for (let x = 15; x < 512; x += 64) { g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x + 8, y); g.lineTo(x, y + 10); g.lineTo(x - 8, y); g.fill(); }
  for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(0,0,0,${0.05 * r()})`; g.fillRect(r() * 512, r() * 512, 20, 20); }
});
/** terracotta wall with a Greek key (meander) frieze along the top */
export const greekWallTex = () => ctex("greekwall", 512, 512, (g, r) => {
  g.fillStyle = "#e0a96d"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 250; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "120,60,20"},${0.06 * r()})`; g.beginPath(); g.arc(r() * 512, r() * 512, 10 + r() * 30, 0, 7); g.fill(); }
  g.fillStyle = "#1f3b6a"; g.fillRect(0, 20, 512, 72);
  g.strokeStyle = "#f1e3c3"; g.lineWidth = 7;
  for (let x = 0; x < 512; x += 64) { g.beginPath(); g.moveTo(x + 6, 80); g.lineTo(x + 6, 32); g.lineTo(x + 50, 32); g.lineTo(x + 50, 68); g.lineTo(x + 22, 68); g.lineTo(x + 22, 48); g.lineTo(x + 36, 48); g.stroke(); }
  g.fillStyle = "#b5563a"; g.fillRect(0, 400, 512, 112);
});
export const skyTex = (key: "day" | "peach" | "pink") => ctex(`sky${key}`, 512, 512, (g, r) => {
  const c = { day: ["#4f8fdc", "#bfdaf5"], peach: ["#f7b98a", "#ffe7c4"], pink: ["#f6a6c9", "#ffe3ee"] }[key];
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, c[0]); gr.addColorStop(1, c[1]);
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,255,255,0.95)";
  for (const [x, y, s] of [[90, 120, 46], [140, 105, 58], [190, 125, 40], [360, 200, 38], [405, 188, 50], [450, 205, 34]]) { g.beginPath(); g.arc(x, y, s, 0, Math.PI * 2); g.fill(); }
  if (key === "day") { g.fillStyle = "#8fb37a"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(i * 64 + r() * 20, 500, 50 + r() * 30, 0, 7); g.fill(); } }
}, false);
/** studio back wall: navy with rows of bulbs */
export const studioWallTex = () => ctex("studiowall", 512, 512, (g) => {
  g.fillStyle = "#1b2150"; g.fillRect(0, 0, 512, 512);
  for (let y = 40; y < 512; y += 80) for (let x = 32; x < 512; x += 64) {
    g.fillStyle = "#ffe9a0"; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill();
    g.strokeStyle = INKC; g.lineWidth = 4; g.stroke();
  }
});
export const studioFloorTex = () => ctex("studiofloor", 512, 512, (g) => {
  g.fillStyle = "#4b2c7a"; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "#7d55c7"; g.lineWidth = 10;
  for (let rad = 40; rad < 700; rad += 70) { g.beginPath(); g.arc(256, 256, rad, 0, 7); g.stroke(); }
});
/** the heart-city map: four neighbourhoods around a valve plaza, roads in a loop */
export const heartMapTex = () => ctex("heartmap", 1024, 1024, (g) => {
  g.fillStyle = "#ffd9e2"; g.fillRect(0, 0, 1024, 1024);
  const q: [string, string, number, number][] = [["#9fc7ff", "RIGHT ATRIUM", 0, 0], ["#ffb3b3", "LEFT ATRIUM", 512, 0], ["#7fa8e8", "RIGHT VENTRICLE", 0, 512], ["#ff8f8f", "LEFT VENTRICLE", 512, 512]];
  for (const [c, , x, y] of q) { g.fillStyle = c; rr(g, x + 40, y + 40, 432, 432, 60); g.fill(); g.strokeStyle = INKC; g.lineWidth = 10; g.stroke(); }
  // roads between the districts: a cross through the valve plaza + a ring around the city
  for (const [col, w, dash] of [["#5a5f6e", 56, []], ["#ffffff", 6, [24, 20]]] as [string, number, number[]][]) {
    g.strokeStyle = col; g.lineWidth = w; g.lineJoin = "round"; g.setLineDash(dash);
    g.beginPath(); g.moveTo(512, 16); g.lineTo(512, 1008); g.moveTo(16, 512); g.lineTo(1008, 512); g.rect(16, 16, 992, 992); g.stroke();
  }
  g.setLineDash([]);
  g.fillStyle = "#e5478f"; g.beginPath(); g.arc(512, 512, 70, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = "#1c1420"; g.stroke();
});
/** Synaptic Recall: the Story view (a reading page) for a lecture */
export const storyScreenTex = (title: string, paras: string[]) => ctex(`story${title}`, 1600, 1000, (g) => {
  g.fillStyle = "#171717"; g.fillRect(0, 0, 1600, 1000);
  g.fillStyle = "#121212"; g.fillRect(0, 0, 330, 1000); g.fillStyle = "#2a2a2a"; g.fillRect(329, 0, 2, 1000);
  brainIcon(g, 48, 62, 26); text(g, "Synaptic Recall", 90, 62, 30, "#f2f2f2", 600, FONT.ui, "left");
  ["Dashboard", "Stories", "Anki Decks", "Exams"].forEach((s, i) => { if (i === 1) { g.fillStyle = "#2a2218"; rr(g, 20, 248 + i * 58, 290, 52, 10); g.fill(); } text(g, s, 70, 275 + i * 58, 24, i === 1 ? "#e0a050" : "#e6e6e6", 500, FONT.ui, "left"); });
  g.fillStyle = "#e0a050"; rr(g, 420, 70, 150, 44, 22); g.fill(); text(g, "STORY", 495, 93, 22, "#1a1206", 700, FONT.ui);
  text(g, title, 420, 175, 58, "#f4f4f4", 700, FONT.ui, "left");
  g.font = `400 32px ${FONT.ui}`; g.fillStyle = "#cfcfcf"; g.textAlign = "left"; g.textBaseline = "alphabetic";
  let y = 270; for (const p of paras) y = wrap(g, p, 420, y, 1080, 46) + 22;
}, false);
/** Synaptic Recall: an Anki deck page with a card */
export const deckScreenTex = (title: string, q: string, a: string) => ctex(`deck${title}`, 1600, 1000, (g) => {
  g.fillStyle = "#171717"; g.fillRect(0, 0, 1600, 1000);
  g.fillStyle = "#121212"; g.fillRect(0, 0, 330, 1000); g.fillStyle = "#2a2a2a"; g.fillRect(329, 0, 2, 1000);
  brainIcon(g, 48, 62, 26); text(g, "Synaptic Recall", 90, 62, 30, "#f2f2f2", 600, FONT.ui, "left");
  ["Dashboard", "Stories", "Anki Decks", "Exams"].forEach((s, i) => { if (i === 2) { g.fillStyle = "#1a2033"; rr(g, 20, 248 + i * 58, 290, 52, 10); g.fill(); } text(g, s, 70, 275 + i * 58, 24, i === 2 ? "#6f8ff0" : "#e6e6e6", 500, FONT.ui, "left"); });
  g.fillStyle = "#6f8ff0"; rr(g, 420, 70, 130, 44, 22); g.fill(); text(g, "ANKI", 485, 93, 22, "#0c1430", 700, FONT.ui);
  text(g, title, 420, 175, 54, "#f4f4f4", 700, FONT.ui, "left");
  g.fillStyle = "#f7f4ec"; rr(g, 520, 280, 860, 420, 30); g.fill();
  g.font = `600 44px ${FONT.ui}`; g.fillStyle = "#1c1420"; g.textAlign = "center"; g.textBaseline = "alphabetic"; wrap(g, q, 950, 420, 760, 58);
  g.fillStyle = "#e5478f"; rr(g, 700, 760, 230, 70, 35); g.fill(); text(g, "Show answer", 815, 795, 26, "#fff", 600, FONT.ui);
  g.fillStyle = "#2a2a2a"; rr(g, 960, 760, 230, 70, 35); g.fill(); text(g, a, 1075, 795, 24, "#bbb", 500, FONT.ui);
}, false);
/** the game show's big screen */
export const showScreenTex = (key: string, lines: string[], bg = "#ff3d7f", fg = "#ffffff", sub = "#ffe46b") => ctex(`show${key}`, 1280, 720, (g) => {
  const gr = g.createRadialGradient(640, 360, 50, 640, 360, 760); gr.addColorStop(0, bg); gr.addColorStop(1, "#2b1260");
  g.fillStyle = gr; g.fillRect(0, 0, 1280, 720);
  for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; g.fillStyle = i % 2 ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.0)"; g.beginPath(); g.moveTo(640, 360); g.arc(640, 360, 900, a, a + Math.PI / 12); g.fill(); }
  const n = lines.length;
  lines.forEach((s, i) => {
    const size = i === 0 ? (n > 1 ? 120 : 150) : 96, y = 360 + (i - (n - 1) / 2) * 140;
    g.font = `700 ${size}px ${FONT.title}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
    g.lineWidth = size * 0.16; g.strokeStyle = INKC; g.strokeText(s, 640, y); g.fillStyle = i === 0 ? fg : sub; g.fillText(s, 640, y);
  });
}, false);
/** podium name plate */
export const plateTex = (name: string, col: string) => ctex(`plate${name}`, 512, 256, (g) => {
  g.fillStyle = col; g.fillRect(0, 0, 512, 256); g.strokeStyle = INKC; g.lineWidth = 14; g.strokeRect(7, 7, 498, 242);
  g.font = `700 110px ${FONT.title}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 16; g.strokeStyle = INKC; g.lineJoin = "round";
  g.strokeText(name, 256, 132); g.fillStyle = "#ffffff"; g.fillText(name, 256, 132);
}, false);
export const marbleTex = () => ctex("marble", 512, 512, (g, r) => {
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? "#efe9df" : "#d9d2c4"; g.fillRect(x * 128, y * 128, 128, 128); }
  g.strokeStyle = "rgba(120,110,100,0.35)"; g.lineWidth = 2;
  for (let i = 0; i < 30; i++) { g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 120; y += (r() - 0.5) * 120; g.lineTo(x, y); } g.stroke(); }
  g.strokeStyle = "rgba(60,50,60,0.45)"; g.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); }
});
export const blankTex = (col: string) => ctex(`blank${col}`, 8, 8, (g) => { g.fillStyle = col; g.fillRect(0, 0, 8, 8); });
export { THREE };

/** a dense lecture slide with the slide counter */
export const lectureSlideTex = (n: number, total: number) => ctex(`lslide${n}`, 1600, 1000, (g) => {
  g.fillStyle = "#fdfdfb"; g.fillRect(0, 0, 1600, 1000);
  g.fillStyle = "#8a1f2d"; g.fillRect(0, 0, 1600, 130); text(g, "Cardiac Anatomy: Chambers, Valves & Flow", 800, 68, 58, "#ffffff", 700, FONT.ui);
  g.fillStyle = "#7a7f8c"; for (let i = 0; i < 14; i++) g.fillRect(80, 190 + i * 46, 760 - ((i * 53) % 220), 14);
  g.strokeStyle = "#c0353a"; g.lineWidth = 10; g.beginPath(); g.moveTo(1150, 760); g.bezierCurveTo(900, 520, 980, 260, 1150, 380); g.bezierCurveTo(1320, 260, 1400, 520, 1150, 760); g.stroke();
  g.fillStyle = "#7a7f8c"; for (let i = 0; i < 6; i++) g.fillRect(940 + (i % 2) * 260, 820 + Math.floor(i / 2) * 36, 180, 12);
  g.fillStyle = "#e9ecf2"; g.fillRect(0, 930, 1600, 70); text(g, `${n} / ${total}`, 1500, 965, 40, "#333", 700, FONT.ui, "right");
}, false);
export const examQTex = (q: string) => ctex(`examq${q}`, 768, 1000, (g) => {
  g.fillStyle = "#fbfaf4"; g.fillRect(0, 0, 768, 1000); g.strokeStyle = INKC; g.lineWidth = 12; g.strokeRect(6, 6, 756, 988);
  text(g, "Question 1", 60, 90, 54, INKC, 700, FONT.title, "left");
  g.font = `600 50px ${FONT.title}`; g.fillStyle = INKC; g.textAlign = "left"; g.textBaseline = "alphabetic"; wrap(g, q, 60, 200, 650, 64);
  g.strokeStyle = "#9aa3ad"; g.lineWidth = 4; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(60, 520 + i * 70); g.lineTo(708, 520 + i * 70); g.stroke(); }
}, false);
