import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const FPS = 30;
export const SceneOffset = React.createContext(0);
/** Frame on the scene's own clock (0 at the scene's nominal start; negative during the incoming wipe). */
export const useSceneFrame = () => useCurrentFrame() - React.useContext(SceneOffset);
export const C = {
  paper: "#F3EEE3", paper2: "#EFE8DA", pink: "#EEDBD3", yellow: "#EAE1BE", ink: "#17150F", graphite: "#4E4B45",
  pencil: "#6F6B63", muted: "#8A857B", navy: "#2C4660", navy2: "#3F5D7C", orange: "#C2570C", vermilion: "#DE5A34",
  rule: "rgba(70,100,130,0.20)", margin: "rgba(190,72,60,0.40)",
};
export const SANS = '"Geist", system-ui, sans-serif';
export const MONO = '"Geist Mono", ui-monospace, monospace';

let fontsLoaded = false;
export const useFonts = () => {
  const [h] = useState(() => (fontsLoaded ? null : delayRender("fonts")));
  useEffect(() => {
    if (!h) return;
    Promise.all([
      new FontFace("Geist", `url(${staticFile("geist.woff2")})`, { weight: "100 900" }).load(),
      new FontFace("Geist Mono", `url(${staticFile("geist-mono.woff2")})`, { weight: "100 900" }).load(),
    ]).then((fs) => { fs.forEach((f) => document.fonts.add(f)); fontsLoaded = true; continueRender(h); });
  }, [h]);
};

export const useL = () => {
  const { width: w, height: h } = useVideoConfig();
  const port = h > w;
  return { w, h, port };
};

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = Easing.bezier(0.22, 1, 0.36, 1);       // out-expo-ish
export const easeIO = Easing.bezier(0.65, 0, 0.35, 1);
export const prog = (f: number, a: number, b: number, e = ease) => e(clamp((f - a) / (b - a)));
export const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

// seeded random
export const rng = (seed: number) => { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
export const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** Paper: flat tone + low-frequency blotches + moving film grain. */
export const Paper: React.FC<{ tone?: string; grain?: number; id: string; children?: React.ReactNode }> = ({ tone = C.paper, grain = 0.10, id, children }) => {
  const f = useCurrentFrame();
  const { w, h } = useL();
  const seed = Math.floor(f / 2) % 6;
  return (
    <AbsoluteFill style={{ background: tone }}>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: 0.55 }}>
        <filter id={id + "b"}><feTurbulence type="fractalNoise" baseFrequency="0.0035" numOctaves={3} seed={3} />
          <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.47  0 0 0 0 0.36  0 0 0 0.35 0" /></filter>
        <rect width={w} height={h} filter={`url(#${id}b)`} />
      </svg>
      {children}
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", pointerEvents: "none" }}>
        <filter id={id + "g"}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix values={`0 0 0 0 0.2  0 0 0 0 0.18  0 0 0 0 0.15  0 0 0 ${grain * 4} -${grain * 1.6}`} /></filter>
        <rect width={w} height={h} filter={`url(#${id}g)`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Ledger rules: horizontal rules, a red double margin, optional columns. */
export const Ledger: React.FC<{ gap?: number; margin?: number | null; cols?: number[]; opacity?: number; grid?: boolean }> = ({ gap = 46, margin = 0.08, cols = [], opacity = 1, grid = false }) => {
  const { w, h } = useL();
  const rows = Math.ceil(h / gap);
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity }}>
      {Array.from({ length: rows }, (_, i) => <line key={i} x1={0} x2={w} y1={(i + 1) * gap} y2={(i + 1) * gap} stroke={C.rule} strokeWidth={1.2} />)}
      {grid && Array.from({ length: Math.ceil(w / gap) }, (_, i) => <line key={"v" + i} y1={0} y2={h} x1={(i + 1) * gap} x2={(i + 1) * gap} stroke={C.rule} strokeWidth={1} />)}
      {margin != null && <><line x1={w * margin} x2={w * margin} y1={0} y2={h} stroke={C.margin} strokeWidth={1.4} />
        <line x1={w * margin + 6} x2={w * margin + 6} y1={0} y2={h} stroke={C.margin} strokeWidth={1.4} /></>}
      {cols.map((c, i) => <line key={"c" + i} x1={w * c} x2={w * c} y1={0} y2={h} stroke="rgba(120,90,80,0.28)" strokeWidth={1.2} />)}
    </svg>
  );
};

/** Jagged torn-paper polygon for a rect, in px. */
export const tornPoly = (x: number, y: number, W: number, H: number, seed: number, amp = 5, step = 9) => {
  const r = rng(seed); const pts: string[] = [];
  const edge = (x0: number, y0: number, x1: number, y1: number, nx: number, ny: number) => {
    const len = Math.hypot(x1 - x0, y1 - y0); const n = Math.max(2, Math.floor(len / step));
    for (let i = 0; i < n; i++) { const t = i / n; const o = (r() - 0.5) * 2 * amp; pts.push(`${(x0 + (x1 - x0) * t + nx * o).toFixed(1)}px ${(y0 + (y1 - y0) * t + ny * o).toFixed(1)}px`); }
  };
  edge(x, y, x + W, y, 0, 1); edge(x + W, y, x + W, y + H, 1, 0); edge(x + W, y + H, x, y + H, 0, 1); edge(x, y + H, x, y, 1, 0);
  return `polygon(${pts.join(",")})`;
};

