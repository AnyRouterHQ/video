export type Chap = "light" | "dark" | "ember";
// DESIGN.md tokens: ink on white, white on ink, one orange accent; ember = cream / rust / orange grain backdrop.
export const CHAPS = {
  light: { bg: "#ffffff", ink: "#0a0a0a", muted: "#737373", hair: "#e5e5e5", plate: "#f5f5f5", accent: "#c2570c" },
  dark: { bg: "#0a0a0a", ink: "#fafafa", muted: "#a3a3a3", hair: "rgba(255,255,255,0.12)", plate: "#1c1c1c", accent: "#ee8a4a" },
  ember: { bg: "#f6ede4", ink: "#171717", muted: "#6b5d52", hair: "rgba(23,23,23,0.14)", plate: "rgba(255,255,255,0.62)", accent: "#a63f26" },
} as const;
export const SANS = '"Geist", system-ui, sans-serif';
export const MONO = '"Geist Mono", ui-monospace, monospace';
export const FPS = 30;
