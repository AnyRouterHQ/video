import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { G } from "./gen";
import { C, Display, Mono, Paper, clamp, ease, fmt, hash, prog, useL, useSceneFrame } from "./kit";
import { vf } from "./tl";
import { Cam, holo } from "./fx";

export const LOCK = vf("horizon", "h2", /^twenty/i, 16); // local frame where "twenty" is said

export const Horizon: React.FC = () => {
  const f = useSceneFrame(); const { w, h, port } = useL();
  const hy = port ? h * 0.60 : h * 0.64;           // horizon height at center
  const R = port ? w * 2.6 : w * 1.5;              // planet radius
  const cx = w / 2, cy = hy + R;
  const inP = prog(f, 0, 6);
  const drift = 1 + f * 0.00018;
  // the 20,000th dot rises over the horizon
  const rise = prog(f, LOCK - 14, LOCK + 6);
  const dy = hy - 4 - rise * (port ? 110 : 90);
  const glow = 0.35 + 0.65 * rise;
  // counter 19,940 -> 20,000, locks on the word
  const cnt = f >= LOCK ? 20000 : 20000 * ease(clamp(f / Math.max(1, LOCK)));
  const flash = clamp(1 - (f - LOCK) / 12) * (f >= LOCK ? 1 : 0);
  // paper confetti at the lock
  const conf: React.ReactNode[] = [];
  const CC = [C.orange, C.navy, C.vermilion, C.yellow, C.pink, C.ink];
  if (f >= LOCK) for (let i = 0; i < 140; i++) {
    const t = (f - LOCK) / 30; const a = -Math.PI / 2 + (hash(i) - 0.5) * (port ? 2.6 : 3.2); const sp = (port ? 1300 : 1500) * (0.45 + hash(i + 50) * 0.8);
    const x = cx + Math.cos(a) * sp * t * 0.9 + Math.sin(t * 6 + i) * 20, y = dy + (port ? 40 : 80) + Math.sin(a) * sp * t * (port ? 1.15 : 0.7) + 900 * t * t;
    const sz = 10 + hash(i + 9) * 16;
    conf.push(<div key={i} style={{ position: "absolute", left: x, top: y, width: sz, height: sz * 1.5, background: CC[i % CC.length], transform: "rotate(" + (i * 47 + f * (8 + (i % 7) * 3)) + "deg) scaleX(" + Math.cos(f / 4 + i) + ")", opacity: clamp(2.2 - t) }} />);
  }
  return (
    <Cam keys={[[0, 1.6, 0.5, 0.45], [14, 1, 0.5, 0.45], [92, 1.02, 0.5, port ? 0.54 : 0.553], [105, 7, 0.5, port ? 0.54 : 0.553]]} punch={[LOCK]} amt={0.09}>
    <AbsoluteFill style={{ opacity: inP }}>
      <Paper id="p3" tone="#EBD9C8" grain={0.12}>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #C9C3DD 0%, #E3CFD3 38%, #F2D9C0 62%, #F6E6D2 100%)", mixBlendMode: "multiply", opacity: 0.95 }} />
        {/* sun glow behind the planet edge */}
        <AbsoluteFill style={{ background: `radial-gradient(${port ? 520 : 640}px ${port ? 300 : 260}px at ${cx}px ${hy}px, rgba(255,214,170,${0.85 * glow}), rgba(255,214,170,0) 70%)` }} />
        {/* planet: archive pattern inside a circle, toned navy, halftone over it */}
        <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <clipPath id="pl"><circle cx={cx} cy={cy} r={R} /></clipPath>
            <pattern id="ht3" width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={4} cy={4} r={1.6} fill="#0f1c2b" /></pattern>
            <linearGradient id="shade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.5" stopColor="#0b1622" stopOpacity="0.55" /></linearGradient>
            <pattern id="pom" patternUnits="userSpaceOnUse" width={port ? 560 : 700} height={(port ? 560 : 700) * 1.1} x={0} y={hy - 40}>
              <image href={staticFile("art/fruit-or-pomegranate-d29428.jpg")} x={-(port ? 560 : 700) * 0.12} y={-(port ? 560 : 700) * 0.12} width={(port ? 560 : 700) * 1.24} height={(port ? 560 : 700) * 1.1 * 1.24} preserveAspectRatio="none" />
            </pattern>
            <filter id="duo"><feColorMatrix type="matrix" values="0.25 0.25 0.25 0 0.06  0.28 0.30 0.28 0 0.10  0.36 0.40 0.36 0 0.18  0 0 0 1 0" /></filter>
          </defs>
          <g clipPath="url(#pl)">
            <g transform={`translate(${cx} ${hy}) scale(${drift}) translate(${-cx} ${-hy})`}>
              <rect x={-w} y={hy - 40} width={w * 3} height={h} fill="url(#pom)" filter="url(#duo)" />
            </g>
            <rect x={0} y={0} width={w} height={h} fill="url(#ht3)" opacity={0.28} />
            <rect x={0} y={hy} width={w} height={h - hy} fill="url(#shade)" />
          </g>
          {/* rim light */}
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="#FFF4E6" strokeWidth={2.4} opacity={0.9} />
          <circle cx={cx} cy={cy} r={R + 3} fill="none" stroke="#FFD9B0" strokeWidth={8} opacity={0.25} />
          {/* the dot */}
          <circle cx={cx} cy={dy} r={port ? 15 : 13} fill={C.orange} opacity={rise > 0 ? 1 : 0} />
          <circle cx={cx} cy={dy} r={(port ? 15 : 13) + 16 + flash * 40} fill="none" stroke={C.orange} strokeWidth={1.5} opacity={0.4 * rise + flash * 0.4} />
        </svg>
      </Paper>
      {conf}
      <div style={{ position: "absolute", left: 0, right: 0, top: port ? h * 0.25 : h * 0.20, textAlign: "center" }}>
        <div style={{ transform: "scale(" + (1 + 0.14 * flash) + ")" }}><Display size={port ? 240 : 270} style={{ letterSpacing: "-0.05em", ...holo(f, LOCK + 2, C.ink, 0, true) }}>{fmt(cnt)}{f >= LOCK + 4 && <span style={{ color: C.orange, WebkitTextFillColor: C.orange }}>+</span>}</Display></div>
        <Mono size={port ? 44 : 44} color={C.ink} style={{ marginTop: port ? 22 : 18, opacity: prog(f, LOCK + 6, LOCK + 14), textShadow: "0 0 6px #F2DCC8, 0 0 12px #F2DCC8, 0 0 18px #F2DCC8" }}>users on AnyRouter</Mono>
      </div>
    </AbsoluteFill>
    </Cam>
  );
};
