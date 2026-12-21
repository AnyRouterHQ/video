import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, clamp, easeIO, hash, useL, useSceneFrame } from "./kit";

/* ---------- camera ----------
 * keys: [frame, scale, fx, fy] with the focus point in fractions of the frame. Scale is log-interpolated with ease-in-out,
 * the focus point stays put on screen, so a zoom dives into it. punch: frames that get a short zoom kick.
 * Speed shows as a blur, so whip zooms read as motion. */
export type CamKey = [number, number, number, number];
export const camAt = (f: number, keys: CamKey[]): [number, number, number] => {
  if (f <= keys[0][0]) return [keys[0][1], keys[0][2], keys[0][3]];
  for (let i = 1; i < keys.length; i++) {
    const [b, sb, xb, yb] = keys[i];
    if (f <= b) { const [a, sa, xa, ya] = keys[i - 1]; const t = easeIO(clamp((f - a) / Math.max(1, b - a)));
      return [Math.exp(Math.log(sa) + (Math.log(sb) - Math.log(sa)) * t), xa + (xb - xa) * t, ya + (yb - ya) * t]; }
  }
  const k = keys[keys.length - 1]; return [k[1], k[2], k[3]];
};
export const punchAt = (f: number, at: number[], amt = 0.07) => {
  let p = 1; for (const a of at) { const d = f - a; if (d >= 0 && d < 24) p += amt * (d < 2 ? d / 2 : Math.exp(-(d - 2) / 4)); } return p;
};
export const Cam: React.FC<{ keys: CamKey[]; punch?: number[]; amt?: number; children: React.ReactNode }> = ({ keys, punch = [], amt = 0.07, children }) => {
  const f = useSceneFrame(); const { w, h } = useL();
  const [s, fx, fy] = camAt(f, keys); const [s2] = camAt(f + 1, keys);
  const blur = Math.min(16, Math.abs(Math.log(s2 / s)) * 70);
  return <AbsoluteFill style={{ transform: "scale(" + (s * punchAt(f, punch, amt)).toFixed(4) + ")", transformOrigin: (fx * w).toFixed(1) + "px " + (fy * h).toFixed(1) + "px",
    filter: blur > 0.5 ? "blur(" + blur.toFixed(1) + "px)" : undefined }}>{children}</AbsoluteFill>;
};

/* ---------- holographic sheen on display type: a rainbow band sweeps across the glyphs at frame at (and again every n frames) */
// light: a narrow, darker band that stays readable on paper and peach backgrounds
export const holo = (f: number, at: number, base: string, every = 0, light = false): React.CSSProperties => {
  const d = f - at; const t = d < 0 ? 0 : every ? (d % every) / 20 : d / 20;
  const pos = 88 - 76 * clamp(t);
  const band = light ? base + " 45%, #2D6FC0 47%, #6A3FC4 49%, #B8326E 51%, #B07410 53%, " + base + " 55%"
    : base + " 40%, #8FD8FF 45%, #B8A6FF 48.5%, #FFA8CC 52%, #FFE4A0 55.5%, " + base + " 61%";
  return { display: "inline-block", backgroundImage: "linear-gradient(100deg, " + base + " 0%, " + band + ", " + base + " 100%)",
    backgroundSize: "300% 100%", backgroundPosition: pos + "% 0", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", WebkitTextFillColor: "transparent" };
};

/* ---------- scramble: text decodes out of random glyphs */
const GLY = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789/<>{}[]#$%&*+=";
export const scramble = (text: string, f: number, at: number, dur = 14) => {
  if (f < at) return ""; const t = clamp((f - at) / dur); const n = Math.floor(text.length * t);
  return text.split("").map((c, i) => (i < n || c === " " ? c : i < n + 4 ? GLY[Math.floor(hash(i * 7 + f) * GLY.length)] : "")).join("");
};

/* ---------- four-point sparkle star */
export const Sparkle: React.FC<{ x: number; y: number; r: number; color?: string; rot?: number; opacity?: number }> = ({ x, y, r, color = "#fff", rot = 0, opacity = 1 }) => {
  const k = r * 0.16;
  const d = "M 0 " + -r + " C " + k + " " + -k + " " + k + " " + -k + " " + r + " 0 C " + k + " " + k + " " + k + " " + k + " 0 " + r + " C " + -k + " " + k + " " + -k + " " + k + " " + -r + " 0 C " + -k + " " + -k + " " + -k + " " + -k + " 0 " + -r + " Z";
  return <path d={d} fill={color} opacity={opacity} transform={"translate(" + x + " " + y + ") rotate(" + rot + ")"} />;
};

/* ---------- film grain, animated */
export const Grain: React.FC<{ opacity?: number; id: string }> = ({ opacity = 0.22, id }) => {
  const gf = useCurrentFrame(); const { w, h } = useL();
  return <svg width={w} height={h} style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity, pointerEvents: "none" }}>
    <filter id={id}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={gf % 12} /><feColorMatrix type="saturate" values="0" /></filter>
    <rect width={w} height={h} filter={"url(#" + id + ")"} /></svg>;
};

