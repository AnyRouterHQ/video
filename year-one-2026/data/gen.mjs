// gen.mjs: facts.json + VO alignments + logo raster -> remotion/src/gen.ts (deterministic)
import fs from "node:fs";
const D = new URL(".", import.meta.url).pathname, P = D + "../";
const facts = JSON.parse(fs.readFileSync(D + "facts.json"));
const lines = JSON.parse(fs.readFileSync(P + "audio/vo_lines.json")).filter(([id]) => fs.existsSync(P + "audio/vo/" + id + ".json"));
// 120 BPM: one beat = 15 frames, one bar = 60. Scene cuts land on beats.
const TL = { fps: 30, bpm: 120, total: 1200, scenes: [["logo", 0, 60], ["horizon", 60, 165], ["curve", 165, 255], ["traffic", 255, 375], ["tokens", 375, 525], ["models", 525, 735], ["features", 735, 915], ["built", 915, 1035], ["close", 1035, 1200]] };
const START = { h1: 0.6, h2: 2.5, h3: 5.7, h4: 8.7, h5: 12.65, h6: 17.8, h6b: 24.6, h7: 30.65, h8: 34.9 };
// model catalog (public /api/v1/models), grouped by maker; famous flagships for the deck
const LOGO = { anthropic: "anthropic", openai: "openai", google: "google", meta: "meta", deepseek: "deepseek", mistralai: "mistral", qwen: "qwen", "x-ai": "xai", moonshotai: "moonshotai", "z-ai": "z-ai", minimax: "minimax", nvidia: "nvidia", cohere: "cohere", microsoft: "microsoft", perplexity: "perplexity", xiaomi: "xiaomi", "bytedance-seed": "bytedance", bytedance: "bytedance", tencent: "tencent", amazon: "aws", "ibm-granite": "ibm-granite", liquid: "liquid", sakana: "sakana", stepfun: "stepfun", "stepfun-ai": "stepfun", baidu: "baidu", inception: "inception", upstage: "upstage", poolside: "poolside", "black-forest-labs": "black-forest-labs", nousresearch: "nousresearch" };
const cat = JSON.parse(fs.readFileSync(D + "models.json")).data.filter((m) => !m.id.startsWith("anyrouter/") && !/\(latest\)/i.test(m.display_name || m.name));
const modelList = cat.map((m) => { const o = m.id.split("/")[0]; return [m.display_name || m.name, LOGO[o] || null]; });
const DECK = [["GPT-6 Astra Pro", "openai"], ["Gemini 3.1 Pro", "google"], ["Claude Opus 5.5", "anthropic"], ["DeepSeek V4 Pro", "deepseek"], ["Llama 4 Maverick", "meta"], ["Grok 4.7", "xai"], ["Qwen3.8 Max", "qwen"], ["Kimi K3.1 Pro", "moonshotai"], ["GLM-5.4", "z-ai"], ["Mistral Large 4", "mistral"], ["MiniMax M4", "minimax"], ["Nemotron 3 Ultra", "nvidia"], ["Command A+", "cohere"], ["Claude Fable 5.2", "anthropic"]];
for (const [n] of DECK) if (!modelList.some(([x]) => x.startsWith(n))) throw new Error("deck model not in catalog: " + n);
const traffic = fs.existsSync(D + "traffic.json") ? JSON.parse(fs.readFileSync(D + "traffic.json")) : null;
const vo = lines.map(([id, text]) => {
  const a = JSON.parse(fs.readFileSync(P + "audio/vo/" + id + ".json")).alignment;
  const words = []; let cur = null;
  a.characters.forEach((ch, i) => {
    if (/\s/.test(ch)) { cur = null; return; }
    if (!cur) { cur = { w: "", s: a.character_start_times_seconds[i], e: 0 }; words.push(cur); }
    cur.w += ch; cur.e = a.character_end_times_seconds[i];
  });
  const end = a.character_end_times_seconds.at(-1);
  return { id, text, start: START[id], end: START[id] + end, words: words.map(w => ({ w: w.w, s: +(START[id] + w.s).toFixed(3), e: +(START[id] + w.e).toFixed(3) })) };
});
// daily cumulative sign-ups, every day from first sign-up to read day
const byDay = new Map(facts.curve); const days = []; let last = 0;
for (let t = Date.parse(facts.curve[0][0] + "T00:00:00Z"); t <= Date.parse(facts.curve.at(-1)[0] + "T00:00:00Z"); t += 864e5) {
  const d = new Date(t).toISOString().slice(0, 10); if (byDay.has(d)) last = byDay.get(d); days.push([d, last]);
}
// logo points: one per sign-up, sampled from the mark's alpha (400x400)
const raw = fs.readFileSync(D + "logo400.gray"); const inside = [];
for (let y = 0; y < 400; y++) for (let x = 0; x < 400; x++) if (raw[y * 400 + x] > 140) inside.push([x, y]);
let s = 7; const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
const N = facts.signups.value; const pts = [];
for (let i = 0; i < N; i++) { const p = inside[Math.floor(rnd() * inside.length)]; pts.push(+(p[0] + rnd()).toFixed(1), +(p[1] + rnd()).toFixed(1)); }
// gen.ts is committed to a public repo: keep only the numbers the film shows. The raw ledgers (facts.json, traffic.json) stay local.
const pub = { readAt: facts.readAt, firstSignup: facts.firstSignup, signups: { value: facts.signups.value, show: facts.signups.show, crossed20k: facts.signups.crossed20k },
  signupsByMonth: facts.signupsByMonth, sinceOct: { requests: facts.sinceOct.requests, tokens: facts.sinceOct.tokens }, models: { label: facts.models.label },
  git: { commits: facts.git.commits, prsMerged: facts.git.prsMerged, commitsByMonth: facts.git.commitsByMonth } };
const ga = traffic && traffic.google_analytics;
const pubTraffic = ga ? { google_analytics: { total_users: { value: ga.total_users.value }, countries: { value: ga.countries.value } } } : null;
const out = { facts: pub, days, vo, tl: TL, models: modelList, deck: DECK, makers: [...new Set(Object.values(LOGO))], traffic: pubTraffic };
fs.writeFileSync(P + "remotion/src/gen.ts", "// generated by data/gen.mjs, do not edit\nexport const G = " + JSON.stringify(out) + " as const;\n");
fs.writeFileSync(P + "remotion/public/logo_pts.json", JSON.stringify(pts));
console.log("days", days.length, "vo", vo.map(v => v.id + ":" + v.start + "-" + v.end.toFixed(2)).join(" "), "inside", inside.length);
