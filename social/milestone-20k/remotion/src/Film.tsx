import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { whipPan } from "./lib/remocn/whip-pan";
import { RollingNumber } from "./lib/remocn/rolling-number";
import { CHAPS, MONO, SANS, type Chap } from "./theme";
import { EXPO, Ground, Logo, PreviewMark, clamp, fmt, useFonts, useSpr } from "./ui";
import type { DataProps, Shown } from "./facts";

// 9:16, five beats of about 3 s; whip-pan cuts overlap by T frames.
const BEATS = [102, 102, 102, 102, 90];
const T = 12;
export const FILM_FRAMES = BEATS.reduce((a, b) => a + b) - T * (BEATS.length - 1);

const rise = (s: number, px = 60): React.CSSProperties => ({ opacity: s, translate: `0 ${(1 - s) * px}px` });
const Kicker: React.FC<{ chap: Chap; children: React.ReactNode }> = ({ chap, children }) =>
  <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: CHAPS[chap].accent }}>{children}</div>;

const Count: React.FC<{ d: Shown }> = ({ d }) => {
  const p = CHAPS.ember; const logo = useSpr(0); const label = useSpr(40);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...rise(logo, 40), position: "absolute", top: 560, display: "flex", alignItems: "center", gap: 26 }}>
        <Logo size={112} color={p.ink} />
        <span style={{ fontFamily: SANS, fontSize: 76, fontWeight: 600, letterSpacing: "-0.03em", color: p.ink }}>AnyRouter</span>
      </div>
      <div style={{ position: "absolute", top: 780, left: 0, right: 0, height: 270 }}>
        <RollingNumber from={0} to={d.count} countFrames={36} fontSize={236} color={p.ink} fontWeight={700} fontFamily={SANS} />
      </div>
      <div style={{ ...rise(label, 30), position: "absolute", top: 1070, fontFamily: SANS, fontSize: 84, fontWeight: 500, color: p.muted, letterSpacing: "-0.02em" }}>users</div>
    </AbsoluteFill>
  );
};

const Curve: React.FC<{ d: Shown }> = ({ d }) => {
  const p = CHAPS.light; const f = useCurrentFrame(); const head = useSpr(0);
  const W = 900, H = 760, top = 90, base = top + H; const pts = d.curve;
  const max = Math.max(...pts.map((q) => q.users)) * 1.25; // headroom for the end label
  const xy = pts.map((q, i) => [(i / (pts.length - 1)) * W, base - (q.users / max) * H] as const);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const prog = interpolate(f, [6, 48], [0, 1], { ...clamp, easing: EXPO });
  const reveal = prog * W; const k = Math.min(pts.length - 2, Math.floor(prog * (pts.length - 1)));
  const t = prog * (pts.length - 1) - k; const dot = [xy[k][0] + (xy[k + 1][0] - xy[k][0]) * t, xy[k][1] + (xy[k + 1][1] - xy[k][1]) * t];
  const end = interpolate(f, [42, 54], [0, 1], clamp); const [ex, ey] = xy[xy.length - 1];
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div style={{ ...rise(head, 30), position: "absolute", top: 330, left: 90 }}>
        <Kicker chap="light">Users by month</Kicker>
        <div style={{ fontFamily: SANS, fontSize: 92, fontWeight: 600, letterSpacing: "-0.035em", color: p.ink, marginTop: 14 }}>{pts[0].label} to {pts[pts.length - 1].label}</div>
      </div>
      <svg width={W + 180} height={base + 90} viewBox={`-90 0 ${W + 180} ${base + 90}`} style={{ position: "absolute", top: 560 }}>
        <defs><clipPath id="rv"><rect x={-90} y={0} width={reveal + 90} height={base + 90} /></clipPath>
          <linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={p.accent} stopOpacity={0.28} /><stop offset="1" stopColor={p.accent} stopOpacity={0} /></linearGradient></defs>
        {[0, 0.25, 0.5, 0.75, 1].map((g) => <line key={g} x1={0} x2={W} y1={base - g * H} y2={base - g * H} stroke={p.hair} strokeWidth={2} />)}
        <g clipPath="url(#rv)">
          <path d={`${line} L${W},${base} L0,${base} Z`} fill="url(#fill)" />
          <path d={line} fill="none" stroke={p.accent} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
        </g>
        {prog < 1 ? <circle cx={dot[0]} cy={dot[1]} r={16} fill={p.accent} /> : <circle cx={ex} cy={ey} r={16} fill={p.accent} />}
        {pts.map((q, i) => <text key={q.label} x={xy[i][0]} y={base + 62} textAnchor="middle" fontFamily={MONO} fontSize={32} fill={p.muted}>{q.label}</text>)}
        <text x={ex} y={ey - 44} textAnchor="end" fontFamily={SANS} fontSize={78} fontWeight={700} letterSpacing="-0.03em" fill={p.ink} opacity={end}>{fmt(d.count)}</text>
      </svg>
    </AbsoluteFill>
  );
};

