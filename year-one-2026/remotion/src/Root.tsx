import React from "react";
import { Composition } from "remotion";
import { Film, TOTAL } from "./Film";
export const Root: React.FC = () => (
  <>
    <Composition id="Land" component={Film} width={1920} height={1080} fps={30} durationInFrames={TOTAL} />
    <Composition id="Port" component={Film} width={1080} height={1920} fps={30} durationInFrames={TOTAL} />
  </>
);
