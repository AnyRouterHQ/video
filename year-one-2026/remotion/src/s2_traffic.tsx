import React from "react";
import { AbsoluteFill } from "remotion";
import { G } from "./gen";
import { C, Display, Mono, Paper, clamp, ease, hash, prog, useL, useSceneFrame } from "./kit";
import { pop, vf } from "./tl";
import { Cam, Sparkle, holo } from "./fx";

// Google Analytics since launch (de-duplicated users, countries). Source: data/traffic.json
const VIS = G.traffic!.google_analytics.total_users.value as number;
const CTRY = G.traffic!.google_analytics.countries.value as number;
const TV = vf("traffic", "h4", /^ninety/i, 4), TC = vf("traffic", "h4", /^hundred/i, 50);
const PTS = 1500;

export const Traffic: React.FC = () => {
  const f = useSceneFrame(); const { w, h, port } = useL();
  const cx = port ? w / 2 : w * 0.68, cy = port ? h * 0.58 : h * 0.53, R = port ? w * 0.40 : h * 0.38;
  const rot = f * 0.018 + 1.2, tilt = 0.35;
  const dots: React.ReactNode[] = []; const hits: React.ReactNode[] = [];
  for (let i = 0; i < PTS; i++) {
    const y = 1 - (i / (PTS - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996;
    let x = Math.cos(th) * r, z = Math.sin(th) * r;
    const x1 = x * Math.cos(rot) + z * Math.sin(rot); const z1 = -x * Math.sin(rot) + z * Math.cos(rot);
    const y1 = y * Math.cos(tilt) - z1 * Math.sin(tilt); const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt);
    if (z2 < -0.05) continue;
    const px = cx + x1 * R, py = cy - y1 * R; const depth = 0.35 + 0.65 * z2;
    const land = hash(Math.floor((th % 6.283) * 3) * 13 + Math.floor((y + 1) * 9)) < 0.55;
    if (!land) continue;
    dots.push(<circle key={i} cx={px} cy={py} r={(port ? 3.2 : 2.8) * depth} fill={C.paper} opacity={(0.3 + 0.7 * depth) * prog(f, -6, 10)} />);
    const k = Math.floor(hash(i * 3.3) * 1e6) % 3; // some land dots light up as countries
    if (k === 0) { const at = TC - 6 + (hash(i * 9.1) * 34); const p = pop(f, at, 8);
      if (p > 0) hits.push(<g key={"c" + i}><circle cx={px} cy={py} r={(port ? 7 : 6) * p * depth} fill={C.orange} />
        <circle cx={px} cy={py} r={(port ? 7 : 6) * depth + 22 * clamp((f - at) / 14)} fill="none" stroke={C.orange} strokeWidth={1.5} opacity={1 - clamp((f - at) / 14)} /></g>); }
  }
  // arcs: lit countries send packets to one hub on the globe's face
  const hub = { x: cx - R * 0.12, y: cy - R * 0.2 };
  const arcs: React.ReactNode[] = []; let na = 0;
  for (let i = 0; i < PTS && na < 26; i += 37) {
    const at = TC - 2 + hash(i * 1.7) * 30; if (f < at) continue;
    const a = hash(i * 2.3) * Math.PI * 2, rr = R * (0.35 + 0.6 * hash(i * 4.1)); const sx = cx + Math.cos(a) * rr, sy = cy + Math.sin(a) * rr * 0.8;
    const mx = (sx + hub.x) / 2, my = Math.min(sy, hub.y) - R * 0.35; const p = clamp((f - at) / 12); const t = ((f - at) % 18) / 18;
    const px = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * mx + t * t * hub.x, py = (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * my + t * t * hub.y;
    arcs.push(<g key={"a" + i}><path d={"M " + sx + " " + sy + " Q " + mx + " " + my + " " + hub.x + " " + hub.y} fill="none" stroke={C.orange} strokeWidth={1.6} opacity={0.75} pathLength={100} strokeDasharray="100 100" strokeDashoffset={100 - 100 * p} />
      {p >= 1 && <circle cx={px} cy={py} r={4} fill="#FFD2A8" />}</g>); na++;
  }
  const stars = Array.from({ length: 70 }, (_, i) => { const tw = 0.5 + 0.5 * Math.sin(f / (3 + hash(i) * 5) + i); const x = hash(i * 3.3 + 1) * w, y = hash(i * 7.7 + 2) * h;
    return i % 10 === 0 ? <Sparkle key={"s" + i} x={x} y={y} r={7} color={C.paper} opacity={0.3 + 0.5 * tw} /> : <circle key={"s" + i} cx={x} cy={y} r={1.4} fill={C.paper} opacity={0.15 + 0.45 * tw} />; });
  const v = VIS * ease(clamp((f - TV + 4) / 30));
  const ctry = Math.round(CTRY * ease(clamp((f - TC + 6) / 34)));
  const big = port ? 190 : 230;
  const block = (num: string, label: string, p: number, color: string) => (
    <div style={{ transform: "scale(" + p + ")", transformOrigin: "left center", opacity: p > 0 ? 1 : 0 }}>
      <Display size={big} color={color} style={{ letterSpacing: "-0.05em" }}><span style={holo(f, label === "countries" ? TC + 30 : TV + 26, color)}>{num}</span></Display>
      <Mono size={port ? 40 : 42} color={C.paper} style={{ marginTop: 6, opacity: 0.85 }}>{label}</Mono>
    </div>);
  return (
    <Cam keys={[[0, 1.35, port ? 0.5 : 0.68, port ? 0.58 : 0.53], [16, 1, port ? 0.5 : 0.68, port ? 0.58 : 0.53], [120, 1.07, port ? 0.5 : 0.68, port ? 0.58 : 0.53]]} punch={[TV, TC]}>
    <AbsoluteFill>
      <Paper id="p2" tone={C.navy} grain={0.1} />
      <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
        <circle cx={cx} cy={cy} r={R + 2} fill="none" stroke={C.paper} strokeWidth={1.2} opacity={0.35} />
        <ellipse cx={cx} cy={cy} rx={R} ry={R * 0.34} fill="none" stroke={C.paper} strokeWidth={1} opacity={0.18} />
        {stars}{dots}{hits}{arcs}
        {f >= TC && <><circle cx={hub.x} cy={hub.y} r={12 * pop(f, TC, 8)} fill={C.paper} /><circle cx={hub.x} cy={hub.y} r={18 + 6 * Math.sin(f / 3)} fill="none" stroke={C.paper} strokeWidth={1.5} opacity={0.6} /></>}
      </svg>
      <div style={{ position: "absolute", left: port ? 70 : w * 0.07, right: port ? 70 : undefined, top: port ? h * 0.10 : h * 0.20, display: "flex", flexDirection: port ? "row" : "column", justifyContent: "space-between", gap: port ? 0 : 50 }}>
        {block(Math.round(v / 1000) + "K", "visitors since launch", pop(f, TV - 4, 9), C.paper)}
        {block(String(ctry), "countries", pop(f, TC - 4, 9), C.orange)}
      </div>
    </AbsoluteFill>
    </Cam>
  );
};
