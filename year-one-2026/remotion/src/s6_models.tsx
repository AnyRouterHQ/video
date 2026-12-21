import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { G } from "./gen";
import { C, Display, Mono, Paper, clamp, ease, hash, prog, tornPoly, useL, useSceneFrame } from "./kit";
import { pop, vf } from "./tl";
import { Cam, holo } from "./fx";

// "More than five hundred models. Every big name. One API."
const NAMES = G.models as unknown as [string, string | null][];   // live catalog, every model
const DECK = G.deck as unknown as [string, string][];             // famous flagships, all in the catalog
const MAKERS = (G.makers as unknown as string[]).filter((m) => m !== "anyrouter");
const TM = vf("models", "h6", /^five/i, 14);
const logo = (k: string) => staticFile("logos/" + k + ".svg");
const W0 = 12, D0 = 90, DSTEP = 7;

export const Models: React.FC = () => {
  const f = useSceneFrame(); const { w, h, port } = useL();
  // 1. river of every model name, scrolling up behind everything
  const cols = port ? 3 : 6, rowH = port ? 46 : 40, colW = w / cols;
  const river: React.ReactNode[] = [];
  for (let c = 0; c < cols; c++) {
    const list = NAMES.filter((_, i) => i % cols === c); const sp = 5 + c * 1.3 + (c % 2) * 2; const off = f * sp + c * 300;
    const first = Math.floor(off / rowH);
    for (let r = first; r < first + Math.ceil(h / rowH) + 2; r++) {
      const [n, lg] = list[((r % list.length) + list.length) % list.length]; const y = r * rowH - off;
      river.push(<div key={c + "-" + r} style={{ position: "absolute", left: c * colW + 24, top: y, width: colW - 30, height: rowH, display: "flex", alignItems: "center", gap: 10, overflow: "hidden", whiteSpace: "nowrap" }}>
        {lg ? <Img src={logo(lg)} style={{ width: port ? 22 : 20, height: port ? 22 : 20, filter: "grayscale(1) brightness(2.2)", opacity: 0.7 }} /> : <div style={{ width: port ? 22 : 20 }} />}
        <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: port ? 24 : 20, color: C.paper, opacity: 0.42 }}>{n}</span></div>);
    }
  }
  // 2. counter
  const cnt = Math.round(500 * ease(clamp((f - TM + 4) / 34)));
  const cp = pop(f, Math.max(0, TM - 6), 10);
  // 3. logo wall: every maker pops in, then clears for the deck
  const wc = port ? 5 : 10, cell = port ? 150 : 132, chip = port ? 118 : 104;
  const wx0 = w / 2 - (wc * cell) / 2, wy0 = port ? h * 0.38 : h * 0.47;
  const out = prog(f, D0 - 10, D0 + 2);
  // 4. deck of flagships, slammed on the beat
  const cardW = port ? 820 : 640, cardH = port ? 300 : 260, ccx = w / 2, ccy = port ? h * 0.58 : h * 0.66;
  return (
    <Cam keys={[[0, 1.8, 0.5, 0.55], [14, 1, 0.06, 0.06], [210, 1.05, 0.06, 0.06]]} punch={[TM, ...DECK.map((_, i) => D0 + i * DSTEP)]} amt={0.025}>
    <AbsoluteFill>
      <Paper id="p6" tone="#1C1A16" grain={0.09} />
      <AbsoluteFill style={{ opacity: 0.9 }}>{river}</AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(28,26,22,0.0), rgba(28,26,22,0.75) 75%)" }} />
      <AbsoluteFill style={{ background: port ? "linear-gradient(180deg, rgba(28,26,22,0.97) 0%, rgba(28,26,22,0.93) 30%, rgba(28,26,22,0) 40%)" : "linear-gradient(180deg, rgba(28,26,22,0.97) 0%, rgba(28,26,22,0.92) 33%, rgba(28,26,22,0) 44%)" }} />
      <div style={{ position: "absolute", left: port ? 70 : 90, top: port ? 170 : 60, transform: "scale(" + cp + ")", transformOrigin: "left top", opacity: cp > 0 ? 1 : 0 }}>
        <Display size={port ? 220 : 190} color={C.paper} style={{ letterSpacing: "-0.05em" }}><span style={holo(f, TM + 32, C.paper, 60)}>{cnt}{cnt >= 500 ? "+" : ""}</span></Display>
        <Mono size={port ? 44 : 42} color={C.orange} style={{ marginTop: 4 }}>models · one API</Mono>
      </div>
      {f < D0 + 4 && MAKERS.map((m, i) => { const at = W0 + i * 2.2; const p = pop(f, at, 8); if (p <= 0) return null;
        const gx = wx0 + (i % wc) * cell + (cell - chip) / 2, gy = wy0 + Math.floor(i / wc) * cell; const o = clamp(1 - out * 1.2 + hash(i) * 0.3);
        return <div key={m} style={{ position: "absolute", left: gx, top: gy + out * 400 * (0.5 + hash(i + 3)), width: chip, height: chip, background: C.paper, clipPath: tornPoly(0, 0, chip, chip, 40 + i, 1.6, 7),
          transform: "scale(" + p + ") rotate(" + (hash(i + 1) - 0.5) * 10 + "deg)", opacity: o, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Img src={logo(m)} style={{ width: chip * 0.56, height: chip * 0.56, objectFit: "contain" }} /></div>; })}
      {DECK.map(([n, m], i) => { const at = D0 + i * DSTEP; if (f < at) return null; const t = clamp((f - at) / 7); const s = 1.7 - 0.7 * ease(t);
        const age = Math.floor((f - at) / DSTEP); const rot = (hash(i * 7) - 0.5) * 16; const dx = (hash(i * 3) - 0.5) * (port ? 60 : 160), dy = (hash(i * 5) - 0.5) * 60;
        return <div key={n} style={{ position: "absolute", left: ccx - cardW / 2 + dx, top: ccy - cardH / 2 + dy, width: cardW, height: cardH, transform: "rotate(" + rot + "deg) scale(" + s + ")", opacity: t > 0 ? 1 : 0,
          filter: "drop-shadow(0 10px 18px rgba(0,0,0," + (0.45 - 0.05 * Math.min(age, 6)) + "))" }}>
          <div style={{ position: "absolute", inset: 0, background: C.paper, clipPath: tornPoly(0, 0, cardW, cardH, 90 + i, 2, 8), display: "flex", alignItems: "center", gap: port ? 34 : 30, padding: port ? "0 48px" : "0 40px" }}>
            {age < 2 && <><Img src={logo(m)} style={{ width: port ? 130 : 110, height: port ? 130 : 110, objectFit: "contain", flex: "none" }} />
            <Display size={port ? 76 : 64} style={{ letterSpacing: "-0.03em", lineHeight: 1.0 }}>{n}</Display></>}
          </div></div>; })}
    </AbsoluteFill>
    </Cam>
  );
};
