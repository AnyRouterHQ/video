import React, { useEffect, useState } from "react";
import { AbsoluteFill, Easing, continueRender, delayRender, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CHAPS, MONO, type Chap } from "./theme";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
export const settle = { damping: 22, stiffness: 120, mass: 0.8 };

export function useSpr(delay = 0, config = settle) {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config });
}
export const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export const useFonts = () => {
  const [h] = useState(() => delayRender("fonts"));
  useEffect(() => {
    Promise.all([new FontFace("Geist", `url(${staticFile("geist.woff2")})`, { weight: "100 900" }).load(), new FontFace("Geist Mono", `url(${staticFile("geist-mono.woff2")})`, { weight: "100 900" }).load()])
      .then((fs) => { fs.forEach((f) => document.fonts.add(f)); continueRender(h); }).catch((e) => { console.error(e); continueRender(h); });
  }, [h]);
};

// Each scene paints its own ground so transitions move it as one layer.
export const Ground: React.FC<{ chap: Chap }> = ({ chap }) => {
  const p = CHAPS[chap];
  if (chap === "ember") return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 55% at 8% 0%, #fbe3cf 0%, rgba(251,227,207,0) 70%), radial-gradient(70% 60% at 100% 100%, #e8782f 0%, rgba(232,120,47,0.55) 35%, rgba(166,63,38,0) 75%), radial-gradient(60% 50% at 0% 100%, rgba(166,63,38,0.55) 0%, rgba(166,63,38,0) 70%), #f6ede4" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${staticFile("grain.png")})`, backgroundSize: "256px 256px", opacity: 0.22, mixBlendMode: "multiply" }} />
    </AbsoluteFill>
  );
  const line = chap === "dark" ? "rgba(255,255,255,0.045)" : "rgba(10,10,10,0.05)";
  return (
    <AbsoluteFill style={{ background: p.bg }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`, backgroundSize: "90px 90px", backgroundPosition: "center", maskImage: "radial-gradient(75% 70% at 50% 50%, #000 30%, transparent 100%)" }} />
    </AbsoluteFill>
  );
};

export const Logo: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <div style={{ width: size, height: size, flex: "none", backgroundColor: color, WebkitMaskImage: `url(${staticFile("logos/anyrouter.svg")})`, WebkitMaskSize: "contain", WebkitMaskRepeat: "no-repeat", WebkitMaskPosition: "center" }} />
);

// Every output below the final cut carries this mark, so a preview can never pass for the post.
export const PreviewMark: React.FC<{ size: number; inset: number }> = ({ size, inset }) => (
  <div style={{ position: "absolute", top: inset, right: inset, zIndex: 10, padding: `${size * 0.35}px ${size * 0.7}px`, borderRadius: size * 0.4, background: "#b91c1c", color: "#fff", fontFamily: MONO, fontSize: size, fontWeight: 700, letterSpacing: "0.14em", boxShadow: "0 4px 18px rgba(0,0,0,0.25)" }}>PREVIEW</div>
);
