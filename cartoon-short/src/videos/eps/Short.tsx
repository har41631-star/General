// Generic composition for the Synaptic Recall episodes: the grades short's post chain (ink -> lens blur -> bloom ->
// neutral tone map -> grade, MSAA 4) around the shared EpWorld, white flashes, the episode's 2D overlays and the
// shared end card. makeShort(ep, overlays) returns the component for one episode.
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback } from "../bridge/ink";
import { LensBlur } from "../bridge/lensblur";
import { GradeEffect, GRADES, gradeFor } from "../bridge/grade";
import { EpWorld, gradeLight } from "./world";
import { Episode, FPS, pop } from "./kit";
import { loadFonts, FONT } from "../grades/tex";
import { Pen, drSynapse } from "../grades/toon";

const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.45, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
  const mip = b.mipmapBlurPass, setSize = mip.setSize.bind(mip);
  mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();

const Inner: React.FC<{ ep: Episode; id: number; world: EpWorld }> = ({ ep, id, world }) => {
  const f = useCurrentFrame();
  const { camera, scene } = useThree();
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, 1),
  }), [camera, scene]);
  useEffect(() => () => InkPass.prototype.dispose.call(fx.ink), [fx]);
  const post = useMemo(() => (
    <EffectComposer multisampling={4}>
      <primitive object={fx.ink} dispose={null} />
      <primitive object={fx.lens.pre} dispose={null} />
      <primitive object={fx.lens.main} dispose={null} />
      <primitive object={fx.bloom} dispose={null} />
      <primitive object={fx.tone} dispose={null} />
      <primitive object={fx.grade} dispose={null} />
    </EffectComposer>
  ), [fx]);
  const sh = ep.shots[id - 1], cam = camera as THREE.PerspectiveCamera;
  const target = world.update(ep, sh, f, cam, scene);
  noInkFallback(world.root);
  cam.getWorldDirection(fwd);
  if (sh.focus) fpt.set(...sh.focus(f / FPS)); else fpt.copy(target);
  fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd));
  fx.lens.cInf = sh.dof;
  gradeFor(fx.grade, gradeLight(sh.light));
  return (<><primitive object={world.root} dispose={null} />{post}</>);
};

