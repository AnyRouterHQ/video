import React from "react";
import { AbsoluteFill } from "remotion";
import { CHAPS, MONO, SANS } from "./theme";
import { Ground, Logo, PreviewMark, fmt, useFonts } from "./ui";
import type { DataProps } from "./facts";

export type StillShape = "16x9" | "4x5";
// Social still: mark, big count, "users", one usage line. Sizes scale with the frame.
const LOOK = {
  "16x9": { pad: 72, logo: 54, word: 40, count: 230, users: 64, line: 30, mark: 22 },
  "4x5": { pad: 84, logo: 66, word: 48, count: 270, users: 78, line: 27, mark: 26 },
} as const;

export const Cover: React.FC<DataProps & { shape: StillShape }> = ({ data, shape }) => {
  useFonts();
  if (!data) throw new Error("Cover: facts not loaded");
  const p = CHAPS.ember; const L = LOOK[shape];
  return (
    <AbsoluteFill>
      <Ground chap="ember" />
      <AbsoluteFill style={{ padding: L.pad, justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: L.logo * 0.35 }}>
          <Logo size={L.logo} color={p.ink} />
          <span style={{ fontFamily: SANS, fontSize: L.word, fontWeight: 600, letterSpacing: "-0.03em", color: p.ink }}>AnyRouter</span>
        </div>
        <div>
          <div style={{ fontFamily: SANS, fontSize: L.count, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 0.95, color: p.ink, fontVariantNumeric: "tabular-nums" }}>{fmt(data.count)}</div>
          <div style={{ fontFamily: SANS, fontSize: L.users, fontWeight: 500, letterSpacing: "-0.02em", color: p.muted, marginTop: L.users * 0.2 }}>users</div>
        </div>
        <div style={{ fontFamily: MONO, fontSize: L.line, fontWeight: 500, color: p.ink, borderTop: `2px solid ${p.hair}`, paddingTop: L.line * 0.9 }}>
          {data.tokens} tokens · {data.requests} requests since October · {data.models} models
        </div>
      </AbsoluteFill>
      {data.preview ? <PreviewMark size={L.mark} inset={L.pad * 0.8} /> : null}
    </AbsoluteFill>
  );
};
