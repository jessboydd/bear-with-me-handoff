// Bundles Ask the Bear's demo mode into one HTML file (source/app-demo.html), which
// build-overview.mjs embeds in the overview as a clickable phone.
//   node source/build-app-demo.mjs ../jessboydd/bear-with-me   (only when the app changes)
// Dec 4, 2026: built from bd0b39e (branch claude/new-bear-icon), which adds the final logo.
// Demo mode gives sample answers: no server, no AI, nothing sent anywhere.
// What changes from the real app, and why:
//  - lights.js, safety.js and app.js are joined into one script (no imports), so it runs inside the page.
//  - DEMO is always on.
//  - No service worker, manifest or icons (the overview isn't an installable app).
//  - scrollIntoView only scrolls the little phone, not the whole overview page.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(process.argv[2] || path.join(here, "../../jessboydd/bear-with-me"));
const read = f => fs.readFileSync(path.join(repo, "app", f), "utf8");
const strip = s => s.replace(/^import .*$/gm, "").replace(/^export /gm, "");
let app = strip(read("app.js"));
const demoLine = /^const DEMO = .*$/m;
if (!demoLine.test(app)) throw new Error("DEMO line not found in app.js");
app = app.replace(demoLine, "const DEMO = true; // always demo mode inside the overview");
const keepInPhone = `Element.prototype.scrollIntoView = function (o) {
  const r = this.getBoundingClientRect(), b = (o && o.block) || "start";
  window.scrollBy(0, b === "center" ? r.top - (innerHeight - r.height) / 2 : r.top);
};`;
const js = [keepInPhone, strip(read("lights.js")), strip(read("safety.js")), app].join("\n");
let html = read("index.html")
  .replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n?/g, "")
  .replace(/<script>[\s\S]*?<\/script>\n?/, "")
  .replace('<script type="module" src="./app.js"></script>', () => `<script type="module">\n${js.replace(/<\/script/gi, "<\\/script")}\n</script>`);
if (/src="\.\/|href="\.\//.test(html)) throw new Error("a relative file link is left in the demo");
fs.writeFileSync(path.join(here, "app-demo.html"), html);
const commit = (() => { try { return fs.readFileSync(path.join(repo, ".git/HEAD"), "utf8").trim(); } catch { return "?"; } })();
console.log(`app-demo.html written from ${repo} (${commit}), ${(html.length / 1e3).toFixed(0)} KB`);
