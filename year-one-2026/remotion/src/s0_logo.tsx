import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Display, Mono, clamp, prog, useL, useSceneFrame } from "./kit";
import { Aurora, Cam, Sparkle } from "./fx";
import { kick, pop, vf } from "./tl";

// Logo poster: white AR mark on a swirling aurora, then "8 months / after launch" with eight sparkles, one per month.
const T8 = vf("logo", "h1", /^eight/i, 18);
const TA = vf("logo", "h1", /^after/i, 30);

export const Logo: React.FC = () => {
  const f = useSceneFrame(); const gf = useCurrentFrame(); const { w, h, port } = useL();
  const L = port ? 330 : 280;
  const up = prog(f, T8 - 4, T8 + 8);
  const ly = h * (port ? 0.42 : 0.45) - up * (port ? h * 0.10 : h * 0.15);
  const s = (1 - 0.2 * up) * (1 + 0.03 * kick(gf));
  const t8 = pop(f, T8, 9);
  const ty = port ? h * 0.47 : h * 0.53;
  const markY = ly / h;
  return (
    <Cam keys={[[0, 5, 0.5, 0.45], [16, 1, 0.5, 0.45], [50, 1.04, 0.5, markY], [60, 5, 0.5, markY]]} punch={[T8]}>
      <Aurora id="g0" seed={0} />
      <Img src={staticFile("anyrouter-logo-black.svg")} style={{ position: "absolute", left: w / 2 - L / 2, top: ly - L / 2, width: L, height: L, objectFit: "contain",
        transform: "scale(" + s + ")", filter: "invert(1) drop-shadow(0 0 28px rgba(255,255,255,0.35))" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: ty, textAlign: "center" }}>
        <div style={{ transform: "scale(" + t8 + ")", opacity: f >= T8 ? 1 : 0 }}><Display size={port ? 190 : 170} color="#fff" style={{ letterSpacing: "-0.05em", textShadow: "0 0 40px rgba(140,190,255,0.35)" }}>8 months</Display></div>
        <Mono size={port ? 48 : 44} color="rgba(255,255,255,0.88)" style={{ marginTop: 10, opacity: prog(f, TA - 2, TA + 6) }}>after launch</Mono>
      </div>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 8 }, (_, i) => { const p = pop(f, T8 + 4 + i * 2.5, 7); const gap = port ? 92 : 78; const x = w / 2 + (i - 3.5) * gap, y = ty + (port ? 330 : 290);
          return p > 0 ? <Sparkle key={i} x={x} y={y} r={(port ? 22 : 18) * p} rot={p * 45 - 45} opacity={0.95} /> : null; })}
      </svg>
      <Mono size={port ? 30 : 28} color="rgba(255,255,255,0.78)" style={{ position: "absolute", left: port ? 70 : 64, bottom: port ? 420 : 52, letterSpacing: "0.02em" }}>anyrouter.dev</Mono>
      <svg width={60} height={50} style={{ position: "absolute", right: port ? 150 : 64, bottom: port ? 416 : 48, opacity: clamp(f / 10) }}>
        <Sparkle x={30} y={14} r={10} /><Sparkle x={18} y={36} r={8} /><Sparkle x={42} y={36} r={8} />
      </svg>
    </Cam>
  );
};
