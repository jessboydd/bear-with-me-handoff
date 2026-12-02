// Copies the app's own drawings (16 dashboard symbols, their glow colors, the five urgency
// shapes and the bear) into source/assets.json, so the guide, overview and infographic use
// exactly what the app shows.
//   node source/extract-assets.mjs ../bear-with-me
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = process.argv[2];
if (!repo) { console.error("Usage: node source/extract-assets.mjs <path to bear-with-me repo>"); process.exit(1); }
const src = fs.readFileSync(path.join(repo, "app/app.js"), "utf8");
const start = src.indexOf("const S = ");
const end = src.indexOf("const I = {");
const bearStart = src.indexOf("const GUIDE_BEAR");
const bearEnd = src.indexOf("\n", bearStart);
if (start < 0 || end < 0 || bearStart < 0) throw new Error("app/app.js layout changed: update extract-assets.mjs");
const code = src.slice(start, end) + src.slice(bearStart, bearEnd) + "\nreturn { SYM, GLOW, SHAPE, GUIDE_BEAR };";
const { SYM, GLOW, SHAPE, GUIDE_BEAR } = new Function(code)();
const { LIGHTS } = await import(pathToFileURL(path.join(repo, "app/lights.js")).href);
const LEVEL = { stop: "Stop safely now", check: "Stop & check", soon: "Check soon", info: "FYI", unsure: "Not sure yet" };
const out = {
  note: "Copied from bear-with-me app/app.js and app/lights.js by source/extract-assets.mjs. Don't edit by hand.",
  lights: LIGHTS.map(l => ({ id: l.id, name: l.name, group: l.group, level: l.level, looks: l.looks, facts: l.facts,
    symbol: SYM[l.id], glow: GLOW[l.id] || "#F2B705" })),
  shapes: SHAPE, levels: LEVEL, bear: GUIDE_BEAR
};
fs.writeFileSync(path.join(here, "assets.json"), JSON.stringify(out, null, 1));
console.log(`assets.json: ${out.lights.length} lights, ${Object.keys(SHAPE).length} shapes, bear ${GUIDE_BEAR.length} chars`);
