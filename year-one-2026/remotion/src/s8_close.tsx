import React, { useEffect, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { G } from "./gen";
import { C, Display, Mono, clamp, hash, prog, useL, useSceneFrame } from "./kit";
import { Aurora, camAt } from "./fx";

let PTS: Float32Array | null = null;
export const Close: React.FC = () => {
  const f = useSceneFrame(); const { w, h, port } = useL();
  const ref = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => (PTS ? null : delayRender("pts")));
  const [ready, setReady] = useState(!!PTS);
  useEffect(() => { if (!handle) return; fetch(staticFile("logo_pts.json")).then((r) => r.json()).then((a: number[]) => { PTS = new Float32Array(a); setReady(true); continueRender(handle); }); }, [handle]);
  const S = port ? 600 : 470;                    // logo size px
  const lx = w / 2 - S / 2, ly = port ? h * 0.20 : h * 0.12;
  useEffect(() => {
    const cv = ref.current; if (!cv || !PTS) return; const g = cv.getContext("2d")!;
    g.clearRect(0, 0, w, h);
    const n = PTS.length / 2; const k = S / 400;
    for (let i = 0; i < n; i++) {
      const sx = hash(i * 1.37) * w, sy = hash(i * 2.11 + 5) * h;      // scattered start (one dot per sign-up)
      const d = hash(i * 0.73 + 9) * 16;                              // stagger
      const t = clamp((f + 8 - d) / 36); const e = 1 - Math.pow(1 - t, 3);
      const tx = lx + PTS[2 * i] * k, ty = ly + PTS[2 * i + 1] * k;
      const x = sx + (tx - sx) * e, y = sy + (ty - sy) * e;
      g.globalAlpha = 0.75 + 0.25 * e;
      g.fillStyle = i === 19999 ? "#FF8A3D" : "#EAF0FA";
      const r = i === 19999 ? 5 : 2.2 - 0.95 * e;
      g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill();
    }
  }, [f, ready, w, h, S, lx, ly]);
  const t1 = prog(f, 10, 22), t2 = prog(f, 40, 52), t3 = prog(f, 60, 74);
  const ty = port ? ly + S + 80 : ly + S + 40;
  // camera starts deep inside the orange 20,000th dot and pulls out while it flies home
  let ox = w / 2, oy = h / 2;
  if (PTS) { const i = 19999, d = hash(i * 0.73 + 9) * 16, t = clamp((f + 8 - d) / 36), e = 1 - Math.pow(1 - t, 3);
    const sx = hash(i * 1.37) * w, sy = hash(i * 2.11 + 5) * h; ox = sx + (lx + PTS[2 * i] * (S / 400) - sx) * e; oy = sy + (ly + PTS[2 * i + 1] * (S / 400) - sy) * e; }
  const [cs] = camAt(f, [[0, 7, 0, 0], [30, 1, 0, 0]]); const [cs2] = camAt(f + 1, [[0, 7, 0, 0], [30, 1, 0, 0]]);
  const cblur = Math.min(14, Math.abs(Math.log(cs2 / cs)) * 70);
  return (
    <AbsoluteFill style={{ transform: "scale(" + cs + ")", transformOrigin: ox + "px " + oy + "px", filter: cblur > 0.5 ? "blur(" + cblur.toFixed(1) + "px)" : undefined }}>
      <Aurora id="g8" seed={2} stars={30} />
      <canvas ref={ref} width={w} height={h} style={{ position: "absolute", inset: 0 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: ty, textAlign: "center" }}>
        <Display size={port ? 100 : 100} color="#fff" style={{ opacity: t1, transform: "scale(" + (0.9 + 0.1 * t1) + ")" }}>Thank you, 20,000.</Display>
        <Mono size={port ? 40 : 44} color="rgba(255,255,255,0.9)" style={{ marginTop: port ? 36 : 24, opacity: t2 }}>anyrouter.dev</Mono>
      </div>
      <Mono size={port ? 46 : 44} color="#FFB27A" style={{ position: "absolute", left: 0, right: 0, textAlign: "center", bottom: port ? 420 : 60, opacity: t3 }}>See you in 2027</Mono>
    </AbsoluteFill>
  );
};
