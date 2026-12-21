import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, Display, Mono, MONO, clamp, ease, hash, prog, tornPoly, useL, useSceneFrame } from "./kit";
import { Cam, Sparkle, holo, scramble } from "./fx";
import { pop, vf } from "./tl";

// "A CLI for every coding agent. Artifacts. MCP. One drop-in API." Four abstract product vignettes in one window.
const V1 = vf("features", "h6b", /^A$/, 3), V2 = vf("features", "h6b", /^Artifacts/i, 64), V3 = vf("features", "h6b", /^MCP/i, 91), V4 = vf("features", "h6b", /^One/i, 128);
const BLUE = "#4E6FB0", OCHRE = "#D9A441", CREAM = "#F3E6C8";
const AGENTS: [string, string][] = [["Claude Code", "#D97757"], ["Codex", "#10A37F"], ["opencode", "#E8E8E8"], ["Grok", "#9AA4B2"], ["Poolside", "#5B8DEF"], ["Cursor", "#B8B8B8"], ["Cline", "#7EC8E3"], ["Windsurf", "#58C4A6"]];
const CMDS = ["claude", "codex", "opencode", "grok"]; // same order as the first four chips
const TOOLS = ["models", "api keys", "credits", "usage", "artifacts", "tool search"];

const Sunflowers: React.FC<{ f: number }> = ({ f }) => {
  const { w, h } = useL(); const cell = 190;
  const petals = Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={cell / 2} cy={cell / 2 - 52} rx={13} ry={36} fill={i % 2 ? OCHRE : CREAM} stroke={C.ink} strokeWidth={1.2} transform={"rotate(" + (i * 360 / 14) + " " + cell / 2 + " " + cell / 2 + ")"} />);
  return <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
    <defs><pattern id="sun" width={cell} height={cell} patternUnits="userSpaceOnUse" patternTransform={"rotate(" + (8 + f * 0.12) + ") translate(" + (f * 0.6) + " 0)"}>
      <rect width={cell} height={cell} fill={BLUE} /><rect x={1} y={1} width={cell - 2} height={cell - 2} fill="none" stroke={OCHRE} strokeWidth={3} opacity={0.55} />
      {petals}<circle cx={cell / 2} cy={cell / 2} r={24} fill={C.ink} /><circle cx={cell / 2} cy={cell / 2} r={14} fill="none" stroke={OCHRE} strokeWidth={3} />
    </pattern></defs>
    <rect width={w} height={h} fill="url(#sun)" />
  </svg>;
};

