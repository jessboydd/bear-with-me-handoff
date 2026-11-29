// Builds overview.html from overview.template.html, embedding the light facts
// straight from the app's own app/lights.js so the overview can't drift from the app.
//   node source/build-overview.mjs <path to the bear-with-me repo>
// e.g. node source/build-overview.mjs ../bear-with-me
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const appRepo = process.argv[2];
if (!appRepo) { console.error("Usage: node source/build-overview.mjs <path to bear-with-me repo>"); process.exit(1); }
const { LIGHTS } = await import(pathToFileURL(path.resolve(appRepo, "app/lights.js")).href);
const data = LIGHTS.map(({ id, group, name, level, looks, facts }) => ({ id, group, name, level, looks, facts }));
const json = JSON.stringify(data).replace(/</g, "\\u003c");
const html = fs.readFileSync(path.join(here, "overview.template.html"), "utf8").replace("__LIGHTS__", () => json);
fs.writeFileSync(path.resolve(here, "../overview.html"), html);
console.log(`overview.html written with ${data.length} lights`);
