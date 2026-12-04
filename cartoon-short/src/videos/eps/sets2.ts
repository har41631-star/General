// New sets for the five episodes, built with the grades short's Builder (same two-tone materials and ink):
// an 1880s study, a Greek banquet hall (with a roof that falls) and its courtyard, the "heart city" of Priya's story,
// a game-show studio; plus a firehose in the lecture hall and a water fountain in the hallway.
import * as THREE from "three";
import { Builder, lit, glow, SETS } from "../grades/sets";
import { spinesTex, woodTex, carpetTex, windowTex, signTex, clockTex, tileTex } from "../grades/tex";
import { wallpaperTex, greekWallTex, skyTex, studioWallTex, studioFloorTex, heartMapTex, showScreenTex, plateTex, marbleTex } from "./tex2";

export const SETS2 = { ...SETS, study: 450, greek: 500, court: 540, heart: 580, studio: 620 } as const;
export type Set2 = keyof typeof SETS2;

export type Handles2 = {
  roofBeams: THREE.Object3D[]; roofTiles: THREE.Object3D; rubble: THREE.Object3D; facadeTop: THREE.Object3D; courtRubble: THREE.Object3D;
  hose: THREE.Object3D; fountain: THREE.Object3D; screen: THREE.Mesh; studioLights: THREE.Mesh[]; buzzers: THREE.Mesh[];
  trucks: THREE.Object3D;
};