const Tokens: React.FC<{ d: Shown }> = ({ d }) => {
  const p = CHAPS.dark; const f = useCurrentFrame(); const head = useSpr(0); const sub = useSpr(8);
  const max = Math.max(...d.tokenBars.map((b) => b.tokens)); const BH = 600, BW = 220, gap = 70;
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div style={{ position: "absolute", top: 300, textAlign: "center" }}>
        <div style={{ ...rise(head, 50), fontFamily: SANS, fontSize: 300, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1, color: p.accent }}>{d.tokens}</div>
        <div style={{ ...rise(sub, 30), fontFamily: SANS, fontSize: 70, fontWeight: 500, letterSpacing: "-0.02em", color: p.ink, marginTop: 18 }}>tokens since October</div>
      </div>
      <div style={{ position: "absolute", top: 760, height: BH + 90, display: "flex", gap, alignItems: "flex-end" }}>
        {d.tokenBars.map((b, i) => {
          const g = interpolate(f, [20 + i * 8, 58 + i * 8], [0, 1], { ...clamp, easing: EXPO });
          return (
            <div key={b.label} style={{ width: BW, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
              <div style={{ width: BW, height: (b.tokens / max) * BH * g, borderRadius: 18, background: i === d.tokenBars.length - 1 ? p.plate : p.ink, border: `2px solid ${p.hair}` }} />
              <div style={{ fontFamily: MONO, fontSize: 36, color: p.muted, opacity: g, whiteSpace: "nowrap" }}>{b.label}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Tiles: React.FC<{ d: Shown }> = ({ d }) => {
  const p = CHAPS.light;
  const tiles: [string, string][] = [[d.requests, "requests since October"], [d.busiestDay, "tokens on the busiest day"], [d.models, "models"]];
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 40, width: 900 }}>
        {tiles.map(([v, l], i) => <Tile key={l} v={v} l={l} delay={i * 10} p={p} />)}
      </div>
    </AbsoluteFill>
  );
};
const Tile: React.FC<{ v: string; l: string; delay: number; p: (typeof CHAPS)["light"] }> = ({ v, l, delay, p }) => {
  const s = useSpr(delay);
  return (
    <div style={{ ...rise(s, 70), padding: "40px 56px", borderRadius: 36, background: p.plate, border: `2px solid ${p.hair}` }}>
      <div style={{ fontFamily: SANS, fontSize: 168, fontWeight: 700, letterSpacing: "-0.045em", lineHeight: 1, color: p.ink }}>{v}</div>
      <div style={{ fontFamily: SANS, fontSize: 52, fontWeight: 500, letterSpacing: "-0.015em", color: p.muted, marginTop: 14 }}>{l}</div>
    </div>
  );
};

const Close: React.FC<{ d: Shown }> = ({ d }) => {
  const p = CHAPS.ember; const a = useSpr(0); const b = useSpr(10); const c = useSpr(20); const e = useSpr(30);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
        <div style={rise(a, 40)}><Logo size={150} color={p.ink} /></div>
        <div style={{ ...rise(a, 50), fontFamily: SANS, fontSize: 176, fontWeight: 700, letterSpacing: "-0.05em", color: p.ink, marginTop: 44 }}>Thank you</div>
        <div style={{ ...rise(b, 30), fontFamily: SANS, fontSize: 62, fontWeight: 500, letterSpacing: "-0.02em", color: p.muted, marginTop: 20 }}>One API for every model</div>
        <div style={{ ...rise(c, 30), fontFamily: MONO, fontSize: 64, fontWeight: 600, color: p.accent, marginTop: 70 }}>anyrouter.dev</div>
        <div style={{ ...rise(e, 30), marginTop: 44, display: "inline-flex", alignItems: "center", gap: 18, padding: "22px 40px", borderRadius: 999, background: p.plate, border: `2px solid ${p.hair}`, fontFamily: SANS, fontSize: 46, fontWeight: 500, color: p.ink }}>
          <span style={{ width: 18, height: 18, borderRadius: 99, background: p.accent }} />{d.freeWithGo} models free with Go
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SCENES: [Chap, React.FC<{ d: Shown }>][] = [["ember", Count], ["light", Curve], ["dark", Tokens], ["light", Tiles], ["ember", Close]];
const DIRS = ["left", "up", "left", "up"] as const;

export const Film: React.FC<DataProps> = ({ data }) => {
  useFonts();
  if (!data) throw new Error("Film: facts not loaded");
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {SCENES.flatMap(([chap, C], i) => [
          <TransitionSeries.Sequence key={`s${i}`} durationInFrames={BEATS[i]}>
            <AbsoluteFill><Ground chap={chap} /><C d={data} /></AbsoluteFill>
          </TransitionSeries.Sequence>,
          ...(i < SCENES.length - 1 ? [<TransitionSeries.Transition key={`t${i}`} presentation={whipPan({ direction: DIRS[i], blur: 18 })} timing={linearTiming({ durationInFrames: T })} />] : []),
        ])}
      </TransitionSeries>
      {data.preview ? <PreviewMark size={34} inset={72} /> : null}
    </AbsoluteFill>
  );
};