export const Features: React.FC = () => {
  const f = useSceneFrame(); const { w, h, port } = useL();
  const W = port ? 960 : 1240, H = port ? 980 : 700, X = (w - W) / 2, Y = port ? 480 : 250;
  const seg = f < V2 ? 0 : f < V3 ? 1 : f < V4 ? 2 : 3;
  const at = [V1, V2, V3, V4][seg];
  const inP = pop(f, at - 2, 9);
  const winBg = ["#121725", C.paper, C.navy, C.paper2][seg];
  const title = ["CLI", "Artifacts", "MCP", "Drop-in API"][seg];
  const sub = ["for every coding agent", "publish and share", "connect any agent", "OpenAI and Anthropic SDKs"][seg];
  const appear = pop(f, -4, 12);
  const c = (n: number) => n * (port ? 1.0 : 1.0);
  let body: React.ReactNode = null;
  if (seg === 0) {
    const k = Math.min(CMDS.length - 1, Math.max(0, Math.floor((f - V1 - 14) / 9)));
    const cmd = "anyr " + CMDS[k];
    body = <div style={{ position: "absolute", inset: 0, padding: port ? "120px 60px" : "110px 70px", fontFamily: MONO, color: "#E9EEF8" }}>
      <div style={{ fontSize: port ? 58 : 56 }}><span style={{ color: OCHRE }}>$ </span>{f - V1 < 14 ? cmd.slice(0, Math.floor(clamp((f - V1) / 10) * cmd.length)) : "anyr " + CMDS[k].slice(0, Math.ceil(clamp((f - V1 - 14 - k * 9) / 5) * CMDS[k].length))}<span style={{ opacity: Math.floor(f / 6) % 2 ? 1 : 0 }}>▌</span></div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: port ? 18 : 16, marginTop: port ? 70 : 54, width: port ? 840 : 1100 }}>
        {AGENTS.map(([n, col], i) => { const p = pop(f, V1 + 12 + i * 3, 8); return <div key={n} style={{ transform: "scale(" + p + ")", opacity: p > 0 ? 1 : 0, display: "flex", alignItems: "center", gap: 14,
          padding: port ? "16px 26px" : "14px 24px", borderRadius: 999, border: "2px solid rgba(233,238,248,0.25)", background: i === k ? "rgba(217,164,65,0.18)" : "rgba(255,255,255,0.04)", fontSize: port ? 34 : 30 }}>
          <span style={{ width: 14, height: 14, borderRadius: 7, background: col }} />{n}</div>; })}
      </div>
    </div>;
  } else if (seg === 1) {
    const o = ease(clamp((f - V2 - 1) / 9)); // card morphs open into a page
    const cw = 300 + (W - 160 - 300) * o, ch = 90 + (H - 200 - 90) * o, cx = (W - cw) / 2, cy = 100 + (1 - o) * (H / 2 - 145);
    const bars = [0.45, 0.7, 0.55, 0.9, 0.75, 1.0];
    body = <>
      <div style={{ position: "absolute", left: cx, top: cy, width: cw, height: ch, background: "#fff", borderRadius: 18, boxShadow: "0 18px 40px rgba(0,0,0,0.18)", overflow: "hidden", border: "2px solid rgba(23,21,15,0.12)" }}>
        <div style={{ height: 70, display: "flex", alignItems: "center", gap: 16, padding: "0 26px", borderBottom: o > 0.2 ? "2px solid rgba(23,21,15,0.08)" : "none", fontFamily: MONO, fontSize: 28, color: C.ink }}>
          <span style={{ width: 30, height: 30, borderRadius: 8, background: C.orange }} />report.html</div>
        <div style={{ opacity: prog(f, V2 + 6, V2 + 10), padding: "24px 34px" }}>
          <div style={{ width: "55%", height: 26, borderRadius: 6, background: C.ink, opacity: 0.85 }} />
          <div style={{ width: "80%", height: 14, borderRadius: 4, background: C.muted, opacity: 0.4, marginTop: 18 }} /><div style={{ width: "68%", height: 14, borderRadius: 4, background: C.muted, opacity: 0.4, marginTop: 12 }} />
          <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: port ? 380 : 250, marginTop: 28 }}>
            {bars.map((b, i) => <div key={i} style={{ flex: 1, height: (b * 100 * ease(clamp((f - V2 - 7 - i * 1) / 8))) + "%", background: i === 5 ? C.orange : C.navy2, borderRadius: "8px 8px 0 0" }} />)}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 34, display: "flex", justifyContent: "center", transform: "scale(" + pop(f, V2 + 12, 8) + ")" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 30px", borderRadius: 999, background: C.ink, color: "#fff", fontFamily: MONO, fontSize: port ? 30 : 28 }}>
          <span style={{ color: "#7BE0A0" }}>✓</span> published · anyrouter.dev</div></div>
    </>;
  } else if (seg === 2) {
    const nx = W / 2, ny = H / 2 + (port ? 10 : 20), R = port ? 330 : 270, RY = port ? 360 : 230;
    const hs = pop(f, V3 - 2, 10);
    body = <>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2].map((k) => { const t = ((f - V3 + k * 8) % 24) / 24; return f >= V3 ? <circle key={k} cx={nx} cy={ny} r={70 + t * 120} fill="none" stroke="#fff" strokeWidth={2} opacity={0.35 * (1 - t)} /> : null; })}
        {TOOLS.map((_, i) => { const a = -Math.PI / 2 + (i / TOOLS.length) * Math.PI * 2; const tx = nx + Math.cos(a) * R, ty = ny + Math.sin(a) * RY;
          const mx = (nx + tx) / 2 - Math.sin(a) * 60, my = (ny + ty) / 2 + Math.cos(a) * 60; const p = clamp((f - V3 - 3 - i * 2) / 8);
          const dots = Array.from({ length: 3 }, (_, j) => { const t = ((f - V3 - i * 2 + j * 5) % 15) / 15; const x = (1 - t) * (1 - t) * nx + 2 * (1 - t) * t * mx + t * t * tx, y = (1 - t) * (1 - t) * ny + 2 * (1 - t) * t * my + t * t * ty;
            return p >= 1 ? <circle key={j} cx={x} cy={y} r={5} fill={OCHRE} /> : null; });
          return <g key={i}><path d={"M " + nx + " " + ny + " Q " + mx + " " + my + " " + tx + " " + ty} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth={2} strokeDasharray="4 8" pathLength={100} strokeDashoffset={100 - 100 * p} />{dots}</g>; })}
      </svg>
      <div style={{ position: "absolute", left: nx - 70, top: ny - 70, width: 140, height: 140, borderRadius: 70, background: "#fff", transform: "scale(" + hs + ")", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 50px rgba(255,255,255,0.35)" }}>
        <Img src={staticFile("anyrouter-logo-black.svg")} style={{ width: 84, height: 84, objectFit: "contain" }} /></div>
      {TOOLS.map((t, i) => { const a = -Math.PI / 2 + (i / TOOLS.length) * Math.PI * 2; const tx = nx + Math.cos(a) * R, ty = ny + Math.sin(a) * RY; const p = pop(f, V3 + 8 + i * 2, 8);
        return <div key={t} style={{ position: "absolute", left: tx, top: ty, transform: "translate(-50%,-50%) scale(" + p + ")", padding: "12px 24px", borderRadius: 14, background: C.paper, color: C.ink, fontFamily: MONO, fontSize: port ? 30 : 26, whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(0,0,0,0.25)" }}>{t}</div>; })}
    </>;
  } else {
    const url = f < V4 + 12 ? "https://api.openai.com/v1" : scramble("https://anyrouter.dev/api/v1", f, V4 + 12, 12);
    body = <div style={{ position: "absolute", inset: 0, padding: port ? "120px 56px" : "120px 80px", fontFamily: MONO, fontSize: port ? 34 : 38, color: C.ink, lineHeight: 1.6 }}>
      <div><span style={{ color: C.navy2 }}>client</span> = OpenAI(</div>
      <div style={{ paddingLeft: port ? 40 : 60, whiteSpace: "nowrap" }}>base_url=<span style={{ background: f >= V4 + 12 ? "rgba(217,164,65,0.35)" : "transparent", color: f >= V4 + 24 ? C.orange : C.ink }}>"{url}"</span>,</div>
      <div>)</div>
      <div style={{ display: "flex", gap: 20, marginTop: port ? 80 : 60, flexWrap: "wrap" }}>
        {["OpenAI SDK", "Anthropic SDK"].map((s, i) => { const p = pop(f, V4 + 26 + i * 4, 8); return <div key={s} style={{ transform: "scale(" + p + ")", padding: "14px 28px", borderRadius: 999, background: C.ink, color: "#fff", fontSize: port ? 32 : 30 }}>
          <span style={{ color: "#7BE0A0" }}>✓ </span>{s}</div>; })}
      </div>
    </div>;
  }
  return (
    <Cam keys={[[0, 1.6, 0.5, 0.5], [14, 1, 0.5, 0.5], [168, 1.03, 0.5, 0.55], [180, 3.2, 0.5, 0.55]]} punch={[V1, V2, V3, V4]} amt={0.05}>
      <Sunflowers f={f} />
      <AbsoluteFill style={{ background: "rgba(18,26,58,0.38)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(20,24,40,0.35), rgba(20,24,40,0.0) 70%)" }} />
      <div style={{ position: "absolute", left: X, top: Y, width: W, height: H, transform: "scale(" + appear + ")", borderRadius: 30, background: winBg, overflow: "hidden", boxShadow: "0 40px 90px rgba(10,14,30,0.45), 0 0 0 3px " + C.ink }}>
        <div style={{ height: 64, display: "flex", alignItems: "center", gap: 12, padding: "0 26px", background: "rgba(0,0,0,0.06)" }}>
          {["#E5675A", "#E8B54B", "#5BBE6E"].map((col) => <span key={col} style={{ width: 18, height: 18, borderRadius: 9, background: col }} />)}</div>
        <div style={{ position: "absolute", inset: 0, transform: "translateY(" + (1 - Math.min(1, inP)) * 40 + "px)", opacity: clamp(inP * 2) }}>{body}</div>
      </div>
      <div style={{ position: "absolute", left: port ? 60 : X - 70, top: port ? 220 : 70, transform: "rotate(-4deg) scale(" + inP + ")", transformOrigin: "left center" }}>
        <div style={{ background: CREAM, padding: port ? "20px 40px 26px" : "16px 34px 22px", clipPath: tornPoly(0, 0, port ? 900 : 760, port ? 220 : 180, 7 + seg, 2, 8), boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}>
          <Display size={port ? 120 : 104} style={{ letterSpacing: "-0.04em", ...holo(f, at + 4, C.ink) }}>{title}</Display>
          <Mono size={port ? 38 : 36} color={C.ink} style={{ marginTop: 4 }}>{sub}</Mono>
        </div>
      </div>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {[0, 1, 2].map((i) => { const p = pop(f, at + 6 + i * 2, 8); return p > 0 ? <Sparkle key={i} x={X + W - 40 - i * 46} y={Y - 30 + (i % 2) * 24} r={(18 - i * 3) * p} color={CREAM} /> : null; })}
      </svg>
    </Cam>
  );
};