export function buildSets2(parent: THREE.Object3D): Handles2 {
  const H = {} as Handles2;
  // ================= 1880s STUDY (Ebbinghaus) =================
  {
    const b = new Builder(parent, SETS2.study);
    b.room(8, 5.5, 3.4, lit("#ffffff", wallpaperTex(), 3, 1), lit("#ffffff", woodTex("#7a4a2a"), 3, 3), lit("#3a2a22"));
    b.box(8, 1.0, 0.06, 0, 0, -2.72, lit("#5a3420"), 0, false); // wainscot
    b.box(8, 0.06, 0.1, 0, 1.0, -2.7, lit("#3a2416"), 0, false);
    // desk with lamp, cards, an inkwell, a pocket watch
    b.box(1.8, 0.08, 0.85, -0.6, 0.74, -1.1, lit("#5a3420")); b.box(0.5, 0.74, 0.8, -1.3, 0, -1.1, lit("#4a2a18")); b.box(0.5, 0.74, 0.8, 0.1, 0, -1.1, lit("#4a2a18"));
    for (let i = 0; i < 5; i++) b.box(0.16, 0.05 + (i % 3) * 0.04, 0.1, -1.25 + i * 0.13, 0.82, -1.25 + (i % 2) * 0.12, lit("#f4ecd6"));
    b.cyl(0.07, 0.09, 0.03, 0.05, 0.82, -1.3, lit("#b08a3a")); b.ball(0.07, 1, 1.3, 1, 0.05, 0.95, -1.3, glow(null, "#ffd98a", 2.2)); b.cyl(0.05, 0.06, 0.2, 0.05, 1.0, -1.3, lit("#e8f0f0"));
    b.cyl(0.04, 0.05, 0.06, -0.25, 0.82, -1.0, lit("#1a1a2a"));
    // bookcase, portrait, window, pendulum clock, rug, chalkboard on an easel
    b.boxFace(1.6, 2.6, 0.4, -3.0, 0, -2.5, lit("#4a2a18"), lit("#ffffff", spinesTex("study", 4, "#4a2a18")));
    b.frame(0.7, 0.9, 1.0, 2.2, -2.68, signTex("portrait", ["1879"], "#6b4a2a", "#f1d9a0", 600, 800, 140));
    b.plane(1.1, 1.5, 3.98, 1.9, -1.2, glow(windowTex(true), "#ffffff", 0.85), -Math.PI / 2);
    b.box(0.5, 2.2, 0.35, 3.3, 0, -2.45, lit("#5a3420")); b.frame(0.36, 0.36, 3.3, 1.85, -2.26, clockTex(11, 40, "study"), 0, true);
    b.plane(2.6, 1.6, -0.5, 0.004, -0.4, lit("#ffffff", carpetTex("#7a2a3a")), 0, -Math.PI / 2);
    b.box(1.7, 1.15, 0.06, 2.0, 0.85, -1.5, lit("#24352a"), -0.35); // chalkboard
    b.box(1.82, 0.06, 0.1, 2.0, 0.82, -1.47, lit("#8a5a34"), -0.35);
    for (const s of [-0.7, 0.7]) b.box(0.06, 0.9, 0.06, 2.0 + s * Math.cos(0.35), 0, -1.5 + s * Math.sin(0.35), lit("#8a5a34"), -0.35);
  }
  // ================= GREEK BANQUET HALL =================
  {
    const b = new Builder(parent, SETS2.greek);
    b.room(12, 8, 4.6, lit("#ffffff", greekWallTex(), 4, 1), lit("#ffffff", marbleTex(), 5, 4), undefined);
    for (const x of [-4.5, -1.5, 1.5, 4.5]) {
      b.cyl(0.26, 0.3, 4.1, x, 0, -3.4, lit("#f1ebe0")); b.box(0.75, 0.22, 0.75, x, 4.1, -3.4, lit("#e8e0d2")); b.box(0.75, 0.15, 0.75, x, 0, -3.4, lit("#e8e0d2"));
    }
    // couches (klinai) with cushions + low tables with food
    const couch = (x: number, z: number) => {
      b.box(1.6, 0.42, 0.7, x, 0, z, lit("#8a5a34")); b.box(1.5, 0.12, 0.62, x, 0.42, z, lit("#c0353a")); b.box(0.35, 0.25, 0.6, x - 0.65, 0.54, z, lit("#e8c45a"));
      b.box(1.0, 0.06, 0.5, x, 0.45, z + 0.7, lit("#6b4a2a")); for (const sx of [-0.4, 0.4]) b.box(0.06, 0.45, 0.06, x + sx, 0, z + 0.7, lit("#6b4a2a"));
      b.ball(0.12, 1.3, 0.5, 1, x - 0.2, 0.55, z + 0.7, lit("#e3a72f")); for (let k = 0; k < 5; k++) b.ball(0.045, 1, 1, 1, x + 0.2 + (k % 3) * 0.05, 0.55 + Math.floor(k / 3) * 0.05, z + 0.7, lit("#7b4fa0"));
      b.cyl(0.05, 0.08, 0.22, x + 0.38, 0.51, z + 0.65, lit("#c96a3a"));
    };
    [[0, -2.75], [-1.6, -1.7], [1.6, -1.7], [-1.4, 0.35], [1.4, 0.35]].forEach(([x, z]) => couch(x, z));
    // amphoras
    for (const x of [-5.4, 5.4]) { b.ball(0.32, 1, 1.4, 1, x, 0.5, -3.2, lit("#c96a3a")); b.cyl(0.1, 0.16, 0.3, x, 0.9, -3.2, lit("#c96a3a")); }
    // the roof: beams + a tiled ceiling, posed (and dropped) per frame by the episode
    H.roofBeams = [];
    for (let i = 0; i < 7; i++) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(12.4, 0.28, 0.32), lit("#7a4a2a")); beam.position.set(0, 4.45, -3.4 + i * 1.15);
      beam.castShadow = true; beam.receiveShadow = true; b.root.add(beam); H.roofBeams.push(beam);
    }
    const tiles = new THREE.Mesh(new THREE.BoxGeometry(12.4, 0.12, 8.5), lit("#b5563a")); tiles.position.set(0, 4.65, 0.2); b.root.add(tiles); H.roofTiles = tiles;
    // rubble left after the fall (hidden until then)
    const rub = new THREE.Group();
    for (let i = 0; i < 40; i++) {
      const s = 0.25 + ((i * 37) % 11) * 0.06, m = new THREE.Mesh(new THREE.BoxGeometry(s * 1.6, s * 0.5, s), lit(i % 3 ? "#b5563a" : "#7a4a2a"));
      m.position.set(-5.5 + ((i * 53) % 110) / 10, s * 0.25, -3.2 + ((i * 29) % 52) / 10); m.rotation.set(((i * 7) % 5) * 0.2, (i * 13) % 6, ((i * 3) % 4) * 0.15);
      m.castShadow = true; m.receiveShadow = true; rub.add(m);
    }
    rub.visible = false; b.root.add(rub); H.rubble = rub;
  }
  // ================= COURTYARD (outside the hall) =================
  {
    const b = new Builder(parent, SETS2.court);
    b.plane(30, 30, 0, 0, 3, lit("#ffffff", tileTex("#e4d9c3", "#d6c8ae"), 10, 10), 0, -Math.PI / 2);
    b.plane(40, 18, 0, 8, -12, glow(skyTex("day"), "#ffffff", 0.95));
    // facade: steps, columns, architrave, pediment (the top falls in), a dark doorway
    b.box(10, 0.3, 2.2, 0, 0, -3.4, lit("#e8e0d2")); b.box(10, 0.3, 1.6, 0, 0.3, -3.7, lit("#e8e0d2"));
    b.box(10, 4.0, 0.4, 0, 0.6, -4.3, lit("#ffffff", greekWallTex(), 3, 1));
    b.box(1.6, 2.5, 0.1, 0, 0.6, -4.07, lit("#2a1a14"));
    for (const x of [-4, -2.4, 2.4, 4]) { b.cyl(0.24, 0.28, 3.6, x, 0.6, -3.6, lit("#f1ebe0")); b.box(0.65, 0.2, 0.65, x, 4.2, -3.6, lit("#e8e0d2")); }
    const top = new THREE.Group(); top.position.set(0, 4.4, -3.7);
    const arch = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.55, 1.4), lit("#e8e0d2")); arch.position.y = 0.27; top.add(arch);
    const ped = new THREE.Shape(); ped.moveTo(-5.4, 0); ped.lineTo(5.4, 0); ped.lineTo(0, 1.5); ped.closePath();
    const pg = new THREE.Mesh(new THREE.ExtrudeGeometry(ped, { depth: 1.2, bevelEnabled: false }), lit("#b5563a")); pg.position.set(0, 0.55, -0.6); top.add(pg);
    top.traverse((c) => { c.castShadow = true; c.receiveShadow = true; }); b.root.add(top); H.facadeTop = top;
    const cr = new THREE.Group();
    for (let i = 0; i < 26; i++) { const s = 0.3 + ((i * 17) % 7) * 0.08, m = new THREE.Mesh(new THREE.BoxGeometry(s * 1.5, s * 0.6, s), lit(i % 2 ? "#b5563a" : "#e8e0d2")); m.position.set(-4.8 + ((i * 41) % 96) / 10, 0.6 + s * 0.3, -3.6 + ((i * 13) % 9) / 10); m.rotation.set(i * 0.3, i * 0.7, i * 0.2); m.castShadow = true; cr.add(m); }
    cr.visible = false; b.root.add(cr); H.courtRubble = cr;
    for (const x of [-7, 7]) { b.cyl(0.18, 0.22, 0.6, x, 0, -1.5, lit("#c96a3a")); b.ball(0.7, 1, 1.2, 1, x, 1.5, -1.5, lit("#4f9a4a")); b.cyl(0.08, 0.1, 1.0, x, 0.5, -1.5, lit("#6b4a2a")); }
  }
  // ================= HEART CITY (Priya's story) =================
  {
    const b = new Builder(parent, SETS2.heart);
    b.plane(10, 10, 0, 0.001, -1.0, lit("#ffffff", heartMapTex()), 0, -Math.PI / 2);
    b.plane(40, 40, 0, -0.01, 0, lit("#ffd9e2"), 0, -Math.PI / 2);
    b.plane(60, 24, 0, 10, -14, glow(skyTex("peach"), "#ffffff", 0.95));
    const hood = (cx: number, cz: number, cols: string[], label: string, signCol: string) => {
      for (let i = 0; i < 6; i++) {
        const x = cx + ((i % 3) - 1) * 0.95, z = cz + (Math.floor(i / 3) - 0.5) * 1.3, h = 0.7 + ((i * 7) % 4) * 0.35;
        b.box(0.7, h, 0.7, x, 0, z, lit(cols[i % cols.length])); b.box(0.8, 0.08, 0.8, x, h, z, lit("#5a3e5e"));
        for (const wx of [-0.17, 0.17]) b.box(0.16, 0.18, 0.02, x + wx, h * 0.55, z + 0.36, glow(null, "#ffe7a0", 1.1), 0, false);
      }
      b.frame(1.5, 0.42, cx, 2.25, cz - 1.2, signTex(`hs${label}`, [label], signCol, "#ffffff", 900, 250, 90));
      b.cyl(0.03, 0.03, 2.05, cx - 0.6, 0, cz - 1.22, lit("#5a5f6e")); b.cyl(0.03, 0.03, 2.05, cx + 0.6, 0, cz - 1.22, lit("#5a5f6e"));
    };
    hood(-2.5, -3.5, ["#9fc7ff", "#cfe3ff", "#7fa8e8"], "RIGHT ATRIUM", "#2e6db4");
    hood(2.5, -3.5, ["#ffb3b3", "#ffd0d0", "#ff8f8f"], "LEFT ATRIUM", "#c0353a");
    hood(-2.5, 1.0, ["#7fa8e8", "#9fc7ff", "#5b86cf"], "RIGHT VENTRICLE", "#2e6db4");
    hood(2.5, 1.0, ["#ff8f8f", "#ffb3b3", "#e86e6e"], "LEFT VENTRICLE", "#c0353a");
    H.trucks = new THREE.Group(); b.root.add(H.trucks);
  }
  // ================= GAME SHOW STUDIO =================
  {
    const b = new Builder(parent, SETS2.studio);
    b.room(16, 9, 7, lit("#ffffff", studioWallTex(), 4, 2), lit("#ffffff", studioFloorTex(), 2, 2), lit("#120f2a"));
    H.screen = b.plane(5.6, 3.15, 0, 3.6, -4.42, glow(showScreenTex("title", ["STUDY", "SHOWDOWN"]), "#ffffff", 1.0));
    b.box(5.9, 3.45, 0.1, 0, 2.02, -4.5, lit("#14122a"), 0, false);
    b.box(16, 0.35, 5, 0, 0, -2.0, lit("#ffffff", studioFloorTex(), 2, 1));
    H.studioLights = [];
    for (let i = 0; i < 12; i++) { const m = b.ball(0.09, 1, 1, 1, -6.6 + i * 1.2, 6.3, -4.3, glow(null, i % 2 ? "#ff5d8f" : "#4fc3f7", 2.2)); H.studioLights.push(m); }
    H.buzzers = [];
    const podium = (x: number, name: string, col: string) => {
      b.box(1.1, 1.05, 0.7, x, 0.35, -1.6, lit("#2b2f55"));
      b.plane(0.95, 0.48, x, 0.35 + 0.62, -1.24, glow(plateTex(name, col), "#ffffff", 0.95));
      b.box(1.2, 0.06, 0.8, x, 1.4, -1.6, lit(col));
      H.buzzers.push(b.ball(0.11, 1, 0.55, 1, x + 0.3, 1.47, -1.5, glow(null, "#ff3b3b", 1.0)));
    };
    podium(-2.2, "JAMIE", "#e8553f"); podium(2.2, "JORDAN", "#2e8ad8");
    b.cyl(0.55, 0.65, 1.0, 0, 0.35, -2.4, lit("#ffd84a")); b.cyl(0.6, 0.6, 0.06, 0, 1.35, -2.4, lit("#ff5d8f"));
  }
  // ================= FIREHOSE (lecture hall) + WATER FOUNTAIN (hallway) =================
  {
    const g = new THREE.Group(); g.position.set(SETS.lecture, 0, 0);
    const path = new THREE.CatmullRomCurve3([new THREE.Vector3(5.9, 0.15, 3.6), new THREE.Vector3(4.2, 0.12, 3.0), new THREE.Vector3(2.6, 0.6, 2.4), new THREE.Vector3(1.4, 1.55, 1.6)]);
    const hose = new THREE.Mesh(new THREE.TubeGeometry(path, 40, 0.08, 12, false), lit("#c0353a"));
    const noz = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.11, 0.45, 16), lit("#d9b13b"));
    noz.position.set(1.3, 1.62, 1.5); noz.lookAt(0.6, 1.5, -1.5); noz.rotateX(Math.PI / 2);
    g.add(hose, noz); g.traverse((c) => { c.castShadow = true; c.receiveShadow = true; }); g.visible = false; parent.add(g); H.hose = g;
    const f = new THREE.Group(); f.position.set(SETS.hall + 5.0, 0, -1.65);
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.22, 0.25, 24), lit("#c9d2dc")); basin.position.y = 0.95;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.85, 16), lit("#9aa3ad")); post.position.y = 0.42;
    const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.12, 12), lit("#d9dde4")); spout.position.set(0, 1.12, 0.05);
    f.add(basin, post, spout); f.traverse((c) => { c.castShadow = true; c.receiveShadow = true; }); parent.add(f); H.fountain = f;
  }
  return H;
}
