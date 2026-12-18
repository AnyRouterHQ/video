import React from "react";
import { Composition } from "remotion";
import { Film, FILM_FRAMES } from "./Film";
import { Cover } from "./Cover";
import { FPS } from "./theme";
import { loadData, type DataProps } from "./facts";

// Every composition loads facts.json in calculateMetadata, where the milestone guard runs.
const base: DataProps = { mode: "preview", data: null };
export const Root: React.FC = () => (
  <>
    <Composition id="milestone-9x16" component={Film as any} width={1080} height={1920} fps={FPS} durationInFrames={FILM_FRAMES} defaultProps={base} calculateMetadata={loadData as any} />
    <Composition id="still-16x9" component={Cover as any} width={1200} height={675} fps={FPS} durationInFrames={1} defaultProps={{ ...base, shape: "16x9" }} calculateMetadata={loadData as any} />
    <Composition id="still-4x5" component={Cover as any} width={1080} height={1350} fps={FPS} durationInFrames={1} defaultProps={{ ...base, shape: "4x5" }} calculateMetadata={loadData as any} />
  </>
);