/* ---------- aurora poster background: swirling iridescent ribbons on deep navy (textures from data/aurora.py), grain, stars */
export const Aurora: React.FC<{ id: string; seed?: number; stars?: number }> = ({ id, seed = 0, stars = 40 }) => {
  const f = useSceneFrame(); const gf = useCurrentFrame(); const { w, h } = useL();
  const S = Math.max(w, h) * 1.55;
  const layer = (src: string, rot: number, op: number, blend: React.CSSProperties["mixBlendMode"]) =>
    <Img src={staticFile(src)} style={{ position: "absolute", left: w / 2 - S / 2, top: h / 2 - S / 2, width: S, height: S, transform: "rotate(" + rot + "deg)", opacity: op, mixBlendMode: blend }} />;
  const sp: React.ReactNode[] = [];
  for (let i = 0; i < stars; i++) { const tw = 0.5 + 0.5 * Math.sin(gf / (4 + hash(i + seed) * 6) + i);
    const x = hash(i * 3.1 + seed) * w, y = hash(i * 5.7 + seed + 1) * h, r = 1 + hash(i * 1.3) * (i % 9 === 0 ? 7 : 2.2);
    sp.push(i % 9 === 0 ? <Sparkle key={i} x={x} y={y} r={r * 1.4} opacity={0.35 + 0.6 * tw} /> : <circle key={i} cx={x} cy={y} r={r * 0.7} fill="#fff" opacity={0.2 + 0.6 * tw} />); }
  return <AbsoluteFill style={{ background: "#070B16", overflow: "hidden" }}>
    {layer("aurora_" + (seed % 4) + ".jpg", 12 + gf * 0.22, 1, "normal")}
    {layer("aurora_" + ((seed + 3) % 4) + ".jpg", -40 - gf * 0.15, 0.38, "screen")}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(5,8,18,0) 35%, rgba(5,8,18,0.78) 100%)" }} />
    <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>{sp}</svg>
    <Grain id={id} opacity={0.32} />
  </AbsoluteFill>;
};

/* ---------- tile flip transition: CC0 museum tiles flip in on a diagonal wave, cover the cut, then flip away.
 * Mount in a 24-frame Sequence centred on the cut (frame 12 = fully covered). */
export const TILE_FRAMES = 22;
// one print sliced across the grid, so the wall reads as a single pattern, not a collage
export const TileFlip: React.FC<{ art: string }> = ({ art }) => {
  const f = useCurrentFrame(); const { w, h, port } = useL();
  const cols = port ? 5 : 8, cell = w / cols, rows = Math.ceil(h / cell);
  const out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const d = (c + r) * (port ? 0.34 : 0.4); // max 4.4 frames, so every tile is in by 9.4
    const tin = clamp((f - d) / 5), tout = clamp((f - 11 - d) / 5); // all tiles flat at local 11, the cut
    if (tin <= 0 || tout >= 1) continue;
    const a = tout > 0 ? -90 * easeIO(tout) : 90 * (1 - easeIO(tin));
    out.push(<div key={r + "-" + c} style={{ position: "absolute", left: c * cell, top: r * cell, width: cell + 1, height: cell + 1, transform: "perspective(900px) rotateY(" + a + "deg)",
      backgroundImage: "url(" + staticFile("art/" + art + ".jpg") + ")", backgroundSize: Math.max(w, h) + "px " + Math.max(w, h) + "px", backgroundPosition: (-c * cell) + "px " + (-r * cell) + "px",
      boxShadow: "inset 0 0 0 3px " + C.paper }} />);
  }
  return <AbsoluteFill>{out}</AbsoluteFill>;
};
