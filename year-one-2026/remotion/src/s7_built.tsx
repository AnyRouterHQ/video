import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { G } from "./gen";
import { C, Display, Ledger, Mono, Paper, PencilFilter, MONO, clamp, ease, fmt, hash, prog, useL, useSceneFrame } from "./kit";
import { pop, vf } from "./tl";
import { Cam } from "./fx";

// "Built from scratch, by agents. Thirteen thousand commits."
const T13 = vf("built", "h7", /^thirteen/i, 66), TAG = vf("built", "h7", /^built/i, 6);
const ROWS: [string, number, number][] = [
  ["commits", G.facts.git.commits, 27],
  ["pull requests merged", G.facts.git.prsMerged, 40],
];
const byMonth = G.facts.git.commitsByMonth as unknown as [string, number][];

export const Built: React.FC = () => {
  const f = useSceneFrame(); const { w, h, port } = useL();
  // pencil "git graph": three lanes, a dot per ~40 commits, branches merging
  const G0 = port ? { x0: 70, x1: w - 140, y: h * 0.22, gap: 60 } : { x0: w * 0.08, x1: w * 0.92, y: h * 0.2, gap: 72 };
  const drawn = ease(clamp((f + 8) / 60));
  const total = byMonth.reduce((a, b) => a + b[1], 0);
  const dots: React.ReactNode[] = []; let acc = 0; const per = port ? 140 : 90;
  byMonth.forEach(([m, n]) => { const k = Math.floor(n / per); for (let j = 0; j < k; j++) { const t = (acc + (j / k) * n) / total; if (t > drawn) continue;
    const lane = hash(acc + j) < 0.6 ? 1 : hash(acc + j + 7) < 0.5 ? 0 : 2; const x = G0.x0 + t * (G0.x1 - G0.x0);
    dots.push(<circle key={m + j} cx={x} cy={G0.y + lane * G0.gap} r={lane === 1 ? 9 : 6.5} fill={lane === 1 ? C.navy : C.graphite} />);
    if (lane !== 1 && hash(acc + j + 3) < 0.35) dots.push(<path key={m + j + "b"} d={`M ${x} ${G0.y + lane * G0.gap} C ${x + 20} ${G0.y + lane * G0.gap}, ${x + 14} ${G0.y + G0.gap}, ${x + 34} ${G0.y + G0.gap}`} stroke={C.pencil} strokeWidth={1.4} fill="none" opacity={0.7} />);
  } acc += n; });
  const lx = port ? 70 : w * 0.16, ly = port ? h * 0.48 : h * 0.60, rowGap = port ? 230 : 150;
  const st = pop(f, TAG - 2, 8);
  return (
    <Cam keys={[[0, 2.2, 0.5, 0.45], [14, 1, 0.5, 0.45], [104, 1.03, port ? 0.35 : 0.3, port ? 0.36 : 0.46], [120, 4, port ? 0.35 : 0.3, port ? 0.36 : 0.46]]} punch={[TAG]} amt={0.12}>
    <AbsoluteFill>
      <Paper id="p7" tone={C.yellow}><Ledger gap={port ? 52 : 48} margin={port ? 0.05 : 0.1} cols={port ? [] : [0.70]} opacity={0.85} /></Paper>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
        <defs><PencilFilter id="pf7" scale={1.6} /></defs>
        {[0, 1, 2].map((l) => <line key={l} x1={G0.x0} x2={G0.x0 + drawn * (G0.x1 - G0.x0)} y1={G0.y + l * G0.gap} y2={G0.y + l * G0.gap} stroke={l === 1 ? C.ink : C.pencil} strokeWidth={l === 1 ? 2.2 : 1.4} filter="url(#pf7)" />)}
        {dots}
      </svg>
      <div style={{ position: "absolute", left: port ? 70 : w * 0.16, top: port ? h * 0.335 : h * 0.43, transform: "rotate(-4deg) scale(" + (st > 0 ? 2.2 - 1.2 * st : 0) + ")", transformOrigin: "left center", opacity: st > 0 ? 0.92 : 0,
        border: "5px solid " + C.vermilion, borderRadius: 10, padding: "6px 22px", color: C.vermilion, fontFamily: MONO, fontWeight: 700, fontSize: port ? 60 : 54, lineHeight: 1.15, letterSpacing: "0.06em", textTransform: "uppercase" }}>{port ? <>built by agents<br />from scratch</> : "built by agents · from scratch"}</div>
      {ROWS.map(([label, n, t0], i) => { const p = prog(f, t0, t0 + 6); const v = n * ease(clamp((f - t0) / 18)); const typed = Math.floor(label.length * clamp((f - t0) / 8));
        return <div key={i} style={{ position: "absolute", left: lx, right: port ? 120 : w * 0.16, top: ly + i * rowGap, opacity: p }}>
          {port ? <>
            <Mono size={38} color={C.ink}>{label.slice(0, typed)}</Mono>
            <Display size={120} style={{ marginTop: 4 }}>{fmt(v)}</Display>
          </> : <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}>
            <div style={{ fontFamily: MONO, fontSize: 40, color: C.ink, whiteSpace: "nowrap" }}>{label.slice(0, typed)}</div>
            <div style={{ flex: 1, borderBottom: "2px dotted rgba(40,35,25,0.45)", transform: "translateY(-8px)" }} />
            <Display size={110}>{fmt(v)}</Display>
          </div>}
        </div>; })}
    </AbsoluteFill>
    </Cam>
  );
};