// ---------------- shared 2D overlay pieces ----------------
const outline = (w: number, col = "#1c1420") => ({ WebkitTextStroke: `${w}px ${col}`, paintOrder: "stroke fill" as const });
export const Card: React.FC<{ f: number; a: number; b: number; y: number; children: React.ReactNode; rot?: number }> = ({ f, a, b, y, children, rot = -2 }) => {
  if (f < a || f >= b) return null;
  const s = pop(f / FPS, a / FPS, 0.3), out = Math.min(1, (b - f) / 5);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", transform: `scale(${s * out}) rotate(${rot}deg)`, transformOrigin: "50% 50%" }}>
      {children}
    </div>
  );
};
export const Title: React.FC<{ text: string; size?: number; color?: string }> = ({ text, size = 104, color = "#ffffff" }) => (
  <div style={{ fontFamily: FONT.title, fontWeight: 700, fontSize: size, color, textAlign: "center", lineHeight: 1.02, padding: "0 60px", ...outline(size * 0.2), filter: "drop-shadow(0 10px 0 rgba(28,20,32,0.35))" }}>{text}</div>
);
export const Pill: React.FC<{ children: React.ReactNode; bg?: string; size?: number }> = ({ children, bg = "#fffaf0", size = 64 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 20, background: bg, border: "10px solid #1c1420", borderRadius: 44, padding: "20px 42px", boxShadow: "0 14px 0 rgba(28,20,32,0.35)", fontFamily: FONT.title, fontWeight: 700, fontSize: size, color: "#1c1420", textAlign: "center", maxWidth: 960 }}>
    {children}
  </div>
);
const DocCanvas: React.FC<{ f: number; size: number }> = ({ f, size }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const t = f / FPS, wave = Math.round(Math.sin(t * 9) * 10) / 10, blink = Math.floor(f % 75) < 4 ? 1 : 0;
  useLayoutEffect(() => {
    const cv = ref.current!, g = cv.getContext("2d")!;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    g.setTransform(cv.width / 600, 0, 0, cv.width / 600, 0, -150 * (cv.width / 600));
    drSynapse(new Pen(g), { wave, blink, mood: "happy", hop: 12 * Math.max(0, Math.sin(t * 4)) });
  }, [wave, blink, t]);
  return <canvas ref={ref} width={size} height={Math.round(size * (850 / 600))} style={{ width: size, height: Math.round(size * (850 / 600)) }} />;
};
export const PRODUCT_URL = "";
const EndCard: React.FC<{ f: number; start: number }> = ({ f, start }) => {
  const a = Math.min(1, (f - start) / 9), t = (f - start) / FPS;
  const s1 = pop(t, 0.15, 0.35), s2 = pop(t, 0.45, 0.35), s3 = pop(t, 0.8, 0.35);
  return (
    <AbsoluteFill style={{ opacity: a, background: "radial-gradient(ellipse at 50% 38%, #3a1830 0%, #171717 55%, #111111 100%)", alignItems: "center" }}>
      <div style={{ marginTop: 300, transform: `scale(${s1})` }}><DocCanvas f={f} size={640} /></div>
      <div style={{ transform: `scale(${s2})`, marginTop: 10, fontFamily: FONT.ui, fontWeight: 700, fontSize: 112, color: "#f5f5f5", letterSpacing: -2 }}>Synaptic Recall</div>
      <div style={{ transform: `scale(${s3})`, marginTop: 28, fontFamily: FONT.title, fontWeight: 600, fontSize: 62, color: "#ff8cc0", textAlign: "center", lineHeight: 1.15, padding: "0 90px" }}>
        Turn your lectures into stories &amp; Anki decks
      </div>
      {PRODUCT_URL ? <div style={{ marginTop: 50, fontFamily: FONT.ui, fontWeight: 600, fontSize: 54, color: "#cfcfcf", transform: `scale(${s3})` }}>{PRODUCT_URL}</div> : null}
    </AbsoluteFill>
  );
};

export const makeShort = (ep: Episode, Overlays: React.FC<{ f: number }>) => {
  const C: React.FC = () => {
    const f = useCurrentFrame();
    const [ready, setReady] = useState(false);
    // build the sets only once the web fonts are in, so painted signs and screens use them
    const world = useMemo(() => (ready ? new EpWorld() : null), [ready]);
    const [handle] = useState(() => delayRender(`${ep.id} fonts`));
    useEffect(() => { loadFonts().then(() => { setReady(true); continueRender(handle); }); }, [handle]);
    if (!ready || !world) return null;
    const debugShot = (getInputProps() as { shot?: number }).shot;
    const sh = debugShot ? ep.shots[debugShot - 1] : ep.shots.find((s) => f >= s.a && f < s.b) ?? ep.shots[ep.shots.length - 1];
    let flash = 0;
    for (const a of ep.flashes ?? []) if (f >= a && f < a + 5) flash = [1, 0.8, 0.55, 0.3, 0.12][f - a];
    const endOpaque = f >= ep.endcard + 9;
    return (
      <AbsoluteFill style={{ background: "#111" }}>
        {endOpaque ? null : (
          <AbsoluteFill>
            <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }} camera={{ fov: 40, near: 0.05, far: 200 }}>
              <Inner ep={ep} id={sh.id} world={world} />
            </ThreeCanvas>
          </AbsoluteFill>
        )}
        {f < ep.endcard + 9 && <Overlays f={f} />}
        {flash > 0 && <AbsoluteFill style={{ background: "#ffffff", opacity: flash }} />}
        {f >= ep.endcard && <EndCard f={f} start={ep.endcard} />}
      </AbsoluteFill>
    );
  };
  return C;
};
