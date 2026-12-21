import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { G } from "./gen";
import { C, Display, Ledger, Mono, Paper, PencilFilter, clamp, fmt, hash, prog, rng, useL, useSceneFrame } from "./kit";
import { pop, vf } from "./tl";
import { Cam, holo } from "./fx";

// "Seven million requests. A hundred and eighty-two billion tokens, burned."
const MODELS = 8;
const TR = vf("tokens", "h5", /^seven/i, 4), T06 = vf("tokens", "h5", /^hundred/i, 60) - 6;

export const Route: React.FC = () => {
  const f = useSceneFrame(); const { w, h, port } = useL();
  // network area
  const A = port ? { x0: w * 0.10, x1: w * 0.80, y0: h * 0.20, y1: h * 0.52 } : { x0: w * 0.43, x1: w * 0.78, y0: h * 0.17, y1: h * 0.88 };
  const r = rng(5);
  const apps = Array.from({ length: 6 }, (_, i) => port
    ? { x: A.x0 + (i + 0.5) * (A.x1 - A.x0) / 6 + (r() - 0.5) * 30, y: A.y0 + 20 + (r() - 0.5) * 40 }
    : { x: A.x0 + (r() - 0.5) * 50, y: A.y0 + (i + 0.5) * (A.y1 - A.y0) / 6 + (r() - 0.5) * 30 });
  const hub = port ? { x: (A.x0 + A.x1) / 2, y: (A.y0 + A.y1) / 2 } : { x: (A.x0 + A.x1) / 2 - 20, y: (A.y0 + A.y1) / 2 };
  const mods = Array.from({ length: MODELS }, (_, i) => port
    ? { x: A.x0 + (i + 0.5) * (A.x1 - A.x0) / 8 + (r() - 0.5) * 20, y: A.y1 - 10 + (r() - 0.5) * 50 }
    : { x: A.x1 + (r() - 0.5) * 40, y: A.y0 + (i + 0.5) * (A.y1 - A.y0) / 8 + (r() - 0.5) * 20 });
  const edges = [...apps.map((a) => [a, hub]), ...mods.map((m) => [hub, m])] as { x: number; y: number }[][];
  // long stray construction lines (ledger-plot feel)
  const strays = Array.from({ length: 7 }, (_, i) => { const a = r() * Math.PI; const p = i % 2 ? hub : (i % 3 ? apps[i % 6] : mods[i % 8]); const L = 2000;
    return [{ x: p.x - Math.cos(a) * L, y: p.y - Math.sin(a) * L }, { x: p.x + Math.cos(a) * L, y: p.y + Math.sin(a) * L }]; });
  const lineP = (k: number) => prog(f, -12 + k * 2, 16 + k * 2);
  // particles: request -> hub -> model
  const parts: React.ReactNode[] = [];
  const rate = 0.8 + 5 * clamp((f - 10) / 110);
  const nP = Math.floor(Math.max(0, f - 6) * rate);
  for (let k = Math.max(0, nP - 160); k < nP; k++) {
    const born = 6 + k / rate; const t = (f - born) / 26; if (t < 0 || t > 1) continue;
    const a = apps[Math.floor(hash(k) * 6)], m = mods[Math.floor(hash(k + 99) * 8)];
    const p = t < 0.5 ? { x: a.x + (hub.x - a.x) * t * 2, y: a.y + (hub.y - a.y) * t * 2 } : { x: hub.x + (m.x - hub.x) * (t - 0.5) * 2, y: hub.y + (m.y - hub.y) * (t - 0.5) * 2 };
    parts.push(<circle key={k} cx={p.x} cy={p.y} r={port ? 3.6 : 3.2} fill={born > T06 ? C.orange : C.ink} opacity={0.75 * Math.sin(Math.PI * t) + 0.15} />);
  }
  const panel = port ? { x: 0, y: h * 0.52, W: w, H: h * 0.48 } : { x: 0, y: 0, W: w * 0.36, H: h };
  const s05 = pop(f, TR - 2, 9), s06 = pop(f, T06 - 2, 9);
  const req = G.facts.sinceOct.requests * clamp((f - TR) / 24) ** 0.5;
  const tok = G.facts.sinceOct.tokens * clamp((f - T06) / 22) ** 0.5; const done = f >= T06 + 22;
  const big = port ? 140 : 150;
  return (
    <Cam keys={[[0, 1, 0.03, port ? 0.03 : 0.3], [136, 1.025, 0.03, port ? 0.03 : 0.3], [150, 8, port ? 0.45 : 0.595, port ? 0.36 : 0.525]]} punch={[TR, T06]} amt={0.05}>
    <AbsoluteFill>
      <Paper id="p4" tone={C.pink}><Ledger gap={port ? 52 : 44} margin={null} cols={port ? [0.25, 0.5, 0.75] : [0.55, 0.72]} opacity={0.8} /></Paper>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
        <defs><PencilFilter id="pf4" scale={1.8} /></defs>
        {strays.map(([a, b], k) => <line key={"s" + k} x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * lineP(k)} y2={a.y + (b.y - a.y) * lineP(k)} stroke={C.pencil} strokeWidth={1.6} opacity={0.45} filter="url(#pf4)" />)}
        {edges.map(([a, b], k) => <line key={k} x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * lineP(k + 3)} y2={a.y + (b.y - a.y) * lineP(k + 3)} stroke={C.graphite} strokeWidth={2} opacity={0.8} filter="url(#pf4)" />)}
        {parts}
        {apps.map((a, k) => { const p = prog(f, -10 + k * 2, 4 + k * 2); return <circle key={"a" + k} cx={a.x} cy={a.y} r={(port ? 20 : 22) * p} fill={C.navy} />; })}
        {mods.map((m, k) => { const p = prog(f, 0 + k * 2, 14 + k * 2); return <circle key={"m" + k} cx={m.x} cy={m.y} r={(port ? 17 : 19) * p} fill={C.navy} />; })}
        <circle cx={hub.x} cy={hub.y} r={(port ? 40 : 44) * prog(f, -8, 8)} fill={C.navy} />
        <circle cx={hub.x} cy={hub.y} r={(port ? 40 : 44) + 10 + 3 * Math.sin(f / 5)} fill="none" stroke={C.orange} strokeWidth={2} opacity={prog(f, 20, 34)} />
      </svg>
      {/* yellow ledger panel with scribbled daily totals */}
      <div style={{ position: "absolute", left: panel.x, top: panel.y, width: panel.W, height: panel.H, background: C.yellow, boxShadow: "0 0 0 1px rgba(0,0,0,0.04)",
        clipPath: `inset(0 ${(1 - prog(f, -14, 4)) * 100}% 0 0)` }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg, rgba(120,100,60,0.18) 0 1px, transparent 1px 44px)" }} />
        <div style={{ position: "absolute", left: port ? 70 : 64, top: port ? 40 : h * 0.2, right: 40 }}>
          <div style={{ transform: "scale(" + s05 + ")", transformOrigin: "left center", opacity: s05 > 0 ? 1 : 0 }}>
            <Display size={req >= 7e6 ? big : (port ? 80 : 64)} style={{ height: big * 1.0, display: "flex", alignItems: "flex-end" }}>{req >= 7e6 ? <span style={holo(f, TR + 24, C.ink, 0, true)}>7M</span> : fmt(req)}</Display>
            <Mono size={port ? 38 : 38} color={C.ink} style={{ marginTop: 10 }}>requests</Mono>
          </div>
          <div style={{ transform: "scale(" + s06 + ")", transformOrigin: "left center", opacity: s06 > 0 ? 1 : 0, marginTop: port ? 36 : 56 }}>
            <Display size={done ? big : (port ? 80 : 64)} color={C.orange} style={{ height: big * 1.0, display: "flex", alignItems: "flex-end" }}>{done ? <span style={holo(f, T06 + 22, C.orange, 0, true)}>182B</span> : fmt(tok)}</Display>
            <Mono size={port ? 38 : 38} color={C.ink} style={{ marginTop: 10 }}>tokens burned</Mono>
          </div>
        </div>
      </div>
    </AbsoluteFill>
    </Cam>
  );
};
