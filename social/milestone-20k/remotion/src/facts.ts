import { staticFile } from "remotion";

// facts.json is the only source of on-screen numbers. render.sh copies it into public/ before every render.
export type Mode = "preview" | "final";
type Month = [month: string, created: number, banned: number];
export interface Facts {
  readAt: string;
  milestone: number;
  users: { definition: "not_banned" | "accounts_created"; value: number };
  signupsByMonth: Month[];
  tokensSinceOct: { show: string };
  requestsSinceOct: { show: string };
  busiestDay: { show: string };
  tokensByMonth: [month: string, tokens: number][];
  modelsLabel: string;
  freeWithGo: number;
}

// What the scenes draw. Built once per render, after the guard.
export interface Shown {
  preview: boolean;
  readAt: string;
  count: number;
  curve: { label: string; users: number }[];
  tokens: string;
  tokenBars: { label: string; tokens: number }[];
  requests: string;
  busiestDay: string;
  models: string;
  freeWithGo: number;
}
export interface DataProps { mode: Mode; data: Shown | null; [k: string]: unknown }

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// "2026-12 (1-14)" -> "Dec 1–14"; "2026-10" -> "Oct"
const monthLabel = (key: string) => {
  const m = /^\d{4}-(\d{2})(?: \((\d+)-(\d+)\))?$/.exec(key);
  if (!m) throw new Error(`facts.json: bad month key "${key}"`);
  return MON[Number(m[1]) - 1] + (m[2] ? ` ${m[2]}–${m[3]}` : "");
};

export function show(f: Facts, mode: Mode): Shown {
  if (f.users.definition !== "not_banned" && f.users.definition !== "accounts_created") throw new Error(`facts.json: unknown users.definition "${f.users.definition}"`);
  if (mode === "final" && f.users.value < f.milestone)
    throw new Error(`Refusing final render: users.value ${f.users.value} is below the milestone ${f.milestone} (facts read ${f.readAt}). Render a preview instead.`);
  // The final cut says the milestone; a preview says the real count.
  const count = mode === "final" ? f.milestone : f.users.value;
  let run = 0;
  const curve = f.signupsByMonth.map(([m, n, b]) => ({ label: monthLabel(m), users: (run += f.users.definition === "not_banned" ? n - b : n) }));
  curve[curve.length - 1].users = count;
  return {
    preview: mode !== "final", readAt: f.readAt, count, curve,
    tokens: f.tokensSinceOct.show,
    tokenBars: f.tokensByMonth.map(([m, t]) => ({ label: monthLabel(m), tokens: t })),
    requests: f.requestsSinceOct.show, busiestDay: f.busiestDay.show, models: f.modelsLabel, freeWithGo: f.freeWithGo,
  };
}

export const loadData = async ({ props }: { props: DataProps }) => {
  const f: Facts = await (await fetch(staticFile("facts.json"))).json();
  return { props: { ...props, data: show(f, props.mode === "final" ? "final" : "preview") } };
};
