// node stills.mjs <Land|Port> <outdir> f1 f2 ... : bundle once, render PNG stills
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path"; import fs from "node:fs";
const [comp, out, ...frames] = process.argv.slice(2);
const chrome = process.env.CHROME;
fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable: chrome });
for (const f of frames) {
  await renderStill({ serveUrl, composition, frame: +f, output: path.join(out, comp + "_" + String(f).padStart(4, "0") + ".png"), browserExecutable: chrome, scale: 0.5 });
  console.log("ok", f);
}
