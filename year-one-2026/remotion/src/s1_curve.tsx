import React from "react";
import { AbsoluteFill } from "remotion";
import { G } from "./gen";
import { C, Display, Halftone, Ledger, Mono, Paper, PencilFilter, SANS, MONO, clamp, easeIO, fmt, prog, useL, useSceneFrame } from "./kit";
import { vf } from "./tl";
import { Cam } from "./fx";

const days = G.days as unknown as [string, number][];
const N = days.length;
const idx = (d: string) => days.findIndex((x) => x[0] >= d);
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const LONG = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const months = G.facts.signupsByMonth as unknown as [string, number][];
// "It started with one." -> the line whips from 1 to today right after the word "one"
const T1 = vf("curve", "h3", /^one/i, 30);
const D0 = T1 - 3, D1 = Math.max(T1 + 24, 58);
const headAt = (f: number) => (f < D0 ? 0 : easeIO(clamp((f - D0) / (D1 - D0))) * (N - 1));
const valAt = (x: number) => { const i = Math.floor(x), t = x - i; const a = days[Math.min(i, N - 1)][1], b = days[Math.min(i + 1, N - 1)][1]; return a + (b - a) * t; };

export const Curve: React.FC = () => {
  const f = useSceneFrame(); const { w, h, port } = useL();
  const B = port ? { x0: w * 0.10, x1: w * 0.86, yb: h * 0.70, yt: h * 0.34 } : { x0: w * 0.14, x1: w * 0.86, yb: h * 0.82, yt: h * 0.26 };
  const YMAX = 21000;
  const X = (i: number) => B.x0 + (i / (N - 1)) * (B.x1 - B.x0);
  const Y = (v: number) => B.yb - (v / YMAX) * (B.yb - B.yt);
  const head = headAt(f); const hv = valAt(head); const hi = Math.floor(head);
  let d = "M " + X(0) + " " + Y(days[0][1]);
  for (let i = 1; i <= hi; i++) d += " L " + X(i).toFixed(1) + " " + Y(days[i][1]).toFixed(1);
  d += " L " + X(head).toFixed(1) + " " + Y(hv).toFixed(1);
  const area = d + " L " + X(head).toFixed(1) + " " + B.yb + " L " + X(0) + " " + B.yb + " Z";
  const hd = new Date(Date.parse(days[Math.min(Math.round(head), N - 1)][0] + "T00:00:00Z"));
  const dateStr = LONG[hd.getUTCMonth()] + " " + hd.getUTCDate() + ", 2026";
  const push = 1 + 0.03 * prog(f, D0, D1) + (port ? 0.04 : 0.08) * easeIO(prog(f, D1 - 4, 90));
  const cross = 1 - prog(f, D0, D0 + 8);
  const big = port ? 150 : 170;
  return (
    <Cam keys={[[0, 3.2, port ? 0.1 : 0.14, port ? 0.7 : 0.82], [D0, 3.0, port ? 0.1 : 0.14, port ? 0.7 : 0.82], [D0 + 20, 1, port ? 0.1 : 0.14, port ? 0.7 : 0.82], [80, 1, 0.86, port ? 0.352 : 0.278], [90, 4, 0.86, port ? 0.352 : 0.278]]}>
    <AbsoluteFill style={{ transform: "scale(" + push + ")", transformOrigin: X(N - 1) + "px " + Y(days[N - 1][1]) + "px" }}>
      <Paper id="p1" tone={C.paper}><Ledger gap={port ? 54 : 46} margin={port ? 0.06 : 0.08} /></Paper>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
        <defs><PencilFilter id="pf1" /><Halftone id="ht1" size={port ? 10 : 9} r={2.3} /><clipPath id="ca"><path d={area} /></clipPath></defs>
        <line x1={B.x0} x2={B.x1} y1={B.yb} y2={B.yb} stroke={C.ink} strokeWidth={1.5} opacity={prog(f, 0, 8)} />
        {months.map(([m], k) => { const i = idx(m + "-01"); if (i < 0) return null; const x = X(i); const on = prog(f, 2 + k * 2, 10 + k * 2);
          return <g key={m} opacity={on}><line x1={x} x2={x} y1={B.yb} y2={B.yb + 12} stroke={C.ink} strokeWidth={1.2} />
            <text x={x + 6} y={B.yb + (port ? 40 : 36)} fontFamily={MONO} fontSize={port ? 22 : 20} fill={C.graphite}>{MON[+m.slice(5) - 1]}</text></g>; })}
        <rect x={0} y={0} width={w} height={h} fill="url(#ht1)" clipPath="url(#ca)" opacity={0.55} />
        {f >= D0 && <path d={d} fill="none" stroke={C.ink} strokeWidth={port ? 5 : 4.4} strokeLinejoin="round" strokeLinecap="round" filter="url(#pf1)" />}
        <g opacity={prog(f, 0, 10) * cross} stroke={C.navy2} strokeWidth={1.6}>
          <line x1={X(0) - 80} x2={X(0) + 80} y1={Y(1)} y2={Y(1)} />
          <line x1={X(0)} x2={X(0)} y1={Y(1) - 80} y2={Y(1) + 80} />
          <circle cx={X(0)} cy={Y(1)} r={30 + 6 * Math.sin(f / 3)} fill="none" strokeDasharray="3 5" />
        </g>
        <text x={X(0) + 40} y={Y(1) - 40} fontFamily={MONO} fontSize={port ? 24 : 22} fill={C.navy2} opacity={prog(f, 4, 12) * cross}>#00001</text>
        <circle cx={X(head)} cy={Y(hv)} r={port ? 15 : 13} fill={C.navy} />
        <circle cx={X(head)} cy={Y(hv)} r={(port ? 15 : 13) + 9 + 5 * Math.sin(f / 3)} fill="none" stroke={C.navy} strokeWidth={1.4} opacity={0.4} />
      </svg>
      <div style={{ position: "absolute", left: port ? w * 0.10 : B.x0, top: port ? h * 0.16 + 40 : h * 0.13 + 40 }}>
        <Display size={big} style={{ fontFamily: SANS, letterSpacing: "-0.04em" }}>{fmt(f < D0 ? 1 : hv)}</Display>
        <Mono size={port ? 38 : 36} color={C.ink} style={{ marginTop: 12 }}>{f < D0 ? "user · April 16, 2026" : "users · " + dateStr}</Mono>
      </div>
    </AbsoluteFill>
    </Cam>
  );
};
