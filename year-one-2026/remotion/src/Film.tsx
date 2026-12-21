import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { G } from "./gen";
import { C, useFonts } from "./kit";
import { TILE_FRAMES, TileFlip } from "./fx";
import { Logo } from "./s0_logo";
import { Curve } from "./s1_curve";
import { Traffic } from "./s2_traffic";
import { Horizon } from "./s3_horizon";
import { Route } from "./s4_route";
import { Features } from "./s5_features";
import { Models } from "./s6_models";
import { Built } from "./s7_built";
import { Close } from "./s8_close";

const COMP: Record<string, React.FC> = { logo: Logo, horizon: Horizon, curve: Curve, traffic: Traffic, tokens: Route, models: Models, features: Features, built: Built, close: Close };
export const SCENES = (G.tl.scenes as unknown as [string, number, number][]).map(([id, from, to]) => ({ id, from, to, C: COMP[id] }));
export const TOTAL = G.tl.total;
// cuts hidden under a tile flip; every other cut is a whip zoom inside the scenes' own cameras
const TILE_CUTS: Record<string, string> = { tokens: "pink-and-rose-43d2b9", features: "daisy-b6360e" };

export const Film: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      {SCENES.map((s) => <Sequence key={s.id} from={s.from} durationInFrames={s.to - s.from} name={s.id}><s.C /></Sequence>)}
      {SCENES.filter((s) => TILE_CUTS[s.id]).map((s) => <Sequence key={"t" + s.id} from={s.from - 11} durationInFrames={TILE_FRAMES} name={"tiles-" + s.id}><TileFlip art={TILE_CUTS[s.id]} /></Sequence>)}
    </AbsoluteFill>
  );
};