/** A torn paper panel holding an archive image (CC0), cropped to its interior. */
export const Swatch: React.FC<{ src: string; x: number; y: number; W: number; H: number; seed: number; zoom?: number; pos?: string; tint?: string; tintAlpha?: number; gray?: number; style?: React.CSSProperties; amp?: number }> =
  ({ src, x, y, W, H, seed, zoom = 1.5, pos = "50% 50%", tint, tintAlpha = 0.55, gray = 0, style, amp = 4 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: W, height: H, clipPath: tornPoly(0, 0, W, H, seed, amp), filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.15))", ...style }}>
    <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${staticFile("art/" + src)})`, backgroundSize: `${zoom * 100}%`, backgroundPosition: pos, filter: `grayscale(${gray}) contrast(1.05)` }} />
    {tint && <div style={{ position: "absolute", inset: 0, background: tint, mixBlendMode: "multiply", opacity: tintAlpha }} />}
  </div>
);

/** Global burned-in caption: one VO line at a time, words arrive as spoken. */
export const Caption: React.FC<{ vo: readonly { start: number; end: number; words: readonly { w: string; s: number; e: number }[] }[]; color?: (t: number) => string; hide?: (t: number) => boolean }> = ({ vo, color, hide }) => {
  const f = useCurrentFrame(); const t = f / FPS; const { port, w } = useL();
  if (hide && hide(t)) return null;
  const i = vo.findIndex((l, k) => t >= l.start - 0.2 && t < (vo[k + 1] ? Math.min(vo[k + 1].start - 0.2, l.end + 1.2) : l.end + 1.2));
  if (i < 0) return null;
  const l = vo[i]; const out = clamp((l.end + 1.2 - t) / 0.3);
  return (
    <div style={{ position: "absolute", left: port ? 80 : 0, right: port ? 120 : 0, top: port ? 190 : 62, textAlign: "center", fontFamily: SANS, fontSize: port ? 44 : 36,
      lineHeight: 1.25, letterSpacing: "-0.01em", color: color ? color(t) : C.ink, opacity: out, textShadow: color && color(t) !== C.ink ? "0 2px 14px rgba(0,0,0,0.55)" : "none", padding: port ? 0 : `0 ${w * 0.15}px` }}>
      {l.words.map((wd, k) => { const p = clamp((t - wd.s + 0.12) / 0.22); return (
        <span key={k} style={{ opacity: 0.12 + 0.88 * p, display: "inline-block", transform: `translateY(${(1 - p) * 6}px)`, marginRight: "0.26em" }}>{wd.w}</span>); })}
    </div>
  );
};

/** Pencil-like stroke filter (rough edge). Put once per svg. */
export const PencilFilter: React.FC<{ id: string; scale?: number }> = ({ id, scale = 2.2 }) => (
  <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves={1} seed={4} result="n" />
    <feDisplacementMap in="SourceGraphic" in2="n" scale={scale} />
  </filter>
);

/** Halftone dot pattern def. */
export const Halftone: React.FC<{ id: string; size?: number; r?: number; color?: string }> = ({ id, size = 9, r = 2.4, color = C.navy }) => (
  <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
    <circle cx={size / 2} cy={size / 2} r={r} fill={color} />
  </pattern>
);

/** Torn wipe: reveal children left->right with a jagged edge. */
export const TornWipe: React.FC<{ p: number; seed?: number; children: React.ReactNode }> = ({ p, seed = 9, children }) => {
  const { w, h } = useL();
  if (p >= 1) return <>{children}</>;
  const r = rng(seed); const x = -80 + p * (w + 160); const pts = [`0px 0px`];
  for (let y = 0; y <= h; y += 14) pts.push(`${(x + (r() - 0.5) * 28 + Math.sin(y / 90) * 18).toFixed(1)}px ${y}px`);
  pts.push(`0px ${h}px`);
  return <AbsoluteFill style={{ clipPath: `polygon(${pts.join(",")})`, filter: "drop-shadow(4px 0 6px rgba(0,0,0,0.18))" }}>{children}</AbsoluteFill>;
};

export const Mono: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, size = 22, color = C.graphite, style }) =>
  <div style={{ fontFamily: MONO, fontSize: size, color, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.01em", ...style }}>{children}</div>;

export const Display: React.FC<{ children: React.ReactNode; size: number; color?: string; style?: React.CSSProperties }> = ({ children, size, color = C.ink, style }) =>
  <div style={{ fontFamily: SANS, fontWeight: 400, fontSize: size, lineHeight: 1.0, letterSpacing: "-0.045em", color, fontVariantNumeric: "tabular-nums", ...style }}>{children}</div>;

export const fadeIO = (f: number, a: number, b: number, d = 8) => clamp((f - a) / d) * clamp((b - f) / d);
