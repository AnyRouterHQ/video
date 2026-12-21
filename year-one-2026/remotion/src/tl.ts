import { G } from "./gen";
export const FPS = 30, BEAT = 15;
export const SC = Object.fromEntries((G.tl.scenes as unknown as [string, number, number][]).map(([id, a, b]) => [id, { from: a, to: b }])) as Record<string, { from: number; to: number }>;
const line = (id: string) => (G.vo as unknown as { id: string; start: number; end: number; words: { w: string; s: number; e: number }[] }[]).find((l) => l.id === id);
/** local frame (in scene) where a VO line starts, or a word in it is said; fallback if the line is missing */
export const vf = (scene: string, id: string, word?: RegExp, fallback = 0) => {
  const l = line(id); if (!l) return fallback;
  const s = word ? (l.words.find((w) => word.test(w.w))?.s ?? l.start) : l.start;
  return Math.round(s * FPS) - SC[scene].from;
};
/** ease-out-back 0..1 with overshoot, for pops */
export const back = (t: number) => { const c1 = 2.2, c3 = c1 + 1; const x = Math.max(0, Math.min(1, t)); return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
export const pop = (f: number, at: number, d = 10) => (f < at ? 0 : back((f - at) / d));
/** 0..1 kick pulse on every beat (global frame) */
export const kick = (gf: number) => Math.exp(-(gf % BEAT) / 3.5);
